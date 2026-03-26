import { annotationReducer } from "./annotationReducer";
import { Annotation } from "../types/annotation";

const initialState = {
  past: [],
  present: [],
  future: [],
};

const mockRect: Annotation = {
  id: "1",
  type: "rectangle",
  x: 10,
  y: 20,
  width: 100,
  height: 80,
};

describe("annotationReducer", () => {
  it("should add annotation", () => {
    const state = annotationReducer(initialState, {
      type: "ADD",
      payload: mockRect,
    });

    expect(state.present.length).toBe(1);
    expect(state.present[0].id).toBe("1");
  });

  it("should update annotation", () => {
    const stateWithItem = {
      ...initialState,
      present: [mockRect],
    };

    const updated = { ...mockRect, x: 50 };

    const state = annotationReducer(stateWithItem, {
      type: "UPDATE",
      payload: updated,
    });

    expect(state.present[0].x).toBe(50);
  });

  it("should delete annotation", () => {
    const stateWithItem = {
      ...initialState,
      present: [mockRect],
    };

    const state = annotationReducer(stateWithItem, {
      type: "DELETE",
      payload: "1",
    });

    expect(state.present.length).toBe(0);
  });

  it("should undo action", () => {
    const state1 = annotationReducer(initialState, {
      type: "ADD",
      payload: mockRect,
    });

    const state2 = annotationReducer(state1, { type: "UNDO" });

    expect(state2.present.length).toBe(0);
  });
});
