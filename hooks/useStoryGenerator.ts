import { useCallback, useState } from 'react';
import { useDatabase } from '@/hooks/useDatabase';
import { fetchRandomAnimeStory } from '@/services/animeQuoteService';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Coordinates generating random anime quote stories and saving them to the active backend.
 */
export function useStoryGenerator() {
  const { createStory } = useDatabase();
  const [isGenerating, setIsGenerating] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateOne = useCallback(async () => {
    setIsGenerating(true);
    setError(null);
    setStatus('Fetching random anime quote...');
    try {
      const story = await fetchRandomAnimeStory();
      setStatus('Saving story...');
      await createStory(story);
      setStatus(`Saved "${story.title}" — ${story.character}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create story');
      setStatus(null);
    } finally {
      setIsGenerating(false);
    }
  }, [createStory]);

  const generateBatch = useCallback(
    async (count = 5, delayMs = 600) => {
      setIsGenerating(true);
      setError(null);
      try {
        for (let i = 0; i < count; i++) {
          setStatus(`Fetching story ${i + 1} of ${count}...`);
          const story = await fetchRandomAnimeStory();
          setStatus(`Saving story ${i + 1} of ${count}...`);
          await createStory(story);
          setStatus(`Saved ${i + 1}/${count}: "${story.title}"`);
          if (i < count - 1) {
            await wait(delayMs);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed during batch generation');
        setStatus(null);
      } finally {
        setIsGenerating(false);
      }
    },
    [createStory]
  );

  return {
    generateOne,
    generateBatch,
    isGenerating,
    status,
    error,
  };
}
