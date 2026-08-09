import React, { useState } from "react";
import { X, Bookmark, Copy, Trash2, Check, Sparkles, BookOpen } from "lucide-react";
import { useReader } from "../context/ReaderContext";

export const HighlightsDrawer: React.FC = () => {
  const {
    isHighlightsDrawerOpen,
    setHighlightsDrawerOpen,
    highlights,
    removeHighlight,
    openBookInReader,
  } = useReader();

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filterText, setFilterText] = useState("");

  if (!isHighlightsDrawerOpen) return null;

  const filteredHighlights = highlights.filter(
    (h) =>
      h.text.toLowerCase().includes(filterText.toLowerCase()) ||
      h.bookTitle.toLowerCase().includes(filterText.toLowerCase()) ||
      h.chapterTitle.toLowerCase().includes(filterText.toLowerCase())
  );

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end">
      <div 
        className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between border-l border-slate-200 animate-in slide-in-from-right duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
              <Bookmark className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-slate-900">
                Saved Highlights
              </h3>
              <p className="text-xs text-slate-500">
                {highlights.length} Excerpts & Key Quotes Saved
              </p>
            </div>
          </div>
          <button
            onClick={() => setHighlightsDrawerOpen(false)}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Input */}
        {highlights.length > 0 && (
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter saved quotes..."
              className="w-full px-3.5 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 text-slate-900 placeholder:text-slate-400"
            />
          </div>
        )}

        {/* Highlights List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {filteredHighlights.length > 0 ? (
            filteredHighlights.map((hl) => (
              <div
                key={hl.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-teal-500/40 transition-all space-y-2 group"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span
                    onClick={() => {
                      setHighlightsDrawerOpen(false);
                      openBookInReader(hl.bookId);
                    }}
                    className="font-bold text-teal-700 hover:underline cursor-pointer truncate max-w-[200px]"
                  >
                    {hl.bookTitle}
                  </span>
                  <span className="text-[10px] text-slate-400">
                    {new Date(hl.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <p className="text-xs font-semibold text-slate-500 truncate">
                  {hl.chapterTitle}
                </p>

                <blockquote className="font-serif text-xs italic text-slate-800 leading-relaxed bg-white p-3 rounded-xl border border-slate-200/60">
                  "{hl.text}"
                </blockquote>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    onClick={() => handleCopy(hl.id, hl.text)}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-200 transition-colors text-[11px] flex items-center gap-1 font-medium"
                    title="Copy quote"
                  >
                    {copiedId === hl.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-teal-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => removeHighlight(hl.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Delete highlight"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-slate-400 space-y-3">
              <Bookmark className="w-10 h-10 mx-auto text-slate-300" />
              <p className="text-sm font-semibold text-slate-600">
                {filterText ? "No matching highlights found" : "No saved highlights yet"}
              </p>
              <p className="text-xs text-slate-400 max-w-xs mx-auto">
                While reading any book in the reader, select text and tap "Save Highlight" to build your personal wisdom bank.
              </p>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 text-center">
          <p className="text-[11px] text-slate-500">
            Saved highlights persist locally in your browser storage.
          </p>
        </div>
      </div>
    </div>
  );
};
