export type AnnotationType = "rectangle" | "circle" | "line" | "text";

export interface BaseAnnotation {
  id: string;
  type: AnnotationType;
  x: number;
  y: number;
}

export interface RectangleAnnotation extends BaseAnnotation {
  type: "rectangle";
  width: number;
  height: number;
}

export interface CircleAnnotation extends BaseAnnotation {
  type: "circle";
  radius: number;
}

export interface LineAnnotation extends BaseAnnotation {
  type: "line";
  points: number[]; // [x1, y1, x2, y2]
}

export interface TextAnnotation extends BaseAnnotation {
  type: "text";
  text: string;
}

export type Annotation =
  | RectangleAnnotation
  | CircleAnnotation
  | LineAnnotation
  | TextAnnotation;

export interface BaseAnnotation {
  id: string;
  type: AnnotationType;
  x: number;
  y: number;
  rotation?: number;
}

export interface HistoryState {
  past: Annotation[][];
  present: Annotation[];
  future: Annotation[][];
}

export interface TextAnnotation extends BaseAnnotation {
  type: "text";
  text: string;
  fontSize?: number; // ✅ ADD THIS
}
