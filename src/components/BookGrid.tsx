import React, { useState } from "react";
import { useReader } from "../context/ReaderContext";
import { BookCard } from "./BookCard";
import { 
  Sparkles, 
  BookOpen, 
  ArrowUpDown, 
  Flame, 
  Zap, 
  Layers, 
  CheckCircle2,
  Heart
} from "lucide-react";

type SortOption = "featured" | "rating" | "readTime" | "title";

export const BookGrid: React.FC = () => {
  const {
    books,
    selectedCategory,
    searchQuery,
    setSummarizeModalOpen,
    openBookInReader
  } = useReader();

  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [activeTab, setActiveTab] = useState<"all" | "favorites" | "custom">("all");

  // Filter books by category, tab, and search query
  const filteredBooks = books.filter((book) => {
    // Category check
    if (selectedCategory !== "All" && book.category !== selectedCategory) {
      return false;
    }

    // Tab check
    if (activeTab === "favorites" && !book.isFavorite) return false;
    if (activeTab === "custom" && !book.isCustom) return false;

    // Search query check
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = book.title.toLowerCase().includes(q);
      const matchAuthor = book.author.toLowerCase().includes(q);
      const matchCat = book.category.toLowerCase().includes(q);
      const matchTakeaway = book.keyTakeaways.some((t) => t.toLowerCase().includes(q));
      return matchTitle || matchAuthor || matchCat || matchTakeaway;
    }

    return true;
  });

  // Sort books
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    if (sortBy === "rating") return b.rating - a.rating;
    if (sortBy === "readTime") return a.readTimeMinutes - b.readTimeMinutes;
    if (sortBy === "title") return a.title.localeCompare(b.title);
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  const featuredBooks = books.filter((b) => b.featured).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero Welcome Banner */}
      {!searchQuery && selectedCategory === "All" && activeTab === "all" && (
        <div className="relative rounded-3xl bg-slate-900 text-white p-6 sm:p-10 overflow-hidden shadow-xl border border-slate-800">
          {/* Subtle Background Glow */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute right-10 top-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-500/20 text-teal-300 text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100 Iconic Global Bestsellers • 93% Compressed</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Read the World's Greatest Books in 18 Minutes.
            </h1>

            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Zero fluff. OceanDigest distills massive bestsellers into deeply detailed, high-retention chapter digests with authentic verbatim quotes and actionable mental models.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-teal-400" /> 100% Verbatim Excerpts
              </span>
              <span className="flex items-center gap-1.5 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-teal-400" /> Deep 15-to-20 Min Chapters
              </span>
              <span className="flex items-center gap-1.5 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-teal-400" /> Custom AI Summarizer
              </span>
            </div>
          </div>

          {/* Quick Spotlight Callout */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                  Featured Masterwork
                </p>
                <p className="text-sm font-bold text-white">Atomic Habits by James Clear</p>
              </div>
            </div>
            <button
              onClick={() => openBookInReader("book-1")}
              className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-semibold text-xs transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
            >
              <BookOpen className="w-4 h-4" /> Start Reading Digest
            </button>
          </div>
        </div>
      )}

      {/* Catalog Controls Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        {/* Left Tabs */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              activeTab === "all"
                ? "bg-slate-900 text-white shadow-xs"
                : "bg-slate-100 hover:bg-slate-200 text-slate-600"
            }`}
          >
            All 100 Books
          </button>
          <button
            onClick={() => setActiveTab("favorites")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "favorites"
                ? "bg-slate-900 text-white shadow-xs"
                : "bg-slate-100 hover:bg-slate-200 text-slate-600"
            }`}
          >
            <Heart className="w-3.5 h-3.5 fill-current" /> Favorites
          </button>
          <button
            onClick={() => setActiveTab("custom")}
            className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "custom"
                ? "bg-slate-900 text-white shadow-xs"
                : "bg-slate-100 hover:bg-slate-200 text-slate-600"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-teal-600" /> Custom AI Summaries
          </button>
        </div>

        {/* Right Sort Controls */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <span className="text-xs text-slate-500 font-medium">
            Showing <strong className="text-slate-900">{sortedBooks.length}</strong> masterworks
          </span>

          <div className="flex items-center gap-1.5 text-xs bg-white border border-slate-200 rounded-xl px-3 py-1.5 shadow-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent font-medium text-slate-700 focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="rating">Highest Rated</option>
              <option value="readTime">Shortest Read</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Book Grid */}
      {sortedBooks.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-16 text-center bg-white rounded-3xl border border-slate-200 p-8 shadow-xs max-w-xl mx-auto">
          <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-7 h-7" />
          </div>
          <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
            No books found matching your filter
          </h3>
          <p className="text-sm text-slate-500 mb-6">
            We couldn't find a catalog match for "{searchQuery || selectedCategory}". You can immediately summarize any book using our AI Engine.
          </p>
          <button
            onClick={() => setSummarizeModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs shadow-md transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> Summarize Any Book Now
          </button>
        </div>
      )}
    </div>
  );
};
