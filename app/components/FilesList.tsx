"use client";

import { useEffect } from "react";
import { useFileSystem } from "../context/FileSystemContext";
import { Folder, File as FileIcon } from "lucide-react";

export default function FileList() {
  const {
    currentFolder,
    selectedNodeId,
    editingNodeId,
    setSelectedNodeId,
    openFolder,
    renameItem,
    deleteSelectedNode,
    startRename,
    selectedNode,
    cancelRename,
  } = useFileSystem();

  const items = currentFolder?.children || [];
console.log("Rendering FilesList with items:", items);
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;

      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (editingNodeId) return;

      const currentIndex = items.findIndex(
        (item) => item.id === selectedNodeId,
      );

      if (e.key === "ArrowDown") {
        e.preventDefault();

        if (items.length === 0) return;

        if (currentIndex === -1) {
          setSelectedNodeId(items[0].id);
          return;
        }

        const nextItem = items[currentIndex + 1];
        if (nextItem) {
          setSelectedNodeId(nextItem.id);
        }

        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();

        if (items.length === 0) return;

        if (currentIndex === -1) {
          setSelectedNodeId(items[0].id);
          return;
        }

        const previousItem = items[currentIndex - 1];
        if (previousItem) {
          setSelectedNodeId(previousItem.id);
        }

        return;
      }

      if (!selectedNodeId) return;

      if (e.key === "Delete") {
        e.preventDefault();
        deleteSelectedNode();
      }

      if (e.key === "F2") {
        e.preventDefault();
        startRename();
      }

      if (e.key === "Enter") {
        e.preventDefault();

        if (selectedNode?.type === "folder") {
          openFolder(selectedNode.id);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [
    items,
    selectedNodeId,
    selectedNode,
    editingNodeId,
    setSelectedNodeId,
    deleteSelectedNode,
    startRename,
    openFolder,
  ]);

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[420px] overflow-hidden rounded-lg border border-gray-200">
        <div className="grid grid-cols-[1fr_120px] border-b border-gray-200 bg-gray-50 px-4 py-3 text-sm font-semibold">
          <span>Name</span>
          <span>Type</span>
        </div>

        {items.length === 0 ? (
          <div className="px-4 py-10 text-center text-sm text-gray-500">
            This folder is empty.
          </div>
        ) : (
          items.map((item) => {
            const isSelected = selectedNodeId === item.id;
            const isEditing = editingNodeId === item.id;

            return (
              <div
                key={item.id}
                onClick={() => setSelectedNodeId(item.id)}
                className={`grid cursor-pointer grid-cols-[1fr_120px] border-b border-gray-200 px-4 py-3 text-sm last:border-b-0 ${
                  isSelected
                    ? "bg-blue-50 ring-1 ring-inset ring-blue-200"
                    : "hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  {item.type === "folder" ? (
                    <Folder size={16} className="shrink-0 text-blue-600" />
                  ) : (
                    <FileIcon size={16} className="shrink-0 text-gray-500" />
                  )}

                  {isEditing ? (
                    <input
                      autoFocus
                      defaultValue={item.name}
                      onClick={(e) => e.stopPropagation()}
                      onBlur={(e) => renameItem(item.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          e.stopPropagation();

                          renameItem(
                            item.id,
                            (e.target as HTMLInputElement).value,
                          );
                          return;
                        }

                        if (e.key === "Escape") {
                          e.preventDefault();
                          e.stopPropagation();

                          cancelRename();
                        }
                      }}
                      className="w-full rounded border border-gray-300 bg-white px-2 py-1 text-sm outline-none focus:border-blue-400"
                    />
                  ) : (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedNodeId(item.id);

                        if (item.type === "folder") {
                          openFolder(item.id);
                        }
                      }}
                      className={`truncate text-left ${
                        item.type === "folder"
                          ? "font-medium text-blue-700 hover:underline"
                          : "text-gray-800"
                      }`}
                    >
                      {item.name}
                    </button>
                  )}
                </div>

                <span className="text-gray-600">{item.type}</span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
