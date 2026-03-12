"use client";

import { Slide, TemplateName } from "@/types/slides";
import { getTemplate } from "@/lib/templates";

interface SlideRendererProps {
  slide: Slide;
  template: TemplateName;
  className?: string;
}

export default function SlideRenderer({ slide, template, className = "" }: SlideRendererProps) {
  const t = getTemplate(template);
  const colors = t.colors;

  return (
    <div
      className={`slide-aspect w-full relative overflow-hidden rounded-lg ${className}`}
      style={{ backgroundColor: colors.background }}
    >
      {renderSlide(slide, colors)}
    </div>
  );
}

function renderSlide(
  slide: Slide,
  colors: { background: string; text: string; heading: string; accent: string; secondary: string }
) {
  switch (slide.type) {
    case "title":
      return <TitleSlideView slide={slide} colors={colors} />;
    case "content":
      return <ContentSlideView slide={slide} colors={colors} />;
    case "two-column":
      return <TwoColumnSlideView slide={slide} colors={colors} />;
    case "quote":
      return <QuoteSlideView slide={slide} colors={colors} />;
    case "image-placeholder":
      return <ImagePlaceholderSlideView slide={slide} colors={colors} />;
    case "closing":
      return <ClosingSlideView slide={slide} colors={colors} />;
    default:
      return null;
  }
}

type Colors = { background: string; text: string; heading: string; accent: string; secondary: string };

function TitleSlideView({ slide, colors }: { slide: { heading: string; subheading: string }; colors: Colors }) {
  return (
    <div className="flex flex-col justify-center h-full px-[8%] py-[6%]">
      <div className="w-16 h-1 rounded mb-6" style={{ backgroundColor: colors.accent }} />
      <h1 className="text-[2.8em] font-bold leading-tight mb-4" style={{ color: colors.heading }}>
        {slide.heading}
      </h1>
      <p className="text-[1.2em] opacity-80" style={{ color: colors.text }}>
        {slide.subheading}
      </p>
    </div>
  );
}

function ContentSlideView({ slide, colors }: { slide: { heading: string; bullets: string[]; note?: string }; colors: Colors }) {
  return (
    <div className="flex flex-col h-full px-[8%] py-[6%]">
      <h2 className="text-[1.8em] font-bold mb-2" style={{ color: colors.heading }}>
        {slide.heading}
      </h2>
      <div className="w-12 h-0.5 rounded mb-6" style={{ backgroundColor: colors.accent }} />
      <ul className="space-y-3 flex-1">
        {slide.bullets.map((bullet, i) => (
          <li key={i} className="flex items-start gap-3 text-[1em]">
            <span className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: colors.accent }} />
            <span style={{ color: colors.text }}>{bullet}</span>
          </li>
        ))}
      </ul>
      {slide.note && (
        <p className="text-[0.75em] italic opacity-60 mt-4" style={{ color: colors.text }}>
          {slide.note}
        </p>
      )}
    </div>
  );
}

function TwoColumnSlideView({
  slide,
  colors,
}: {
  slide: { heading: string; left: { title: string; items: string[] }; right: { title: string; items: string[] } };
  colors: Colors;
}) {
  return (
    <div className="flex flex-col h-full px-[8%] py-[6%]">
      <h2 className="text-[1.8em] font-bold mb-6" style={{ color: colors.heading }}>
        {slide.heading}
      </h2>
      <div className="grid grid-cols-2 gap-8 flex-1">
        <div className="rounded-lg p-4" style={{ backgroundColor: colors.secondary }}>
          <h3 className="text-[1.1em] font-semibold mb-3" style={{ color: colors.accent }}>
            {slide.left.title}
          </h3>
          <ul className="space-y-2">
            {slide.left.items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-[0.9em]">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: colors.accent }} />
                <span style={{ color: colors.text }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg p-4" style={{ backgroundColor: colors.secondary }}>
          <h3 className="text-[1.1em] font-semibold mb-3" style={{ color: colors.accent }}>
            {slide.right.title}
          </h3>
          <ul className="space-y-2">
            {slide.right.items.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-[0.9em]">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: colors.accent }} />
                <span style={{ color: colors.text }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function QuoteSlideView({ slide, colors }: { slide: { text: string; author: string }; colors: Colors }) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-[12%] py-[6%] text-center">
      <div className="text-[3em] leading-none mb-4" style={{ color: colors.accent }}>
        &ldquo;
      </div>
      <blockquote className="text-[1.4em] italic leading-relaxed mb-6" style={{ color: colors.heading }}>
        {slide.text}
      </blockquote>
      <cite className="text-[1em] not-italic font-medium" style={{ color: colors.accent }}>
        — {slide.author}
      </cite>
    </div>
  );
}

function ImagePlaceholderSlideView({
  slide,
  colors,
}: {
  slide: { heading: string; description: string };
  colors: Colors;
}) {
  return (
    <div className="flex flex-col h-full px-[8%] py-[6%]">
      <h2 className="text-[1.8em] font-bold mb-6" style={{ color: colors.heading }}>
        {slide.heading}
      </h2>
      <div
        className="flex-1 rounded-xl border-2 border-dashed flex items-center justify-center"
        style={{ borderColor: colors.accent, backgroundColor: colors.secondary }}
      >
        <div className="text-center px-8">
          <svg className="w-12 h-12 mx-auto mb-3 opacity-40" style={{ color: colors.text }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-[0.9em] opacity-60" style={{ color: colors.text }}>
            {slide.description}
          </p>
        </div>
      </div>
    </div>
  );
}

function ClosingSlideView({ slide, colors }: { slide: { heading: string; contact?: string }; colors: Colors }) {
  return (
    <div className="flex flex-col items-center justify-center h-full px-[8%] py-[6%] text-center">
      <h1 className="text-[3em] font-bold mb-6" style={{ color: colors.heading }}>
        {slide.heading}
      </h1>
      <div className="w-20 h-1 rounded mx-auto mb-6" style={{ backgroundColor: colors.accent }} />
      {slide.contact && (
        <p className="text-[1.1em]" style={{ color: colors.text }}>
          {slide.contact}
        </p>
      )}
    </div>
  );
}
