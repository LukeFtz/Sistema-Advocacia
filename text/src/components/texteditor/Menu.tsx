import React, { useCallback, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBold,
  faHeading,
  faItalic,
  faLink,
  faList,
  faListCheck,
} from "@fortawesome/free-solid-svg-icons";
import { faImage } from "@fortawesome/free-regular-svg-icons";
import { useCurrentEditor } from "@tiptap/react";
import SelectImage from "./SelectImage";

const Menu: React.FC = () => {
  const { editor } = useCurrentEditor();
  const [url, setUrl] = useState<string | null>(null);
  const [modal, setModal] = useState<boolean>(false);

  const toggleHeadingBtn = () => {
    if (editor) {
      editor.chain().focus().toggleHeading({ level: 2 }).run();
    }
  };

  const toggleBoldBtn = () => {
    if (editor) {
      editor.chain().focus().toggleBold().run();
    }
  };

  const toggleItalicBtn = () => {
    if (editor) {
      editor.chain().focus().toggleItalic().run();
    }
  };

  const toggleListBtn = () => {
    if (editor) {
      editor.chain().focus().toggleBulletList().run();
    }
  };

  const toggleTaskListBtn = () => {
    if (editor) {
      editor.chain().focus().toggleTaskList().run();
    }
  };

  const addImage = useCallback(() => {
    const url = window.prompt("URL");

    if (url && editor) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  }, [editor]);

  return (
    <div className="flex w-full gap-x-3">
      <div className="fixed w-screen h-screen top-0 left-0 z-10">
        <SelectImage setModal={setModal} setUrl={setUrl} />
      </div>
      <button
        onClick={toggleHeadingBtn}
        className={
          editor?.isActive("heading", { level: 2 })
            ? "border border-custom-orange bg-custom-orange text-white py-1 px-4 rounded-lg transition-colors"
            : "border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors"
        }
      >
        <FontAwesomeIcon icon={faHeading} />
      </button>
      <button
        onClick={toggleBoldBtn}
        className={
          editor?.isActive("bold")
            ? "border border-custom-orange bg-custom-orange text-white py-1 px-4 rounded-lg transition-colors"
            : "border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors"
        }
      >
        <FontAwesomeIcon icon={faBold} />
      </button>
      <button
        onClick={toggleItalicBtn}
        className={
          editor?.isActive("italic")
            ? "border border-custom-orange bg-custom-orange text-white py-1 px-4 rounded-lg transition-colors"
            : "border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors"
        }
      >
        <FontAwesomeIcon icon={faItalic} />
      </button>
      <button
        onClick={toggleListBtn}
        className={
          editor?.isActive("bulletList")
            ? "border border-custom-orange bg-custom-orange text-white py-1 px-4 rounded-lg transition-colors"
            : "border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors"
        }
      >
        <FontAwesomeIcon icon={faList} />
      </button>
      <button
        onClick={toggleTaskListBtn}
        className={
          editor?.isActive("taskList")
            ? "border border-custom-orange bg-custom-orange text-white py-1 px-4 rounded-lg transition-colors"
            : "border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors"
        }
      >
        <FontAwesomeIcon icon={faListCheck} />
      </button>
      <button
        onClick={addImage}
        className="border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors"
      >
        <FontAwesomeIcon icon={faImage} />
      </button>
      <button className="border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors">
        <FontAwesomeIcon icon={faLink} />
      </button>
    </div>
  );
};

export default Menu;
