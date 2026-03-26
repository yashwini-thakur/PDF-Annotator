import { Annotation, HistoryState } from "../types/annotation";

type Action =
  | { type: "ADD"; payload: Annotation }
  | { type: "UPDATE"; payload: Annotation }
  | { type: "DELETE"; payload: string }
  | { type: "SET"; payload: Annotation[] }
  | { type: "UNDO" }
  | { type: "REDO" };

export function annotationReducer(
  state: HistoryState,
  action: Action,
): HistoryState {
  const { past, present, future } = state;

  switch (action.type) {
    case "ADD":
    case "UPDATE":
    case "DELETE":
    case "SET": {
      let newPresent: Annotation[];

      if (action.type === "ADD") {
        newPresent = [...present, action.payload];
      } else if (action.type === "UPDATE") {
        newPresent = present.map((a) =>
          a.id === action.payload.id ? action.payload : a,
        );
      } else if (action.type === "DELETE") {
        newPresent = present.filter((a) => a.id !== action.payload);
      } else {
        newPresent = action.payload;
      }

      return {
        past: [...past, present],
        present: newPresent,
        future: [],
      };
    }

    case "UNDO": {
      if (past.length === 0) return state;

      const previous = past[past.length - 1];
      return {
        past: past.slice(0, -1),
        present: previous,
        future: [present, ...future],
      };
    }

    case "REDO": {
      if (future.length === 0) return state;

      const next = future[0];
      return {
        past: [...past, present],
        present: next,
        future: future.slice(1),
      };
    }

    default:
      return state;
  }
}
