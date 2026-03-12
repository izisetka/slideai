import PptxGenJS from "pptxgenjs";
import { Presentation } from "@/types/slides";
import { getTemplate } from "@/lib/templates";

export async function generatePptx(presentation: Presentation): Promise<Buffer> {
  const template = getTemplate(presentation.template);
  const pptx = new PptxGenJS();

  pptx.author = "SlideAI";
  pptx.title = presentation.title;
  pptx.layout = "LAYOUT_WIDE";

  const colors = template.colors;

  for (const slide of presentation.slides) {
    const pptxSlide = pptx.addSlide();
    pptxSlide.background = { color: colors.background.replace("#", "") };

    switch (slide.type) {
      case "title":
        renderTitleSlide(pptxSlide, slide, colors);
        break;
      case "content":
        renderContentSlide(pptxSlide, slide, colors);
        break;
      case "two-column":
        renderTwoColumnSlide(pptxSlide, slide, colors);
        break;
      case "quote":
        renderQuoteSlide(pptxSlide, slide, colors);
        break;
      case "image-placeholder":
        renderImagePlaceholderSlide(pptxSlide, slide, colors);
        break;
      case "closing":
        renderClosingSlide(pptxSlide, slide, colors);
        break;
    }
  }

  const buffer = await pptx.write({ outputType: "nodebuffer" });
  return buffer as Buffer;
}

function renderTitleSlide(
  slide: PptxGenJS.Slide,
  data: { heading: string; subheading: string },
  colors: { text: string; heading: string; accent: string }
) {
  slide.addText(data.heading, {
    x: 0.8,
    y: 1.5,
    w: "85%",
    fontSize: 40,
    bold: true,
    color: colors.heading.replace("#", ""),
    fontFace: "Arial",
  });
  slide.addText(data.subheading, {
    x: 0.8,
    y: 3.2,
    w: "85%",
    fontSize: 20,
    color: colors.text.replace("#", ""),
    fontFace: "Arial",
  });
  slide.addShape("rect" as unknown as PptxGenJS.ShapeType, {
    x: 0.8,
    y: 3.0,
    w: 2,
    h: 0.06,
    fill: { color: colors.accent.replace("#", "") },
  });
}

function renderContentSlide(
  slide: PptxGenJS.Slide,
  data: { heading: string; bullets: string[]; note?: string },
  colors: { text: string; heading: string; accent: string }
) {
  slide.addText(data.heading, {
    x: 0.8,
    y: 0.4,
    w: "85%",
    fontSize: 28,
    bold: true,
    color: colors.heading.replace("#", ""),
    fontFace: "Arial",
  });
  slide.addShape("rect" as unknown as PptxGenJS.ShapeType, {
    x: 0.8,
    y: 1.1,
    w: 1.5,
    h: 0.04,
    fill: { color: colors.accent.replace("#", "") },
  });

  const bulletText = data.bullets.map((b) => ({
    text: b,
    options: {
      fontSize: 18,
      color: colors.text.replace("#", ""),
      fontFace: "Arial",
      bullet: { code: "2022" },
      paraSpaceAfter: 8,
    },
  }));
  slide.addText(bulletText as PptxGenJS.TextProps[], {
    x: 0.8,
    y: 1.4,
    w: "85%",
    h: 3.5,
  });

  if (data.note) {
    slide.addText(data.note, {
      x: 0.8,
      y: 5.0,
      w: "85%",
      fontSize: 12,
      italic: true,
      color: colors.text.replace("#", ""),
      fontFace: "Arial",
    });
  }
}

function renderTwoColumnSlide(
  slide: PptxGenJS.Slide,
  data: {
    heading: string;
    left: { title: string; items: string[] };
    right: { title: string; items: string[] };
  },
  colors: { text: string; heading: string; accent: string }
) {
  slide.addText(data.heading, {
    x: 0.8,
    y: 0.4,
    w: "85%",
    fontSize: 28,
    bold: true,
    color: colors.heading.replace("#", ""),
    fontFace: "Arial",
  });

  // Left column
  slide.addText(data.left.title, {
    x: 0.8,
    y: 1.4,
    w: "42%",
    fontSize: 20,
    bold: true,
    color: colors.accent.replace("#", ""),
    fontFace: "Arial",
  });
  const leftBullets = data.left.items.map((item) => ({
    text: item,
    options: {
      fontSize: 16,
      color: colors.text.replace("#", ""),
      fontFace: "Arial",
      bullet: { code: "2022" },
      paraSpaceAfter: 6,
    },
  }));
  slide.addText(leftBullets as PptxGenJS.TextProps[], {
    x: 0.8,
    y: 2.0,
    w: "42%",
    h: 3,
  });

  // Right column
  slide.addText(data.right.title, {
    x: 6.8,
    y: 1.4,
    w: "42%",
    fontSize: 20,
    bold: true,
    color: colors.accent.replace("#", ""),
    fontFace: "Arial",
  });
  const rightBullets = data.right.items.map((item) => ({
    text: item,
    options: {
      fontSize: 16,
      color: colors.text.replace("#", ""),
      fontFace: "Arial",
      bullet: { code: "2022" },
      paraSpaceAfter: 6,
    },
  }));
  slide.addText(rightBullets as PptxGenJS.TextProps[], {
    x: 6.8,
    y: 2.0,
    w: "42%",
    h: 3,
  });
}

function renderQuoteSlide(
  slide: PptxGenJS.Slide,
  data: { text: string; author: string },
  colors: { text: string; heading: string; accent: string }
) {
  slide.addText(`"${data.text}"`, {
    x: 1.5,
    y: 1.5,
    w: "75%",
    fontSize: 26,
    italic: true,
    color: colors.heading.replace("#", ""),
    fontFace: "Arial",
    align: "center",
  });
  slide.addText(`— ${data.author}`, {
    x: 1.5,
    y: 3.8,
    w: "75%",
    fontSize: 18,
    color: colors.accent.replace("#", ""),
    fontFace: "Arial",
    align: "center",
  });
}

function renderImagePlaceholderSlide(
  slide: PptxGenJS.Slide,
  data: { heading: string; description: string },
  colors: { text: string; heading: string; accent: string; secondary: string }
) {
  slide.addText(data.heading, {
    x: 0.8,
    y: 0.4,
    w: "85%",
    fontSize: 28,
    bold: true,
    color: colors.heading.replace("#", ""),
    fontFace: "Arial",
  });
  slide.addShape("rect" as unknown as PptxGenJS.ShapeType, {
    x: 1.5,
    y: 1.4,
    w: 10,
    h: 3.5,
    fill: { color: colors.secondary.replace("#", "") },
    line: { color: colors.accent.replace("#", ""), width: 1, dashType: "dash" },
  });
  slide.addText(data.description, {
    x: 1.5,
    y: 2.5,
    w: 10,
    fontSize: 16,
    color: colors.text.replace("#", ""),
    fontFace: "Arial",
    align: "center",
  });
}

function renderClosingSlide(
  slide: PptxGenJS.Slide,
  data: { heading: string; contact?: string },
  colors: { text: string; heading: string; accent: string }
) {
  slide.addText(data.heading, {
    x: 0.5,
    y: 2.0,
    w: "90%",
    fontSize: 44,
    bold: true,
    color: colors.heading.replace("#", ""),
    fontFace: "Arial",
    align: "center",
  });
  if (data.contact) {
    slide.addText(data.contact, {
      x: 0.5,
      y: 3.5,
      w: "90%",
      fontSize: 18,
      color: colors.accent.replace("#", ""),
      fontFace: "Arial",
      align: "center",
    });
  }
}
