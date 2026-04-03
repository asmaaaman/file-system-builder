import { FileNode } from "../types/files-system";


export const addFolder = (
  node: FileNode,
  parentId: string,
  newFolder: FileNode
): FileNode => {
  if (node.id === parentId && node.type === "folder") {
    return {
      ...node,
      children: [...(node.children || []), newFolder],
    };
  }

  if (!node.children) return node;

  return {
    ...node,
    children: node.children.map((child) =>
      addFolder(child, parentId, newFolder)
    ),
  };
};


