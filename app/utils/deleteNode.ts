import { FileNode } from "../types/files-system";

export const deleteNode = (
  node: FileNode,
  targetId: string
): FileNode => {
  if (!node.children) {
    return node;
  }

  return {
    ...node,
    children: node.children
      .filter((child) => child.id !== targetId)
      .map((child) => deleteNode(child, targetId)),
  };
};