import type { CanvasElement } from "@/components/editor/types";

export type Template = {
  id: string;
  name: string;
  category: string;
  background: string;
  elements: CanvasElement[];
};

export const templates: Template[] = [
  {
    id: "launch",
    name: "Product Launch",
    category: "Social",
    background: "#f7f7f8",
    elements: [
      { id: "title", type: "text", text: "Launch day", x: 90, y: 90, width: 520, height: 92, fontSize: 64, fill: "#111827" },
      { id: "sub", type: "text", text: "A clean announcement template for new offers.", x: 96, y: 195, width: 470, height: 80, fontSize: 28, fill: "#4b5563" },
      { id: "pill", type: "shape", x: 96, y: 326, width: 250, height: 72, fill: "#007aff", radius: 28 }
    ]
  },
  {
    id: "pitch",
    name: "Pitch Slide",
    category: "Presentation",
    background: "#ffffff",
    elements: [
      { id: "headline", type: "text", text: "Simple ideas, beautifully shared.", x: 80, y: 110, width: 560, height: 150, fontSize: 56, fill: "#0f172a" },
      { id: "body", type: "text", text: "Use this polished slide for decks, proposals, and client updates.", x: 84, y: 285, width: 500, height: 84, fontSize: 24, fill: "#64748b" },
      { id: "accent", type: "shape", x: 82, y: 390, width: 420, height: 16, fill: "#2dd4bf", radius: 8 }
    ]
  },
  {
    id: "brand",
    name: "Brand Story",
    category: "Marketing",
    background: "#f1f5f9",
    elements: [
      { id: "brand-title", type: "text", text: "Your brand, instantly recognizable.", x: 70, y: 82, width: 570, height: 130, fontSize: 52, fill: "#111827" },
      { id: "brand-copy", type: "text", text: "Drop in colors, assets, and messaging your team can reuse.", x: 74, y: 236, width: 500, height: 92, fontSize: 25, fill: "#475569" },
      { id: "brand-card", type: "shape", x: 430, y: 345, width: 170, height: 170, fill: "#111827", radius: 32 }
    ]
  }
];
