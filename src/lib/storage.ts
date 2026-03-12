import { Presentation } from "@/types/slides";

// In-memory storage for MVP — no DB dependency
const presentations = new Map<string, Presentation>();

export function savePresentation(presentation: Presentation): void {
  presentations.set(presentation.id, presentation);
}

export function getPresentation(id: string): Presentation | undefined {
  return presentations.get(id);
}

export function getAllPresentations(): Presentation[] {
  return Array.from(presentations.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
