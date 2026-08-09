import React from "react";
import { ReaderProvider, useReader } from "./context/ReaderContext";
import { Header } from "./components/Header";
import { BookGrid } from "./components/BookGrid";
import { ImmersiveReader } from "./components/ImmersiveReader";
import { ReaderSettingsModal } from "./components/ReaderSettingsModal";
import { SummarizeModal } from "./components/SummarizeModal";
import { HighlightsDrawer } from "./components/HighlightsDrawer";

function MainContent() {
  const { currentView } = useReader();

  if (currentView === "reader") {
    return <ImmersiveReader />;
  }

  return (
    <div className="min-h-screen bg-slate-50/60 text-slate-900 font-sans selection:bg-teal-500/20 selection:text-teal-900">
      <Header />
      <main>
        <BookGrid />
      </main>
      <footer className="mt-20 py-10 border-t border-slate-200/80 bg-white text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 font-serif font-bold text-slate-900 text-sm">
            <span>OceanDigest</span>
            <span className="text-[10px] font-sans font-semibold bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-200">
              100-Book Platform
            </span>
          </div>
          <p>
            Curated high-retention book condensation engine • Authentic excerpts & mental models
          </p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>100% Privacy</span>
            <span>•</span>
            <span>Local State Persistence</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ReaderProvider>
      <MainContent />
      <ReaderSettingsModal />
      <SummarizeModal />
      <HighlightsDrawer />
    </ReaderProvider>
  );
}
