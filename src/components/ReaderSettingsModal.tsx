import React from "react";
import { X, Sun, Moon, Type, AlignLeft, Volume2, Check } from "lucide-react";
import { useReader } from "../context/ReaderContext";
import { ReaderTheme, FontFamily } from "../types";

export const ReaderSettingsModal: React.FC = () => {
  const {
    isSettingsModalOpen,
    setSettingsModalOpen,
    readerSettings,
    updateReaderSettings,
  } = useReader();

  if (!isSettingsModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div 
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-teal-50 dark:bg-teal-950/60 text-teal-600 dark:text-teal-400 flex items-center justify-center font-serif font-bold text-base">
              Aa
            </div>
            <h3 className="font-serif text-lg font-bold text-slate-900 dark:text-white">
              Reader Customization
            </h3>
          </div>
          <button
            onClick={() => setSettingsModalOpen(false)}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-6 space-y-6">
          {/* Theme Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Reading Theme
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => updateReaderSettings({ theme: "light" })}
                className={`p-3 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  readerSettings.theme === "light"
                    ? "bg-white border-teal-600 text-slate-900 shadow-md ring-2 ring-teal-500/20"
                    : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Sun className="w-4 h-4 text-amber-500" /> Light
              </button>

              <button
                onClick={() => updateReaderSettings({ theme: "sepia" })}
                className={`p-3 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  readerSettings.theme === "sepia"
                    ? "bg-[#FDFBF7] border-amber-600 text-[#2C2416] shadow-md ring-2 ring-amber-500/20"
                    : "bg-[#FDFBF7]/80 border-amber-200 text-[#2C2416]/80 hover:bg-[#FDFBF7]"
                }`}
              >
                <div className="w-3.5 h-3.5 rounded-full bg-amber-200 border border-amber-400" /> Sepia
              </button>

              <button
                onClick={() => updateReaderSettings({ theme: "dark" })}
                className={`p-3 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  readerSettings.theme === "dark"
                    ? "bg-[#0F172A] border-teal-500 text-white shadow-md ring-2 ring-teal-500/20"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850"
                }`}
              >
                <Moon className="w-4 h-4 text-teal-400" /> Dark
              </button>
            </div>
          </div>

          {/* Font Size Adjustment */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Font Size
              </label>
              <span className="text-xs font-bold text-teal-600 dark:text-teal-400">
                {readerSettings.fontSize}px
              </span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() =>
                  updateReaderSettings({
                    fontSize: Math.max(14, readerSettings.fontSize - 1),
                  })
                }
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                A-
              </button>
              <input
                type="range"
                min={14}
                max={28}
                step={1}
                value={readerSettings.fontSize}
                onChange={(e) =>
                  updateReaderSettings({ fontSize: Number(e.target.value) })
                }
                className="flex-1 accent-teal-600 cursor-pointer"
              />
              <button
                onClick={() =>
                  updateReaderSettings({
                    fontSize: Math.min(28, readerSettings.fontSize + 1),
                  })
                }
                className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-center font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                A+
              </button>
            </div>
          </div>

          {/* Font Family Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Font Family
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(["serif", "sans", "mono"] as FontFamily[]).map((font) => (
                <button
                  key={font}
                  onClick={() => updateReaderSettings({ fontFamily: font })}
                  className={`p-2.5 rounded-xl border text-xs font-semibold capitalize transition-all cursor-pointer ${
                    readerSettings.fontFamily === font
                      ? "bg-teal-600 text-white border-teal-600 shadow-xs"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <span
                    className={
                      font === "serif"
                        ? "font-serif"
                        : font === "mono"
                        ? "font-mono"
                        : "font-sans"
                    }
                  >
                    {font}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Line Height Selector */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
              Line Spacing
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[1.5, 1.75, 2.0].map((lh) => (
                <button
                  key={lh}
                  onClick={() => updateReaderSettings({ lineHeight: lh })}
                  className={`p-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer ${
                    readerSettings.lineHeight === lh
                      ? "bg-teal-600 text-white border-teal-600 shadow-xs"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {lh}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-right">
          <button
            onClick={() => setSettingsModalOpen(false)}
            className="w-full py-3 bg-slate-900 dark:bg-teal-600 hover:bg-slate-800 dark:hover:bg-teal-500 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors cursor-pointer"
          >
            Apply Settings
          </button>
        </div>
      </div>
    </div>
  );
};
