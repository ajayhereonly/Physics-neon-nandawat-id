import {
  BilingualText,
  CustomThemeColors,
  ResolvedThemeTokens,
  ThemeMode,
  ThemePresetId,
} from '../types/physics';

export const STORAGE_THEME_PREF_V3 = 'physicalive_theme_pref_v3';
export const STORAGE_CUSTOM_THEME_V1 = 'physicalive_custom_theme_v1';
export const STORAGE_LEGACY_PREF_V2 = 'physicalive_theme_pref_v2';
export const STORAGE_LEGACY_POLARITY = 'physicalive_bw_polarity';

export interface CuratedThemeDefinition {
  id: Exclude<ThemePresetId, 'auto' | 'custom'>;
  name: BilingualText;
  description: BilingualText;
  colors: CustomThemeColors;
  canvasBgOverride?: string;
  inkOverride?: string;
  isStyledSkin: boolean;
}

export const DEFAULT_CUSTOM_THEME: CustomThemeColors = {
  bg: '#090D16',
  surface: '#111A2B',
  accent: '#38BDF8',
};

export const CURATED_ACCENT_SWATCHES: string[] = [
  '#22D3EE',
  '#34D399',
  '#88C0D0',
  '#38BDF8',
  '#A78BFA',
  '#F59E0B',
  '#FB7185',
  '#C2410C',
];

export const CURATED_THEME_PRESETS: CuratedThemeDefinition[] = [
  {
    id: 'amoled-cyan',
    name: { en: 'AMOLED Cyan', hi: 'AMOLED सायन' },
    description: {
      en: 'Deep battery-saving dark canvas with crisp cyan focus',
      hi: 'गहरा OLED ब्लैक और साफ़ सायन एक्सेंट (रात में पढ़ाई के लिए)',
    },
    colors: {
      bg: '#05080F',
      surface: '#0D1422',
      accent: '#22D3EE',
    },
    canvasBgOverride: '#060A13',
    inkOverride: '#F1F5F9',
    isStyledSkin: true,
  },
  {
    id: 'midnight-emerald',
    name: { en: 'Midnight Emerald', hi: 'मिडनाइट एमरल्ड' },
    description: {
      en: 'Obsidian pine dark surfaces paired with calm emerald green',
      hi: 'गहरा हरा एमरल्ड और शांत फ़ोकस लेआउट',
    },
    colors: {
      bg: '#050D0B',
      surface: '#0C1B17',
      accent: '#34D399',
    },
    canvasBgOverride: '#06110E',
    inkOverride: '#ECFDF5',
    isStyledSkin: true,
  },
  {
    id: 'nord',
    name: { en: 'Nord', hi: 'नॉर्ड स्लेट' },
    description: {
      en: 'Arctic polar night slate with soft glacier frost blue',
      hi: 'आँखों को आराम देने वाला आर्कटिक स्लेट और आइस ब्लू',
    },
    colors: {
      bg: '#242933',
      surface: '#2E3440',
      accent: '#88C0D0',
    },
    canvasBgOverride: '#20252E',
    inkOverride: '#ECEFF4',
    isStyledSkin: true,
  },
  {
    id: 'warm-sepia',
    name: { en: 'Warm Sepia', hi: 'वॉर्म सेपिया' },
    description: {
      en: 'Low-glare warm parchment paper with terracotta amber ink',
      hi: 'कम चमक वाला कागज़ जैसा सेपिया और टेराकोटा एक्सेंट',
    },
    colors: {
      bg: '#FBF6EE',
      surface: '#F2E9DB',
      accent: '#C2410C',
    },
    canvasBgOverride: '#FDF9F3',
    inkOverride: '#2A1D12',
    isStyledSkin: true,
  },
  {
    id: 'chalk',
    name: { en: 'Chalk', hi: 'चॉकबोर्ड' },
    description: {
      en: 'Matte slate blackboard with crisp high-contrast chalk strokes',
      hi: 'मैट ब्लैकबोर्ड स्लेट और चमकदार सफेद चॉक जैसा लुक',
    },
    colors: {
      bg: '#111518',
      surface: '#191F24',
      accent: '#F8FAFC',
    },
    canvasBgOverride: '#0E1215',
    inkOverride: '#F8FAFC',
    isStyledSkin: true,
  },
  {
    id: 'ink-light',
    name: { en: 'Classroom Ink', hi: 'क्लासरूम व्हाइट' },
    description: {
      en: 'Pure white paper & jet ink for bright classroom projectors',
      hi: 'क्लासरूम प्रोजेक्टर के लिए शुद्ध सफ़ेद और काला कॉन्ट्रास्ट',
    },
    colors: {
      bg: '#FFFFFF',
      surface: '#FFFFFF',
      accent: '#000000',
    },
    canvasBgOverride: '#FFFFFF',
    inkOverride: '#000000',
    isStyledSkin: false,
  },
];

export function normalizeHex(input: string | undefined | null, fallback: string): string {
  if (!input) return fallback;
  const trimmed = input.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) {
    return trimmed.toUpperCase();
  }
  if (/^#[0-9a-fA-F]{3}$/.test(trimmed)) {
    const r = trimmed[1];
    const g = trimmed[2];
    const b = trimmed[3];
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return fallback;
}

export function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = normalizeHex(hex, '#000000').slice(1);
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function hexToNumber(hex: string): number {
  const clean = normalizeHex(hex, '#000000').slice(1);
  return parseInt(clean, 16);
}

export function mixHex(hexA: string, hexB: string, weightB: number): string {
  const w = Math.max(0, Math.min(1, weightB));
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  return rgbToHex(
    a.r + (b.r - a.r) * w,
    a.g + (b.g - a.g) * w,
    a.b + (b.b - a.b) * w
  );
}

export function rgbaFromHex(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(3).replace(/0+$/, '').replace(/\.$/, '')})`;
}

export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const chan = [r, g, b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * chan[0] + 0.7152 * chan[1] + 0.0722 * chan[2];
}

export function contrastRatio(hexA: string, hexB: string): number {
  const l1 = relativeLuminance(hexA);
  const l2 = relativeLuminance(hexB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export function pickReadableInk(surfaceHex: string): string {
  const lightInk = '#F8FAFC';
  const darkInk = '#090D16';
  return contrastRatio(lightInk, surfaceHex) >= contrastRatio(darkInk, surfaceHex)
    ? lightInk
    : darkInk;
}

export function buildThemeTokensFromPalette(opts: {
  id: ThemePresetId;
  name: BilingualText;
  description: BilingualText;
  colors: CustomThemeColors;
  canvasBgOverride?: string;
  inkOverride?: string;
  isStyledSkin?: boolean;
}): ResolvedThemeTokens {
  const bg = normalizeHex(opts.colors.bg, '#05080F');
  const surface = normalizeHex(opts.colors.surface, '#0D1422');
  const accent = normalizeHex(opts.colors.accent, '#22D3EE');

  const isDark = relativeLuminance(bg) < 0.42;
  const polarity: ThemeMode = isDark ? 'dark' : 'light';
  const isStyledSkin = opts.isStyledSkin ?? true;

  const ink = opts.inkOverride ?? pickReadableInk(surface);
  const inkMuted = mixHex(ink, surface, isDark ? 0.34 : 0.38);

  const surfaceElevated = isDark
    ? mixHex(surface, '#FFFFFF', 0.065)
    : mixHex(surface, '#000000', 0.045);
  const surfaceHover = isDark
    ? mixHex(surface, '#FFFFFF', 0.1)
    : mixHex(surface, '#000000', 0.07);

  const onAccent =
    contrastRatio('#041018', accent) >= contrastRatio('#FFFFFF', accent)
      ? '#041018'
      : '#FFFFFF';

  const canvasBg = opts.canvasBgOverride ? normalizeHex(opts.canvasBgOverride, bg) : bg;
  const isMonochromeAccent = opts.id === 'ink-light' || opts.id === 'chalk';

  const canvasGridMajor = isMonochromeAccent
    ? rgbaFromHex(ink, isDark ? 0.18 : 0.16)
    : rgbaFromHex(accent, isDark ? 0.16 : 0.14);
  const canvasGridMinor = rgbaFromHex(ink, isDark ? 0.07 : 0.06);
  const canvasAxis = contrastRatio(accent, canvasBg) >= 2.8 ? accent : ink;
  const canvasGround = mixHex(ink, canvasBg, 0.5);

  return {
    id: opts.id,
    name: opts.name,
    description: opts.description,
    polarity,
    isStyledSkin,
    bg,
    bgHeader: rgbaFromHex(bg, 0.92),
    surface,
    surfaceElevated,
    surfaceHover,
    ink,
    inkMuted,
    accent,
    onAccent,
    accentSoft: rgbaFromHex(accent, isDark ? 0.16 : 0.12),
    accentBorder: rgbaFromHex(accent, isDark ? 0.55 : 0.48),
    border: isStyledSkin ? rgbaFromHex(ink, isDark ? 0.22 : 0.2) : '#000000',
    borderMuted: rgbaFromHex(ink, isDark ? 0.15 : 0.13),
    sliderTrackEmpty: isDark
      ? mixHex(surface, '#FFFFFF', 0.16)
      : mixHex(surface, '#000000', 0.14),
    canvasBg,
    canvasGridMajor,
    canvasGridMinor,
    canvasAxis,
    canvasGround,
  };
}

export function migrateLegacyThemePreference(raw: string | null): ThemePresetId {
  if (
    raw === 'auto' ||
    raw === 'amoled-cyan' ||
    raw === 'midnight-emerald' ||
    raw === 'nord' ||
    raw === 'warm-sepia' ||
    raw === 'chalk' ||
    raw === 'ink-light' ||
    raw === 'custom'
  ) {
    return raw;
  }
  if (raw === 'mobile-amoled') return 'amoled-cyan';
  if (raw === 'light') return 'ink-light';
  if (raw === 'dark') return 'chalk';
  return 'auto';
}

export function loadStoredThemePreference(): ThemePresetId {
  if (typeof window === 'undefined') return 'auto';
  try {
    const v3 = localStorage.getItem(STORAGE_THEME_PREF_V3);
    if (v3) return migrateLegacyThemePreference(v3);
    const v2 = localStorage.getItem(STORAGE_LEGACY_PREF_V2);
    if (v2) return migrateLegacyThemePreference(v2);
  } catch {}
  return 'auto';
}

export function loadStoredCustomColors(): CustomThemeColors {
  if (typeof window === 'undefined') return DEFAULT_CUSTOM_THEME;
  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_THEME_V1);
    if (!raw) return DEFAULT_CUSTOM_THEME;
    const parsed = JSON.parse(raw) as Partial<CustomThemeColors>;
    return {
      bg: normalizeHex(parsed.bg, DEFAULT_CUSTOM_THEME.bg),
      surface: normalizeHex(parsed.surface, DEFAULT_CUSTOM_THEME.surface),
      accent: normalizeHex(parsed.accent, DEFAULT_CUSTOM_THEME.accent),
    };
  } catch {
    return DEFAULT_CUSTOM_THEME;
  }
}

export function resolveThemeTokens(
  pref: ThemePresetId,
  customColors: CustomThemeColors,
  isMobileViewport: boolean,
  desktopPolarity: ThemeMode
): ResolvedThemeTokens {
  if (pref === 'custom') {
    return buildThemeTokensFromPalette({
      id: 'custom',
      name: { en: 'Custom Theme', hi: 'कस्टम थीम' },
      description: {
        en: 'Your personalized background, card surface & accent colors',
        hi: 'आपकी चुनी हुई बैकग्राउंड, कार्ड और एक्सेंट थीम',
      },
      colors: customColors,
      isStyledSkin: true,
    });
  }

  let effectivePresetId: Exclude<ThemePresetId, 'auto' | 'custom'>;
  if (pref === 'auto') {
    effectivePresetId = isMobileViewport
      ? 'amoled-cyan'
      : desktopPolarity === 'dark'
        ? 'chalk'
        : 'ink-light';
  } else {
    effectivePresetId = pref;
  }

  const preset =
    CURATED_THEME_PRESETS.find((p) => p.id === effectivePresetId) ?? CURATED_THEME_PRESETS[0];

  return buildThemeTokensFromPalette({
    id: preset.id,
    name: preset.name,
    description: preset.description,
    colors: preset.colors,
    canvasBgOverride: preset.canvasBgOverride,
    inkOverride: preset.inkOverride,
    isStyledSkin: preset.isStyledSkin,
  });
}

let activeGlobalThemeTokens: ResolvedThemeTokens = buildThemeTokensFromPalette(
  CURATED_THEME_PRESETS[0]
);

export function getActiveGlobalThemeTokens(): ResolvedThemeTokens {
  return activeGlobalThemeTokens;
}

export function applyThemeToDom(
  tokens: ResolvedThemeTokens,
  pref: ThemePresetId,
  customColors: CustomThemeColors
) {
  activeGlobalThemeTokens = tokens;
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  if (tokens.polarity === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  if (tokens.isStyledSkin) {
    root.classList.add('theme-skin');
  } else {
    root.classList.remove('theme-skin');
  }

  if (tokens.id === 'amoled-cyan') {
    root.classList.add('mobile-amoled');
  } else {
    root.classList.remove('mobile-amoled');
  }

  root.dataset.themeId = tokens.id;

  root.style.setProperty('--theme-bg', tokens.bg);
  root.style.setProperty('--theme-bg-header', tokens.bgHeader);
  root.style.setProperty('--theme-card', tokens.surface);
  root.style.setProperty('--theme-elevated', tokens.surfaceElevated);
  root.style.setProperty('--theme-hover', tokens.surfaceHover);
  root.style.setProperty('--theme-ink', tokens.ink);
  root.style.setProperty('--theme-ink-muted', tokens.inkMuted);
  root.style.setProperty('--theme-accent', tokens.accent);
  root.style.setProperty('--theme-on-accent', tokens.onAccent);
  root.style.setProperty('--theme-accent-soft', tokens.accentSoft);
  root.style.setProperty('--theme-accent-border', tokens.accentBorder);
  root.style.setProperty('--theme-border', tokens.border);
  root.style.setProperty('--theme-border-muted', tokens.borderMuted);
  root.style.setProperty('--theme-slider-empty', tokens.sliderTrackEmpty);
  root.style.setProperty('--theme-canvas-bg', tokens.canvasBg);
  root.style.setProperty('--theme-accent-glow', rgbaFromHex(tokens.accent, 0.42));

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', tokens.bg);
  }

  try {
    localStorage.setItem(STORAGE_THEME_PREF_V3, pref);
    localStorage.setItem(STORAGE_CUSTOM_THEME_V1, JSON.stringify(customColors));
    localStorage.setItem(STORAGE_LEGACY_POLARITY, tokens.polarity);
  } catch {}
}
