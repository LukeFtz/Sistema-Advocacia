"use client";
import {
  artigoContentType,
  artigoListReq,
  hiddenArtigoContentType,
  hiddenArtigoListReq,
} from "@/utilities/types";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import {
  deleteArtigo,
  deleteHiddenArtigo,
} from "@/utilities/functions/requests";
import DeleteComponent from "../../components/geral/DeleteComponent";
import { memo } from "react";
import HiddenUpdateArtigo from "./HiddenUpdateArtigo";
import CreateHiddenArtigo from "./HiddenCreateArtigo";

// const UpdateHiddenArtigo = dynamic(() => import("./HiddenUpdateArtigo"));
// const CreateHiddenArtigo = dynamic(() => import("./HiddenCreateArtigo"));

const HiddenArtigoContent = memo(function ArtigoContentComponent({
  data,
  hiddenArtigoSelected,
  hiddenArtigoUpdateBtn,
  hiddenSubcategoriaSelectedReq,
  setHiddenArtigoSelected,
  setHiddenArtigoUpdateBtn,
  setUpdateHiddenData,
  updateHiddenData,
  role,
}: hiddenArtigoContentType) {
  const [dataList, setDataList] = useState<hiddenArtigoListReq[] | null>(null);
  const [hiddenArtigoUpdated, setHiddenArtigoUpdated] =
    useState<hiddenArtigoListReq | null>(null);
  const [hiddenArtigoCreated, setHiddenArtigoCreated] =
    useState<hiddenArtigoListReq | null>(null);

  const [artigoCreateBtn, setArtigoCreateBtn] = useState<boolean>(false);
  const [artigoPick, setAtigoPick] = useState<hiddenArtigoListReq | null>(null);

  const [modalDelete, setModalDelete] = useState<boolean>(false);
  const [deleteConfirm, setDeleteConfirm] = useState<boolean>(false);

  const selectItem = (item: hiddenArtigoListReq) => {
    setAtigoPick(item);
  };

  const openDelete = () => {
    setModalDelete(true);
  };

  const deleteItem = async () => {
    if (artigoPick) {
      const auxData = await deleteHiddenArtigo(artigoPick.id);
      if (auxData && dataList) {
        let auxList = dataList.filter((item) => {
          return item.id !== auxData.id;
        });
        setDataList(auxList);
        setDeleteConfirm(false);
        setAtigoPick(null);
      }
      setModalDelete(false);
    }
  };

  const updateItem = () => {
    setArtigoCreateBtn(false);
    setHiddenArtigoSelected(artigoPick);
    setHiddenArtigoUpdateBtn(true);
  };

  const createItem = () => {
    setAtigoPick(null);
    setHiddenArtigoUpdateBtn(false);
    setArtigoCreateBtn(true);
    setUpdateHiddenData(null);
    setHiddenArtigoSelected(null);
  };

  useEffect(() => {
    if (hiddenArtigoCreated && dataList) {
      const auxData = [...dataList];
      auxData.unshift(hiddenArtigoCreated);
      setDataList(auxData);
      setHiddenArtigoCreated(null);
      setArtigoCreateBtn(false);
    }
  }, [hiddenArtigoCreated, dataList]);

  useEffect(() => {
    if (hiddenArtigoUpdated && dataList) {
      let auxData = [...dataList];
      let indexPosition: null | number = null;

      auxData.map((item, _i) => {
        if (
          item.id === hiddenArtigoUpdated.id &&
          hiddenArtigoUpdated.categoria !== item.categoria
        ) {
          indexPosition = _i;
        } else if (
          item.id === hiddenArtigoUpdated.id &&
          item.titulo !== hiddenArtigoUpdated.titulo
        ) {
          item.titulo = hiddenArtigoUpdated.titulo;
        }
      });
      if (indexPosition) {
        auxData.splice(indexPosition, 1);
      }
      setDataList(auxData);
      setHiddenArtigoSelected(null);
      setHiddenArtigoUpdated(null);
      setHiddenArtigoUpdateBtn(false);
    }
  }, [hiddenArtigoUpdated, dataList]);

  useEffect(() => {
    if (deleteConfirm) {
      deleteItem();
    }
  }, [deleteConfirm]);

  useEffect(() => {
    setDataList(data);
  }, [data]);

  useEffect(() => {
    if (hiddenArtigoSelected) {
      setAtigoPick(hiddenArtigoSelected);
    } else {
      setAtigoPick(null);
    }
  }, [hiddenArtigoSelected]);

  return (
    <div className="w-full ">
      {modalDelete && artigoPick && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <DeleteComponent
            type="HIDDEN_ARTICLE"
            name={artigoPick.titulo}
            setConfirm={setDeleteConfirm}
            setModal={setModalDelete}
          />
        </div>
      )}
      <div>
        <div className="w-full flex justify-start items-center ">
          <h2 className="text-3xl font-noto_sans">Artigo Oculto</h2>
        </div>
        <div className="border-2 border-custom-orange py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1 overflow-y-hidden">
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
          {role.includes("Administrativo") ? (
            <div className="flex gap-x-3 items-center">
              <button
                type="button"
                onClick={openDelete}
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
          ) : (
            <div />
          )}
          <div className="flex gap-x-10">
            <div className="flex gap-x-3 items-center">
              <button
                type="button"
                onClick={updateItem}
                className={
                  artigoPick &&
                  (role.includes("Publicacao") ||
                    role.includes("Administrativo"))
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500 transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
                }
              >
                <FontAwesomeIcon icon={faPenToSquare} />
              </button>
              <p
                className={
                  artigoPick &&
                  (role.includes("Publicacao") ||
                    role.includes("Administrativo"))
                    ? "font-noto_sans"
                    : "font-noto_sans text-neutral-500"
                }
              >
                Editar
              </p>
            </div>
            <div className="flex gap-x-3 items-center">
              <p className="font-noto_sans">Criar Artigo Oculto</p>
              <div
                onClick={createItem}
                className={
                  role.includes("Publicacao") || role.includes("Administrativo")
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500 hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500 hover:text-white"
                }
              >
                +
              </div>
            </div>
          </div>
        </div>
        {hiddenArtigoUpdateBtn && updateHiddenData && hiddenArtigoSelected && (
          <HiddenUpdateArtigo
            hiddenArtigoSelected={hiddenArtigoSelected}
            setHiddenArtigoUpdated={setHiddenArtigoUpdated}
          />
        )}
        {artigoCreateBtn && hiddenSubcategoriaSelectedReq && (
          <CreateHiddenArtigo
            subcategoriaSelected={hiddenSubcategoriaSelectedReq}
            setHiddenArtigoCreated={setHiddenArtigoCreated}
          />
        )}
      </div>
    </div>
  );
});

export default HiddenArtigoContent;
