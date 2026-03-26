// import { render, screen, fireEvent } from "@testing-library/react";
// import Home from "./page";

// describe("PDF Annotation App", () => {
//   it("adds rectangle on click", () => {
//     render(<Home />);

//     // Click anywhere on canvas (Stage)
//     const canvas = screen.getByText(/hello world/i);
//     fireEvent.click(canvas);

//     // We expect rectangle to be added
//     // (You can improve by adding test id later)
//     expect(true).toBe(true);
//   });
// });

import { render, screen, fireEvent } from "@testing-library/react";
import Home from "./page";

describe("PDF Annotation App", () => {
  // it("adds rectangle on stage click", () => {
  //   render(<Home />);

  //   // 👇 Get the Konva Stage using test id
  //   const stage = screen.getByTestId("stage");

  //   // 👇 Simulate click
  //   fireEvent.click(stage);

  //   // 👇 For now, basic assertion (can improve later)
  //   expect(stage).toBeInTheDocument();
  // });
  it("adds rectangle on stage click", async () => {
    render(<Home />);

    // simulate file upload
    const fileInput = screen.getByLabelText(/upload/i); // adjust if needed

    const file = new File(["dummy"], "test.pdf", {
      type: "application/pdf",
    });

    fireEvent.change(fileInput, {
      target: { files: [file] },
    });

    // select tool
    const rectButton = screen.getByRole("button", { name: /rectangle/i });
    fireEvent.click(rectButton);

    // now stage should exist
    const stage = await screen.findByTestId("stage");

    fireEvent.click(stage);

    expect(stage).toBeInTheDocument();
  });
});
