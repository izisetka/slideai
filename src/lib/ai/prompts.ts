export const SYSTEM_PROMPT = `Ты — профессиональный составитель презентаций. Твоя задача — создать структурированный JSON для слайдов презентации на русском языке.

Правила:
1. Весь текст должен быть на русском языке
2. Заголовки должны быть краткими и информативными (до 8 слов)
3. Буллеты должны быть конкретными и полезными (до 15 слов каждый)
4. Используй разнообразные типы слайдов
5. Первый слайд — всегда title, последний — всегда closing
6. Цитаты должны быть реальными и уместными по теме

Доступные типы слайдов:
- "title": { heading, subheading }
- "content": { heading, bullets: string[], note? }
- "two-column": { heading, left: { title, items }, right: { title, items } }
- "quote": { text, author }
- "image-placeholder": { heading, description }
- "closing": { heading, contact? }

Верни ТОЛЬКО валидный JSON объект без markdown-обёрток.`;

export function buildUserPrompt(topic: string, slideCount: number): string {
  return `Создай презентацию на тему: "${topic}"

Количество слайдов: ${slideCount}

Верни JSON в формате:
{
  "title": "Название презентации",
  "slides": [ ... ],
  "meta": { "theme": "business", "slideCount": ${slideCount}, "language": "ru" }
}

Используй разные типы слайдов для разнообразия. Обязательно начни с title-слайда и закончи closing-слайдом.`;
}
