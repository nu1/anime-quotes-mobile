export type ButtonColorPalette = {
  bg: string;
  border: string;
  text: string;
};

export type StoryTheme = {
  id: string;
  name: string;
  gradient: readonly [string, string];
  imagePanelBg: string;
  imagePanelBorder: string;
  quotePanelBg: string;
  quoteTextColor: string;
  quoteBorderColor: string;
  synopsisPanelBg: string;
  synopsisTextColor: string;
  synopsisBorderColor: string;
  titleButton: ButtonColorPalette;
};

export const LIGHT_TEXT = '#FFFFFF' as const;
export const DARK_TEXT = '#111827' as const;

/**
 * Parses a #RGB or #RRGGBB hex string into 0-255 RGB channels.
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const normalized = hex.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(normalized)) {
    const r = parseInt(normalized[0] + normalized[0], 16);
    const g = parseInt(normalized[1] + normalized[1], 16);
    const b = parseInt(normalized[2] + normalized[2], 16);
    return { r, g, b };
  }
  if (/^[0-9a-fA-F]{6}$/.test(normalized)) {
    const r = parseInt(normalized.slice(0, 2), 16);
    const g = parseInt(normalized.slice(2, 4), 16);
    const b = parseInt(normalized.slice(4, 6), 16);
    return { r, g, b };
  }
  throw new Error(`Invalid hex color: ${hex}`);
}

function linearizeChannel(channel: number): number {
  const c = channel / 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

/**
 * Computes WCAG 2.1 relative luminance in [0, 1] for an sRGB hex color.
 */
export function getRelativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  return (
    0.2126 * linearizeChannel(r) +
    0.7152 * linearizeChannel(g) +
    0.0722 * linearizeChannel(b)
  );
}

/**
 * Computes the WCAG 2.1 contrast ratio between two hex colors in [1, 21].
 */
export function getContrastRatio(hexA: string, hexB: string): number {
  const lumA = getRelativeLuminance(hexA);
  const lumB = getRelativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Returns true if the color is perceptually light (relative luminance > 0.4).
 */
export function isLightColor(hex: string): boolean {
  return getRelativeLuminance(hex) > 0.4;
}

/**
 * Chooses LIGHT_TEXT or DARK_TEXT, whichever gives the higher contrast ratio against bgHex.
 */
export function getReadableTextColor(bgHex: string): typeof LIGHT_TEXT | typeof DARK_TEXT {
  const lightContrast = getContrastRatio(bgHex, LIGHT_TEXT);
  const darkContrast = getContrastRatio(bgHex, DARK_TEXT);
  return darkContrast > lightContrast ? DARK_TEXT : LIGHT_TEXT;
}

export const STORY_THEMES: readonly StoryTheme[] = [
  {
    id: 'shonen-flame',
    name: 'Shonen Flame',
    gradient: ['#C81E32', '#F59E0B'],
    imagePanelBg: '#FEF3C7',
    imagePanelBorder: '#78350F',
    quotePanelBg: '#1E1B4B',
    quoteTextColor: '#FFFFFF',
    quoteBorderColor: '#FDE68A',
    synopsisPanelBg: '#7C2D12',
    synopsisTextColor: '#FFFFFF',
    synopsisBorderColor: '#FDBA74',
    titleButton: { bg: '#FACC15', border: '#A16207', text: '#111827' },
  },
  {
    id: 'cyber-neon',
    name: 'Cyber Neon',
    gradient: ['#4C1D95', '#0E7490'],
    imagePanelBg: '#22D3EE',
    imagePanelBorder: '#083344',
    quotePanelBg: '#0F172A',
    quoteTextColor: '#FFFFFF',
    quoteBorderColor: '#38BDF8',
    synopsisPanelBg: '#581C87',
    synopsisTextColor: '#FFFFFF',
    synopsisBorderColor: '#E879F9',
    titleButton: { bg: '#F472B6', border: '#9D174D', text: '#111827' },
  },
  {
    id: 'sakura-pop',
    name: 'Sakura Pop',
    gradient: ['#BE185D', '#FB7185'],
    imagePanelBg: '#FFF1F2',
    imagePanelBorder: '#881337',
    quotePanelBg: '#3B0764',
    quoteTextColor: '#FFFFFF',
    quoteBorderColor: '#FBCFE8',
    synopsisPanelBg: '#881337',
    synopsisTextColor: '#FFFFFF',
    synopsisBorderColor: '#FDA4AF',
    titleButton: { bg: '#FDE047', border: '#A16207', text: '#111827' },
  },
  {
    id: 'emerald-dojo',
    name: 'Emerald Dojo',
    gradient: ['#065F46', '#10B981'],
    imagePanelBg: '#ECFDF5',
    imagePanelBorder: '#064E3B',
    quotePanelBg: '#0F172A',
    quoteTextColor: '#FFFFFF',
    quoteBorderColor: '#6EE7B7',
    synopsisPanelBg: '#115E59',
    synopsisTextColor: '#FFFFFF',
    synopsisBorderColor: '#5EEAD4',
    titleButton: { bg: '#F59E0B', border: '#92400E', text: '#111827' },
  },
  {
    id: 'oceanic-hero',
    name: 'Oceanic Hero',
    gradient: ['#1D4ED8', '#06B6D4'],
    imagePanelBg: '#E0F2FE',
    imagePanelBorder: '#1E3A8A',
    quotePanelBg: '#1E1B4B',
    quoteTextColor: '#FFFFFF',
    quoteBorderColor: '#7DD3FC',
    synopsisPanelBg: '#0C4A6E',
    synopsisTextColor: '#FFFFFF',
    synopsisBorderColor: '#38BDF8',
    titleButton: { bg: '#FB923C', border: '#9A3412', text: '#111827' },
  },
  {
    id: 'sunset-manga',
    name: 'Sunset Manga',
    gradient: ['#EA580C', '#9333EA'],
    imagePanelBg: '#FFEDD5',
    imagePanelBorder: '#7C2D12',
    quotePanelBg: '#1E1B4B',
    quoteTextColor: '#FFFFFF',
    quoteBorderColor: '#FDBA74',
    synopsisPanelBg: '#4A044E',
    synopsisTextColor: '#FFFFFF',
    synopsisBorderColor: '#F0ABFC',
    titleButton: { bg: '#38BDF8', border: '#0369A1', text: '#111827' },
  },
  {
    id: 'golden-comic',
    name: 'Golden Comic',
    gradient: ['#D97706', '#E11D48'],
    imagePanelBg: '#FEF9C3',
    imagePanelBorder: '#713F12',
    quotePanelBg: '#18181B',
    quoteTextColor: '#FFFFFF',
    quoteBorderColor: '#FDE047',
    synopsisPanelBg: '#7F1D1D',
    synopsisTextColor: '#FFFFFF',
    synopsisBorderColor: '#FCA5A5',
    titleButton: { bg: '#A7F3D0', border: '#047857', text: '#111827' },
  },
  {
    id: 'midnight-arcade',
    name: 'Midnight Arcade',
    gradient: ['#1E1B4B', '#7C3AED'],
    imagePanelBg: '#F5D0FE',
    imagePanelBorder: '#4C1D95',
    quotePanelBg: '#0F172A',
    quoteTextColor: '#FFFFFF',
    quoteBorderColor: '#C4B5FD',
    synopsisPanelBg: '#312E81',
    synopsisTextColor: '#FFFFFF',
    synopsisBorderColor: '#A5B4FC',
    titleButton: { bg: '#4ADE80', border: '#15803D', text: '#111827' },
  },
  {
    id: 'classic-manga',
    name: 'Classic Manga',
    gradient: ['#0F766E', '#14B8A6'],
    imagePanelBg: '#FDE047',
    imagePanelBorder: '#111827',
    quotePanelBg: '#FFFBEB',
    quoteTextColor: '#111827',
    quoteBorderColor: '#111827',
    synopsisPanelBg: '#E0F2FE',
    synopsisTextColor: '#111827',
    synopsisBorderColor: '#0369A1',
    titleButton: { bg: '#B91C1C', border: '#7F1D1D', text: '#FFFFFF' },
  },
] as const;

export const DEFAULT_STORY_THEME: StoryTheme = STORY_THEMES[0];

const FNV1A_32_OFFSET_BASIS = 0x811c9dc5;
const FNV1A_32_PRIME = 0x01000193;

/**
 * Deterministically picks a theme for a story seed using FNV-1a 32-bit hashing.
 */
export function getStoryTheme(seed?: string | number): StoryTheme {
  if (seed === undefined || seed === '') {
    return DEFAULT_STORY_THEME;
  }
  const input = String(seed);
  let hash = FNV1A_32_OFFSET_BASIS;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, FNV1A_32_PRIME);
  }
  const index = (hash >>> 0) % STORY_THEMES.length;
  return STORY_THEMES[index];
}

/**
 * Returns a new Fisher-Yates shuffled copy of the themes array.
 */
export function shuffleThemes(themes: readonly StoryTheme[] = STORY_THEMES): StoryTheme[] {
  const copy = [...themes];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
