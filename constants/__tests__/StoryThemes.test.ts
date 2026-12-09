import { describe, expect, it } from '@jest/globals';
import {
  DARK_TEXT,
  DEFAULT_STORY_THEME,
  LIGHT_TEXT,
  STORY_THEMES,
  getContrastRatio,
  getReadableTextColor,
  getStoryTheme,
  shuffleThemes,
} from '../StoryThemes';

const SIX_DIGIT_HEX_RE = /^#[0-9A-Fa-f]{6}$/;

describe('StoryThemes', () => {
  it('defines unique theme ids and valid 6-digit hex colors across all themes', () => {
    const ids = STORY_THEMES.map((theme) => theme.id);
    expect(new Set(ids).size).toBe(STORY_THEMES.length);
    expect(STORY_THEMES.length).toBeGreaterThanOrEqual(8);

    for (const theme of STORY_THEMES) {
      expect(theme.gradient).toHaveLength(2);
      expect(theme.gradient[0]).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.gradient[1]).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.gradient[0]).not.toBe(theme.gradient[1]);

      expect(theme.imagePanelBg).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.imagePanelBorder).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.quotePanelBg).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.quoteTextColor).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.quoteBorderColor).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.synopsisPanelBg).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.synopsisTextColor).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.synopsisBorderColor).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.titleButton.bg).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.titleButton.border).toMatch(SIX_DIGIT_HEX_RE);
      expect(theme.titleButton.text).toMatch(SIX_DIGIT_HEX_RE);
    }
  });

  it('meets WCAG AA contrast (>= 4.5:1) for quote, synopsis, and title button text in every theme', () => {
    for (const theme of STORY_THEMES) {
      expect(getContrastRatio(theme.quoteTextColor, theme.quotePanelBg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(theme.synopsisTextColor, theme.synopsisPanelBg)).toBeGreaterThanOrEqual(4.5);
      expect(getContrastRatio(theme.titleButton.text, theme.titleButton.bg)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('keeps quote and synopsis backgrounds distinct for visual toggle feedback', () => {
    for (const theme of STORY_THEMES) {
      expect(theme.quotePanelBg).not.toBe(theme.synopsisPanelBg);
    }
  });

  it('picks readable text colors for light and dark backgrounds', () => {
    expect(getReadableTextColor('#F5F536')).toBe(DARK_TEXT);
    expect(getReadableTextColor('#36F5F5')).toBe(DARK_TEXT);
    expect(getReadableTextColor('#F5F5F5')).toBe(DARK_TEXT);
    expect(getReadableTextColor('#FFFBEB')).toBe(DARK_TEXT);

    expect(getReadableTextColor('#1E1B4B')).toBe(LIGHT_TEXT);
    expect(getReadableTextColor('#0F172A')).toBe(LIGHT_TEXT);
    expect(getReadableTextColor('#7236F5')).toBe(LIGHT_TEXT);
    expect(getReadableTextColor('#881337')).toBe(LIGHT_TEXT);
  });

  it('returns deterministic themes for seeds and defaults safely on empty seeds', () => {
    expect(getStoryTheme()).toBe(DEFAULT_STORY_THEME);
    expect(getStoryTheme('')).toBe(DEFAULT_STORY_THEME);

    const first = getStoryTheme('story-123');
    const second = getStoryTheme('story-123');
    expect(first).toBe(second);

    const pickedIds = new Set(
      Array.from({ length: 40 }, (_, i) => getStoryTheme(`anime-story-${i}`).id),
    );
    expect(pickedIds.size).toBeGreaterThan(3);
  });

  it('shuffles themes without mutating the source list', () => {
    const originalIds = STORY_THEMES.map((t) => t.id);
    const shuffled = shuffleThemes(STORY_THEMES);

    expect(shuffled).not.toBe(STORY_THEMES);
    expect(shuffled).toHaveLength(STORY_THEMES.length);
    expect(shuffled.map((t) => t.id).sort()).toEqual([...originalIds].sort());
    expect(STORY_THEMES.map((t) => t.id)).toEqual(originalIds);
  });
});
