"use client";
import dynamic from "next/dynamic";
const PDFViewer = dynamic(() => import("./components/PDFViewer"), {
  ssr: false,
});
import "react-pdf/dist/Page/TextLayer.css";
import "react-pdf/dist/Page/AnnotationLayer.css";
import { useReducer, useState, useRef } from "react";
import { annotationReducer } from "./store/annotationReducer";
import AnnotationCanvas from "./components/AnnotationCanvas";
import AnnotationList from "./components/AnnotationList";
import {
  Square,
  Circle,
  Minus,
  Type,
  Trash2,
  Undo2,
  Redo2,
  Download,
  Upload,
  FileUp,
  Layers,
  MousePointer2,
} from "lucide-react";

type Tool = "rectangle" | "circle" | "line" | "text";

const tools: { id: Tool; icon: typeof Square; label: string }[] = [
  { id: "rectangle", icon: Square, label: "Rectangle" },
  { id: "circle", icon: Circle, label: "Circle" },
  { id: "line", icon: Minus, label: "Line" },
  { id: "text", icon: Type, label: "Text" },
];

const Index = () => {
  const [state, dispatch] = useReducer(annotationReducer, {
    past: [],
    present: [],
    future: [],
  });
  const annotations = state.present;
  const [file, setFile] = useState<File | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tool, setTool] = useState<Tool>("rectangle");
  const importRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLInputElement>(null);

  const handleDelete = () => {
    if (!selectedId) return;
    dispatch({ type: "DELETE", payload: selectedId });
    setSelectedId(null);
  };

  const handleExport = () => {
    try {
      const json = JSON.stringify(annotations, null, 2);
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "annotations.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export failed:", err);
    }
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const importFile = e.target.files?.[0];
    if (!importFile) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string);
        dispatch({ type: "SET", payload: data });
      } catch {
        alert("Invalid JSON file");
      }
    };
    reader.readAsText(importFile);
    e.target.value = "";
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    if (selectedFile.type !== "application/pdf") {
      alert("Please upload a valid PDF file.");
      return;
    }
    setFile(selectedFile);
    dispatch({ type: "SET", payload: [] });
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-background font-sans">
      {/* Left Sidebar */}
      <aside className="flex w-64 flex-col border-r border-sidebar-border bg-sidebar shrink-0">
        {/* Logo */}
        <div className="flex items-center gap-2.5 border-b border-sidebar-border px-5 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Layers className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-sidebar-accent-foreground tracking-tight">
              PDF Annotator
            </h1>
            <p className="text-[10px] text-muted-foreground">Annotation Tool</p>
          </div>
        </div>

        {/* Tool Section */}
        <div className="px-4 py-4">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
            Drawing Tools
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {tools.map((t) => {
              const isActive = tool === t.id;
              return (
                <button
                  data-testid={`tool-${t.id}`}
                  key={t.id}
                  onClick={() => setTool(t.id)}
                  className={`cursor-pointer flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md shadow-primary/25"
                      : "text-sidebar-foreground hover:bg-sidebar-accent"
                  }`}
                >
                  <t.icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Actions */}
        <div className="px-4 pb-3">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
            Actions
          </p>
          <div className="flex flex-col gap-1">
            <button
              onClick={handleDelete}
              disabled={!selectedId}
              className="cursor-pointer flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-sidebar-foreground transition-colors hover:bg-destructive/15 hover:text-destructive disabled:opacity-30 disabled:pointer-events-none"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete Selected
            </button>
            <div className="flex gap-1">
              <button
                onClick={() => dispatch({ type: "UNDO" })}
                disabled={state.past.length === 0}
                className="cursor-pointer flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent disabled:opacity-30 disabled:pointer-events-none"
              >
                <Undo2 className="h-3.5 w-3.5" />
                Undo
              </button>
              <button
                onClick={() => dispatch({ type: "REDO" })}
                disabled={state.future.length === 0}
                className="cursor-pointer flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent disabled:opacity-30 disabled:pointer-events-none"
              >
                <Redo2 className="h-3.5 w-3.5" />
                Redo
              </button>
            </div>
          </div>
        </div>

        <div className="mx-4 border-t border-sidebar-border" />

        {/* Annotations List */}
        <div className="flex-1 overflow-y-auto px-0 py-3">
          <p className="mb-2 px-4 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/60">
            Layers ({annotations.length})
          </p>
          <AnnotationList
            annotations={annotations}
            selectedId={selectedId}
            onSelect={setSelectedId}
            onDelete={(id) => dispatch({ type: "DELETE", payload: id })}
          />
        </div>

        <div className="mx-4 border-t border-sidebar-border" />

        {/* Bottom actions */}
        <div className="px-4 py-3 flex flex-col gap-1.5">
          <button
            onClick={handleExport}
            disabled={annotations.length === 0}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent disabled:opacity-30"
          >
            <Download className="h-3.5 w-3.5" />
            Export JSON
          </button>
          <button
            onClick={() => importRef.current?.click()}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent"
          >
            <Upload className="h-3.5 w-3.5" />
            Import Annotations
          </button>
          <input
            ref={importRef}
            type="file"
            accept=".json"
            className="hidden"
            onChange={handleImport}
          />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex flex-1 flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex h-12 items-center justify-between border-b border-border bg-card px-5 shrink-0">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1">
              <MousePointer2 className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs font-medium text-muted-foreground capitalize">
                {tool}
              </span>
            </div>
            {file && (
              <span className="text-xs text-muted-foreground">{file.name}</span>
            )}
          </div>
          <button
            onClick={() => pdfRef.current?.click()}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground shadow-sm shadow-primary/20 transition-all hover:bg-primary/90 hover:shadow-md hover:shadow-primary/30"
          >
            <FileUp className="h-3.5 w-3.5" />
            {file ? "Change PDF" : "Upload PDF"}
          </button>
          <input
            ref={pdfRef}
            type="file"
            accept=".pdf"
            className="hidden"
            onChange={handlePdfUpload}
            aria-label="upload pdf"
          />
        </header>

        {/* Canvas Area */}
        <div className="relative flex-1 overflow-auto bg-canvas">
          {!file ? (
            <div className="flex h-full flex-col items-center justify-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-muted/80 shadow-inner">
                <FileUp className="h-8 w-8 text-muted-foreground/50" />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-foreground/70">
                  No PDF loaded
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Upload a PDF file to start annotating
                </p>
              </div>
              <button
                onClick={() => pdfRef.current?.click()}
                className="mt-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
              >
                Choose PDF File
              </button>
            </div>
          ) : (
            <div className="relative inline-block m-8">
              <PDFViewer file={file} />
              <AnnotationCanvas
                annotations={annotations}
                tool={tool}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onAdd={(a) => dispatch({ type: "ADD", payload: a })}
                onUpdate={(a) => dispatch({ type: "UPDATE", payload: a })}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
