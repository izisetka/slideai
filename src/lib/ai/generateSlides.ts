import Anthropic from "@anthropic-ai/sdk";
import { Presentation, Slide, TemplateName } from "@/types/slides";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompts";
import { v4 as uuidv4 } from "uuid";

function generateMockSlides(topic: string, slideCount: number): Slide[] {
  const slides: Slide[] = [
    {
      type: "title",
      heading: topic,
      subheading: "Комплексный анализ и ключевые аспекты",
    },
    {
      type: "content",
      heading: "Введение в тему",
      bullets: [
        "Актуальность данной темы в современном мире",
        "Основные вопросы, которые мы рассмотрим",
        "Практическая значимость для аудитории",
        "Цели и задачи презентации",
      ],
    },
    {
      type: "two-column",
      heading: "Преимущества и вызовы",
      left: {
        title: "Преимущества",
        items: [
          "Повышение эффективности",
          "Снижение затрат",
          "Масштабируемость",
          "Инновационный подход",
        ],
      },
      right: {
        title: "Вызовы",
        items: [
          "Начальные инвестиции",
          "Обучение персонала",
          "Адаптация процессов",
          "Управление рисками",
        ],
      },
    },
    {
      type: "content",
      heading: "Ключевые факты и статистика",
      bullets: [
        "Рынок растёт на 25% ежегодно",
        "87% компаний планируют внедрение в ближайшие 2 года",
        "Средний ROI составляет 340% за первый год",
        "Россия входит в топ-10 стран по темпам роста",
      ],
      note: "По данным исследования McKinsey, 2024",
    },
    {
      type: "quote",
      text: "Будущее принадлежит тем, кто верит в красоту своих мечтаний.",
      author: "Элеонора Рузвельт",
    },
    {
      type: "image-placeholder",
      heading: "Визуализация данных",
      description: "Диаграмма роста ключевых показателей по кварталам за последние 3 года",
    },
    {
      type: "content",
      heading: "План действий",
      bullets: [
        "Этап 1: Анализ текущего состояния (1-2 месяца)",
        "Этап 2: Разработка стратегии (2-3 месяца)",
        "Этап 3: Пилотное внедрение (3-4 месяца)",
        "Этап 4: Масштабирование (6-12 месяцев)",
      ],
    },
    {
      type: "two-column",
      heading: "Результаты и прогнозы",
      left: {
        title: "Достигнутые результаты",
        items: [
          "Рост производительности на 45%",
          "Сокращение издержек на 30%",
          "Улучшение качества на 60%",
        ],
      },
      right: {
        title: "Прогноз на 2025",
        items: [
          "Выход на новые рынки",
          "Удвоение клиентской базы",
          "Запуск 3 новых продуктов",
        ],
      },
    },
    {
      type: "content",
      heading: "Рекомендации",
      bullets: [
        "Начните с малого — пилотный проект покажет реальные результаты",
        "Инвестируйте в обучение команды",
        "Используйте data-driven подход к принятию решений",
        "Регулярно пересматривайте и адаптируйте стратегию",
      ],
    },
    {
      type: "closing",
      heading: "Спасибо за внимание!",
      contact: "Вопросы? Свяжитесь с нами: info@slideai.ru",
    },
  ];

  // Adjust to requested slide count
  if (slideCount < slides.length) {
    // Keep first (title), last (closing), and pick from middle
    const middle = slides.slice(1, -1);
    const needed = slideCount - 2;
    const step = middle.length / needed;
    const selected = Array.from({ length: needed }, (_, i) =>
      middle[Math.min(Math.floor(i * step), middle.length - 1)]
    );
    return [slides[0], ...selected, slides[slides.length - 1]];
  }

  return slides.slice(0, slideCount);
}

export async function generateSlides(
  topic: string,
  template: TemplateName,
  slideCount: number
): Promise<Presentation> {
  const id = uuidv4();
  let slides: Slide[];
  let title = topic;

  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (apiKey) {
    try {
      const client = new Anthropic({ apiKey });
      const response = await client.messages.create({
        model: "claude-sonnet-4-5-20250514",
        max_tokens: 4096,
        system: SYSTEM_PROMPT,
        messages: [
          { role: "user", content: buildUserPrompt(topic, slideCount) },
        ],
      });

      const text =
        response.content[0].type === "text" ? response.content[0].text : "";
      const parsed = JSON.parse(text);
      slides = parsed.slides;
      title = parsed.title || topic;
    } catch (error) {
      console.error("Claude API error, falling back to mock:", error);
      slides = generateMockSlides(topic, slideCount);
    }
  } else {
    slides = generateMockSlides(topic, slideCount);
  }

  return {
    id,
    title,
    topic,
    template,
    slides,
    meta: {
      theme: "business",
      slideCount: slides.length,
      language: "ru",
    },
    createdAt: new Date().toISOString(),
  };
}
