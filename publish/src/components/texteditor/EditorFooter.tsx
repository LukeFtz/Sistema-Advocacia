"use client";
import { textEdittComponent } from "@/utilities/types";
import { useCurrentEditor } from "@tiptap/react";
import React, { memo, useEffect } from "react";

// import { Container } from './styles';
// const TextEditor = memo(function TextEditorComponent({
//   setTextCont,
//   content,
// }: textEdittComponent) {

const EditorFooter = memo(function TextEditorComponent({
  content,
  setTextCont,
  allowed,
}: // submit,
textEdittComponent) {
  // const EditorFooter: React.FC<textEdittComponent> = ({
  //   setTextCont,
  //   content,
  // }) => {
  const { editor } = useCurrentEditor();
  // const currentData = editor?.getJSON();

  const sendData = () => {
    if (editor) {
      setTextCont(editor.getJSON());
    }
  };

  useEffect(() => {
    if (content && editor) {
      editor.commands.setContent(content, true);
    }
  }, [content]);

  return (
    <div className="w-full flex justify-end">
      {/* {submit && ( */}
      <button
        onClick={sendData}
        type="submit"
        className={
          allowed
            ? "px-8 py-4 bg-custom-orange-btn hover:bg-custom-orange transition-colors hover:text-white"
            : "pointer-events-none px-8 py-4 bg-neutral-500 transition-colors text-white"
        }
      >
        Publicar
      </button>
      {/* )} */}
    </div>
  );
});

export default EditorFooter;
