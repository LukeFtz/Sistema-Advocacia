"use client";

import {
  useEditor,
  EditorContent,
  EditorProvider,
  Extensions,
  useCurrentEditor,
  generateHTML,
} from "@tiptap/react";
import { Editor } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import Document from "@tiptap/extension-document";
import Paragraph from "@tiptap/extension-paragraph";
import Text from "@tiptap/extension-text";
import Heading from "@tiptap/extension-heading";
import Placeholder from "@tiptap/extension-placeholder";
import Italic from "@tiptap/extension-italic";
import Menu from "./Menu";
import { Atkinson_Hyperlegible } from "next/font/google";
import EditorFooter from "./EditorFooter";
import Bold from "@tiptap/extension-bold";
import Link from "@tiptap/extension-link";
import BulletList from "@tiptap/extension-bullet-list";
import ListItem from "@tiptap/extension-list-item";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import Image from "@tiptap/extension-image";
import { EditorProps } from "@remirror/pm/view";
import { textEdittComponent } from "@/utilities/types";
import { memo } from "react";

const editorPropsStyle: EditorProps = {
  attributes: {
    class:
      "border border-custom-orange my-2 rounded-lg p-5 h-80vh w-full z-0 absolute overflow-auto",
  },
};

const extensions: Extensions = [
  Document,
  Placeholder.configure({
    placeholder: "Digite seu texto...",
  }),
  Paragraph.configure({
    HTMLAttributes: {
      class: "font-noto_sans",
    },
  }),
  Text,
  Bold,
  Italic,
  Link.configure({
    defaultProtocol: "https",
    HTMLAttributes: {
      class: "underline text-blue-800",
    },
  }),
  TaskItem.configure({
    nested: true,
    HTMLAttributes: {
      class: "flex gap-x-2",
    },
  }),
  TaskList.configure({
    HTMLAttributes: {
      class: "flex flex-col",
    },
  }),
  BulletList.configure({
    itemTypeName: "listItem",
    HTMLAttributes: {
      class: "list-disc ms-10",
    },
  }),
  ListItem,
  Image,
  Heading.configure({
    levels: [2],
    HTMLAttributes: {
      class: "text-2xl font-bold text-custom-orange font-noto_sans_display",
    },
  }),
];

const TextEditor = memo(function TextEditorComponent({
  setTextCont,
  content,
  allowed,
}: textEdittComponent) {
  return (
    <div className="w-full">
      <EditorProvider
        injectCSS={true}
        autofocus={true}
        extensions={extensions}
        editorProps={editorPropsStyle}
        slotBefore={<Menu />}
        slotAfter={
          <EditorFooter
            setTextCont={setTextCont}
            content={content}
            allowed={allowed}
          />
        }
      />
    </div>
  );
});

export default TextEditor;
