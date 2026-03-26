import { Annotation } from "../types/annotation";
import { Square, Circle, Minus, Type, Trash2 } from "lucide-react";

interface Props {
  annotations: Annotation[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onDelete: (id: string) => void;
}

const iconMap = {
  rectangle: Square,
  circle: Circle,
  line: Minus,
  text: Type,
};

export default function AnnotationList({
  annotations,
  selectedId,
  onSelect,
  onDelete,
}: Props) {
  if (annotations.length === 0) {
    return (
      <div className="px-4 py-8 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/60">
          <Square className="h-5 w-5 text-muted-foreground/60" />
        </div>
        <p className="text-xs text-muted-foreground/60 font-medium">
          No annotations yet
        </p>
        <p className="text-xs text-muted-foreground/40 mt-1">
          Click on the canvas to add shapes
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-1 px-2">
      {annotations.map((a) => {
        const Icon = iconMap[a.type];
        const isSelected = a.id === selectedId;

        return (
          <div
            key={a.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelect(a.id)}
            className={`group flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-all duration-150 ${
              isSelected
                ? "bg-primary/15 text-primary ring-1 ring-primary/30"
                : "text-sidebar-foreground hover:bg-sidebar-accent"
            }`}
          >
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md transition-colors ${
                isSelected ? "bg-primary/20" : "bg-sidebar-accent"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </div>

            <div className="flex-1 min-w-0">
              <span className="font-medium capitalize text-xs">{a.type}</span>
              {a.type === "text" && (
                <p className="text-[10px] text-muted-foreground truncate mt-0.5">
                  {a.text}
                </p>
              )}
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(a.id);
              }}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-destructive/20 hover:text-destructive"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
