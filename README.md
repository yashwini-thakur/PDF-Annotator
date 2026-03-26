# 📄 PDF Annotation Editor (React + Next.js)

A lightweight PDF annotation tool built with **Next.js** and **TypeScript** that allows users to load a PDF and add, edit, and manage annotations such as shapes and text.

---

## 🚀 Features

### ✅ Core Features

- Load and display PDF (first page for MVP)
- Upload custom PDF files
- Add annotations:
  - Rectangle
  - Circle
  - Line
  - Text

- Select, move, and delete annotations
- Simple toolbar for tool selection
- Export annotations as JSON
- Import annotations from JSON

---

### ✨ Advanced Features

- Undo / Redo functionality
- Resize and rotate annotations
- Annotation list panel (select & delete from sidebar)
- Keyboard support (Delete key)
- Clean and responsive UI

---

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript (strict typing)
- **PDF Rendering:** react-pdf
- **Canvas & Drawing:** Konva + react-konva
- **State Management:** React `useReducer`
- **Styling:** Tailwind CSS

---

## 🧠 Key Design Decisions

### 1. Canvas Overlay Architecture

- PDF is rendered using `react-pdf`
- Annotation layer is built using `react-konva`
- Canvas is positioned absolutely on top of the PDF

---

### 2. Annotation Data Model

- Strongly typed annotation system using TypeScript
- Base annotation extended for each type (rectangle, circle, line, text)
- Supports transformation properties like position and rotation

---

### 3. State Management (Undo/Redo)

- Implemented using a history-based reducer:
  - `past`
  - `present`
  - `future`

- Enables efficient undo/redo without external libraries

---

### 4. Text Editing Strategy

- Canvas cannot handle text input directly
- Used hybrid approach:
  - HTML `<input>` for editing
  - Konva `Text` for rendering

---

### 5. Shape Transformations

- Used Konva `Transformer` for resize/rotate
- Custom logic per shape:
  - Rectangle → width/height
  - Circle → radius
  - Line → points array
  - Text → font size scaling

---

## ⚙️ Setup & Run

```bash
# Clone the repository
git clone <your-repo-link>

# Install dependencies
npm install

# Run development server
npm run dev
```

Open: http://localhost:3000

---

## 📂 Project Structure

```
app/
  components/
    PDFViewer.tsx
    AnnotationCanvas.tsx
    AnnotationList.tsx
  store/
    annotationReducer.ts
  types/
    annotation.ts
  page.tsx
```

---

## 🧪 Testing (Optional)

- Unit test: annotation reducer logic (add/update/delete)
- UI test: adding text or shapes

---

## ⚠️ Known Limitations

- Only first page of PDF is supported (MVP scope)
- No persistence of annotations inside actual PDF file (JSON only)

---

## 🔮 Future Improvements

- Multi-page PDF support
- Resize handles with better UX
- Annotation grouping/layers
- Export annotated PDF
- Zoom and pan support

---

## 📌 Notes

- No paid/proprietary SDKs were used
- Fully built using open-source libraries
- Focused on clean architecture and type safety (no unnecessary `any` usage)

---

## 🎥 Demo

Link: https://drive.google.com/file/d/1W-C85xjTqnmxpMOsioFBZq4dKaTRma0h/view?usp=sharing

---

## 🙌 Author

Yashwini Thakur
