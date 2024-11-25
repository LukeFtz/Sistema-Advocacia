"use client";
import {
  hiddenCategoriaContentType,
  hiddenCategoriaListReq,
} from "@/utilities/types";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import SelectButton from "@/components/geral/Button";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import {
  deleteCategoriaItem,
  hiddenDeleteCategoriaItem,
} from "@/utilities/functions/requests";
import DeleteComponent from "../../components/geral/DeleteComponent";
import CreateHiddenCategoria from "./HiddenCreateCategoria";
import UpdateHiddenCategoria from "./HiddenUpdateCategoria";

// const CreateHiddenCategoria = dynamic(() => import("./HiddenCreateCategoria"));
// const UpdateHiddenCategoria = dynamic(() => import("./HiddenUpdateCategoria"));

const PageContent: React.FC<hiddenCategoriaContentType> = ({
  data,
  hiddenCategoriaSelectedReq,
  setHiddenCategoriaSelectedReq,
  role,
}) => {
  const [dataList, setDataList] = useState<hiddenCategoriaListReq[] | null>(
    null
  );
  const [hiddenCategoriaSelected, setHiddenCategoriaSelected] =
    useState<hiddenCategoriaListReq | null>(null);
  const [hiddenCategoriaCreated, setHiddenCategoriaCreated] =
    useState<hiddenCategoriaListReq | null>(null);
  const [hiddenCategoriaUpdated, setHiddenCategoriaUpdated] =
    useState<hiddenCategoriaListReq | null>(null);
  const [modalCreate, setModalCreate] = useState<boolean>(false);
  const [modalUpdate, setModalUpdate] = useState<boolean>(false);
  const [modalDelete, setModalDelete] = useState<boolean>(false);
  const [hiddenCategoriaPick, setHiddenCategoriaPick] =
    useState<boolean>(false);

  const [deleteConfirm, setDeleteConfirm] = useState<boolean>(false);

  const selectItem = (item: hiddenCategoriaListReq) => {
    setHiddenCategoriaSelected(item);
  };

  const openCreate = () => {
    setModalCreate(true);
  };

  const openUpdate = () => {
    setModalUpdate(true);
  };

  const openDelete = () => {
    setModalDelete(true);
  };

  const deleteItem = async () => {
    if (hiddenCategoriaSelected) {
      const auxData = await hiddenDeleteCategoriaItem(
        hiddenCategoriaSelected.id
      );
      if (auxData && dataList) {
        let auxList = dataList.filter((item) => {
          return item.id !== auxData.id;
        });
        setDataList(auxList);
        setDeleteConfirm(false);
        setHiddenCategoriaSelected(null);
        setHiddenCategoriaSelectedReq(null);
      }
      setModalDelete(false);
    }
  };

  useEffect(() => {
    if (hiddenCategoriaCreated && dataList) {
      const auxData = [...dataList];
      auxData.unshift(hiddenCategoriaCreated);
      setDataList(auxData);
      setHiddenCategoriaCreated(null);
    }
  }, [hiddenCategoriaCreated, dataList]);

  useEffect(() => {
    if (hiddenCategoriaUpdated && dataList) {
      let auxData = [...dataList];
      auxData.map((item) => {
        if (
          item.id === hiddenCategoriaUpdated.id &&
          item.nome !== hiddenCategoriaUpdated.nome
        ) {
          item.nome = hiddenCategoriaUpdated.nome;
        } else if (
          item.id === hiddenCategoriaUpdated.id &&
          item.sigla !== hiddenCategoriaUpdated.sigla
        ) {
          item.sigla = hiddenCategoriaUpdated.sigla;
        }
      });
      setDataList(auxData);
      setHiddenCategoriaUpdated(null);
    }
  }, [hiddenCategoriaUpdated, dataList]);

  useEffect(() => {
    if (hiddenCategoriaPick && hiddenCategoriaSelected) {
      setHiddenCategoriaSelectedReq(hiddenCategoriaSelected);
      setHiddenCategoriaPick(false);
    }
  }, [hiddenCategoriaPick, hiddenCategoriaSelected]);

  useEffect(() => {
    if (deleteConfirm) {
      deleteItem();
    }
  }, [deleteConfirm]);

  useEffect(() => {
    setDataList(data);
    if (hiddenCategoriaSelectedReq) {
      setHiddenCategoriaSelected(hiddenCategoriaSelectedReq);
    }
  }, [data]);

  return (
    <div className="w-full">
      {modalCreate && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <CreateHiddenCategoria
            setHiddenCategoriaCreated={setHiddenCategoriaCreated}
            setModal={setModalCreate}
          />
        </div>
      )}
      {modalUpdate && hiddenCategoriaSelected && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <UpdateHiddenCategoria
            hiddenCategoriaSelected={hiddenCategoriaSelected}
            setHiddenCategoriaUpdated={setHiddenCategoriaUpdated}
            setModal={setModalUpdate}
          />
        </div>
      )}
      {modalDelete && hiddenCategoriaSelected && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <DeleteComponent
            type="HIDDEN_ARTICLE_CATEGORY"
            name={hiddenCategoriaSelected.nome}
            setConfirm={setDeleteConfirm}
            setModal={setModalDelete}
          />
        </div>
      )}
      <div>
        <div className="w-full flex justify-between items-center">
          <h2 className="text-3xl font-noto_sans">Categoria Oculta</h2>
          <div className="flex gap-x-3 items-center">
            <p className="font-noto_sans">Adicionar nova Categoria Oculta</p>
            <button
              type="button"
              onClick={openCreate}
              className={
                role.includes("Publicacao") || role.includes("Administrativo")
                  ? "px-6 h-11 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                  : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500 hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500 hover:text-white"
              }
            >
              +
            </button>
          </div>
        </div>
        <div className="border-2 border-custom-orange py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1 overflow-y-hidden">
          {dataList &&
            dataList.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item)}
                className={
                  hiddenCategoriaSelected?.id === item.id
                    ? "font-noto_sans py-2 h-full flex items-center bg-custom-orange text-white ps-5 hover:cursor-pointer transition-colors"
                    : "font-noto_sans py-2 h-full flex items-center hover:bg-custom-orange hover:text-white ps-5 hover:cursor-pointer transition-colors"
                }
              >
                {item.nome}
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
                  hiddenCategoriaSelected && hiddenCategoriaSelected.id !== 1
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-red-600 hover:bg-red-600 transition-colors rounded-lg font-bold text-xl font-noto_sans text-red-600 hover:text-white"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
                }
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
              <p
                className={
                  hiddenCategoriaSelected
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
                onClick={openUpdate}
                className={
                  hiddenCategoriaSelected &&
                  hiddenCategoriaSelected.id !== 1 &&
                  (role.includes("Publicacao") ||
                    role.includes("Administrativo"))
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
                }
              >
                <FontAwesomeIcon icon={faPenToSquare} />
              </button>
              <p
                className={
                  hiddenCategoriaSelected &&
                  hiddenCategoriaSelected.id !== 1 &&
                  (role.includes("Publicacao") ||
                    role.includes("Administrativo"))
                    ? "font-noto_sans"
                    : "font-noto_sans text-neutral-500"
                }
              >
                Editar
              </p>
            </div>
            <div>
              <SelectButton
                valid={
                  hiddenCategoriaSelected &&
                  (role.includes("Publicacao") ||
                    role.includes("Administrativo"))
                    ? true
                    : false
                }
                setClick={setHiddenCategoriaPick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageContent;
