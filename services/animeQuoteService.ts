import { type StoryDataType } from '../types/story';

type AnimechanResponse = {
  status?: string;
  data?: {
    content?: string;
    anime?: { name?: string };
    character?: { name?: string };
  };
  message?: string;
};

type AniListResponse = {
  data?: {
    Media?: {
      description?: string | null;
      coverImage?: { large?: string | null } | null;
    } | null;
    Character?: {
      image?: { large?: string | null } | null;
    } | null;
  };
};

const ANIMECHAN_RANDOM_URL = 'https://api.animechan.io/v1/quotes/random';
const ANILIST_GRAPHQL_URL = 'https://graphql.anilist.co';

const ANILIST_QUERY = `
  query ($anime: String, $char: String) {
    Media(search: $anime, type: ANIME) {
      description(asHtml: false)
      coverImage { large }
    }
    Character(search: $char) {
      image { large }
    }
  }
`;

const stripDiacritics = (value: string) =>
  value.normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const stripHtmlTags = (value: string) =>
  value.replace(/<[^>]+>/g, '').trim();

/**
 * Fetches a random anime quote from Animechan and enriches it with synopsis
 * and cover/character thumbnails from AniList GraphQL.
 */
export async function fetchRandomAnimeStory(): Promise<StoryDataType> {
  const quoteRes = await fetch(ANIMECHAN_RANDOM_URL);
  if (!quoteRes.ok) {
    throw new Error(`Animechan API error (${quoteRes.status} ${quoteRes.statusText})`);
  }

  const quoteJson = (await quoteRes.json()) as AnimechanResponse;
  const quote = quoteJson?.data?.content?.trim();
  const title = quoteJson?.data?.anime?.name?.trim();
  const character = quoteJson?.data?.character?.name?.trim();

  if (!quote || !title || !character) {
    throw new Error(quoteJson?.message || 'Incomplete quote data returned by Animechan');
  }

  let synopsis = 'No synopsis available.';
  let storyThumbnailUrl = '';
  let characterThumbnailUrl = '';

  try {
    const anilistRes = await fetch(ANILIST_GRAPHQL_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        query: ANILIST_QUERY,
        variables: {
          anime: title,
          char: stripDiacritics(character),
        },
      }),
    });

    if (anilistRes.ok) {
      const anilistJson = (await anilistRes.json()) as AniListResponse;
      const media = anilistJson?.data?.Media;
      const charData = anilistJson?.data?.Character;

      if (media?.description) {
        synopsis = stripHtmlTags(media.description) || synopsis;
      }
      storyThumbnailUrl = media?.coverImage?.large ?? '';
      characterThumbnailUrl = charData?.image?.large ?? storyThumbnailUrl;
    }
  } catch (err) {
    console.warn('AniList enrichment failed, continuing with quote only:', err);
  }

  return {
    title,
    character,
    quote,
    synopsis,
    characterThumbnailUrl,
    storyThumbnailUrl,
  };
}
