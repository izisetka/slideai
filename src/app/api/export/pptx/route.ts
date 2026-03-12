import { NextRequest, NextResponse } from "next/server";
import { getPresentation } from "@/lib/storage";
import { generatePptx } from "@/lib/export/pptx";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID презентации не указан" }, { status: 400 });
    }

    const presentation = getPresentation(id);
    if (!presentation) {
      return NextResponse.json({ error: "Презентация не найдена" }, { status: 404 });
    }

    const buffer = await generatePptx(presentation);

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "Content-Disposition": `attachment; filename="${encodeURIComponent(presentation.title)}.pptx"`,
      },
    });
  } catch (error) {
    console.error("PPTX export error:", error);
    return NextResponse.json({ error: "Ошибка экспорта" }, { status: 500 });
  }
}
