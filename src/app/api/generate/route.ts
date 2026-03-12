import { NextRequest, NextResponse } from "next/server";
import { generateSlides } from "@/lib/ai/generateSlides";
import { savePresentation } from "@/lib/storage";
import { GenerateRequest } from "@/types/slides";

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json();
    const { topic, template, slideCount } = body;

    if (!topic || !template || !slideCount) {
      return NextResponse.json(
        { error: "Необходимо указать тему, шаблон и количество слайдов" },
        { status: 400 }
      );
    }

    if (slideCount < 6 || slideCount > 15) {
      return NextResponse.json(
        { error: "Количество слайдов должно быть от 6 до 15" },
        { status: 400 }
      );
    }

    const presentation = await generateSlides(topic, template, slideCount);
    savePresentation(presentation);

    return NextResponse.json({ id: presentation.id, presentation });
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: "Ошибка генерации презентации" },
      { status: 500 }
    );
  }
}
