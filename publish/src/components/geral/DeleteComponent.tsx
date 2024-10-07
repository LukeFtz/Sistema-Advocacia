"use client";
import { deleteComponentType } from "@/root/utilities/types";
import React from "react";

const DeleteComponent: React.FC<deleteComponentType> = ({
  name,
  setModal,
  type,
  setConfirm,
}) => {
  const confirmDelete = () => {
    setConfirm(true);
  };
  const closeModal = () => {
    setModal(false);
  };
  return (
    <div className="w-full h-full absolute backdrop-blur-sm bg-black-opacity  flex justify-center items-center">
      <div className="w-7/12  bg-white overflow-hidden rounded-xl flex flex-col  py-2 gap-y-10">
        <div className="overflow-y-auto">
          <div className="w-full px-10 grid grid-cols-6 my-5">
            <div className="w-full"></div>
            <div className="col-span-4">
              {type === "ACTUATION" && (
                <div className="text-center">
                  <span className="font-noto_sans text-center text-2xl">
                    Tem certeza que deseja excluir a área de atuação:&nbsp;
                  </span>
                  <span className="font-noto_sans text-center text-2xl font-bold">
                    {name}
                  </span>
                </div>
              )}
              {type === "GUIDELINE_ACTUATION" && (
                <div className="text-center">
                  <span className="font-noto_sans text-center text-2xl">
                    Tem certeza que deseja excluir a diretriz:&nbsp;
                  </span>
                  <span className="font-noto_sans text-center text-2xl font-bold">
                    {name}
                  </span>
                </div>
              )}
              {type === "ARTICLE_CATEGORY" && (
                <div className="text-center">
                  <span className="font-noto_sans text-center text-2xl">
                    Tem certeza que deseja excluir a categoria:&nbsp;
                  </span>
                  <span className="font-noto_sans text-center text-2xl font-bold">
                    {name}
                  </span>
                </div>
              )}
              {type === "HIDDEN_ARTICLE" && (
                <div className="text-center">
                  <span className="font-noto_sans text-center text-2xl">
                    Tem certeza que deseja excluir o artigo oculto:&nbsp;
                  </span>
                  <span className="font-noto_sans text-center text-2xl font-bold">
                    {name}
                  </span>
                </div>
              )}
              {type === "HIDDEN_ARTICLE_CATEGORY" && (
                <div className="text-center">
                  <span className="font-noto_sans text-center text-2xl">
                    Tem certeza que deseja excluir a categoria oculta:&nbsp;
                  </span>
                  <span className="font-noto_sans text-center text-2xl font-bold">
                    {name}
                  </span>
                </div>
              )}
              {type === "HIDDEN_ARTICLE_SUBCATEGORY" && (
                <div className="text-center">
                  <span className="font-noto_sans text-center text-2xl">
                    Tem certeza que deseja excluir a subcategoria oculta:&nbsp;
                  </span>
                  <span className="font-noto_sans text-center text-2xl font-bold">
                    {name}
                  </span>
                </div>
              )}
              {type === "ARTICLE" && (
                <div className="text-center">
                  <span className="font-noto_sans text-center text-2xl">
                    Tem certeza que deseja excluir o artigo:&nbsp;
                  </span>
                  <span className="font-noto_sans text-center text-2xl font-bold">
                    {name}
                  </span>
                </div>
              )}
            </div>
            <div className="w-full flex justify-end">
              <button
                onClick={closeModal}
                className="w-8 h-8 border border-custom-orange hover:bg-custom-orange transition-colors rounded-full text-custom-orange hover:text-white"
              >
                X
              </button>
            </div>
          </div>
        </div>
        <div className="flex w-11/12 mx-auto justify-between px-20 mb-5">
          <button
            onClick={closeModal}
            type="button"
            className="w-40 h-11 flex justify-center items-center border border-custom-orange hover:bg-custom-orange
             transition-colors rounded-lg text-lg font-noto_sans text-custom-orange hover:text-white"
          >
            Não
          </button>
          <button
            onClick={confirmDelete}
            type="button"
            className="w-40 h-11 flex justify-center items-center border border-red-600 hover:bg-red-600
             transition-colors rounded-lg text-lg font-noto_sans text-red-600 hover:text-white"
          >
            Sim
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteComponent;
