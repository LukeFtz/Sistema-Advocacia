"use client";
import {
  hiddenSubcategoriaContentType,
  hiddenSubcategoriaListReq,
} from "@/utilities/types";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import SelectButton from "@/components/geral/Button";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { hiddenDeleteSubcategoriaItem } from "@/utilities/functions/requests";
import DeleteComponent from "../../components/geral/DeleteComponent";
import HiddenUpdateSubcategoria from "./HiddenUpdateSubcategoria";
import CreateHiddenSubCategoria from "./HiddenCreateSubcategoria";

// const CreateHiddenSubCategoria = dynamic(
//   () => import("./HiddenCreateSubcategoria")
// );
// const UpdateHiddenSubcategoria = dynamic(
//   () => import("./HiddenUpdateSubcategoria")
// );

const PageContent: React.FC<hiddenSubcategoriaContentType> = ({
  data,
  mainCategoria,
  hiddenSubcategoriaSelectedReq,
  setHiddenSubcategoriaSelectedReq,
  role,
}) => {
  const [dataList, setDataList] = useState<hiddenSubcategoriaListReq[] | null>(
    null
  );
  const [hiddenSubcategoriaSelected, setHiddenSubcategoriaSelected] =
    useState<hiddenSubcategoriaListReq | null>(null);
  const [hiddenSubcategoriaCreated, setHiddenSubcategoriaCreated] =
    useState<hiddenSubcategoriaListReq | null>(null);
  const [hiddenSubcategoriaUpdated, setHiddenSubcategoriaUpdated] =
    useState<hiddenSubcategoriaListReq | null>(null);
  const [modalCreate, setModalCreate] = useState<boolean>(false);
  const [modalUpdate, setModalUpdate] = useState<boolean>(false);
  const [modalDelete, setModalDelete] = useState<boolean>(false);
  const [hiddenSubcategoriaPick, setHiddenSubcategoriaPick] =
    useState<boolean>(false);

  const [deleteConfirm, setDeleteConfirm] = useState<boolean>(false);

  const selectItem = (item: hiddenSubcategoriaListReq) => {
    setHiddenSubcategoriaSelected(item);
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
    if (hiddenSubcategoriaSelected) {
      const auxData = await hiddenDeleteSubcategoriaItem(
        hiddenSubcategoriaSelected.id
      );
      if (auxData && dataList) {
        let auxList = dataList.filter((item) => {
          return item.id !== auxData.id;
        });
        setDataList(auxList);
        setDeleteConfirm(false);
        setHiddenSubcategoriaSelected(null);
      }
      setModalDelete(false);
    }
  };

  useEffect(() => {
    if (hiddenSubcategoriaCreated && dataList) {
      const auxData = [...dataList];
      auxData.unshift(hiddenSubcategoriaCreated);
      setDataList(auxData);
      setHiddenSubcategoriaCreated(null);
    }
  }, [hiddenSubcategoriaCreated, dataList]);

  useEffect(() => {
    if (hiddenSubcategoriaUpdated && dataList) {
      let auxData = [...dataList];
      let indexPosition: null | number = null;
      auxData.map((item, _i) => {
        if (
          item.id === hiddenSubcategoriaUpdated.id &&
          hiddenSubcategoriaUpdated.main_categoria !== item.main_categoria
        ) {
          indexPosition = _i;
        } else if (
          item.id === hiddenSubcategoriaUpdated.id &&
          item.nome !== hiddenSubcategoriaUpdated.nome
        ) {
          item.nome = hiddenSubcategoriaUpdated.nome;
        }
      });
      if (indexPosition) {
        auxData.splice(indexPosition, 1);
      }
      setDataList(auxData);
      setHiddenSubcategoriaSelected(null);
      setHiddenSubcategoriaUpdated(null);
    }
  }, [hiddenSubcategoriaUpdated, dataList]);

  useEffect(() => {
    if (hiddenSubcategoriaPick && hiddenSubcategoriaSelected) {
      setHiddenSubcategoriaSelectedReq(hiddenSubcategoriaSelected);
      setHiddenSubcategoriaPick(false);
    }
  }, [hiddenSubcategoriaPick, hiddenSubcategoriaSelected]);

  useEffect(() => {
    if (deleteConfirm) {
      deleteItem();
    }
  }, [deleteConfirm]);

  useEffect(() => {
    setDataList(data);
  }, [data]);

  useEffect(() => {
    if (hiddenSubcategoriaSelectedReq) {
      setHiddenSubcategoriaSelected(hiddenSubcategoriaSelectedReq);
    } else {
      setHiddenSubcategoriaSelected(null);
    }
  }, [hiddenSubcategoriaSelectedReq]);

  return (
    <div className="w-full">
      {modalCreate && data && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <CreateHiddenSubCategoria
            mainCategoria={mainCategoria}
            setHiddenSubcategoriaCreated={setHiddenSubcategoriaCreated}
            setModal={setModalCreate}
          />
        </div>
      )}
      {modalUpdate && hiddenSubcategoriaSelected && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          {/* <UpdateHiddenSubcategoria */}
          <HiddenUpdateSubcategoria
            hiddenSubcategoriaSelected={hiddenSubcategoriaSelected}
            setHiddenSubCategoriaUpdated={setHiddenSubcategoriaUpdated}
            setModal={setModalUpdate}
          />
        </div>
      )}
      {modalDelete && hiddenSubcategoriaSelected && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <DeleteComponent
            type="HIDDEN_ARTICLE_SUBCATEGORY"
            name={hiddenSubcategoriaSelected.nome}
            setConfirm={setDeleteConfirm}
            setModal={setModalDelete}
          />
        </div>
      )}
      <div>
        <div className="w-full flex justify-between items-center">
          <h2 className="text-3xl font-noto_sans">Subcategoria Oculta</h2>
          <div className="flex gap-x-3 items-center">
            <p className="font-noto_sans">Adicionar nova Subcategoria Oculta</p>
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
                  hiddenSubcategoriaSelected?.id === item.id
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
                  hiddenSubcategoriaSelected &&
                  hiddenSubcategoriaSelected.id !== 1
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-red-600 hover:bg-red-600 transition-colors rounded-lg font-bold text-xl font-noto_sans text-red-600 hover:text-white"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
                }
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
              <p
                className={
                  hiddenSubcategoriaSelected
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
                  hiddenSubcategoriaSelected &&
                  hiddenSubcategoriaSelected.id !== 1 &&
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
                  hiddenSubcategoriaSelected &&
                  hiddenSubcategoriaSelected.id !== 1 &&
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
                  hiddenSubcategoriaSelected &&
                  (role.includes("Publicacao") ||
                    role.includes("Administrativo"))
                    ? true
                    : false
                }
                setClick={setHiddenSubcategoriaPick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageContent;
