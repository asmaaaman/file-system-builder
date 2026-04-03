import FileExplorer from "./components/MainWindowLayout";
import { FileSystemProvider } from "./context/FileSystemContext";

export default function Home() {
  return (
    <FileSystemProvider>
      <FileExplorer />
    </FileSystemProvider>
  );
}
