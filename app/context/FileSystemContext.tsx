"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
  ReactNode,
  useCallback,
} from "react";
import { FileNode } from "../types/files-system";
import { fileData } from "../data/fileSystems";
import { getFolderById } from "../utils/getFolderById";
import { getFolderPath } from "../utils/getFolderPath";
import { getNodeById } from "../utils/getNodeById";
import { addFolder } from "../utils/addFolder";
import { renameNode } from "../utils/renameNode";
import { deleteNode } from "../utils/deleteNode";

interface FileSystemContextType {
  tree: FileNode;
  currentFolderId: string;
  selectedNodeId: string | null;
  editingNodeId: string | null;
  currentFolder: FileNode | null;
  currentPath: FileNode[];
  selectedNode: FileNode | null;
  setSelectedNodeId: (id: string | null) => void;
  openFolder: (folderId: string) => void;
  createFolder: () => void;
  startRename: () => void;
  renameItem: (nodeId: string, newName: string) => void;
  deleteSelectedNode: () => void;
  cancelRename: () => void;
}

const FileSystemContext = createContext<FileSystemContextType | null>(null);

export function FileSystemProvider({ children }: { children: ReactNode }) {
  const [tree, setTree] = useState<FileNode>(fileData);
  const [currentFolderId, setCurrentFolderId] = useState("2");
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [editingNodeId, setEditingNodeId] = useState<string | null>(null);

  const currentFolder = useMemo(() => {
    return getFolderById(tree, currentFolderId);
  }, [tree, currentFolderId]);

  const currentPath = useMemo(() => {
    return getFolderPath(tree, currentFolderId) || [];
  }, [tree, currentFolderId]);

  const selectedNode = useMemo(() => {
    if (!selectedNodeId) return null;
    return getNodeById(tree, selectedNodeId);
  }, [tree, selectedNodeId]);

  const openFolder = useCallback((folderId: string) => {
    setCurrentFolderId(folderId);
    setSelectedNodeId(null);
    setEditingNodeId(null);
  }, []);

  const createFolder = useCallback(() => {
    const newId = Date.now().toString();

    const newFolder: FileNode = {
      id: newId,
      name: "New Folder",
      type: "folder",
      children: [],
    };

    setTree((prevTree) => addFolder(prevTree, currentFolderId, newFolder));
    setSelectedNodeId(newId);
    setEditingNodeId(newId);
  }, [currentFolderId]);

  const startRename = useCallback(() => {
    if (!selectedNodeId) return;
    if (editingNodeId === selectedNodeId) return;

    setEditingNodeId(selectedNodeId);
  }, [selectedNodeId, editingNodeId]);

  const cancelRename = useCallback(() => {
    setEditingNodeId(null);
  }, []);

  const renameItem = useCallback((nodeId: string, newName: string) => {
    setTree((prevTree) => {
      const currentNode = getNodeById(prevTree, nodeId);

      if (!currentNode) return prevTree;

      const trimmedName = newName.trim();
      const finalName = trimmedName || currentNode.name;

      return renameNode(prevTree, nodeId, finalName);
    });

    setSelectedNodeId(nodeId);
    setEditingNodeId(null);
  }, []);

  const deleteSelectedNode = useCallback(() => {
    if (!selectedNodeId || !selectedNode) return;

    const isConfirmed = window.confirm(
      `Are you sure you want to delete "${selectedNode.name}"?`,
    );

    if (!isConfirmed) return;

    setTree((prevTree) => deleteNode(prevTree, selectedNodeId));
    setSelectedNodeId(null);
    setEditingNodeId(null);
  }, [selectedNodeId, selectedNode]);

  const value = useMemo(
    () => ({
      tree,
      currentFolderId,
      selectedNodeId,
      editingNodeId,
      currentFolder,
      currentPath,
      selectedNode,
      setSelectedNodeId,
      openFolder,
      createFolder,
      startRename,
      renameItem,
      deleteSelectedNode,
      cancelRename,
    }),
    [
      tree,
      currentFolderId,
      selectedNodeId,
      editingNodeId,
      currentFolder,
      currentPath,
      selectedNode,
      openFolder,
      createFolder,
      startRename,
      renameItem,
      deleteSelectedNode,
      cancelRename,
    ],
  );

  return (
    <FileSystemContext.Provider value={value}>
      {children}
    </FileSystemContext.Provider>
  );
}

export function useFileSystem() {
  const context = useContext(FileSystemContext);

  if (!context) {
    throw new Error("useFileSystem must be used inside FileSystemProvider");
  }

  return context;
}
