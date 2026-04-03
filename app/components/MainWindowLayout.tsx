"use client";

import Sidebar from "./SideBarTree";
import Toolbar from "./Toolbar";
import Breadcrumbs from "./BreadCrumbs";
import FileList from "./FilesList";

export default function FileExplorer() {
  return (
    <div className="min-h-screen bg-gray-100 p-4 ">
      <h2 className="text-lg font-semibold md:text-xl text-center mb-6 text-gray-800">
        File Explorer
      </h2>

      <div className="mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-xl bg-white shadow md:grid-cols-[260px_1fr]">
        <Sidebar />

        <div className="p-4">
          <Breadcrumbs />
          <Toolbar />
          <FileList />
        </div>
      </div>
    </div>
  );
}
