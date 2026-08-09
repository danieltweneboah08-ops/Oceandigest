import React from "react";
import { Clock, Star, Heart, ArrowRight, Zap, Sparkles, BookOpen } from "lucide-react";
import { Book } from "../types";
import { useReader } from "../context/ReaderContext";

interface BookCardProps {
  book: Book;
}

export const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const { openBookInReader, toggleFavorite } = useReader();

  return (
    <div className="group relative bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden">
      {/* Top Banner Accent */}
      <div 
        className="h-2 w-full transition-opacity group-hover:opacity-90"
        style={{ backgroundColor: book.coverColor }}
      />

      <div className="p-5 flex-1 flex flex-col justify-between">
        {/* Header Badges & Favorite Heart */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700 tracking-wide">
              {book.category}
            </span>

            <div className="flex items-center gap-2">
              {book.isCustom && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-teal-50 text-teal-700 border border-teal-200">
                  <Sparkles className="w-3 h-3 text-teal-600" /> AI Digest
                </span>
              )}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(book.id);
                }}
                className={`p-1.5 rounded-full transition-colors ${
                  book.isFavorite
                    ? "text-rose-500 bg-rose-50"
                    : "text-slate-300 hover:text-slate-500 hover:bg-slate-100"
                }`}
                title={book.isFavorite ? "Remove from favorites" : "Add to favorites"}
              >
                <Heart className={`w-4 h-4 ${book.isFavorite ? "fill-rose-500" : ""}`} />
              </button>
            </div>
          </div>

          {/* Book Spine Graphic & Title */}
          <div className="flex gap-4 items-start mb-3">
            {/* Styled Book Spine Cover */}
            <div
              onClick={() => openBookInReader(book.id)}
              className="w-16 h-22 rounded-lg shadow-md flex-shrink-0 flex flex-col justify-between p-2 text-white cursor-pointer relative overflow-hidden group-hover:scale-105 transition-transform"
              style={{
                background: `linear-gradient(135deg, ${book.coverColor} 0%, #1E293B 100%)`,
              }}
            >
              <div className="text-[9px] font-mono tracking-widest opacity-80 uppercase">
                {book.category.slice(0, 3)}
              </div>
              <div className="font-serif font-bold text-[11px] leading-tight line-clamp-3">
                {book.title}
              </div>
              <div className="text-[8px] opacity-75 truncate">{book.author}</div>
            </div>

            {/* Title & Author Info */}
            <div className="flex-1 min-w-0">
              <h3 
                onClick={() => openBookInReader(book.id)}
                className="font-serif text-base font-bold text-slate-900 group-hover:text-teal-700 transition-colors line-clamp-2 cursor-pointer leading-snug"
              >
                {book.title}
              </h3>
              <p className="text-xs font-medium text-slate-500 mt-0.5 truncate">
                {book.author}
              </p>

              {/* Stats row */}
              <div className="flex items-center gap-3 mt-2 text-[11px] font-medium text-slate-500">
                <span className="flex items-center gap-1 text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {book.readTimeMinutes} min
                </span>
                <span className="flex items-center gap-1 text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded-md font-semibold">
                  <Zap className="w-3 h-3 text-teal-600 fill-teal-600" />
                  {book.compressionRatio}
                </span>
                <span className="flex items-center gap-0.5 text-amber-600 font-semibold ml-auto">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {book.rating}
                </span>
              </div>
            </div>
          </div>

          {/* One Sentence Summary */}
          <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 my-2.5 bg-slate-50/80 p-2.5 rounded-xl border border-slate-100">
            "{book.oneSentenceSummary}"
          </p>
        </div>

        {/* Footer Actions & Read Button */}
        <div className="pt-2 border-t border-slate-100">
          {/* Progress bar if read */}
          {book.readingProgress !== undefined && book.readingProgress > 0 && (
            <div className="mb-2">
              <div className="flex justify-between text-[10px] text-slate-500 font-medium mb-1">
                <span>Reading Progress</span>
                <span className="font-bold text-teal-700">{book.readingProgress}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-teal-600 h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${book.readingProgress}%` }}
                />
              </div>
            </div>
          )}

          <button
            onClick={() => openBookInReader(book.id)}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-teal-600 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-xs group-hover:shadow-md transition-all cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Digest</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
