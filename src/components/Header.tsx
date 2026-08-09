import React, { useState, useRef, useEffect } from "react";
import { 
  BookOpen, 
  Search, 
  Plus, 
  Sparkles, 
  Bookmark, 
  Flame, 
  X,
  SlidersHorizontal,
  ChevronRight
} from "lucide-react";
import { useReader } from "../context/ReaderContext";
import { BookCategory } from "../types";

const CATEGORIES: BookCategory[] = [
  "All",
  "Money & Wealth",
  "Habits",
  "Psychology",
  "Business",
  "Philosophy",
  "Biographies",
  "Science",
];

export const Header: React.FC = () => {
  const {
    books,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    openBookInReader,
    setSummarizeModalOpen,
    setHighlightsDrawerOpen,
    highlights,
    readingStats,
    currentView,
    closeReader,
  } = useReader();

  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? books.filter(
        (b) =>
          b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
          b.category.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Navbar Row */}
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3 cursor-pointer select-none" onClick={closeReader}>
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs hover:scale-105 transition-transform">
              <BookOpen className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-xl font-bold tracking-tight text-slate-900">
                  OceanDigest
                </span>
                <span className="text-[10px] font-semibold tracking-wider uppercase bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded-md border border-teal-200">
                  Pro
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Ultra-Condensed Masterworks
              </p>
            </div>
          </div>

          {/* Search Bar with Live Auto-complete */}
          <div className="flex-1 max-w-xl relative" ref={searchRef}>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                placeholder="Search 100+ masterworks, authors, or key topics..."
                className="w-full pl-10 pr-10 py-2 text-sm bg-slate-50 hover:bg-slate-100/80 focus:bg-white text-slate-900 placeholder:text-slate-400 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Instant Search Dropdown */}
            {isSearchFocused && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
                {searchResults.length > 0 ? (
                  <div className="p-2 divide-y divide-slate-100">
                    <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Masterwork Catalog Results ({searchResults.length})
                    </div>
                    {searchResults.map((book) => (
                      <div
                        key={book.id}
                        onClick={() => {
                          openBookInReader(book.id);
                          setIsSearchFocused(false);
                          setSearchQuery("");
                        }}
                        className="p-2.5 flex items-center justify-between hover:bg-teal-50/60 rounded-xl cursor-pointer transition-colors group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-8 h-10 rounded-xs shadow-xs flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold"
                            style={{ backgroundColor: book.coverColor }}
                          >
                            {book.title.slice(0, 2).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-slate-900 group-hover:text-teal-700 truncate">
                              {book.title}
                            </p>
                            <p className="text-xs text-slate-500 truncate">
                              {book.author} • {book.category}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-teal-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          Read Digest <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-6 text-center">
                    <p className="text-sm text-slate-600 mb-3">
                      No direct catalog match for "{searchQuery}"
                    </p>
                    <button
                      onClick={() => {
                        setIsSearchFocused(false);
                        setSummarizeModalOpen(true);
                      }}
                      className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-xs transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Summarize "{searchQuery}" with AI Engine
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Action Tools & Modals */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Highlights Drawer Button */}
            <button
              onClick={() => setHighlightsDrawerOpen(true)}
              className="relative p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5 text-xs font-medium"
              title="Saved Highlights"
            >
              <Bookmark className="w-4 h-4 text-slate-600" />
              <span className="hidden md:inline">Highlights</span>
              {highlights.length > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-teal-100 text-teal-800 text-[10px] font-bold">
                  {highlights.length}
                </span>
              )}
            </button>

            {/* Streak Badge */}
            <div
              className="hidden lg:flex items-center gap-1 px-2.5 py-1 bg-amber-50 border border-amber-200/60 text-amber-700 rounded-full text-xs font-semibold"
              title="Daily Reading Streak"
            >
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>{readingStats.currentStreakDays}d streak</span>
            </div>

            {/* Summarize Any Book Button */}
            <button
              onClick={() => setSummarizeModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Summarize Any Book</span>
              <span className="sm:hidden">Summarize</span>
            </button>
          </div>
        </div>

        {/* Category Filters Row (Visible when in catalog view) */}
        {currentView === "catalog" && (
          <div className="flex items-center gap-2 py-3 overflow-x-auto no-scrollbar border-t border-slate-100">
            <div className="text-slate-400 flex items-center gap-1 text-xs font-medium mr-1 flex-shrink-0">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Categories:</span>
            </div>
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-slate-900 text-white shadow-xs font-semibold"
                      : "bg-slate-100/80 hover:bg-slate-200/80 text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};
