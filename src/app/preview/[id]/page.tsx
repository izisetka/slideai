"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import SlideRenderer from "@/components/slides/SlideRenderer";
import { Presentation } from "@/types/slides";

export default function PreviewPage() {
  const params = useParams();
  const id = params.id as string;
  const [presentation, setPresentation] = useState<Presentation | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    // Fetch from generate response stored in sessionStorage
    const stored = sessionStorage.getItem(`presentation_${id}`);
    if (stored) {
      setPresentation(JSON.parse(stored));
      setLoading(false);
      return;
    }

    // If not in sessionStorage, try to regenerate (for direct URL access)
    setError("Презентация не найдена. Создайте новую.");
    setLoading(false);
  }, [id]);

  const goNext = useCallback(() => {
    if (presentation && currentSlide < presentation.slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  }, [presentation, currentSlide]);

  const goPrev = useCallback(() => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  }, [currentSlide]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrev]);

  async function handleExportPptx() {
    setExporting(true);
    try {
      const res = await fetch(`/api/export/pptx?id=${id}`);
      if (!res.ok) throw new Error("Ошибка экспорта");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${presentation?.title || "presentation"}.pptx`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      alert("Ошибка при экспорте. Попробуйте ещё раз.");
    } finally {
      setExporting(false);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <svg className="w-10 h-10 animate-spin text-primary mx-auto mb-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-gray-600">Загрузка презентации...</p>
        </div>
      </div>
    );
  }

  if (error || !presentation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">{error || "Презентация не найдена"}</p>
          <Link href="/create" className="px-6 py-3 bg-primary text-white rounded-xl font-medium">
            Создать новую
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col lg:flex-row">
      {/* Thumbnails sidebar */}
      <aside className="lg:w-64 xl:w-72 bg-gray-950 p-4 overflow-y-auto order-2 lg:order-1">
        <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
          {presentation.slides.map((slide, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                i === currentSlide
                  ? "border-primary shadow-lg shadow-primary/30"
                  : "border-transparent hover:border-gray-700"
              }`}
            >
              <div className="w-40 lg:w-full">
                <div className="text-[0.25rem]">
                  <SlideRenderer slide={slide} template={presentation.template} />
                </div>
              </div>
              <div className="bg-gray-900 px-2 py-1">
                <p className="text-[10px] text-gray-400 truncate">
                  {i + 1}. {slide.type === "title" ? slide.heading : slide.type === "content" ? slide.heading : slide.type === "two-column" ? slide.heading : slide.type === "quote" ? "Цитата" : slide.type === "image-placeholder" ? slide.heading : slide.heading}
                </p>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main slide area */}
      <main className="flex-1 flex flex-col order-1 lg:order-2">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-gray-950">
          <div className="flex items-center gap-4">
            <Link href="/create" className="text-gray-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <h1 className="text-white font-semibold truncate text-sm sm:text-base">
              {presentation.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-gray-400 text-sm hidden sm:inline">
              {currentSlide + 1} / {presentation.slides.length}
            </span>
            <button
              onClick={handleExportPptx}
              disabled={exporting}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-600 transition-colors disabled:opacity-50"
            >
              {exporting ? (
                <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )}
              <span className="hidden sm:inline">Скачать PPTX</span>
            </button>
          </div>
        </div>

        {/* Slide viewer */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-4 sm:py-8 relative">
          <div className="w-full max-w-5xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="shadow-2xl rounded-xl overflow-hidden"
              >
                <SlideRenderer
                  slide={presentation.slides[currentSlide]}
                  template={presentation.template}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={goPrev}
            disabled={currentSlide === 0}
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={goNext}
            disabled={currentSlide === presentation.slides.length - 1}
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
          >
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Bottom slide counter (mobile) */}
        <div className="flex items-center justify-center gap-1.5 py-3 sm:hidden">
          {presentation.slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === currentSlide ? "bg-primary w-6" : "bg-gray-600"
              }`}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
