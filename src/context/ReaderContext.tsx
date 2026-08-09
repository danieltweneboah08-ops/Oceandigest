import React, { createContext, useContext, useState, useEffect } from "react";
import { Book, BookCategory, Highlight, ReaderSettings, ReadingStat } from "../types";
import { getInitialMasterCatalog } from "../data/booksData";

interface ReaderContextType {
  books: Book[];
  activeBook: Book | null;
  activeChapterIndex: number;
  currentView: "catalog" | "reader" | "highlights";
  searchQuery: string;
  selectedCategory: BookCategory;
  readerSettings: ReaderSettings;
  highlights: Highlight[];
  readingStats: ReadingStat;
  isSummarizeModalOpen: boolean;
  isSettingsModalOpen: boolean;
  isHighlightsDrawerOpen: boolean;
  openBookInReader: (bookId: string, chapterIndex?: number) => void;
  closeReader: () => void;
  nextChapter: () => void;
  prevChapter: () => void;
  setChapterIndex: (index: number) => void;
  toggleFavorite: (bookId: string) => void;
  updateReadingProgress: (bookId: string, progressPercentage: number) => void;
  addHighlight: (bookId: string, chapterTitle: string, text: string) => void;
  removeHighlight: (highlightId: string) => void;
  updateReaderSettings: (newSettings: Partial<ReaderSettings>) => void;
  addCustomBook: (book: Book) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: BookCategory) => void;
  setSummarizeModalOpen: (open: boolean) => void;
  setSettingsModalOpen: (open: boolean) => void;
  setHighlightsDrawerOpen: (open: boolean) => void;
}

const defaultSettings: ReaderSettings = {
  theme: "light",
  fontSize: 18,
  lineHeight: 1.75,
  fontFamily: "serif",
  audioSpeechRate: 1.0,
};

const ReaderContext = createContext<ReaderContextType | undefined>(undefined);

export const ReaderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>(() => {
    try {
      const savedCustom = localStorage.getItem("oceandigest_custom_books");
      const savedFavorites = localStorage.getItem("oceandigest_favorites");
      const savedProgress = localStorage.getItem("oceandigest_progress");

      const catalog = getInitialMasterCatalog();
      const customList: Book[] = savedCustom ? JSON.parse(savedCustom) : [];
      const favoriteIds: string[] = savedFavorites ? JSON.parse(savedFavorites) : [];
      const progressMap: Record<string, number> = savedProgress ? JSON.parse(savedProgress) : {};

      const mergedCatalog = [...customList, ...catalog].map((b) => ({
        ...b,
        isFavorite: favoriteIds.includes(b.id),
        readingProgress: progressMap[b.id] || 0,
      }));

      return mergedCatalog;
    } catch (e) {
      console.error("Failed loading saved state:", e);
      return getInitialMasterCatalog();
    }
  });

  const [activeBook, setActiveBook] = useState<Book | null>(null);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [currentView, setCurrentView] = useState<"catalog" | "reader" | "highlights">("catalog");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<BookCategory>("All");

  const [readerSettings, setReaderSettings] = useState<ReaderSettings>(() => {
    try {
      const saved = localStorage.getItem("oceandigest_settings");
      return saved ? JSON.parse(saved) : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  const [highlights, setHighlights] = useState<Highlight[]>(() => {
    try {
      const saved = localStorage.getItem("oceandigest_highlights");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [readingStats, setReadingStats] = useState<ReadingStat>(() => {
    try {
      const saved = localStorage.getItem("oceandigest_stats");
      return saved
        ? JSON.parse(saved)
        : { totalBooksRead: 3, totalMinutesSpent: 142, highlightsSaved: 12, currentStreakDays: 5 };
    } catch {
      return { totalBooksRead: 3, totalMinutesSpent: 142, highlightsSaved: 12, currentStreakDays: 5 };
    }
  });

  const [isSummarizeModalOpen, setSummarizeModalOpen] = useState(false);
  const [isSettingsModalOpen, setSettingsModalOpen] = useState(false);
  const [isHighlightsDrawerOpen, setHighlightsDrawerOpen] = useState(false);

  // Persistence helpers
  useEffect(() => {
    try {
      localStorage.setItem("oceandigest_settings", JSON.stringify(readerSettings));
    } catch (e) {
      console.error(e);
    }
  }, [readerSettings]);

  useEffect(() => {
    try {
      localStorage.setItem("oceandigest_highlights", JSON.stringify(highlights));
    } catch (e) {
      console.error(e);
    }
  }, [highlights]);

  useEffect(() => {
    try {
      const customOnly = books.filter((b) => b.isCustom);
      localStorage.setItem("oceandigest_custom_books", JSON.stringify(customOnly));

      const favs = books.filter((b) => b.isFavorite).map((b) => b.id);
      localStorage.setItem("oceandigest_favorites", JSON.stringify(favs));

      const progMap: Record<string, number> = {};
      books.forEach((b) => {
        if (b.readingProgress) progMap[b.id] = b.readingProgress;
      });
      localStorage.setItem("oceandigest_progress", JSON.stringify(progMap));
    } catch (e) {
      console.error(e);
    }
  }, [books]);

  const openBookInReader = (bookId: string, chapterIndex: number = 0) => {
    const target = books.find((b) => b.id === bookId);
    if (target) {
      setActiveBook(target);
      setActiveChapterIndex(chapterIndex);
      setCurrentView("reader");
      // Scroll window to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const closeReader = () => {
    setActiveBook(null);
    setCurrentView("catalog");
  };

  const nextChapter = () => {
    if (activeBook && activeChapterIndex < activeBook.chapters.length - 1) {
      setActiveChapterIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevChapter = () => {
    if (activeBook && activeChapterIndex > 0) {
      setActiveChapterIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const setChapterIndex = (index: number) => {
    if (activeBook && index >= 0 && index < activeBook.chapters.length) {
      setActiveChapterIndex(index);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const toggleFavorite = (bookId: string) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, isFavorite: !b.isFavorite } : b))
    );
  };

  const updateReadingProgress = (bookId: string, progressPercentage: number) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === bookId
          ? {
              ...b,
              readingProgress: Math.max(b.readingProgress || 0, Math.round(progressPercentage)),
              lastReadTimestamp: Date.now(),
            }
          : b
      )
    );
  };

  const addHighlight = (bookId: string, chapterTitle: string, text: string) => {
    const targetBook = books.find((b) => b.id === bookId);
    if (!targetBook || !text.trim()) return;

    const newHighlight: Highlight = {
      id: `hl-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      bookId,
      bookTitle: targetBook.title,
      chapterTitle,
      text: text.trim(),
      createdAt: Date.now(),
    };

    setHighlights((prev) => [newHighlight, ...prev]);
    setReadingStats((prev) => ({
      ...prev,
      highlightsSaved: prev.highlightsSaved + 1,
    }));
  };

  const removeHighlight = (highlightId: string) => {
    setHighlights((prev) => prev.filter((h) => h.id !== highlightId));
  };

  const updateReaderSettings = (newSettings: Partial<ReaderSettings>) => {
    setReaderSettings((prev) => ({ ...prev, ...newSettings }));
  };

  const addCustomBook = (newBook: Book) => {
    setBooks((prev) => [newBook, ...prev]);
    openBookInReader(newBook.id);
  };

  return (
    <ReaderContext.Provider
      value={{
        books,
        activeBook,
        activeChapterIndex,
        currentView,
        searchQuery,
        selectedCategory,
        readerSettings,
        highlights,
        readingStats,
        isSummarizeModalOpen,
        isSettingsModalOpen,
        isHighlightsDrawerOpen,
        openBookInReader,
        closeReader,
        nextChapter,
        prevChapter,
        setChapterIndex,
        toggleFavorite,
        updateReadingProgress,
        addHighlight,
        removeHighlight,
        updateReaderSettings,
        addCustomBook,
        setSearchQuery,
        setSelectedCategory,
        setSummarizeModalOpen,
        setSettingsModalOpen,
        setHighlightsDrawerOpen,
      }}
    >
      {children}
    </ReaderContext.Provider>
  );
};

export const useReader = () => {
  const context = useContext(ReaderContext);
  if (!context) {
    throw new Error("useReader must be used within a ReaderProvider");
  }
  return context;
};
