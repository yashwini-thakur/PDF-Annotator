"use client";

import {
  Stage,
  Layer,
  Rect,
  Circle,
  Line,
  Text,
  Transformer,
} from "react-konva";
import Konva from "konva";
import { useState, useRef, useEffect } from "react";
import { Annotation } from "../types/annotation";

interface Props {
  annotations: Annotation[];
  tool: "rectangle" | "circle" | "line" | "text";
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onAdd: (annotation: Annotation) => void;
  onUpdate: (annotation: Annotation) => void;
}

export default function AnnotationCanvas({
  annotations,
  onAdd,
  tool,
  selectedId,
  onSelect,
  onUpdate,
}: Props) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState("");
  const [inputPosition, setInputPosition] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const selectedNodeRef = useRef<Konva.Node | null>(null);
  const transformerRef = useRef<Konva.Transformer | null>(null);

  useEffect(() => {
    if (selectedNodeRef.current && transformerRef.current) {
      transformerRef.current.nodes([selectedNodeRef.current]);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [selectedId]);

  return (
    <>
      <Stage
        data-testid="stage"
        width={800}
        height={1200}
        onClick={(e) => {
          const target = e.target as unknown as {
            getStage?: () => {
              getPointerPosition: () => { x: number; y: number } | null;
            };
          };

          const stage = target.getStage?.();
          if (!stage) return;

          const pointer = stage.getPointerPosition();
          if (!pointer) return;

          if (tool === "text") {
            const id = crypto.randomUUID();
            setEditingId(id);
            setEditingText("");
            setInputPosition({ x: pointer.x, y: pointer.y });
            return;
          }

          if (e.target === e.target.getStage()) {
            onSelect(null);
          }

          let newAnnotation: Annotation;

          if (tool === "rectangle") {
            newAnnotation = {
              id: crypto.randomUUID(),
              type: "rectangle",
              x: pointer.x,
              y: pointer.y,
              width: 100,
              height: 80,
            };
          } else if (tool === "circle") {
            newAnnotation = {
              id: crypto.randomUUID(),
              type: "circle",
              x: pointer.x,
              y: pointer.y,
              radius: 50,
            };
          } else {
            newAnnotation = {
              id: crypto.randomUUID(),
              type: "line",
              x: pointer.x,
              y: pointer.y,
              points: [pointer.x, pointer.y, pointer.x + 100, pointer.y + 50],
            };
          }

          onAdd(newAnnotation);
        }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 10,
        }}
      >
        <Layer>
          {annotations.map((a) => {
            if (a.type === "rectangle") {
              return (
                <Rect
                  key={a.id}
                  x={a.x}
                  y={a.y}
                  width={a.width}
                  height={a.height}
                  stroke="#0EA5E9"
                  strokeWidth={2}
                  fill="rgba(14,165,233,0.08)"
                  draggable
                  onClick={(e) => {
                    e.cancelBubble = true;
                    onSelect(a.id);
                  }}
                  rotation={a.rotation ?? 0}
                  ref={(node) => {
                    if (a.id === selectedId) selectedNodeRef.current = node;
                  }}
                  onTransformEnd={() => {
                    const node = selectedNodeRef.current;
                    if (!node) return;
                    const scaleX = node.scaleX();
                    const scaleY = node.scaleY();
                    node.scaleX(1);
                    node.scaleY(1);
                    onUpdate({
                      ...a,
                      x: node.x(),
                      y: node.y(),
                      width: Math.max(20, node.width() * scaleX),
                      height: Math.max(20, node.height() * scaleY),
                      rotation: node.rotation(),
                    });
                  }}
                />
              );
            }

            if (a.type === "circle") {
              return (
                <Circle
                  key={a.id}
                  x={a.x}
                  y={a.y}
                  radius={a.radius}
                  stroke="#0EA5E9"
                  strokeWidth={2}
                  fill="rgba(14,165,233,0.08)"
                  draggable
                  onClick={(e) => {
                    e.cancelBubble = true;
                    onSelect(a.id);
                  }}
                  rotation={a.rotation ?? 0}
                  ref={(node) => {
                    if (a.id === selectedId) selectedNodeRef.current = node;
                  }}
                  onTransformEnd={() => {
                    const node = selectedNodeRef.current;
                    if (!node) return;
                    const scaleX = node.scaleX();
                    const scaleY = node.scaleY();
                    node.scaleX(1);
                    node.scaleY(1);
                    const scale = (scaleX + scaleY) / 2;
                    onUpdate({
                      ...a,
                      x: node.x(),
                      y: node.y(),
                      radius: Math.max(10, a.radius * scale),
                      rotation: node.rotation(),
                    });
                  }}
                />
              );
            }

            if (a.type === "line") {
              return (
                <Line
                  key={a.id}
                  points={a.points}
                  stroke="#0EA5E9"
                  strokeWidth={2}
                  draggable
                  onClick={(e) => {
                    e.cancelBubble = true;
                    onSelect(a.id);
                  }}
                  ref={(node) => {
                    if (a.id === selectedId) selectedNodeRef.current = node;
                  }}
                  rotation={a.rotation ?? 0}
                  onTransformEnd={() => {
                    const node = selectedNodeRef.current;
                    if (!node) return;
                    const scaleX = node.scaleX();
                    const scaleY = node.scaleY();
                    const newPoints = a.points.map((point, index) =>
                      index % 2 === 0 ? point * scaleX : point * scaleY,
                    );
                    node.scaleX(1);
                    node.scaleY(1);
                    onUpdate({
                      ...a,
                      x: node.x(),
                      y: node.y(),
                      points: newPoints,
                      rotation: node.rotation(),
                    });
                  }}
                />
              );
            }

            if (a.type === "text") {
              return (
                <Text
                  key={a.id}
                  x={a.x}
                  y={a.y}
                  text={a.text}
                  fontSize={a.fontSize ?? 18}
                  fill="#000"
                  draggable
                  onClick={(e) => {
                    e.cancelBubble = true;
                    onSelect(a.id);
                  }}
                  onDblClick={(e) => {
                    e.cancelBubble = true;
                    setEditingId(a.id);
                    setEditingText(a.text);
                    setInputPosition({ x: a.x, y: a.y });
                  }}
                  rotation={a.rotation ?? 0}
                  ref={(node) => {
                    if (a.id === selectedId) selectedNodeRef.current = node;
                  }}
                  onTransformEnd={() => {
                    const node = selectedNodeRef.current;
                    if (!node) return;
                    const scaleX = node.scaleX();
                    node.scaleX(1);
                    node.scaleY(1);
                    onUpdate({
                      ...a,
                      x: node.x(),
                      y: node.y(),
                      rotation: node.rotation(),
                      fontSize: Math.max(12, (a.fontSize ?? 18) * scaleX),
                    });
                  }}
                />
              );
            }

            return null;
          })}
          {selectedId && <Transformer ref={transformerRef} />}
        </Layer>
      </Stage>
      {editingId && inputPosition && (
        <input
          autoFocus
          className="absolute z-50 border-2 border-primary bg-card px-2 py-1 text-sm font-sans rounded shadow-lg outline-none focus:ring-2 focus:ring-primary/50"
          style={{
            left: inputPosition.x,
            top: inputPosition.y,
          }}
          value={editingText}
          onChange={(e) => setEditingText(e.target.value)}
          onBlur={() => {
            if (!editingId || !inputPosition) return;
            if (annotations.find((a) => a.id === editingId)) {
              onUpdate({
                id: editingId,
                type: "text",
                x: inputPosition.x,
                y: inputPosition.y,
                text: editingText,
              });
            } else {
              onAdd({
                id: editingId,
                type: "text",
                x: inputPosition.x,
                y: inputPosition.y,
                text: editingText,
              });
            }
            setEditingId(null);
            setEditingText("");
            setInputPosition(null);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") (e.target as HTMLInputElement).blur();
          }}
        />
      )}
    </>
  );
}
