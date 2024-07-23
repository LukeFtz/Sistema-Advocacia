"use client";
import { textEdittComponent } from "@/utilities/types";
import { useCurrentEditor } from "@tiptap/react";
import React from "react";

// import { Container } from './styles';

const EditorFooter: React.FC<textEdittComponent> = ({
  setPost,
  setTextCont,
}) => {
  const { editor } = useCurrentEditor();

  const sendData = () => {
    if (editor) {
      console.log(editor.getJSON());
    }
  };

  return (
    <div className="w-full flex justify-end">
      <button
        onClick={sendData}
        className="px-8 py-4 bg-custom-orange-btn hover:bg-custom-orange transition-colors hover:text-white"
      >
        Publicar
      </button>
    </div>
  );
};

export default EditorFooter;
