import React, { useEffect, useRef, useState } from 'react';
import { Check, Palette, RotateCcw, SlidersHorizontal, Smartphone, X } from 'lucide-react';
import {
  CustomThemeColors,
  LanguageMode,
  ResolvedThemeTokens,
  ThemePresetId,
} from '../types/physics';
import {
  buildThemeTokensFromPalette,
  contrastRatio,
  CURATED_ACCENT_SWATCHES,
  CURATED_THEME_PRESETS,
  DEFAULT_CUSTOM_THEME,
  normalizeHex,
} from '../utils/themeEngine';

interface ThemeStudioModalProps {
  open: boolean;
  onClose: () => void;
  language: LanguageMode;
  activePreset: ThemePresetId;
  resolvedTheme: ResolvedThemeTokens;
  customColors: CustomThemeColors;
  isMobileViewport: boolean;
  onSelectPreset: (preset: ThemePresetId) => void;
  onUpdateCustomColors: (colors: CustomThemeColors, activateCustom?: boolean) => void;
  onHapticTap: () => void;
}

export const ThemeStudioModal: React.FC<ThemeStudioModalProps> = ({
  open,
  onClose,
  language,
  activePreset,
  resolvedTheme,
  customColors,
  isMobileViewport,
  onSelectPreset,
  onUpdateCustomColors,
  onHapticTap,
}) => {
  const touchStartYRef = useRef<number | null>(null);
  const [hexDrafts, setHexDrafts] = useState<CustomThemeColors>(customColors);

  useEffect(() => {
    setHexDrafts(customColors);
  }, [customColors]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const customPreview = buildThemeTokensFromPalette({
    id: 'custom',
    name: { en: 'Custom Theme', hi: 'कस्टम थीम' },
    description: {
      en: 'Custom background, card surface & accent',
      hi: 'कस्टम बैकग्राउंड, कार्ड व एक्सेंट',
    },
    colors: customColors,
    isStyledSkin: true,
  });

  const accentContrast = contrastRatio(customPreview.accent, customPreview.surface);
  const textContrast = contrastRatio(customPreview.ink, customPreview.surface);
  const isContrastGood = accentContrast >= 3.0 && textContrast >= 4.5;

  const handleColorPickerChange = (key: keyof CustomThemeColors, value: string) => {
    const clean = normalizeHex(value, customColors[key]);
    const next = { ...customColors, [key]: clean };
    setHexDrafts(next);
    onUpdateCustomColors(next, true);
  };

  const handleHexInputChange = (key: keyof CustomThemeColors, raw: string) => {
    const nextDraft = { ...hexDrafts, [key]: raw.toUpperCase() };
    setHexDrafts(nextDraft);
    if (/^#?[0-9a-fA-F]{6}$/.test(raw.trim())) {
      const normalized = normalizeHex(raw.startsWith('#') ? raw : `#${raw}`, customColors[key]);
      onUpdateCustomColors({ ...customColors, [key]: normalized }, true);
    }
  };

  const applyStarterBase = (colors: CustomThemeColors) => {
    onHapticTap();
    setHexDrafts(colors);
    onUpdateCustomColors(colors, true);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label={language === 'hi' ? 'थीम स्टूडियो और कस्टम रंग' : 'Theme Studio and Custom Colors'}
      onClick={onClose}
    >
      <div
        className="sheet-slide-up w-full sm:max-w-3xl max-h-[90dvh] flex flex-col rounded-t-3xl sm:rounded-2xl border-t-2 sm:border-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white shadow-2xl overflow-hidden pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile Drag Handle + Header */}
        <div
          className="px-4 sm:px-6 pt-2.5 sm:pt-4 pb-3.5 border-b border-neutral-200 dark:border-neutral-800 shrink-0"
          onTouchStart={(e) => {
            touchStartYRef.current = e.touches[0]?.clientY ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartYRef.current === null) return;
            const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
            if (endY - touchStartYRef.current > 68) {
              onClose();
            }
            touchStartYRef.current = null;
          }}
        >
          <div className="sm:hidden w-12 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 mx-auto mb-2.5" />
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight flex items-center gap-2">
                <Palette className="w-5 h-5 theme-accent-text shrink-0" />
                <span className="truncate">
                  {language === 'hi' ? 'थीम स्टूडियो और कस्टम रंग' : 'Theme Studio'}
                </span>
              </h2>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5 truncate">
                {language === 'hi'
                  ? `सक्रिय: ${resolvedTheme.name.hi} · 2D, 3D और ग्राफ़ पर लागू`
                  : `Active: ${resolvedTheme.name.en} · Synced across UI, 2D/3D stage & graphs`}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Theme Studio"
              className="min-w-[44px] min-h-[44px] rounded-xl border-2 border-black dark:border-white flex items-center justify-center cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Gallery + Customizer Body */}
        <div className="flex-1 overflow-y-auto lab-scroll px-4 sm:px-6 py-5 space-y-6">
          {/* Section 1: Curated Ready-Made Themes */}
          <section className="space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-extrabold tracking-tight">
                {language === 'hi' ? 'बेस्ट रेडी-मेड थीम्स' : 'Curated Theme Collection'}
              </h3>
              <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
                {language === 'hi' ? '1 टैप में बदलें' : '1-tap switch'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {/* Auto Adaptive Card */}
              <button
                type="button"
                onClick={() => {
                  onHapticTap();
                  onSelectPreset('auto');
                }}
                className={`min-h-[76px] p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                  activePreset === 'auto'
                    ? 'border-black dark:border-white bg-neutral-100 dark:bg-neutral-900 amoled-cyan-border'
                    : 'border-neutral-300 dark:border-neutral-800 hover:border-black dark:hover:border-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-sm font-extrabold">
                    <Smartphone className="w-4 h-4 theme-accent-text shrink-0" />
                    <span>{language === 'hi' ? 'स्मार्ट ऑटो' : 'Auto (Smart)'}</span>
                  </span>
                  {activePreset === 'auto' && (
                    <span className="w-6 h-6 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-snug">
                  {isMobileViewport
                    ? language === 'hi'
                      ? 'अभी मोबाइल पर AMOLED सायन सक्रिय'
                      : 'AMOLED Cyan on phone · Ink on desktop'
                    : language === 'hi'
                      ? 'मोबाइल पर AMOLED · डेस्कटॉप पर क्लासरूम'
                      : 'AMOLED Cyan on mobile · Ink on desktop'}
                </p>
              </button>

              {/* All 6 Curated Presets */}
              {CURATED_THEME_PRESETS.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      onHapticTap();
                      onSelectPreset(preset.id);
                    }}
                    className={`min-h-[76px] p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                      isSelected
                        ? 'border-black dark:border-white bg-neutral-100 dark:bg-neutral-900 amoled-cyan-border'
                        : 'border-neutral-300 dark:border-neutral-800 hover:border-black dark:hover:border-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          aria-hidden="true"
                          className="inline-flex items-center rounded-md overflow-hidden border border-black/20 dark:border-white/25 shrink-0"
                        >
                          <span
                            className="w-3.5 h-5"
                            style={{ backgroundColor: preset.colors.bg }}
                          />
                          <span
                            className="w-3.5 h-5"
                            style={{ backgroundColor: preset.colors.surface }}
                          />
                          <span
                            className="w-3.5 h-5"
                            style={{ backgroundColor: preset.colors.accent }}
                          />
                        </span>
                        <span className="text-sm font-extrabold truncate">
                          {language === 'hi' ? preset.name.hi : preset.name.en}
                        </span>
                      </div>
                      {isSelected && (
                        <span className="w-6 h-6 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-snug line-clamp-2">
                      {language === 'hi' ? preset.description.hi : preset.description.en}
                    </p>
                  </button>
                );
              })}

              {/* Saved Custom Theme Card */}
              <button
                type="button"
                onClick={() => {
                  onHapticTap();
                  onSelectPreset('custom');
                }}
                className={`min-h-[76px] p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between gap-2.5 ${
                  activePreset === 'custom'
                    ? 'border-black dark:border-white bg-neutral-100 dark:bg-neutral-900 amoled-cyan-border'
                    : 'border-dashed border-neutral-400 dark:border-neutral-700 hover:border-black dark:hover:border-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      aria-hidden="true"
                      className="inline-flex items-center rounded-md overflow-hidden border border-black/20 dark:border-white/25 shrink-0"
                    >
                      <span
                        className="w-3.5 h-5"
                        style={{ backgroundColor: customColors.bg }}
                      />
                      <span
                        className="w-3.5 h-5"
                        style={{ backgroundColor: customColors.surface }}
                      />
                      <span
                        className="w-3.5 h-5"
                        style={{ backgroundColor: customColors.accent }}
                      />
                    </span>
                    <span className="text-sm font-extrabold truncate">
                      {language === 'hi' ? 'मेरी कस्टम थीम' : 'My Custom Theme'}
                    </span>
                  </div>
                  {activePreset === 'custom' && (
                    <span className="w-6 h-6 rounded-full bg-black text-white dark:bg-white dark:text-black flex items-center justify-center shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-snug">
                  {language === 'hi'
                    ? 'नीचे अपने मनपसंद रंग चुनकर तुरंत लागू करें'
                    : 'Build your own 3-color palette below'}
                </p>
              </button>
            </div>
          </section>

          {/* Section 2: Custom Theme Builder + Live Mini Preview */}
          <section className="pt-5 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold tracking-tight flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 theme-accent-text" />
                  <span>{language === 'hi' ? 'कस्टम थीम बिल्डर' : 'Custom Theme Builder'}</span>
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-0.5">
                  {language === 'hi'
                    ? 'बैकग्राउंड, कार्ड सरफेस और प्राइमरी एक्सेंट चुनें — टेक्स्ट व बॉर्डर अपने-आप संतुलित होंगे'
                    : 'Pick Background, Card Surface & Primary Accent — readable contrast adjusts automatically'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => applyStarterBase(DEFAULT_CUSTOM_THEME)}
                className="min-h-[40px] px-3 py-1.5 text-xs font-bold rounded-lg border-2 border-neutral-400 dark:border-neutral-700 hover:border-black dark:hover:border-white inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{language === 'hi' ? 'रीसेट' : 'Reset'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* 3-Color Pickers + Swatches */}
              <div className="lg:col-span-7 space-y-3.5">
                {(
                  [
                    {
                      key: 'bg' as const,
                      labelEn: 'Background Canvas (60%)',
                      labelHi: 'बैकग्राउंड रंग (60%)',
                    },
                    {
                      key: 'surface' as const,
                      labelEn: 'Card Surface (30%)',
                      labelHi: 'कार्ड सरफेस (30%)',
                    },
                    {
                      key: 'accent' as const,
                      labelEn: 'Primary Accent (10%)',
                      labelHi: 'प्राइमरी एक्सेंट (10%)',
                    },
                  ] as const
                ).map((field) => (
                  <div
                    key={field.key}
                    className="p-3 rounded-xl border border-neutral-300 dark:border-neutral-800 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <label
                        htmlFor={`custom-color-${field.key}`}
                        className="text-xs sm:text-sm font-bold block truncate"
                      >
                        {language === 'hi' ? field.labelHi : field.labelEn}
                      </label>
                      <span className="text-[11px] font-mono text-neutral-600 dark:text-neutral-400">
                        {customColors[field.key]}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <input
                        type="text"
                        value={hexDrafts[field.key]}
                        onChange={(e) => handleHexInputChange(field.key, e.target.value)}
                        maxLength={7}
                        spellCheck={false}
                        aria-label={`${field.labelEn} hex value`}
                        className="w-[88px] min-h-[44px] px-2.5 rounded-lg border border-neutral-400 dark:border-neutral-700 bg-transparent font-mono text-xs font-bold uppercase focus:outline-none"
                      />
                      <label className="relative min-w-[44px] min-h-[44px] rounded-xl overflow-hidden border-2 border-black dark:border-white cursor-pointer shrink-0 block">
                        <span
                          className="absolute inset-0 block"
                          style={{ backgroundColor: customColors[field.key] }}
                        />
                        <input
                          id={`custom-color-${field.key}`}
                          type="color"
                          value={customColors[field.key]}
                          onChange={(e) => handleColorPickerChange(field.key, e.target.value)}
                          aria-label={field.labelEn}
                          className="opacity-0 w-full h-full cursor-pointer"
                        />
                      </label>
                    </div>
                  </div>
                ))}

                {/* Curated Quick Accent Swatches */}
                <div className="space-y-2 pt-1">
                  <div className="text-xs font-bold text-neutral-600 dark:text-neutral-400">
                    {language === 'hi' ? 'लोकप्रिय एक्सेंट रंग (1 टैप)' : 'Popular Accent Swatches'}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {CURATED_ACCENT_SWATCHES.map((swatch) => {
                      const active = customColors.accent.toUpperCase() === swatch.toUpperCase();
                      return (
                        <button
                          key={swatch}
                          type="button"
                          onClick={() => {
                            onHapticTap();
                            handleColorPickerChange('accent', swatch);
                          }}
                          aria-label={`Set custom accent color ${swatch}`}
                          className={`min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] rounded-xl border-2 flex items-center justify-center cursor-pointer transition-transform active:scale-95 ${
                            active
                              ? 'border-black dark:border-white scale-105'
                              : 'border-transparent hover:scale-105'
                          }`}
                          style={{ backgroundColor: swatch }}
                        >
                          {active && (
                            <Check
                              className="w-4 h-4"
                              style={{
                                color:
                                  contrastRatio('#041018', swatch) >=
                                  contrastRatio('#FFFFFF', swatch)
                                    ? '#041018'
                                    : '#FFFFFF',
                              }}
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Quick Starter Templates */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="text-xs font-bold text-neutral-600 dark:text-neutral-400 mr-1">
                    {language === 'hi' ? 'बेस चुनें:' : 'Base:'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      applyStarterBase({ bg: '#05080F', surface: '#0D1422', accent: customColors.accent })
                    }
                    className="min-h-[40px] px-3 py-1.5 text-xs font-bold rounded-lg border border-neutral-400 dark:border-neutral-700 hover:border-black dark:hover:border-white cursor-pointer"
                  >
                    {language === 'hi' ? 'AMOLED डार्क बेस' : 'AMOLED Dark Base'}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      applyStarterBase({ bg: '#F8FAFC', surface: '#FFFFFF', accent: customColors.accent })
                    }
                    className="min-h-[40px] px-3 py-1.5 text-xs font-bold rounded-lg border border-neutral-400 dark:border-neutral-700 hover:border-black dark:hover:border-white cursor-pointer"
                  >
                    {language === 'hi' ? 'क्लीन लाइट बेस' : 'Clean Light Base'}
                  </button>
                </div>
              </div>

              {/* Live Mini Physics Lab Preview Card */}
              <div
                className="lg:col-span-5 rounded-2xl p-4 flex flex-col justify-between gap-4 border"
                style={{
                  backgroundColor: customPreview.bg,
                  color: customPreview.ink,
                  borderColor: customPreview.border,
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-mono font-bold uppercase tracking-wider"
                      style={{ color: customPreview.inkMuted }}
                    >
                      {language === 'hi' ? 'लाइव प्रीव्यू' : 'Live Preview'}
                    </span>
                    <span
                      className="text-xs font-mono font-bold tabular-nums"
                      style={{ color: customPreview.accent }}
                    >
                      v = 18.4 m/s
                    </span>
                  </div>

                  {/* Nested Surface Card */}
                  <div
                    className="rounded-xl p-3.5 space-y-3 border"
                    style={{
                      backgroundColor: customPreview.surface,
                      borderColor: customPreview.border,
                    }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-base font-extrabold">F = m · a</span>
                      <span
                        className="font-mono text-xs font-bold tabular-nums px-2 py-0.5 rounded"
                        style={{
                          backgroundColor: customPreview.accent,
                          color: customPreview.onAccent,
                        }}
                      >
                        42.0 N
                      </span>
                    </div>

                    {/* Preview Track */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span style={{ color: customPreview.inkMuted }}>
                          {language === 'hi' ? 'त्वरण (a)' : 'Acceleration (a)'}
                        </span>
                        <span className="font-mono tabular-nums">6.0 m/s²</span>
                      </div>
                      <div
                        className="h-2.5 rounded-full overflow-hidden flex items-center"
                        style={{ backgroundColor: customPreview.sliderTrackEmpty }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{ width: '62%', backgroundColor: customPreview.accent }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          onHapticTap();
                          onSelectPreset('custom');
                        }}
                        className="flex-1 min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-extrabold cursor-pointer"
                        style={{
                          backgroundColor: customPreview.accent,
                          color: customPreview.onAccent,
                        }}
                      >
                        {activePreset === 'custom'
                          ? language === 'hi'
                            ? 'कस्टम थीम सक्रिय'
                            : 'Custom Active'
                          : language === 'hi'
                            ? 'कस्टम लागू करें'
                            : 'Apply Custom'}
                      </button>
                      <span
                        className="px-2.5 py-2 rounded-lg text-xs font-bold border"
                        style={{
                          borderColor: customPreview.border,
                          color: customPreview.ink,
                          backgroundColor: customPreview.surfaceElevated,
                        }}
                      >
                        2D/3D
                      </span>
                    </div>
                  </div>
                </div>

                {/* Live WCAG Contrast Status */}
                <div
                  className="pt-2.5 border-t flex items-center justify-between gap-2 text-xs font-mono"
                  style={{ borderColor: customPreview.borderMuted, color: customPreview.inkMuted }}
                >
                  <span>
                    {isContrastGood
                      ? language === 'hi'
                        ? 'कॉन्ट्रास्ट बढ़िया है'
                        : 'Readable contrast'
                      : language === 'hi'
                        ? 'कॉन्ट्रास्ट थोड़ा कम है'
                        : 'Low accent contrast'}
                  </span>
                  <span className="font-bold tabular-nums" style={{ color: customPreview.ink }}>
                    {accentContrast.toFixed(1)}:1
                  </span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Sticky Footer Bar */}
        <div className="shrink-0 px-4 sm:px-6 py-3 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3 bg-white dark:bg-black">
          <div className="text-xs font-mono font-bold text-neutral-600 dark:text-neutral-400 truncate">
            {language === 'hi' ? resolvedTheme.name.hi : resolvedTheme.name.en}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-5 py-2 text-xs sm:text-sm font-extrabold rounded-xl bg-black text-white dark:bg-white dark:text-black cursor-pointer"
          >
            {language === 'hi' ? 'हो गया' : 'Done'}
          </button>
        </div>
      </div>
    </div>
  );
};
