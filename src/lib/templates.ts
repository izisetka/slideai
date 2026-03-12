import { TemplateConfig } from "@/types/slides";

export const templates: TemplateConfig[] = [
  {
    name: "corporate",
    label: "Корпоративный",
    description: "Строгий деловой стиль с тёмно-синей палитрой",
    colors: {
      background: "#0F172A",
      text: "#E2E8F0",
      heading: "#FFFFFF",
      accent: "#3B82F6",
      secondary: "#1E293B",
    },
    preview: {
      bg: "from-slate-900 to-blue-950",
      accent: "bg-blue-500",
    },
  },
  {
    name: "modern",
    label: "Современный",
    description: "Яркие градиенты и округлые формы",
    colors: {
      background: "#FFFFFF",
      text: "#334155",
      heading: "#0F172A",
      accent: "#7C3AED",
      secondary: "#F8FAFC",
    },
    preview: {
      bg: "from-violet-500 to-purple-600",
      accent: "bg-white",
    },
  },
  {
    name: "minimal",
    label: "Минималистичный",
    description: "Чистый белый фон с акцентным цветом",
    colors: {
      background: "#FFFFFF",
      text: "#475569",
      heading: "#0F172A",
      accent: "#2563EB",
      secondary: "#F1F5F9",
    },
    preview: {
      bg: "from-gray-50 to-white",
      accent: "bg-blue-600",
    },
  },
  {
    name: "creative",
    label: "Креативный",
    description: "Смелые цвета и нестандартные решения",
    colors: {
      background: "#FFF7ED",
      text: "#431407",
      heading: "#9A3412",
      accent: "#F97316",
      secondary: "#FFEDD5",
    },
    preview: {
      bg: "from-orange-400 to-rose-500",
      accent: "bg-yellow-300",
    },
  },
];

export function getTemplate(name: string): TemplateConfig {
  return templates.find((t) => t.name === name) ?? templates[0];
}
