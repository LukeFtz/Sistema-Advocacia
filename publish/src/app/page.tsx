import TextEditor from "@/components/texteditor/TextEditor";
import dynamic from "next/dynamic";

// const TextEditor = dynamic(() => import("../components/texteditor/TextEditor"));

export default function Home() {
  return (
    <main className="flex h-screen flex-col items-center justify-between p-24">
      <div className="w-10/12 h-1/2">
        <TextEditor />
      </div>
    </main>
  );
}
