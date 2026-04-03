import { FileNode } from '../types/files-system';

export const getFolderById = (
  node: FileNode,
  folderId: string
): FileNode | null => {
  if (node.id === folderId) {
    return node;
  }

  if (!node.children) {
    return null;
  }

  for (const child of node.children) {
    const foundFolder = getFolderById(child, folderId);

    if (foundFolder) {
      return foundFolder;
    }
  }

  return null;
};