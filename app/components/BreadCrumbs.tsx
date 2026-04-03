"use client";

import { useFileSystem } from "../context/FileSystemContext";

export default function Breadcrumbs() {
  const { currentPath, openFolder } = useFileSystem();

  return (
    <div className="mb-4 overflow-x-auto whitespace-nowrap text-sm text-gray-500">
      {currentPath.map((item, index) => {
        const isLast = index === currentPath.length - 1;

        return (
          <span key={item.id}>
            {isLast ? (
              <span className="font-medium text-gray-800">{item.name}</span>
            ) : (
              <button
                onClick={() => openFolder(item.id)}
                className="text-blue-600 hover:underline"
              >
                {item.name}
              </button>
            )}

            {!isLast && <span className="mx-1 text-gray-400">{">"}</span>}
          </span>
        );
      })}
    </div>
  );
}
