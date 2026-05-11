"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type Konva from "konva";
import jsPDF from "jspdf";
import {
  Bot,
  Circle,
  Download,
  ImagePlus,
  Layers,
  Link2,
  Moon,
  Redo2,
  Save,
  Share2,
  Sparkles,
  Square,
  Sun,
  Type,
  Undo2,
  Wand2
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { templates } from "@/lib/templates";
import type { CanvasElement, ProjectState } from "./types";

const EditorCanvas = dynamic(
  () => import("./editor-canvas").then((module) => module.EditorCanvas),
  { ssr: false }
);

const initialProject: ProjectState = {
  title: "Untitled design",
  background: "#ffffff",
  elements: templates[0].elements,
  selectedId: "title"
};

const sidebarItems = [
  { id: "templates", label: "Templates", icon: Square },
  { id: "text", label: "Text", icon: Type },
  { id: "uploads", label: "Uploads", icon: ImagePlus },
  { id: "elements", label: "Elements", icon: Circle },
  { id: "brand", label: "Brand Kit", icon: Sparkles }
];

export function EditorShell() {
  const [project, setProject] = useState<ProjectState>(initialProject);
  const [history, setHistory] = useState<ProjectState[]>([initialProject]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [activePanel, setActivePanel] = useState("templates");
  const [savedAt, setSavedAt] = useState<string>("Not saved yet");
  const stageRef = useRef<Konva.Stage | null>(null);
  const autosaveRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { theme, setTheme } = useTheme();

  const selectedElement = useMemo(
    () => project.elements.find((element) => element.id === project.selectedId),
    [project.elements, project.selectedId]
  );

  const commit = useCallback(
    (next: ProjectState) => {
      setProject(next);
      const trimmed = history.slice(0, historyIndex + 1);
      setHistory([...trimmed, next]);
      setHistoryIndex(trimmed.length);
    },
    [history, historyIndex]
  );

  useEffect(() => {
    if (autosaveRef.current) clearTimeout(autosaveRef.current);
    autosaveRef.current = setTimeout(() => {
      localStorage.setItem("luma:lastProject", JSON.stringify(project));
      setSavedAt(`Autosaved ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`);
    }, 700);
    return () => {
      if (autosaveRef.current) clearTimeout(autosaveRef.current);
    };
  }, [project]);

  useEffect(() => {
    const stored = localStorage.getItem("luma:lastProject");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as ProjectState;
        setProject(parsed);
        setHistory([parsed]);
      } catch {
        localStorage.removeItem("luma:lastProject");
      }
    }
  }, []);

  function updateElement(nextElement: CanvasElement) {
    commit({
      ...project,
      elements: project.elements.map((element) =>
        element.id === nextElement.id ? nextElement : element
      ),
      selectedId: nextElement.id
    });
  }

  function addText() {
    const id = crypto.randomUUID();
    commit({
      ...project,
      selectedId: id,
      elements: [
        ...project.elements,
        { id, type: "text", text: "Double-click to edit", x: 120, y: 150, width: 360, height: 64, fontSize: 34, fill: "#111827" }
      ]
    });
  }

  function addShape(fill = "#007aff") {
    const id = crypto.randomUUID();
    commit({
      ...project,
      selectedId: id,
      elements: [
        ...project.elements,
        { id, type: "shape", x: 180, y: 220, width: 190, height: 110, fill, radius: 24 }
      ]
    });
  }

  function applyTemplate(templateId: string) {
    const template = templates.find((item) => item.id === templateId);
    if (!template) return;
    commit({
      title: template.name,
      background: template.background,
      elements: template.elements.map((element) => ({ ...element, id: crypto.randomUUID() })),
      selectedId: undefined
    });
  }

  function handleUpload(file?: File) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const id = crypto.randomUUID();
      commit({
        ...project,
        selectedId: id,
        elements: [
          ...project.elements,
          { id, type: "image", src: String(reader.result), x: 160, y: 120, width: 300, height: 220 }
        ]
      });
    };
    reader.readAsDataURL(file);
  }

  function undo() {
    const nextIndex = Math.max(0, historyIndex - 1);
    setHistoryIndex(nextIndex);
    setProject(history[nextIndex]);
  }

  function redo() {
    const nextIndex = Math.min(history.length - 1, historyIndex + 1);
    setHistoryIndex(nextIndex);
    setProject(history[nextIndex]);
  }

  function exportImage(type: "png" | "jpeg" | "pdf") {
    const stage = stageRef.current;
    if (!stage) return;
    const mimeType = type === "jpeg" ? "image/jpeg" : "image/png";
    const dataUrl = stage.toDataURL({ mimeType, pixelRatio: 2 });
    if (type === "pdf") {
      const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [720, 540] });
      pdf.addImage(dataUrl, "PNG", 0, 0, 720, 540);
      pdf.save(`${project.title}.pdf`);
      return;
    }
    const link = document.createElement("a");
    link.download = `${project.title}.${type === "jpeg" ? "jpg" : "png"}`;
    link.href = dataUrl;
    link.click();
  }

  async function generateDesign() {
    const response = await fetch("/api/ai/text-to-design", {
      method: "POST",
      body: JSON.stringify({ prompt: project.title })
    });
    const data = await response.json();
    commit({
      ...project,
      title: data.title,
      background: data.background,
      elements: data.elements
    });
  }

  async function removeBackground() {
    await fetch("/api/ai/background-remove", { method: "POST" });
    setSavedAt("Background remover queued");
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b bg-background/85 px-4 backdrop-blur md:px-6">
        <div className="flex items-center gap-3">
          <Input
            value={project.title}
            onChange={(event) => commit({ ...project, title: event.target.value })}
            className="h-10 w-48 border-0 bg-muted font-semibold md:w-72"
            aria-label="Project title"
          />
          <span className="hidden text-sm text-muted-foreground md:inline">{savedAt}</span>
        </div>
        <div className="flex items-center gap-2">
          <Button size="icon" variant="ghost" onClick={undo} aria-label="Undo">
            <Undo2 className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="ghost" onClick={redo} aria-label="Redo">
            <Redo2 className="h-4 w-4" />
          </Button>
          <Button variant="secondary" className="hidden sm:inline-flex">
            <Save className="h-4 w-4" /> Save
          </Button>
          <Button variant="secondary" className="hidden sm:inline-flex">
            <Share2 className="h-4 w-4" /> Share
          </Button>
          <Button onClick={() => exportImage("png")}>
            <Download className="h-4 w-4" /> Download
          </Button>
        </div>
      </header>

      <main className="grid flex-1 grid-cols-1 md:grid-cols-[88px_320px_minmax(0,1fr)]">
        <nav className="flex overflow-x-auto border-b bg-card p-2 md:flex-col md:border-b-0 md:border-r">
          {sidebarItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePanel(item.id)}
              className={`flex min-w-20 flex-col items-center gap-2 rounded-2xl px-3 py-3 text-xs transition hover:bg-muted ${
                activePanel === item.id ? "bg-muted font-semibold" : "text-muted-foreground"
              }`}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </button>
          ))}
        </nav>

        <aside className="border-b bg-card p-4 md:border-b-0 md:border-r">
          <Panel
            activePanel={activePanel}
            selectedElement={selectedElement}
            onAddText={addText}
            onAddShape={addShape}
            onApplyTemplate={applyTemplate}
            onUpload={handleUpload}
            onElementChange={updateElement}
            onGenerate={generateDesign}
            onRemoveBackground={removeBackground}
          />
        </aside>

        <section className="min-w-0 p-3 md:p-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 rounded-2xl bg-muted p-1">
              <Button size="sm" variant="ghost" onClick={() => exportImage("png")}>PNG</Button>
              <Button size="sm" variant="ghost" onClick={() => exportImage("jpeg")}>JPG</Button>
              <Button size="sm" variant="ghost" onClick={() => exportImage("pdf")}>PDF</Button>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm"><Link2 className="h-4 w-4" /> Share link</Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle theme"
              >
                <Sun className="h-4 w-4 rotate-0 scale-100 transition dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition dark:rotate-0 dark:scale-100" />
              </Button>
            </div>
          </div>
          <EditorCanvas
            project={project}
            onSelect={(id) => setProject({ ...project, selectedId: id })}
            onElementChange={updateElement}
            stageRef={stageRef}
          />
        </section>
      </main>
    </div>
  );
}

type PanelProps = {
  activePanel: string;
  selectedElement?: CanvasElement;
  onAddText: () => void;
  onAddShape: (fill?: string) => void;
  onApplyTemplate: (id: string) => void;
  onUpload: (file?: File) => void;
  onElementChange: (element: CanvasElement) => void;
  onGenerate: () => void;
  onRemoveBackground: () => void;
};

function Panel(props: PanelProps) {
  const { activePanel, selectedElement } = props;

  return (
    <motion.div
      key={activePanel}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18 }}
      className="space-y-4"
    >
      {activePanel === "templates" && (
        <>
          <PanelHeader icon={Square} title="Templates" />
          {templates.map((template) => (
            <button
              key={template.id}
              onClick={() => props.onApplyTemplate(template.id)}
              className="block w-full rounded-3xl border bg-background p-3 text-left transition hover:-translate-y-0.5 hover:shadow-soft"
            >
              <div className="mb-3 h-24 rounded-2xl" style={{ background: template.background }} />
              <div className="font-semibold">{template.name}</div>
              <div className="text-sm text-muted-foreground">{template.category}</div>
            </button>
          ))}
        </>
      )}

      {activePanel === "text" && (
        <>
          <PanelHeader icon={Type} title="Text" />
          <Button className="w-full" onClick={props.onAddText}>
            <Type className="h-4 w-4" /> Add text block
          </Button>
          {selectedElement?.type === "text" && (
            <div className="space-y-3 rounded-3xl border bg-background p-3">
              <Textarea
                value={selectedElement.text}
                onChange={(event) => props.onElementChange({ ...selectedElement, text: event.target.value })}
              />
              <Input
                type="number"
                value={selectedElement.fontSize}
                onChange={(event) =>
                  props.onElementChange({ ...selectedElement, fontSize: Number(event.target.value) })
                }
              />
              <Input
                type="color"
                value={selectedElement.fill}
                onChange={(event) => props.onElementChange({ ...selectedElement, fill: event.target.value })}
                className="h-12 p-2"
              />
            </div>
          )}
        </>
      )}

      {activePanel === "uploads" && (
        <>
          <PanelHeader icon={ImagePlus} title="Uploads" />
          <label className="grid cursor-pointer place-items-center rounded-3xl border border-dashed bg-background p-8 text-center transition hover:bg-muted">
            <ImagePlus className="mb-3 h-8 w-8" />
            <span className="font-medium">Upload image</span>
            <span className="text-sm text-muted-foreground">PNG, JPG, or WebP</span>
            <input
              type="file"
              accept="image/*"
              className="sr-only"
              onChange={(event) => props.onUpload(event.target.files?.[0])}
            />
          </label>
          <Button variant="secondary" className="w-full" onClick={props.onRemoveBackground}>
            <Wand2 className="h-4 w-4" /> Remove background
          </Button>
        </>
      )}

      {activePanel === "elements" && (
        <>
          <PanelHeader icon={Circle} title="Elements" />
          <div className="grid grid-cols-3 gap-2">
            {["#007aff", "#2dd4bf", "#111827", "#f97316", "#f43f5e", "#f7f7f8"].map((color) => (
              <button
                key={color}
                onClick={() => props.onAddShape(color)}
                className="h-16 rounded-2xl border transition hover:scale-95"
                style={{ background: color }}
                aria-label={`Add ${color} shape`}
              />
            ))}
          </div>
        </>
      )}

      {activePanel === "brand" && (
        <>
          <PanelHeader icon={Sparkles} title="Brand Kit" />
          <Button className="w-full" onClick={props.onGenerate}>
            <Bot className="h-4 w-4" /> Generate with AI
          </Button>
          <div className="rounded-3xl border bg-background p-4">
            <div className="mb-3 text-sm font-semibold">Team palette</div>
            <div className="flex gap-2">
              {["#111827", "#007aff", "#2dd4bf", "#f8fafc"].map((color) => (
                <span key={color} className="h-10 w-10 rounded-full border" style={{ background: color }} />
              ))}
            </div>
          </div>
        </>
      )}

      <div className="rounded-3xl border bg-background p-4">
        <div className="mb-3 flex items-center gap-2 font-semibold">
          <Layers className="h-4 w-4" /> Layers
        </div>
        <p className="text-sm text-muted-foreground">
          Select objects on the canvas to edit text, move layers, resize, and export your finished design.
        </p>
      </div>
    </motion.div>
  );
}

function PanelHeader({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-5 w-5" />
      <h2 className="text-lg font-semibold">{title}</h2>
    </div>
  );
}
