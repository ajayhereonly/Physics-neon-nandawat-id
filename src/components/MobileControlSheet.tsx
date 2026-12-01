import React, { useRef } from 'react';
import { Minus, Pause, Play, Plus, RotateCcw, X } from 'lucide-react';
import {
  LanguageMode,
  LiveSimTelemetry,
  PhysicsSimulation,
  ThemeMode,
} from '../types/physics';
import { getBilingualPrimary, UI_TEXT } from '../utils/bilingual';

interface MobileControlSheetProps {
  open: boolean;
  onClose: () => void;
  simulation: PhysicsSimulation;
  params: Record<string, number>;
  telemetry: LiveSimTelemetry | null;
  language: LanguageMode;
  theme: ThemeMode;
  isAmoled: boolean;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onParamChange: (key: string, value: number) => void;
  onApplyParams: (nextParams: Record<string, number>) => void;
  onResetDefaults: () => void;
  onHapticTap: () => void;
}

export const MobileControlSheet: React.FC<MobileControlSheetProps> = ({
  open,
  onClose,
  simulation,
  params,
  telemetry,
  language,
  theme,
  isAmoled,
  isPlaying,
  onTogglePlay,
  onParamChange,
  onApplyParams,
  onResetDefaults,
  onHapticTap,
}) => {
  const touchStartYRef = useRef<number | null>(null);

  if (!open) return null;

  const fillHex = isAmoled && theme === 'dark' ? '#22D3EE' : theme === 'dark' ? '#FFFFFF' : '#000000';
  const emptyHex = isAmoled && theme === 'dark' ? '#1E293B' : theme === 'dark' ? '#262626' : '#E5E5E5';
  const primaryReadout = telemetry?.readouts[0];

  const nudgeParam = (key: string, min: number, max: number, step: number, dir: 1 | -1) => {
    const cur = params[key] ?? min;
    const next = Math.max(min, Math.min(max, Number((cur + dir * step).toFixed(4))));
    onHapticTap();
    onParamChange(key, next);
  };

  return (
    <div
      className="md:hidden fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-[2px] no-print"
      role="dialog"
      aria-modal="true"
      aria-label={language === 'hi' ? 'मोबाइल स्लाइडर नियंत्रण' : 'Mobile Parameter Controls'}
      onClick={onClose}
    >
      <div
        className="sheet-slide-up w-full max-w-lg max-h-[82dvh] flex flex-col rounded-t-3xl border-t-2 border-x-2 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white pb-safe shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Swipeable Drag Handle & Sticky Sheet Header */}
        <div
          className="pt-3 pb-3 px-4 border-b border-neutral-200 dark:border-neutral-800 shrink-0"
          onTouchStart={(e) => {
            touchStartYRef.current = e.touches[0]?.clientY ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartYRef.current === null) return;
            const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
            if (endY - touchStartYRef.current > 64) {
              onClose();
            }
            touchStartYRef.current = null;
          }}
        >
          <div className="w-12 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-600 mx-auto mb-3" />

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <div className="text-sm font-extrabold truncate">
                {getBilingualPrimary(simulation.title, language)}
              </div>
              <div className="font-mono text-xs font-bold tabular-nums text-neutral-600 dark:text-neutral-300 truncate mt-0.5">
                {telemetry?.substitutedFormula ?? simulation.formulaDisplay}
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onHapticTap();
                  onTogglePlay();
                }}
                aria-label={isPlaying ? 'Pause simulation' : 'Play simulation'}
                className="min-w-[44px] min-h-[44px] px-3 rounded-xl bg-black text-white dark:bg-white dark:text-black inline-flex items-center justify-center gap-1 text-xs font-extrabold cursor-pointer"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  onHapticTap();
                  onResetDefaults();
                }}
                aria-label="Reset parameters"
                className="min-w-[44px] min-h-[44px] rounded-xl border-2 border-black dark:border-white flex items-center justify-center cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close parameter sheet"
                className="min-w-[44px] min-h-[44px] rounded-xl border-2 border-black dark:border-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {primaryReadout && (
            <div className="mt-2.5 px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-neutral-700 dark:text-neutral-300 truncate">
                {primaryReadout.symbol} · {getBilingualPrimary(primaryReadout.label, language)}
              </span>
              <span className="font-mono text-base font-extrabold tabular-nums amoled-cyan-text shrink-0">
                {primaryReadout.value}
                {primaryReadout.unit ? ` ${primaryReadout.unit}` : ''}
              </span>
            </div>
          )}
        </div>

        {/* Scrollable One-Handed Sliders & Presets */}
        <div className="flex-1 overflow-y-auto lab-scroll px-4 py-4 space-y-5">
          {simulation.presets && simulation.presets.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-bold text-neutral-600 dark:text-neutral-400">
                {getBilingualPrimary(UI_TEXT.presets, language)}
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-1 lab-scroll">
                {simulation.presets.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      onHapticTap();
                      onApplyParams(preset.params);
                    }}
                    className="min-h-[42px] px-3.5 py-2 text-xs font-extrabold rounded-xl border-2 border-neutral-400 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-black dark:text-white active:scale-[0.98] transition-transform whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {getBilingualPrimary(preset.label, language)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-5">
            {simulation.variables.map((v) => {
              const currentVal = params[v.key] ?? v.defaultValue;
              const pct = v.max === v.min ? 50 : ((currentVal - v.min) / (v.max - v.min)) * 100;

              return (
                <div key={v.key} className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <label
                      htmlFor={`mobile-sheet-slider-${v.key}`}
                      className="text-sm font-bold text-black dark:text-white"
                    >
                      <span className="font-mono font-extrabold mr-1.5 amoled-cyan-text">
                        {v.symbol}
                      </span>
                      <span>{getBilingualPrimary(v.label, language)}</span>
                    </label>
                    <span className="font-mono text-sm font-extrabold tabular-nums px-2.5 py-1 rounded-lg bg-black text-white dark:bg-white dark:text-black whitespace-nowrap shrink-0">
                      {currentVal}
                      {v.unit ? ` ${v.unit}` : ''}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => nudgeParam(v.key, v.min, v.max, v.step, -1)}
                      aria-label={`Decrease ${v.label.en}`}
                      className="min-w-[44px] min-h-[44px] rounded-xl border-2 border-black dark:border-white flex items-center justify-center shrink-0 active:scale-95 transition-transform cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>

                    <input
                      id={`mobile-sheet-slider-${v.key}`}
                      type="range"
                      min={v.min}
                      max={v.max}
                      step={v.step}
                      value={currentVal}
                      onChange={(e) => onParamChange(v.key, Number(e.target.value))}
                      className="physics-slider flex-1"
                      style={{
                        background: `linear-gradient(to right, ${fillHex} ${pct}%, ${emptyHex} ${pct}%)`,
                      }}
                    />

                    <button
                      type="button"
                      onClick={() => nudgeParam(v.key, v.min, v.max, v.step, 1)}
                      aria-label={`Increase ${v.label.en}`}
                      className="min-w-[44px] min-h-[44px] rounded-xl border-2 border-black dark:border-white flex items-center justify-center shrink-0 active:scale-95 transition-transform cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {telemetry && telemetry.readouts.length > 1 && (
            <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-neutral-200 dark:border-neutral-800">
              {telemetry.readouts.slice(1).map((r, idx) => (
                <div
                  key={`${r.symbol}-${idx}`}
                  className="p-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900"
                >
                  <div className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400 truncate">
                    {r.symbol} · {getBilingualPrimary(r.label, language)}
                  </div>
                  <div className="font-mono text-sm font-extrabold tabular-nums mt-0.5">
                    {r.value}
                    {r.unit ? (
                      <span className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 ml-1">
                        {r.unit}
                      </span>
                    ) : null}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
