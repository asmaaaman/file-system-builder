"use client";

import { Folder } from "lucide-react";
import { useFileSystem } from "../context/FileSystemContext";
import { FileNode } from "../types/files-system";

export default function Sidebar() {
  const { tree, currentFolderId, openFolder } = useFileSystem();

  const getVisibleFolders = (node: FileNode): FileNode[] => {
    if (node.type !== "folder") return [];

    let folders: FileNode[] = [node];

    node.children?.forEach((child) => {
      if (child.type === "folder") {
        folders = [...folders, ...getVisibleFolders(child)];
      }
    });

    return folders;
  };

  const visibleFolders = getVisibleFolders(tree);

  const handleSidebarKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const currentIndex = visibleFolders.findIndex(
      (folder) => folder.id === currentFolderId,
    );

    if (currentIndex === -1) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();

      const nextFolder = visibleFolders[currentIndex + 1];
      if (nextFolder) {
        openFolder(nextFolder.id);
      }
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();

      const previousFolder = visibleFolders[currentIndex - 1];
      if (previousFolder) {
        openFolder(previousFolder.id);
      }
    }

    if (e.key === "Enter") {
      e.preventDefault();
      openFolder(currentFolderId);
    }
  };

  const renderFolders = (node: FileNode, level = 0) => {
    if (node.type !== "folder") return null;

    return (
      <div key={node.id}>
        <button
          onClick={() => openFolder(node.id)}
          className={`flex w-full items-center gap-2 rounded px-2 py-1 text-left text-sm transition-colors ${
            currentFolderId === node.id
              ? "bg-blue-100 font-semibold text-blue-700"
              : "text-gray-700 hover:bg-gray-100"
          }`}
          style={{ paddingLeft: `${level * 16 + 8}px` }}
        >
          <Folder
            size={16}
            className={
              currentFolderId === node.id ? "text-blue-600" : "text-gray-500"
            }
          />

          <span className="truncate">{node.name}</span>
        </button>

        {node.children?.map((child) =>
          child.type === "folder" ? renderFolders(child, level + 1) : null,
        )}
      </div>
    );
  };

  return (
    <aside
      tabIndex={0}
      onKeyDown={handleSidebarKeyDown}
      className="border-b border-gray-200 bg-gray-50 p-4 outline-none md:border-b-0 md:border-r"
    >
      <div className="max-h-56 space-y-1 overflow-y-auto pr-1 md:max-h-none">
        {renderFolders(tree)}
      </div>
    </aside>
  );
}
