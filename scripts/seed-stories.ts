import { fetchRandomAnimeStory } from '../services/animeQuoteService';

const BASE_URL = process.env.BASE_URL ?? 'http://127.0.0.1:3000';
const DELAY_MS = 600;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function seed() {
  const rawCount = Number(process.argv[2] ?? 3);
  const count = Number.isFinite(rawCount) && rawCount > 0 ? Math.floor(rawCount) : 3;

  console.log(`Seeding ${count} anime quote stories to ${BASE_URL}/story/add...`);

  for (let i = 0; i < count; i++) {
    const story = await fetchRandomAnimeStory();
    const res = await fetch(`${BASE_URL}/story/add`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(story),
    });

    if (!res.ok) {
      const body = await res.text();
      throw new Error(`POST /story/add failed (${res.status}): ${body}`);
    }

    console.log(`[${i + 1}/${count}] Added: "${story.title}" — ${story.character}`);

    if (i < count - 1) {
      await wait(DELAY_MS);
    }
  }

  console.log('Done seeding stories.');
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
