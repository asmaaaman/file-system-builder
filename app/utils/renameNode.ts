import { FileNode } from "../types/files-system";

export const renameNode = (
  node: FileNode,
  targetId: string,
  newName: string
): FileNode => {
  if (node.id === targetId) {
    return {
      ...node,
      name: newName,
    };
  }

  if (!node.children) {
    return node;
  }

  return {
    ...node,
    children: node.children.map((child) =>
      renameNode(child, targetId, newName)
    ),
  };
};