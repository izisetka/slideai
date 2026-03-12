# SlideAI — Architecture

## MVP Scope
Тема/текст → AI генерация → превью → PDF/PPTX скачивание.
3 бесплатных генерации → paywall (ЮKassa).

## Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + Framer Motion
- **AI:** Anthropic Claude API (claude-sonnet-4-5)
- **DB:** PostgreSQL via Supabase
- **Auth:** Supabase Auth (email + Telegram OAuth)
- **Payments:** ЮKassa (599₽/мес, 99₽ разовая)
- **Export:** react-pdf (PDF), pptxgenjs (PPTX)
- **Deploy:** Vercel + Supabase

## Structure
```
slideai/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing
│   │   ├── create/page.tsx       # Generator UI
│   │   ├── preview/[id]/page.tsx # Slide preview
│   │   ├── dashboard/page.tsx    # User presentations
│   │   ├── pricing/page.tsx      # Plans
│   │   └── api/
│   │       ├── generate/route.ts # Claude API → slide JSON
│   │       ├── export/pdf/route.ts
│   │       ├── export/pptx/route.ts
│   │       ├── payment/route.ts  # ЮKassa webhook
│   │       └── auth/route.ts
│   ├── components/
│   │   ├── slides/
│   │   │   ├── SlideRenderer.tsx  # Universal slide renderer
│   │   │   ├── SlidePreview.tsx
│   │   │   └── templates/        # 4 design templates
│   │   ├── editor/
│   │   │   ├── TopicInput.tsx
│   │   │   └── TemplateSelector.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── Footer.tsx
│   │   └── ui/                   # Reusable components
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── generateSlides.ts # Prompt engineering + parsing
│   │   │   └── prompts.ts        # System prompts
│   │   ├── export/
│   │   │   ├── pdf.ts
│   │   │   └── pptx.ts
│   │   ├── payment/
│   │   │   └── yukassa.ts
│   │   ├── db/
│   │   │   └── supabase.ts
│   │   └── utils.ts
│   └── types/
│       └── slides.ts             # Slide data model
├── public/
│   └── fonts/                    # Inter, кириллица
├── supabase/
│   └── migrations/
├── tailwind.config.ts
├── next.config.js
└── package.json
```

## Data Model

### Slide JSON (AI output)
```json
{
  "title": "Презентация",
  "slides": [
    {
      "type": "title",
      "heading": "...",
      "subheading": "..."
    },
    {
      "type": "content",
      "heading": "...",
      "bullets": ["...", "..."],
      "note": "..."
    },
    {
      "type": "two-column",
      "heading": "...",
      "left": { "title": "...", "items": [] },
      "right": { "title": "...", "items": [] }
    },
    {
      "type": "quote",
      "text": "...",
      "author": "..."
    },
    {
      "type": "closing",
      "heading": "Спасибо!",
      "contact": "..."
    }
  ],
  "meta": {
    "theme": "business",
    "slideCount": 10,
    "language": "ru"
  }
}
```

### DB Tables
- **users** — id, email, plan, generations_used, created_at
- **presentations** — id, user_id, title, slides_json, template, created_at
- **payments** — id, user_id, amount, status, yukassa_id, created_at

## Templates (MVP)
1. **Corporate** — тёмно-синий + белый, строгий
2. **Modern** — градиенты, округлые карточки
3. **Minimal** — белый фон, чёрный текст, акцентный цвет
4. **Creative** — яркие цвета, нестандартные layouts

## API Flow
1. User → POST /api/generate { topic, template, slideCount }
2. Server → Claude API (structured output)
3. Claude → JSON slides
4. Server → save to DB, return slides
5. Client → render preview
6. User → GET /api/export/pdf?id=xxx (or /pptx)
