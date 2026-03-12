"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, AlertCircle, Lightbulb, Check } from "lucide-react";
import Header from "@/components/layout/Header";
import { templates } from "@/lib/templates";
import { TemplateName } from "@/types/slides";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { MagicCard } from "@/components/magicui/magic-card";
import { BorderBeam } from "@/components/magicui/border-beam";

const generationSteps = [
  "Анализируем тему...",
  "Создаём структуру...",
  "Генерируем контент...",
  "Оформляем слайды...",
  "Финальная проверка...",
];

export default function CreatePage() {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [template, setTemplate] = useState<TemplateName>("corporate");
  const [slideCount, setSlideCount] = useState(10);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [generationStep, setGenerationStep] = useState(0);
  const [progress, setProgress] = useState(0);

  async function handleGenerate() {
    if (!topic.trim()) {
      setError("Пожалуйста, введите тему презентации");
      return;
    }

    setError("");
    setIsGenerating(true);
    setGenerationStep(0);
    setProgress(0);

    // Simulate progress steps
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 2;
      });
      setGenerationStep((prev) => {
        if (prev >= generationSteps.length - 1) return prev;
        return Math.min(prev + 1, generationSteps.length - 1);
      });
    }, 1500);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim(), template, slideCount }),
      });

      clearInterval(progressInterval);

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Ошибка генерации");
      }

      setProgress(100);
      setGenerationStep(generationSteps.length - 1);

      const data = await res.json();
      sessionStorage.setItem(`presentation_${data.id}`, JSON.stringify(data.presentation));

      setTimeout(() => {
        router.push(`/preview/${data.id}`);
      }, 500);
    } catch (err) {
      clearInterval(progressInterval);
      setError(err instanceof Error ? err.message : "Произошла ошибка");
      setIsGenerating(false);
      setProgress(0);
      setGenerationStep(0);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Header />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-foreground mb-3">Создать презентацию</h1>
            <p className="text-lg text-muted-foreground">
              Опишите тему, выберите шаблон и количество слайдов
            </p>
          </motion.div>

          {/* Generation Loading State */}
          <AnimatePresence mode="wait">
            {isGenerating ? (
              <motion.div
                key="generating"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
              >
                <Card className="border-border/50 shadow-lg overflow-hidden">
                  <div className="relative">
                    <BorderBeam size={200} duration={8} colorFrom="#2563EB" colorTo="#7C3AED" />
                    <CardContent className="p-8 sm:p-12">
                      <div className="text-center mb-8">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#7C3AED] flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#2563EB]/20">
                          <Sparkles className="w-8 h-8 text-white animate-pulse" />
                        </div>
                        <h2 className="text-2xl font-bold text-foreground mb-2">Генерируем презентацию</h2>
                        <p className="text-muted-foreground">{generationSteps[generationStep]}</p>
                      </div>

                      <Progress value={progress} className="h-2 mb-6" />

                      <div className="space-y-3 mb-8">
                        {generationSteps.map((step, i) => (
                          <div
                            key={i}
                            className={`flex items-center gap-3 text-sm transition-all duration-300 ${
                              i <= generationStep ? "text-foreground" : "text-muted-foreground/50"
                            }`}
                          >
                            {i < generationStep ? (
                              <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                            ) : i === generationStep ? (
                              <div className="w-5 h-5 rounded-full bg-[#2563EB] flex items-center justify-center flex-shrink-0 animate-pulse">
                                <div className="w-2 h-2 rounded-full bg-white" />
                              </div>
                            ) : (
                              <div className="w-5 h-5 rounded-full bg-muted flex-shrink-0" />
                            )}
                            {step}
                          </div>
                        ))}
                      </div>

                      {/* Skeleton preview */}
                      <div className="space-y-3">
                        <div className="flex gap-3">
                          <Skeleton className="h-20 w-32 rounded-lg" />
                          <Skeleton className="h-20 w-32 rounded-lg" />
                          <Skeleton className="h-20 w-32 rounded-lg hidden sm:block" />
                          <Skeleton className="h-20 w-32 rounded-lg hidden md:block" />
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="border-border/50 shadow-sm mb-8">
                  <CardContent className="p-6 sm:p-8">
                    {/* Topic Input */}
                    <div className="mb-8">
                      <label className="block text-sm font-semibold text-foreground mb-3">
                        Тема презентации
                      </label>
                      <Textarea
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        placeholder="Например: Маркетинговая стратегия для стартапа в сфере EdTech на 2025 год"
                        className="h-32 resize-none rounded-xl border-2 focus-visible:ring-[#2563EB] text-base"
                        disabled={isGenerating}
                      />
                    </div>

                    {/* Template Selector */}
                    <div className="mb-8">
                      <label className="block text-sm font-semibold text-foreground mb-3">
                        Шаблон оформления
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {templates.map((t) => (
                          <MagicCard
                            key={t.name}
                            gradientColor={t.name === "creative" ? "#F97316" : t.name === "modern" ? "#7C3AED" : "#2563EB"}
                            gradientOpacity={0.12}
                            className={`cursor-pointer transition-all duration-200 ${
                              template === t.name
                                ? "ring-2 ring-[#2563EB] shadow-lg shadow-[#2563EB]/15 scale-[1.02]"
                                : "hover:shadow-md"
                            }`}
                            onClick={() => setTemplate(t.name)}
                          >
                            {/* Template preview */}
                            <div className={`slide-aspect bg-gradient-to-br ${t.preview.bg} p-3 flex flex-col justify-end`}>
                              <div className={`w-6 h-0.5 ${t.preview.accent} rounded mb-1.5`} />
                              <div className={`w-full h-1.5 ${t.preview.accent} rounded-sm opacity-80 mb-1`} />
                              <div className={`w-3/4 h-1 ${t.preview.accent} rounded-sm opacity-50`} />
                            </div>
                            <div className="p-2.5 bg-white rounded-b-xl">
                              <p className="text-xs font-semibold text-foreground">{t.label}</p>
                              <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">{t.description}</p>
                            </div>
                            {template === t.name && (
                              <div className="absolute top-2 right-2 w-5 h-5 bg-[#2563EB] rounded-full flex items-center justify-center shadow-md">
                                <Check className="w-3 h-3 text-white" />
                              </div>
                            )}
                          </MagicCard>
                        ))}
                      </div>
                    </div>

                    {/* Slide Count Slider */}
                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-4">
                        <label className="text-sm font-semibold text-foreground">
                          Количество слайдов
                        </label>
                        <span className="text-2xl font-bold text-[#2563EB]">{slideCount}</span>
                      </div>
                      <Slider
                        min={6}
                        max={15}
                        step={1}
                        value={[slideCount]}
                        onValueChange={(value) => setSlideCount(value[0])}
                        disabled={isGenerating}
                        className="py-2"
                      />
                      <div className="flex justify-between text-xs text-muted-foreground mt-2">
                        <span>6</span>
                        <span>10</span>
                        <span>15</span>
                      </div>
                    </div>

                    {/* Error */}
                    <AnimatePresence>
                      {error && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-center gap-2"
                        >
                          <AlertCircle className="w-4 h-4 flex-shrink-0" />
                          {error}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Generate Button */}
                    <ShimmerButton
                      onClick={handleGenerate}
                      disabled={isGenerating || !topic.trim()}
                      background="linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)"
                      shimmerColor="#ffffff"
                      className="w-full text-lg font-semibold py-4 shadow-lg shadow-[#2563EB]/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Сгенерировать презентацию
                    </ShimmerButton>
                  </CardContent>
                </Card>

                {/* Hints */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="inline-flex items-start gap-2 text-sm text-muted-foreground bg-white rounded-xl px-5 py-3 border border-border/50">
                    <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5 text-yellow-500" />
                    <p className="text-left">
                      Совет: чем подробнее описана тема, тем лучше результат.
                      Попробуйте указать целевую аудиторию, контекст и ключевые моменты.
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
