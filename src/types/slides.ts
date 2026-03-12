export type SlideType = "title" | "content" | "two-column" | "quote" | "image-placeholder" | "closing";

export interface TitleSlide {
  type: "title";
  heading: string;
  subheading: string;
}

export interface ContentSlide {
  type: "content";
  heading: string;
  bullets: string[];
  note?: string;
}

export interface TwoColumnSlide {
  type: "two-column";
  heading: string;
  left: { title: string; items: string[] };
  right: { title: string; items: string[] };
}

export interface QuoteSlide {
  type: "quote";
  text: string;
  author: string;
}

export interface ImagePlaceholderSlide {
  type: "image-placeholder";
  heading: string;
  description: string;
}

export interface ClosingSlide {
  type: "closing";
  heading: string;
  contact?: string;
}

export type Slide =
  | TitleSlide
  | ContentSlide
  | TwoColumnSlide
  | QuoteSlide
  | ImagePlaceholderSlide
  | ClosingSlide;

export interface Presentation {
  id: string;
  title: string;
  topic: string;
  template: TemplateName;
  slides: Slide[];
  meta: {
    theme: string;
    slideCount: number;
    language: string;
  };
  createdAt: string;
}

export type TemplateName = "corporate" | "modern" | "minimal" | "creative";

export interface TemplateConfig {
  name: TemplateName;
  label: string;
  description: string;
  colors: {
    background: string;
    text: string;
    heading: string;
    accent: string;
    secondary: string;
  };
  preview: {
    bg: string;
    accent: string;
  };
}

export interface GenerateRequest {
  topic: string;
  template: TemplateName;
  slideCount: number;
}

export interface GenerateResponse {
  id: string;
  presentation: Presentation;
}
