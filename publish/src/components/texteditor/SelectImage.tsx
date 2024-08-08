"use client";
import { getImagesList, postImages } from "@/utilities/functions/requests";
import {
  imageGetReq,
  imageType,
  selectImageComponent,
} from "@/utilities/types";
import React, { useEffect, useRef, useState } from "react";
import PaginationUpdate from "../geral/Pagination";

const SelectImage: React.FC<selectImageComponent> = ({
  setModal,
  setImage,
}) => {
  const [images, setImages] = useState<imageGetReq | null>(null);
  const [selectImage, setSelectImage] = useState<imageType | null>(null);
  const [newData, setNewData] = useState<imageGetReq | null>(null);

  const formData = new FormData();
  const refModalWrap = useRef<HTMLDivElement>(null);

  const getImages = async () => {
    const auxData = await getImagesList();
    setImages(auxData);
  };

  const defineSelectedImage = (img: imageType) => {
    setSelectImage(img);
  };

  const resetPage = () => {
    setImages(null);
    setSelectImage(null);
  };

  const closeModal = () => {
    resetPage();
    setModal(false);
  };

  const confirmImageSelection = () => {
    if (selectImage) {
      if (process.env.NODE_ENV == "development") {
        const auxData: imageType = {
          image: selectImage.image.replace("http://api", "http://localhost"),
          alt: selectImage.alt,
          title: selectImage.title,
          id: selectImage.id,
        };
        setImage(auxData);
      } else {
        setImage(selectImage);
      }
      resetPage();
      setModal(false);
    }
  };

  const onImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.currentTarget.files) {
      formData.set("image", e.currentTarget.files[0]);
      formData.set("alt", "_");
      formData.set("title", "_");

      const newImage = await postImages(formData);
      if (newImage) {
        if (images) {
          const auxData = { ...images };
          if (auxData.results.length === 20) {
            auxData.results.pop();
          }
          auxData.results.unshift(newImage);
          setImages(auxData);
        } else {
          const auxData: imageGetReq = {
            pagination: {
              current: 1,
              next: null,
              previous: null,
              range: [1],
            },
            results: [newImage],
          };
          setImages(auxData);
        }
      }
    }
    // }
  };
  const handleClickOutsideModal = (event: any) => {
    if (refModalWrap.current && !refModalWrap.current.contains(event.target)) {
      resetPage();
      setModal(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutsideModal);
    return () => {
      document.removeEventListener("mousedown", handleClickOutsideModal);
    };
  }, [refModalWrap]);

  useEffect(() => {
    if (newData) {
      setImages(newData);
      setNewData(null);
    }
  }, [newData]);

  useEffect(() => {
    getImages();
  }, []);

  return (
    <div className="w-full h-full absolute backdrop-blur-sm flex justify-center items-center">
      <div
        ref={refModalWrap}
        className="w-11/12 h-80vh bg-neutral-100 border border-custom-orange rounded-xl flex flex-col"
      >
        <div className="w-full px-10 grid grid-cols-3 mt-5">
          <div className="w-full">
            <input
              className="hidden"
              type="file"
              id="image_uploads_text_edit"
              name="image_uploads_text_edit"
              onChange={(e) => onImageChange(e)}
              accept="image/png, image/jpeg"
            />
            <label
              className="px-4 py-1 hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
              htmlFor="image_uploads_text_edit"
            >
              +
            </label>

            {/* <button
              className="w-10 h-8 border border-custom-orange hover:bg-custom-orange 
                transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
            >
              +
            </button> */}
          </div>
          <div>
            <p className="font-noto_sans text-center text-2xl text-neutral-600">
              Selecione uma imagem
            </p>
          </div>
          <div className="w-full flex justify-end">
            <button
              onClick={closeModal}
              className="w-8 h-8 border border-red-600 hover:bg-red-600 transition-colors rounded-full text-red-600 hover:text-white"
            >
              X
            </button>
          </div>
        </div>
        <div className="h-full w-11/12 mt-5 bg-white mx-auto p-3 overflow-auto">
          {images && images.results.length > 0 ? (
            <div className="w-full grid grid-cols-5 gap-2">
              {images.results.map((item) => (
                <div
                  key={item.id}
                  onClick={() => defineSelectedImage(item)}
                  className={
                    selectImage && item.id === selectImage.id
                      ? "w-full h-52 overflow-hidden border-4 border-custom-orange"
                      : "w-full h-52 overflow-hidden "
                  }
                >
                  <div className="w-full h-full transition-transform hover:scale-105 hover:cursor-pointer flex justify-center items-center">
                    {process.env.NODE_ENV == "development" ? (
                      <img
                        src={item.image.replace(
                          "http://api",
                          "http://localhost"
                        )}
                        alt={item.alt}
                        object-fit="contain"
                        className="h-52"
                      />
                    ) : (
                      <img
                        src={item.image}
                        alt={item.alt}
                        object-fit="contain"
                        className="h-52"
                      />
                    )}
                  </div>
                </div>
              ))}
              <div className="col-span-5"></div>
              <div />
              <div className="col-span-3">
                <PaginationUpdate
                  pagination={images.pagination}
                  setNewData={setNewData}
                />
              </div>
              <div />
            </div>
          ) : (
            <div className="w-full h-full flex justify-center items-center">
              <p className="text-2xl font-noto_sans font-bold text-neutral-600">
                Nenhuma Imagem Registrada
              </p>
            </div>
          )}
        </div>
        <div className="h-14 w-11/12 mb-5 mt-5 flex justify-end mx-auto">
          <button
            onClick={confirmImageSelection}
            className={
              selectImage
                ? "h-10 px-3 bg-green-600 hover:bg-green-800 transition-colors rounded-lg text-white"
                : "h-10 px-3  border bg-neutral-500 transition-colors rounded-lg text-white pointer-events-none"
            }
          >
            Selecionar
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectImage;
