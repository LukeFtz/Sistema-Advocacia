import TextEditor from "./Editor";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <div className="w-10/12 h-1/2">
        <TextEditor />
      </div>
    </main>
  );
}
