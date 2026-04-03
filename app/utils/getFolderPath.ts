import { FileNode } from "../types/files-system";

export const getFolderPath = (
  node: FileNode,
  targetId: string,
  currentPath: FileNode[] = []
): FileNode[] | null => {
  const newPath = [...currentPath, node];

  if (node.id === targetId) {
    return newPath;
  }

  if (!node.children) {
    return null;
  }

  for (const child of node.children) {
    if (child.type === "folder") {
      const foundPath = getFolderPath(child, targetId, newPath);

      if (foundPath) {
        return foundPath;
      }
    }
  }

  return null;
};