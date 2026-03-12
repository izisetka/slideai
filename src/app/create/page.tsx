"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/layout/Header";
import { templates } from "@/lib/templates";
import { TemplateName } from "@/types/slides";

export default function CreatePage() {
  const router = useRouter();
  const [topic, setTopic] = useState("");
  const [template, setTemplate] = useState<TemplateName>("corporate");
  const [slideCount, setSlideCount] = useState(10);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");

  async function handleGenerate() {
    if (!topic.trim()) {
      setError("Пожалуйста, введите тему презентации");
      return;
    }

    setError("");
    setIsGenerating(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic: topic.trim(), template, slideCount }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Ошибка генерации");
      }

      const data = await res.json();
      // Store in sessionStorage for preview page
      sessionStorage.setItem(`presentation_${data.id}`, JSON.stringify(data.presentation));
      router.push(`/preview/${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Произошла ошибка");
      setIsGenerating(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl font-bold text-dark mb-3">Создать презентацию</h1>
            <p className="text-lg text-gray-600">
              Опишите тему, выберите шаблон и количество слайдов
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sm:p-8 mb-8"
          >
            {/* Topic Input */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-dark mb-3">
                Тема презентации
              </label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Например: Маркетинговая стратегия для стартапа в сфере EdTech на 2025 год"
                className="w-full h-32 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-primary focus:ring-0 outline-none transition-colors resize-none text-dark placeholder:text-gray-400"
                disabled={isGenerating}
              />
            </div>

            {/* Template Selector */}
            <div className="mb-8">
              <label className="block text-sm font-semibold text-dark mb-3">
                Шаблон оформления
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {templates.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setTemplate(t.name)}
                    disabled={isGenerating}
                    className={`relative rounded-xl overflow-hidden border-2 transition-all ${
                      template === t.name
                        ? "border-primary shadow-lg shadow-primary/20 scale-[1.02]"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    {/* Template preview */}
                    <div className={`slide-aspect bg-gradient-to-br ${t.preview.bg} p-3 flex flex-col justify-end`}>
                      <div className={`w-6 h-0.5 ${t.preview.accent} rounded mb-1.5`} />
                      <div className={`w-full h-1.5 ${t.preview.accent} rounded-sm opacity-80 mb-1`} />
                      <div className={`w-3/4 h-1 ${t.preview.accent} rounded-sm opacity-50`} />
                    </div>
                    <div className="p-2.5 bg-white">
                      <p className="text-xs font-semibold text-dark">{t.label}</p>
                      <p className="text-[10px] text-gray-500 leading-tight mt-0.5">{t.description}</p>
                    </div>
                    {template === t.name && (
                      <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Slide Count Slider */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm font-semibold text-dark">
                  Количество слайдов
                </label>
                <span className="text-2xl font-bold text-primary">{slideCount}</span>
              </div>
              <input
                type="range"
                min={6}
                max={15}
                value={slideCount}
                onChange={(e) => setSlideCount(Number(e.target.value))}
                disabled={isGenerating}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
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
                  className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating || !topic.trim()}
              className="w-full py-4 bg-primary text-white text-lg font-semibold rounded-xl hover:bg-primary-600 transition-all shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none"
            >
              {isGenerating ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Генерируем презентацию...
                </span>
              ) : (
                "Сгенерировать презентацию"
              )}
            </button>
          </motion.div>

          {/* Hints */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center"
          >
            <p className="text-sm text-gray-500">
              Совет: чем подробнее описана тема, тем лучше результат.
              <br />
              Попробуйте указать целевую аудиторию, контекст и ключевые моменты.
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
