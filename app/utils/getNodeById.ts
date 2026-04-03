import { FileNode } from "../types/files-system";

export const getNodeById = (
  node: FileNode,
  targetId: string
): FileNode | null => {
  if (node.id === targetId) {
    return node;
  }

  if (!node.children) {
    return null;
  }

  for (const child of node.children) {
    const foundNode = getNodeById(child, targetId);

    if (foundNode) {
      return foundNode;
    }
  }

  return null;
};