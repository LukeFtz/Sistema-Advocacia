"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBold,
  faHeading,
  faImages,
  faItalic,
  faLink,
  faList,
  faListCheck,
} from "@fortawesome/free-solid-svg-icons";
import { faImage } from "@fortawesome/free-regular-svg-icons";
import { JSONContent, useCurrentEditor } from "@tiptap/react";
import SelectImage from "./SelectImage";
import { imageType } from "@/utilities/types";
import imagelink from "public/svg/image-link.svg";
import Image from "next/image";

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
            className="absolute bg-gray-100/50 border-custom-orange/20 backdrop-blur-lg backdrop-contrast-150 z-10 flex gap-x-2 p-2 mt-1"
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
          {/* <FontAwesomeIcon icon={faImages} /> */}
          {/* <img src={imagelink} /> */}
          {/* <Image
            src={imagelink}
            alt={"Logo"}
            width={100}
            height={100}
            sizes="100%"
            style={{
              width: "100%",
              height: "auto",
            }}
            unoptimized
          /> */}
          <svg
            viewBox="0 0 47.218208 39.771458"
            version="1.1"
            id="svg1"
            xmlSpace="preserve"
            className="svg-inline--fa fa-images "
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs id="defs1" />
            <g id="layer1" transform="translate(-72.700989,-44.271716)">
              <path
                d="m 104.99731,47.762782 c 0.63484,0 1.15426,0.519418 1.15426,1.154263 v 23.070792 l -0.36071,-0.468918 -9.811217,-12.696871 c -0.32463,-0.425633 -0.83684,-0.670916 -1.37068,-0.670916 -0.53385,0 -1.03884,0.245283 -1.37069,0.670916 l -5.98773,7.747976 -2.200307,-3.080433 c -0.324636,-0.454492 -0.844053,-0.721413 -1.406755,-0.721413 -0.562703,0 -1.08212,0.266921 -1.406756,0.728627 l -5.771306,8.079825 -0.324635,0.447278 v -0.02165 -23.085221 c 0,-0.634845 0.519417,-1.154263 1.154261,-1.154263 z M 77.295045,44.3 C 74.748456,44.3 72.678,46.370456 72.678,48.917045 v 23.085222 c 0,2.546588 2.070456,4.617043 4.617045,4.617043 h 27.702265 c 2.54658,0 4.61704,-2.070455 4.61704,-4.617043 V 48.917045 c 0,-2.546589 -2.07046,-4.617045 -4.61704,-4.617045 z m 5.771305,13.851132 a 3.4627832,3.4627832 0 1 0 0,-6.925566 3.4627832,3.4627832 0 1 0 0,6.925566 z"
                id="path1-1"
                display={"none"}
                strokeWidth="0.0721412"
              />
              <path
                d="m 104.99689,47.762536 c 0.63484,0 1.15426,0.519418 1.15426,1.154263 v 23.070792 l -0.36071,-0.468918 -9.811219,-12.696871 c -0.32463,-0.425633 -0.83684,-0.670916 -1.37068,-0.670916 -0.53385,0 -1.03884,0.245283 -1.37069,0.670916 l -5.98773,7.747976 -2.200307,-3.080433 c -0.324636,-0.454492 -0.844053,-0.721413 -1.406755,-0.721413 -0.562703,0 -1.08212,0.266921 -1.406756,0.728627 l -5.771306,8.079825 -0.324635,0.447278 v -0.02165 -23.085221 c 0,-0.634845 0.519417,-1.154263 1.154261,-1.154263 z M 77.294623,44.299754 c -2.546589,0 -4.617045,2.070456 -4.617045,4.617045 v 23.085222 c 0,2.546588 2.070456,4.617043 4.617045,4.617043 h 27.702267 c 2.54658,0 4.61704,-2.070455 4.61704,-4.617043 V 48.916799 c 0,-2.546589 -2.07046,-4.617045 -4.61704,-4.617045 z m 5.771305,13.851132 a 3.4627832,3.4627832 0 1 0 0,-6.925566 3.4627832,3.4627832 0 1 0 0,6.925566 z"
                id="path3"
                display={"none"}
                strokeWidth="0.0721412"
              />
              <path
                d="m 104.99731,47.762782 c 0.63484,0 1.15426,0.519418 1.15426,1.154263 v 23.070792 l -0.36071,-0.468918 -9.811217,-12.696871 c -0.32463,-0.425633 -0.83684,-0.670916 -1.37068,-0.670916 -0.53385,0 -1.03884,0.245283 -1.37069,0.670916 l -5.98773,7.747976 -2.200307,-3.080433 c -0.324636,-0.454492 -0.844053,-0.721413 -1.406755,-0.721413 -0.562703,0 -1.08212,0.266921 -1.406756,0.728627 l -5.771306,8.079825 -0.324635,0.447278 v -0.02165 -23.085221 c 0,-0.634845 0.519417,-1.154263 1.154261,-1.154263 z M 77.295045,44.3 C 74.748456,44.3 72.678,46.370456 72.678,48.917045 v 23.085222 c 0,2.546588 2.070456,4.617043 4.617045,4.617043 h 27.702265 c 2.54658,0 4.61704,-2.070455 4.61704,-4.617043 V 48.917045 c 0,-2.546589 -2.07046,-4.617045 -4.61704,-4.617045 z m 5.771305,13.851132 a 3.4627832,3.4627832 0 1 0 0,-6.925566 3.4627832,3.4627832 0 1 0 0,6.925566 z"
                id="path1-3"
                display={"none"}
                strokeWidth="0.0721412"
              />
              <path
                d="m 118.05448,70.357626 c 3.61711,-3.617113 3.16506,-9.410331 -0.2906,-12.833699 -3.21598,-3.185925 -8.47864,-3.521868 -12.15977,-0.890657 l -0.1025,0.07038 c -0.9219,0.659405 -1.13316,2.259449 -0.33678,3.289088 0.69027,0.892446 2.12637,1.223325 3.04185,0.563921 l 0.1025,-0.07038 c 2.00662,-1.353037 4.20978,-1.354326 5.98953,0.431823 2.1536,2.290603 1.093,5.081862 0.33216,6.002547 l -7.183,7.195807 c -2.01662,2.016616 -4.66124,1.71398 -6.12895,0.407732 -1.886924,-1.679347 -2.145775,-4.451309 -0.67973,-6.499939 l 0.0704,-0.102429 c 0.65939,-0.921884 0.31257,-2.186124 -0.60292,-2.839131 -0.915468,-0.652998 -2.379858,-0.716196 -3.355753,0.635195 l -0.07042,0.102439 c -2.63761,3.674719 -2.237627,8.654892 0.963356,11.855878 3.617107,3.617105 9.604067,3.487947 13.221167,-0.129158 z M 84.951318,69.053299 c -3.434453,3.936762 -3.115476,9.161473 0.387474,12.801419 3.139009,3.261772 8.016455,3.258954 11.377936,1.24421 l 0.102438,-0.07038 c 1.616105,-1.176036 1.692559,-2.357122 1.038814,-3.597935 -0.528008,-1.002166 -2.16076,-1.408474 -3.076241,-0.74907 l -0.102428,0.07038 c -2.374681,1.283393 -4.030162,1.228889 -5.855572,-0.3061 -2.000475,-1.845431 -1.797478,-4.535511 -0.652674,-6.01936 l 7.183002,-7.189402 c 2.01662,-2.016624 4.824973,-1.879632 6.499123,-0.251153 1.81067,1.761278 1.94719,4.142266 0.48113,6.197294 l -0.0704,0.102428 c -0.65938,0.921883 -0.34486,2.428297 0.57063,3.081304 0.91547,0.652996 2.52515,0.377155 3.17817,-0.538331 l 0.0704,-0.102428 c 2.6376,-3.681125 2.35063,-8.6613 -0.85035,-11.862276 -3.61711,-3.617114 -9.474909,-3.617114 -13.092019,0 z"
                id="path1-4"
                display={"none"}
                strokeWidth="0.0640196"
                fill="currentColor"
              />
              <path
                d="m 118.05469,70.357684 c 3.61711,-3.617113 3.16506,-9.410331 -0.2906,-12.833699 -3.21598,-3.185925 -8.47864,-3.521868 -12.15977,-0.890657 l -0.1025,0.07038 c -0.9219,0.659405 -1.13316,2.259449 -0.33678,3.289088 0.69027,0.892446 2.12636,1.223325 3.04184,0.563921 l 0.10251,-0.07038 c 2.00662,-1.353037 4.20977,-1.354326 5.98953,0.431823 2.1536,2.290603 1.093,5.081862 0.33216,6.002547 l -7.183,7.195807 c -2.01662,2.016616 -4.66124,1.71398 -6.12895,0.407732 -1.886928,-1.679347 -2.145779,-4.451309 -0.67973,-6.499939 l 0.0704,-0.102429 c 0.65939,-0.921884 0.31257,-2.186124 -0.60292,-2.839131 -0.915472,-0.652998 -2.379862,-0.716196 -3.355757,0.635195 l -0.07042,0.102439 c -2.63761,3.674719 -2.237627,8.654892 0.963356,11.855878 3.617111,3.617105 9.604061,3.487947 13.221161,-0.129158 z M 84.951524,69.053357 c -3.434453,3.936762 -3.115476,9.161473 0.387474,12.801419 3.139009,3.261772 8.016455,3.258954 11.377936,1.24421 l 0.102438,-0.07038 c 1.616105,-1.176036 1.692559,-2.357122 1.038814,-3.597935 -0.528008,-1.002166 -2.16076,-1.408474 -3.076241,-0.74907 l -0.102428,0.07038 c -2.374681,1.283393 -4.030162,1.228889 -5.855572,-0.3061 -2.000475,-1.845431 -1.797478,-4.535511 -0.652674,-6.01936 l 7.183002,-7.189402 c 2.01662,-2.016624 4.824977,-1.879632 6.499127,-0.251153 1.81067,1.761278 1.94719,4.142266 0.48113,6.197294 l -0.0704,0.102428 c -0.65938,0.921883 -0.34486,2.428297 0.57063,3.081304 0.91547,0.652996 2.52515,0.377155 3.17817,-0.538331 l 0.0704,-0.102428 c 2.6376,-3.681125 2.35062,-8.6613 -0.85035,-11.862276 -3.61711,-3.617114 -9.474913,-3.617114 -13.092023,0 z"
                id="path1-4-3"
                display={"none"}
                strokeWidth="0.0640196"
                fill="currentColor"
              />
              <path
                id="path1-4-7"
                display={"inline"}
                strokeWidth="0.0611073"
                fill="currentColor"
                d="m 78.048983,44.271716 c -2.932933,0 -5.347994,2.414543 -5.347994,5.347478 v 21.955249 c 0,2.932933 2.415093,5.333653 5.347994,5.347477 l 3.239485,-0.07339 c -0.4708,-1.849423 -0.617568,-5.302947 2.135533,-8.212723 4.520357,-4.777602 8.902915,-10.097186 11.506022,-10.475116 0,0 -0.911621,-2.020943 -2.163592,-1.874721 -1.251972,0.146222 -6.635771,8.930204 -6.635771,8.930204 0,0 -2.569139,-2.895288 -3.175517,-2.811198 -1.095248,0.151884 -6.849711,10.275193 -6.849711,9.169467 V 49.619194 c 0,-1.105729 0.837822,-1.943551 1.943551,-1.943551 h 26.156027 c 1.10573,0 1.94148,0.837822 1.94148,1.943551 0,0 -0.0166,3.383475 0,5.453405 0.69701,-0.534626 2.55764,-1.193532 3.40445,-1.225766 -0.0125,-1.274291 0,-4.227639 0,-4.227639 0,-2.932935 -2.41299,-5.347478 -5.34593,-5.347478 z m 5.720064,8.206735 c -1.523932,2.1e-5 -2.759358,1.256268 -2.759521,2.80603 -1.18e-4,1.549963 1.23539,2.806526 2.759521,2.806547 1.524131,-2e-5 2.75964,-1.256583 2.759522,-2.806547 -1.63e-4,-1.549762 -1.23559,-2.80601 -2.759522,-2.80603 z M 111.048,55.304118 c -1.77912,0.0063 -3.5653,0.54814 -5.10253,1.646928 l -0.0977,0.06718 c -0.87995,0.629407 -1.08208,1.851584 -0.45268,2.725415 0.62941,0.873839 1.85158,1.081576 2.72541,0.452169 l 0.0982,-0.06718 c 1.96156,-1.399359 4.64397,-1.179349 6.34276,0.525549 1.92487,1.92488 1.92487,5.041095 0,6.965983 l -3.13744,3.466672 c -0.046,0.317058 0.15472,3.648276 -1.66351,5.232397 -1.90493,1.659666 -3.77636,2.054702 -4.48724,2.064802 -2.78715,0.0396 -4.75591,-0.140317 -4.75591,-0.140317 1.695,0.74723 6.42932,1.70997 9.75134,-1.124905 3.32202,-2.834875 7.06107,-6.730339 7.06107,-6.730339 3.45257,-3.452568 3.45257,-9.043834 0,-12.496394 -1.71864,-1.718647 -3.99434,-2.596026 -6.28179,-2.587956 z m -12.358933,4.202844 c -2.260974,0 -4.521915,0.863222 -6.248198,2.589506 l -6.86263,6.862114 c -3.535392,3.535126 -3.452561,9.043826 0,12.496394 3.055367,3.055364 7.870651,3.452543 11.384318,0.941028 l 0.09767,-0.06718 c 0.87995,-0.629408 1.081569,-1.851576 0.452169,-2.725415 -0.629409,-0.87383 -1.851586,-1.081576 -2.725415,-0.452169 l -0.09767,0.06718 c -1.961548,1.399359 -4.643987,1.179341 -6.342766,-0.525549 -1.924888,-1.930994 -1.924888,-5.047297 0,-6.972184 l 6.855913,-6.86263 c 1.924878,-1.924887 5.041612,-1.924887 6.966502,0 1.7049,1.704891 1.92491,4.38794 0.52555,6.349483 l -0.0672,0.09767 c -0.6294,0.879946 -0.42167,2.102114 0.45217,2.725415 0.87383,0.623292 2.10211,0.421671 2.72541,-0.452168 l 0.0672,-0.09767 c 2.51762,-3.513667 2.12053,-8.328955 -0.93483,-11.384318 -1.72628,-1.726284 -3.98722,-2.589506 -6.248193,-2.589506 z m 10.894943,2.112754 c -1.24171,0.175474 -0.6784,0.674645 -1.96262,0.635968 -0.0446,-0.0013 1.23197,1.731432 1.41387,4.986827 0.15872,2.840654 -0.0817,6.140809 -3.09419,8.363565 -1.13923,0.840588 -4.72234,0.349467 -5.36572,-2.41958 -0.41899,-1.803247 0.22331,-2.028944 0.74848,-4.349362 0.61041,-2.697034 -2.79312,-4.317088 -4.518085,-2.901522 -1.519458,1.218877 -4.911265,4.740151 -6.661023,6.65173 -0.655561,0.71619 -2.039703,2.521185 -0.818733,4.40486 1.517714,-0.0082 14.878981,-0.07028 14.878981,-0.07028 2.93291,-0.01296 5.34593,-2.414544 5.34593,-5.347477 z"
              />
              <path
                d="m 117.32984,70.388681 c 3.45257,-3.452572 3.45257,-9.043899 0,-12.496463 -3.05537,-3.055374 -7.87064,-3.452572 -11.38431,-0.941055 l -0.0978,0.06718 c -0.87995,0.629408 -1.0816,1.851559 -0.4522,2.725391 0.62941,0.87384 1.85156,1.081599 2.72539,0.452191 l 0.0978,-0.06718 c 1.96156,-1.39936 4.64417,-1.179371 6.34296,0.525529 1.92487,1.924882 1.92487,5.041355 0,6.966245 l -6.85626,6.868471 c -1.92487,1.924881 -5.04136,1.924881 -6.96625,0 -1.704897,-1.704901 -1.924877,-4.387512 -0.52552,-6.342951 l 0.0672,-0.09777 c 0.6294,-0.879947 0.42163,-2.102089 -0.452207,-2.725391 -0.87383,-0.623293 -2.10209,-0.421641 -2.72538,0.452199 l -0.0672,0.09777 c -2.51763,3.507557 -2.12043,8.322825 0.93494,11.378199 3.452567,3.452564 9.043897,3.452564 12.496467,0 z M 85.578423,68.958763 c -3.452564,3.452572 -3.452564,9.043899 0,12.496471 3.05537,3.055367 7.87064,3.452564 11.38431,0.941047 l 0.0978,-0.06718 c 0.87995,-0.629408 1.0816,-1.851551 0.4522,-2.725391 -0.62941,-0.873831 -1.85156,-1.081599 -2.72539,-0.452191 l -0.0978,0.06718 c -1.96155,1.39936 -4.64417,1.179371 -6.34295,-0.525521 -1.92489,-1.930996 -1.92489,-5.04747 0,-6.972359 l 6.85625,-6.862357 c 1.92488,-1.924889 5.041357,-1.924889 6.966247,0 1.7049,1.704893 1.92489,4.387513 0.52553,6.349058 l -0.0672,0.09777 c -0.6294,0.879947 -0.42164,2.10209 0.4522,2.725392 0.87383,0.623292 2.10209,0.42164 2.72539,-0.4522 l 0.0672,-0.09777 c 2.51762,-3.513671 2.12042,-8.32894 -0.93494,-11.384306 -3.45257,-3.452572 -9.043907,-3.452572 -12.496477,0 z"
                id="path1-4-7-3"
                display={"none"}
                strokeWidth="0.0611073"
                fill="currentColor"
              />
            </g>
          </svg>
        </button>
        {imageLinkInput && imageLink && (
          <div
            ref={refImageLinkWrap}
            className="absolute bg-gray-100/50 border border-custom-orange/20 backdrop-blur-lg backdrop-contrast-150 w-96 z-10 flex flex-col rounded-lg px-2 gap-y-2 p-2 mt-1"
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
