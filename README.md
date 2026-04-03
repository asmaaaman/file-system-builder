#  File Explorer App

A simple file explorer built with **Next.js, React, and TypeScript**, inspired by the basic behavior of desktop file systems.

---

##  Features

*  Navigate folders using a hierarchical sidebar
*  View files and folders inside the current directory
*  Create new folders (with inline rename)
*  Rename files and folders
*  Delete items with confirmation
*  Keyboard support:

  * `Arrow Up / Down` → navigate items
  * `Enter` → open folder
  * `F2` → rename
  * `Delete` → remove item
* 📱 Responsive layout

---

## Architecture & Decisions

### 1. State Management

Used **React Context API** to manage:

* current folder
* selected item
* editing state
* file tree

This avoids prop drilling and keeps logic centralized.

---

### 2. Data Structure

The file system is represented as a **recursive tree**:

```ts
type FileNode = {
  id: string;
  name: string;
  type: "file" | "folder";
  children?: FileNode[];
};
```

---

### 3. Separation of Concerns

* `Sidebar` → navigation (folders only)
* `FileList` → files + folders in current directory
* `Toolbar` → actions (create, rename, delete)
* `Breadcrumbs` → current path navigation

This keeps the UI clean and predictable.

---

### 4. UX Decisions

* Creating a folder automatically enters rename mode
* Keyboard shortcuts mimic desktop behavior
* Selection is visually highlighted
* Inline editing for fast interactions

---

### 5. Performance

* `useMemo` used for derived state:

  * current folder
  * current path
  * selected node

* `useCallback` used to stabilize actions and prevent unnecessary re-renders

---

##  Tech Stack

* Next.js (App Router)
* React
* TypeScript
* Tailwind CSS
* Lucide Icons

---

##  Getting Started

```bash
pnpm install
pnpm run dev
```

---

##  Future Improvements

* Drag & drop support
* Multi-select
* Context menu (right click)
* File preview
* Persist data (localStorage / API)

---

##  Notes

This project focuses on **interaction design and state management**, simulating how a real file system behaves in a simplified environment.
