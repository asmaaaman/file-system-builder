"use client";

import { useFileSystem } from "../context/FileSystemContext";

export default function Toolbar() {
  const { selectedNode, createFolder, startRename, deleteSelectedNode } =
    useFileSystem();

  const hasSelection = Boolean(selectedNode);

  return (
    <div className="mb-4 flex flex-wrap gap-2">
      <button
        onClick={createFolder}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm text-white"
      >
        New
      </button>

      <button
        onClick={startRename}
        disabled={!hasSelection}
        className={`rounded-md border px-4 py-2 text-sm ${
          hasSelection
            ? "text-black border-gray-300 hover:bg-gray-100"
            : "cursor-not-allowed text-gray-400 border-gray-300"
        }`}
      >
        Rename
      </button>

      <button
        onClick={deleteSelectedNode}
        disabled={!hasSelection}
        className={`rounded-md border px-4 py-2 text-sm ${
          hasSelection
            ? "border-red-200 text-red-600 hover:bg-red-50"
            : "cursor-not-allowed text-gray-400"
        }`}
      >
        Delete
      </button>
    </div>
  );
}
