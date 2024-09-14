"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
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
import { JSONContent, useCurrentEditor } from "@tiptap/react";
import SelectImage from "./SelectImage";
import { imageType } from "@/utilities/types";

const Menu: React.FC = () => {
  const { editor } = useCurrentEditor();
  const [image, setImage] = useState<imageType | null>(null);
  const [modal, setModal] = useState<boolean>(false);
  const [imageLink, setImageLink] = useState<imageType | null>(null);
  const [modalImageLink, setModalImageLink] = useState<boolean>(false);
  const [imageLinkInput, setImageLinkInput] = useState<boolean>(false);
  const [imageLinkValue, setImageLinkValue] = useState<string>("");
  const [linkInput, setLinkInput] = useState<boolean>(false);
  const [linkValue, setLinkValue] = useState<string>("");
  const refLinkWrap = useRef<HTMLDivElement>(null);
  const refImageLinkWrap = useRef<HTMLDivElement>(null);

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

  const addImage = () => {
    setModal(true);
  };

  const addImageLink = () => {
    setModalImageLink(true);
  };

  const defineNewImage = () => {
    if (image && editor) {
      const auxImage = image;
      editor
        .chain()
        .focus()
        .setImage({
          src: auxImage.image,
          alt: auxImage.alt,
          title: auxImage.title,
        })
        .run();
      setImage(null);
    }
  };

  const defineNewImageLink = () => {
    if (imageLink) {
      setImageLinkInput(true);
    }
  };

  const defineImageLink = () => {
    if (imageLink && editor) {
      const auxImage = imageLink;
      editor
        .chain()
        .focus()
        .setImageLink({
          src: auxImage.image,
          alt: auxImage.alt,
          title: auxImage.title,
          link: imageLinkValue,
        })
        .run();
      setImage(null);
      setImageLinkInput(false);
      setImageLinkValue("");
    }
  };

  const onImageLinkUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const auxLink = e.currentTarget.value;
    setImageLinkValue(auxLink);
  };

  const addLink = () => {
    setLinkInput(true);
  };

  const onLinkUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
    const auxLink = e.currentTarget.value;
    setLinkValue(auxLink);
  };

  const defineLink = () => {
    if (editor) {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: linkValue, target: "_blank" })
        .run();
      setLinkInput(false);
      setLinkValue("");
    }
  };

  const handleClickOutside = (event: any) => {
    if (refLinkWrap.current && !refLinkWrap.current.contains(event.target)) {
      setLinkInput(false);
      setLinkValue("");
    }
    if (
      refImageLinkWrap.current &&
      !refImageLinkWrap.current.contains(event.target)
    ) {
      setImageLinkInput(false);
      setImageLinkValue("");
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [refLinkWrap, refImageLinkWrap]);

  useEffect(() => {
    if (image) {
      defineNewImage();
    }
  }, [image]);

  useEffect(() => {
    if (imageLink) {
      defineNewImageLink();
    }
  }, [imageLink]);

  return (
    <div className="flex w-full gap-x-3">
      {modal && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <SelectImage setModal={setModal} setImage={setImage} />
        </div>
      )}
      {modalImageLink && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <SelectImage setModal={setModalImageLink} setImage={setImageLink} />
        </div>
      )}
      <button
        onClick={toggleHeadingBtn}
        type="button"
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
        type="button"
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
        type="button"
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
        type="button"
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
        type="button"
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
        type="button"
        className="border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors"
      >
        <FontAwesomeIcon icon={faImage} />
      </button>
      <div>
        <button
          onClick={addLink}
          type="button"
          className={
            editor?.isActive("link")
              ? "border border-custom-orange bg-custom-orange text-white py-1 px-4 rounded-lg transition-colors"
              : "border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors"
          }
        >
          <FontAwesomeIcon icon={faLink} />
        </button>
        {linkInput && (
          <div
            ref={refLinkWrap}
            className="absolute bg-white z-10 flex gap-x-2 p-2 mt-1"
          >
            <input
              type="url"
              className="border border-custom-orange rounded-lg px-2"
              value={linkValue}
              onChange={onLinkUpdate}
            />
            <button
              onClick={defineLink}
              type="button"
              className={
                linkValue !== ""
                  ? "bg-custom-orange-btn hover:bg-custom-orange px-2 hover:text-white transition-colors"
                  : "bg-neutral-500 px-2 text-white transition-colors pointer-events-none"
              }
            >
              OK
            </button>
          </div>
        )}
      </div>
      <div>
        <button
          onClick={addImageLink}
          type="button"
          className="border border-custom-orange hover:bg-custom-orange hover:text-white py-1 px-4 rounded-lg transition-colors"
        >
          <FontAwesomeIcon icon={faImage} />
        </button>
        {imageLinkInput && imageLink && (
          <div
            ref={refImageLinkWrap}
            className="absolute bg-gray-200 w-96 z-10 flex flex-col rounded-lg px-2 gap-y-2 p-2 mt-1"
          >
            <div className="items-center grid grid-cols-4 gap-x-2">
              {/* <div> */}
              <label className="text-end">Image:</label>
              {/* </div> */}
              <div className="col-span-3">
                <img
                  src={imageLink.image}
                  alt={imageLink.alt}
                  className=""
                  style={{ objectFit: "contain" }}
                />
              </div>
            </div>
            <div className="items-center grid grid-cols-4 gap-x-2">
              {/* <div> */}
              <label className="text-end">Link:</label>
              {/* </div> */}
              <div className="col-span-3">
                <input
                  type="url"
                  className="border border-custom-orange rounded-lg w-full"
                  value={imageLinkValue}
                  onChange={onImageLinkUpdate}
                />
              </div>
            </div>
            <button
              onClick={defineImageLink}
              type="button"
              className={
                imageLinkValue !== ""
                  ? "bg-custom-orange-btn hover:bg-custom-orange px-2 w-16 mx-auto hover:text-white transition-colors"
                  : "bg-neutral-500 px-2 text-white transition-colors w-16 mx-auto pointer-events-none"
              }
            >
              OK
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;
