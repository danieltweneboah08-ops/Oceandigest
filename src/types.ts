export type BookCategory = 
  | "All"
  | "Money & Wealth"
  | "Habits"
  | "Psychology"
  | "Business"
  | "Philosophy"
  | "Biographies"
  | "Science";

export interface Chapter {
  chapterNumber: number;
  title: string;
  verbatimQuote: string;
  mentalModel: string;
  text: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: Exclude<BookCategory, "All">;
  readTimeMinutes: number;
  compressionRatio: string;
  rating: number;
  coverColor: string;
  oneSentenceSummary: string;
  keyTakeaways: string[];
  verbatimQuotes: string[];
  chapters: Chapter[];
  isCustom?: boolean;
  isFavorite?: boolean;
  readingProgress?: number; // 0 to 100
  lastReadTimestamp?: number;
  featured?: boolean;
}

export type ReaderTheme = "light" | "sepia" | "dark";
export type FontFamily = "serif" | "sans" | "mono";

export interface ReaderSettings {
  theme: ReaderTheme;
  fontSize: number; // 14 to 28px
  lineHeight: number; // 1.5, 1.75, 2.0
  fontFamily: FontFamily;
  audioSpeechRate: number; // 0.8 to 1.5
}

export interface Highlight {
  id: string;
  bookId: string;
  bookTitle: string;
  chapterTitle: string;
  text: string;
  createdAt: number;
  color?: string;
}

export interface ReadingStat {
  totalBooksRead: number;
  totalMinutesSpent: number;
  highlightsSaved: number;
  currentStreakDays: number;
}
