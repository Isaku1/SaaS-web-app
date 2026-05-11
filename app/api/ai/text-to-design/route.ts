import { NextResponse } from "next/server";
import type { CanvasElement } from "@/components/editor/types";

export async function POST(request: Request) {
  const { prompt } = await request.json().catch(() => ({ prompt: "A polished launch design" }));
  const title = String(prompt || "Fresh design").slice(0, 60);

  const elements: CanvasElement[] = [
    {
      id: crypto.randomUUID(),
      type: "text",
      text: title,
      x: 78,
      y: 92,
      width: 575,
      height: 120,
      fontSize: 54,
      fill: "#0f172a"
    },
    {
      id: crypto.randomUUID(),
      type: "text",
      text: "A premium layout generated from your idea. Replace this copy with client-ready messaging.",
      x: 84,
      y: 240,
      width: 500,
      height: 96,
      fontSize: 25,
      fill: "#475569"
    },
    {
      id: crypto.randomUUID(),
      type: "shape",
      x: 86,
      y: 382,
      width: 260,
      height: 76,
      fill: "#007aff",
      radius: 30
    }
  ];

  return NextResponse.json({
    title,
    background: "#f8fafc",
    elements
  });
}
