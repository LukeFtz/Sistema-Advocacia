"use client";
import {
  artigoContentType,
  artigoListReq,
  diretrizContentType,
  diretrizListReq,
} from "@/utilities/types";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { deleteDiretriz } from "@/utilities/functions/requests";
import UpdateArtigo from "./UpdateArtigo";

// const UpdateDiretriz = dynamic(() => import("./UpdateDiretriz"));
// const CreateDiretriz = dynamic(() => import("./CreateDiretriz"));

const ArtigoContent: React.FC<artigoContentType> = ({
  data,
  artigoSelected,
  setArtigoSelected,
  setUpdateData,
  updateData,
  artigoUpdateBtn,
  setArtigoUpdateBtn,
  categoriaSelectedReq,
}) => {
  const [dataList, setDataList] = useState<artigoListReq[] | null>(null);
  const [artigoUpdated, setArtigoUpdated] = useState<artigoListReq | null>(
    null
  );
  const [artigoCreated, setArtigoCreated] = useState<artigoListReq | null>(
    null
  );

  const [artigoCreateBtn, setArtigoCreateBtn] = useState<boolean>(false);
  const [artigoPick, setAtigoPick] = useState<artigoListReq | null>(null);

  const selectItem = (item: artigoListReq) => {
    setAtigoPick(item);
  };

  const deleteItem = async () => {
    if (artigoPick) {
      const auxData = await deleteDiretriz(artigoPick.id);
      if (auxData && dataList) {
        let auxList = dataList.filter((item) => {
          return item.id !== auxData.id;
        });
        setDataList(auxList);
      }
    }
  };

  const updateItem = () => {
    setArtigoCreateBtn(false);
    setArtigoSelected(artigoPick);
    setArtigoUpdateBtn(true);
  };

  const createItem = () => {
    setAtigoPick(null);
    setArtigoUpdateBtn(false);
    setArtigoCreateBtn(true);
    setUpdateData(null);
    setArtigoSelected(null);
  };

  useEffect(() => {
    if (artigoCreated && dataList) {
      const auxData = [...dataList];
      auxData.unshift(artigoCreated);
      setDataList(auxData);
      setArtigoCreated(null);
      setArtigoCreateBtn(false);
    }
  }, [artigoCreated, dataList]);

  useEffect(() => {
    if (artigoUpdated && dataList) {
      let auxData = [...dataList];
      auxData.map((item) => {
        if (
          item.id === artigoUpdated.id &&
          item.titulo !== artigoUpdated.titulo
        ) {
          item.titulo = artigoUpdated.titulo;
        }
      });
      setDataList(auxData);
      setArtigoSelected(null);
      setArtigoUpdated(null);
    }
  }, [artigoUpdated, dataList]);

  useEffect(() => {
    setDataList(data);
  }, [data]);

  return (
    <div className="w-full ">
      <div>
        <div className="w-full flex justify-start items-center">
          <h2 className="text-3xl font-noto_sans">Artigo</h2>
        </div>
        <div className="border-2 border-custom-orange py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1">
          {dataList &&
            dataList.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item)}
                className={
                  artigoPick?.id === item.id
                    ? "font-noto_sans py-2 h-full flex items-center bg-custom-orange text-white ps-5 hover:cursor-pointer transition-colors"
                    : "font-noto_sans py-2 h-full flex items-center hover:bg-custom-orange hover:text-white ps-5 hover:cursor-pointer transition-colors"
                }
              >
                {item.titulo}
              </div>
            ))}
        </div>
        <div className="w-full flex justify-between items-center">
          <div className="flex gap-x-3 items-center">
            <button
              type="button"
              onClick={deleteItem}
              className={
                artigoPick
                  ? "px-6 h-11 flex items-center hover:cursor-pointer border border-red-600 hover:bg-red-600 transition-colors rounded-lg font-bold text-xl font-noto_sans text-red-600 hover:text-white"
                  : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
              }
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
            <p
              className={
                artigoPick
                  ? "font-noto_sans"
                  : "font-noto_sans text-neutral-500"
              }
            >
              Excluir
            </p>
          </div>
          <div className="flex gap-x-10">
            <div className="flex gap-x-3 items-center">
              <button
                type="button"
                onClick={updateItem}
                className={
                  artigoPick
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
                }
              >
                <FontAwesomeIcon icon={faPenToSquare} />
              </button>
              <p
                className={
                  artigoPick
                    ? "font-noto_sans"
                    : "font-noto_sans text-neutral-500"
                }
              >
                Editar
              </p>
            </div>
            <div className="flex gap-x-3 items-center">
              <p className="font-noto_sans">Criar artigo</p>
              <div
                onClick={createItem}
                className="px-6 h-11 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
              >
                +
              </div>
            </div>
          </div>
        </div>
        {artigoUpdateBtn && updateData && artigoSelected && (
          <UpdateArtigo
            artigoSelected={artigoSelected}
            setArtigoUpdated={setArtigoUpdated}
          />
        )}
        {/* {diretrizCreateBtn && atuacaoSelectedReq && (
          <CreateDiretriz
            atuacaoSelected={atuacaoSelectedReq}
            setDiretrizCreated={setDiretrizCreated}
          />
        )} */}
      </div>
    </div>
  );
};

export default ArtigoContent;
