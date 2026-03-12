"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  Download,
  Loader2,
  LayoutGrid,
  List,
  PanelLeftOpen,
} from "lucide-react";
import SlideRenderer from "@/components/slides/SlideRenderer";
import { Presentation } from "@/types/slides";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { BorderBeam } from "@/components/magicui/border-beam";
import { Skeleton } from "@/components/ui/skeleton";

function getSlideLabel(slide: Presentation["slides"][0]) {
  switch (slide.type) {
    case "title": return slide.heading;
    case "content": return slide.heading;
    case "two-column": return slide.heading;
    case "quote": return "Цитата";
    case "image-placeholder": return slide.heading;
    case "closing": return slide.heading;
    default: return "Слайд";
  }
}

export default function PreviewPage() {
  const params = useParams();
  const id = params.id as string;
  const [presentation, setPresentation] = useState<Presentation | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    const stored = sessionStorage.getItem(`presentation_${id}`);
    if (stored) {
      setPresentation(JSON.parse(stored));
      setLoading(false);
      return;
    }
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
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Skeleton className="h-10 w-10 rounded-full mx-auto bg-gray-800" />
          <Skeleton className="h-4 w-48 mx-auto bg-gray-800" />
        </div>
      </div>
    );
  }

  if (error || !presentation) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">{error || "Презентация не найдена"}</p>
          <Link href="/create">
            <Button className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl">
              Создать новую
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const ThumbnailList = ({ onSelect }: { onSelect?: () => void }) => (
    <div className="flex lg:flex-col gap-3 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0">
      {presentation.slides.map((slide, i) => (
        <button
          key={i}
          onClick={() => {
            setCurrentSlide(i);
            onSelect?.();
          }}
          className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all relative ${
            i === currentSlide
              ? "border-[#2563EB] shadow-lg shadow-[#2563EB]/30"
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
              {i + 1}. {getSlideLabel(slide)}
            </p>
          </div>
          {i === currentSlide && <BorderBeam size={60} duration={6} colorFrom="#2563EB" colorTo="#7C3AED" borderWidth={1.5} />}
        </button>
      ))}
    </div>
  );

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gray-900 flex flex-col lg:flex-row">
        {/* Desktop sidebar */}
        <aside className="hidden lg:block lg:w-64 xl:w-72 bg-gray-950 p-4 overflow-y-auto border-r border-gray-800">
          <ThumbnailList />
        </aside>

        {/* Main slide area */}
        <main className="flex-1 flex flex-col">
          {/* Top bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-gray-950 border-b border-gray-800">
            <div className="flex items-center gap-3">
              {/* Mobile sheet trigger */}
              <div className="lg:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-gray-800">
                      <PanelLeftOpen className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="bottom" className="bg-gray-950 border-gray-800 h-[60vh]">
                    <SheetHeader>
                      <SheetTitle className="text-white">Слайды</SheetTitle>
                    </SheetHeader>
                    <div className="mt-4 overflow-y-auto">
                      <ThumbnailList />
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Link href="/create">
                    <Button variant="ghost" size="icon" className="text-gray-400 hover:text-white hover:bg-gray-800">
                      <ArrowLeft className="h-5 w-5" />
                    </Button>
                  </Link>
                </TooltipTrigger>
                <TooltipContent>Назад к редактору</TooltipContent>
              </Tooltip>

              <h1 className="text-white font-semibold truncate text-sm sm:text-base max-w-[200px] sm:max-w-none">
                {presentation.title}
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <Badge variant="secondary" className="bg-gray-800 text-gray-300 border-gray-700 hidden sm:flex">
                {currentSlide + 1} / {presentation.slides.length}
              </Badge>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    onClick={handleExportPptx}
                    disabled={exporting}
                    className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg gap-2"
                    size="sm"
                  >
                    {exporting ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Download className="w-4 h-4" />
                    )}
                    <span className="hidden sm:inline">Скачать PPTX</span>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Экспорт в PowerPoint</TooltipContent>
              </Tooltip>
            </div>
          </div>

          {/* Tabs for view mode */}
          <div className="px-4 sm:px-6 pt-3">
            <Tabs defaultValue="slides" className="w-full">
              <TabsList className="bg-gray-800 border border-gray-700">
                <TabsTrigger value="slides" className="data-[state=active]:bg-gray-700 data-[state=active]:text-white text-gray-400 gap-1.5">
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Слайды
                </TabsTrigger>
                <TabsTrigger value="outline" className="data-[state=active]:bg-gray-700 data-[state=active]:text-white text-gray-400 gap-1.5">
                  <List className="w-3.5 h-3.5" />
                  Содержание
                </TabsTrigger>
              </TabsList>

              <TabsContent value="slides" className="mt-0">
                {/* Slide viewer */}
                <div className="flex-1 flex items-center justify-center px-4 sm:px-8 py-4 sm:py-8 relative min-h-[50vh] lg:min-h-[65vh]">
                  <div className="w-full max-w-5xl relative">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                        className="shadow-2xl rounded-xl overflow-hidden relative"
                      >
                        <SlideRenderer
                          slide={presentation.slides[currentSlide]}
                          template={presentation.template}
                        />
                        <BorderBeam size={200} duration={15} colorFrom="#2563EB" colorTo="#7C3AED" borderWidth={2} />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Navigation arrows */}
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={goPrev}
                        disabled={currentSlide === 0}
                        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Предыдущий (←)</TooltipContent>
                  </Tooltip>

                  <Tooltip>
                    <TooltipTrigger asChild>
                      <button
                        onClick={goNext}
                        disabled={currentSlide === presentation.slides.length - 1}
                        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all disabled:opacity-20 disabled:cursor-not-allowed"
                      >
                        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                      </button>
                    </TooltipTrigger>
                    <TooltipContent>Следующий (→)</TooltipContent>
                  </Tooltip>
                </div>

                {/* Bottom slide counter (mobile) */}
                <div className="flex items-center justify-center gap-1.5 py-3 sm:hidden">
                  {presentation.slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentSlide(i)}
                      className={`h-2 rounded-full transition-all ${
                        i === currentSlide ? "bg-[#2563EB] w-6" : "bg-gray-600 w-2"
                      }`}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="outline">
                <div className="py-6 px-2 max-w-3xl mx-auto">
                  <div className="space-y-3">
                    {presentation.slides.map((slide, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentSlide(i)}
                        className={`w-full text-left p-4 rounded-xl border transition-all ${
                          i === currentSlide
                            ? "bg-gray-800 border-[#2563EB]/50 shadow-md"
                            : "bg-gray-900 border-gray-800 hover:border-gray-700"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className={`text-xs font-mono px-2 py-0.5 rounded ${
                            i === currentSlide ? "bg-[#2563EB] text-white" : "bg-gray-800 text-gray-400"
                          }`}>
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <div>
                            <p className="text-sm font-medium text-white">{getSlideLabel(slide)}</p>
                            <p className="text-xs text-gray-500 capitalize">{slide.type.replace("-", " ")}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </TooltipProvider>
  );
}
