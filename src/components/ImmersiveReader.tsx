import React, { useState, useEffect, useRef } from "react";
import { 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight, 
  Sliders, 
  Volume2, 
  VolumeX, 
  Bookmark, 
  Share2, 
  Quote, 
  Sparkles, 
  Check, 
  Layers, 
  BookOpen,
  Clock,
  Menu,
  X
} from "lucide-react";
import { useReader } from "../context/ReaderContext";

export const ImmersiveReader: React.FC = () => {
  const {
    activeBook,
    activeChapterIndex,
    closeReader,
    nextChapter,
    prevChapter,
    setChapterIndex,
    readerSettings,
    addHighlight,
    updateReadingProgress,
    setSettingsModalOpen,
  } = useReader();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [selectedText, setSelectedText] = useState("");
  const [selectionPos, setSelectionPos] = useState<{ x: number; y: number } | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isChapterListOpen, setIsChapterListOpen] = useState(false);

  const articleRef = useRef<HTMLDivElement>(null);

  if (!activeBook) return null;

  const currentChapter = activeBook.chapters[activeChapterIndex] || activeBook.chapters[0];

  // Track scroll progress inside reader
  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return;
      const totalHeight = articleRef.current.clientHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setScrollProgress(100);
        return;
      }
      const currentScroll = window.scrollY;
      const progress = Math.min(100, Math.max(0, (currentScroll / totalHeight) * 100));
      setScrollProgress(progress);

      // Update global reading progress for active book
      const overallProgress = Math.min(
        100,
        Math.round(((activeChapterIndex + progress / 100) / activeBook.chapters.length) * 100)
      );
      updateReadingProgress(activeBook.id, overallProgress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeBook, activeChapterIndex]);

  // Handle Text Selection for Highlights
  useEffect(() => {
    const handleSelectionChange = () => {
      const selection = window.getSelection();
      if (selection && selection.toString().trim().length > 3) {
        const text = selection.toString().trim();
        setSelectedText(text);

        try {
          const range = selection.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          setSelectionPos({
            x: rect.left + rect.width / 2,
            y: rect.top + window.scrollY - 45,
          });
        } catch {
          setSelectionPos(null);
        }
      } else {
        setSelectedText("");
        setSelectionPos(null);
      }
    };

    document.addEventListener("selectionchange", handleSelectionChange);
    return () => document.removeEventListener("selectionchange", handleSelectionChange);
  }, []);

  // Web Speech API for Read Aloud
  const toggleSpeech = () => {
    if (!("speechSynthesis" in window)) {
      showToast("Speech synthesis is not supported on this browser.");
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    } else {
      const utterance = new SpeechSynthesisUtterance(currentChapter.text);
      utterance.rate = readerSettings.audioSpeechRate || 1.0;
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);

      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
      setIsPlayingAudio(true);
      showToast("🔊 Audio read-aloud started.");
    }
  };

  const handleSaveHighlight = () => {
    if (selectedText && activeBook) {
      addHighlight(activeBook.id, currentChapter.title, selectedText);
      showToast("✨ Highlight saved to your collection!");
      setSelectedText("");
      setSelectionPos(null);
      window.getSelection()?.removeAllRanges();
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Theme styling helpers
  const getThemeClass = () => {
    switch (readerSettings.theme) {
      case "sepia":
        return "bg-[#FDFBF7] text-[#2C2416]";
      case "dark":
        return "bg-[#0F172A] text-[#F8FAFC]";
      default:
        return "bg-white text-slate-900";
    }
  };

  const getFontFamilyClass = () => {
    switch (readerSettings.fontFamily) {
      case "sans":
        return "font-sans";
      case "mono":
        return "font-mono";
      default:
        return "font-serif";
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${getThemeClass()}`} ref={articleRef}>
      {/* Top Fixed Reading Navigation Header */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 border-b backdrop-blur-md transition-colors ${
          readerSettings.theme === "dark"
            ? "bg-[#0F172A]/90 border-slate-800 text-slate-100"
            : readerSettings.theme === "sepia"
            ? "bg-[#FDFBF7]/90 border-amber-200/60 text-[#2C2416]"
            : "bg-white/90 border-slate-200 text-slate-900"
        }`}
      >
        {/* Scroll Progress Bar */}
        <div className="w-full bg-slate-200/40 h-1 overflow-hidden">
          <div
            className="bg-teal-600 h-1 transition-all duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
          {/* Back Button */}
          <button
            onClick={closeReader}
            className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Library</span>
          </button>

          {/* Book & Chapter Title Dropdown */}
          <div className="relative flex-1 max-w-md text-center">
            <button
              onClick={() => setIsChapterListOpen(!isChapterListOpen)}
              className="inline-flex items-center gap-1.5 text-xs font-bold truncate max-w-full px-3 py-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span className="opacity-70 truncate">{activeBook.title}</span>
              <span className="opacity-40">•</span>
              <span className="text-teal-600 dark:text-teal-400 font-semibold truncate">
                Ch. {currentChapter.chapterNumber}
              </span>
              <Menu className="w-3.5 h-3.5 ml-1 text-slate-400" />
            </button>

            {/* Chapter Selection Modal / Dropdown */}
            {isChapterListOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-72 sm:w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-2 z-50 text-left">
                <div className="flex items-center justify-between p-2.5 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Chapter Index ({activeBook.chapters.length})
                  </span>
                  <button
                    onClick={() => setIsChapterListOpen(false)}
                    className="text-slate-400 hover:text-slate-600 p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 p-1">
                  {activeBook.chapters.map((ch, idx) => (
                    <button
                      key={ch.chapterNumber}
                      onClick={() => {
                        setChapterIndex(idx);
                        setIsChapterListOpen(false);
                      }}
                      className={`w-full text-left p-2.5 rounded-xl text-xs font-medium transition-colors flex items-center justify-between ${
                        idx === activeChapterIndex
                          ? "bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-bold"
                          : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                      }`}
                    >
                      <span className="truncate">{ch.title}</span>
                      {idx === activeChapterIndex && <Check className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 ml-2" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Reader Controls: Audio Speech & Settings */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={toggleSpeech}
              className={`p-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                isPlayingAudio
                  ? "bg-teal-600 text-white animate-pulse"
                  : "hover:bg-black/5 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
              }`}
              title="Toggle Audio Read Aloud"
            >
              {isPlayingAudio ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setSettingsModalOpen(true)}
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors flex items-center gap-1 cursor-pointer"
              title="Customize Appearance (Aa)"
            >
              <span className="font-serif font-bold text-sm">Aa</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Floating Highlight Button when text is selected */}
      {selectionPos && selectedText && (
        <div
          className="fixed z-50 transform -translate-x-1/2 bg-slate-900 text-white px-3 py-1.5 rounded-full shadow-2xl flex items-center gap-2 text-xs font-semibold cursor-pointer animate-fade-in hover:scale-105 transition-transform"
          style={{
            left: `${selectionPos.x}px`,
            top: `${selectionPos.y}px`,
          }}
          onClick={handleSaveHighlight}
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Save Highlight</span>
        </div>
      )}

      {/* Toast Notification Popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-2xl shadow-xl text-xs font-semibold flex items-center gap-2 border border-slate-800 animate-bounce">
          <Sparkles className="w-4 h-4 text-teal-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Chapter Content Container */}
      <main className="max-w-3xl mx-auto px-6 pt-24 pb-32">
        {/* Book Header Metadata */}
        <div className="mb-10 text-center border-b border-slate-200/60 dark:border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-semibold mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{activeBook.category} • {activeBook.readTimeMinutes} Min Read</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-2 leading-tight">
            {activeBook.title}
          </h1>
          <p className="text-sm font-medium opacity-70">
            By {activeBook.author} • Condensation Engine
          </p>
        </div>

        {/* Chapter Title Badge */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-teal-400 mb-2">
            <Layers className="w-4 h-4" />
            <span>Chapter {currentChapter.chapterNumber} of {activeBook.chapters.length}</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
            {currentChapter.title}
          </h2>
        </div>

        {/* Verbatim Authentic Quote Callout Box */}
        <div className="my-8 p-6 rounded-2xl bg-teal-500/10 border-l-4 border-teal-600 dark:border-teal-400 relative overflow-hidden">
          <Quote className="w-10 h-10 absolute -right-2 -bottom-2 text-teal-600/10 dark:text-teal-400/10 pointer-events-none" />
          <p className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300 mb-2 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Authentic Verbatim Excerpt
          </p>
          <blockquote className="font-serif italic text-base sm:text-lg font-medium leading-relaxed">
            "{currentChapter.verbatimQuote}"
          </blockquote>
          <p className="text-xs font-semibold text-right mt-2 opacity-80">
            — {activeBook.author}, {activeBook.title}
          </p>
        </div>

        {/* Mental Model Card */}
        {currentChapter.mentalModel && (
          <div className="my-6 p-4 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/60 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-teal-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
              MM
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Core Chapter Mental Model
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                {currentChapter.mentalModel}
              </p>
            </div>
          </div>
        )}

        {/* Long-Form Multi-Paragraph Chapter Text Engine */}
        <div
          className={`prose max-w-none transition-all leading-relaxed ${getFontFamilyClass()}`}
          style={{
            fontSize: `${readerSettings.fontSize}px`,
            lineHeight: readerSettings.lineHeight,
          }}
        >
          {currentChapter.text.split("\n\n").map((paragraph, idx) => (
            <p key={idx} className="mb-6 opacity-90 text-justify">
              {paragraph}
            </p>
          ))}
        </div>

        {/* Chapter Bottom Navigation */}
        <div className="mt-16 pt-8 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between gap-4">
          <button
            onClick={prevChapter}
            disabled={activeChapterIndex === 0}
            className={`px-5 py-3 rounded-2xl font-semibold text-xs flex items-center gap-2 border transition-all cursor-pointer ${
              activeChapterIndex === 0
                ? "opacity-30 border-transparent cursor-not-allowed"
                : "border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Previous Chapter
          </button>

          <span className="text-xs font-medium opacity-60">
            {activeChapterIndex + 1} / {activeBook.chapters.length}
          </span>

          <button
            onClick={nextChapter}
            disabled={activeChapterIndex === activeBook.chapters.length - 1}
            className={`px-5 py-3 rounded-2xl font-semibold text-xs flex items-center gap-2 text-white bg-slate-900 dark:bg-teal-600 hover:bg-teal-600 dark:hover:bg-teal-500 transition-all cursor-pointer shadow-xs ${
              activeChapterIndex === activeBook.chapters.length - 1
                ? "opacity-30 cursor-not-allowed"
                : ""
            }`}
          >
            Next Chapter <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </main>
    </div>
  );
};
