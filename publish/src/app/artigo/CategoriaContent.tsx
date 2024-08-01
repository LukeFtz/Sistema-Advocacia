"use client";
import { categoriaContentType, categoriaListReq } from "@/utilities/types";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import SelectButton from "@/components/geral/Button";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { deleteCategoriaItem } from "@/utilities/functions/requests";

const CreateCategoria = dynamic(() => import("./CreateCategoria"));
const UpdateCategoria = dynamic(() => import("./UpdateCategoria"));

const PageContent: React.FC<categoriaContentType> = ({
  data,
  setCategoriaSelectedReq,
}) => {
  const [dataList, setDataList] = useState<categoriaListReq[] | null>(null);
  const [categoriaSelected, setCategoriaSelected] =
    useState<categoriaListReq | null>(null);
  const [categoriaCreated, setCategoriaCreated] =
    useState<categoriaListReq | null>(null);
  const [categoriaUpdated, setCategoriaUpdated] =
    useState<categoriaListReq | null>(null);
  const [modalCreate, setModalCreate] = useState<boolean>(false);
  const [modalUpdate, setModalUpdate] = useState<boolean>(false);
  const [categoriaPick, setCategoriaPick] = useState<boolean>(false);

  const selectItem = (item: categoriaListReq) => {
    setCategoriaSelected(item);
  };

  const openCreate = () => {
    setModalCreate(true);
  };

  const openUpdate = () => {
    setModalUpdate(true);
  };

  const deleteItem = async () => {
    if (categoriaSelected) {
      const auxData = await deleteCategoriaItem(categoriaSelected.id);
      if (auxData && dataList) {
        let auxList = dataList.filter((item) => {
          return item.id !== auxData.id;
        });
        setDataList(auxList);
      }
    }
  };

  useEffect(() => {
    if (categoriaCreated && dataList) {
      const auxData = [...dataList];
      auxData.unshift(categoriaCreated);
      setDataList(auxData);
      setCategoriaCreated(null);
    }
  }, [categoriaCreated, dataList]);

  useEffect(() => {
    if (categoriaUpdated && dataList) {
      let auxData = [...dataList];
      auxData.map((item) => {
        if (
          item.id === categoriaUpdated.id &&
          item.nome !== categoriaUpdated.nome
        ) {
          item.nome = categoriaUpdated.nome;
        }
      });
      setDataList(auxData);
      setCategoriaUpdated(null);
    }
  }, [categoriaUpdated, dataList]);

  useEffect(() => {
    if (categoriaPick && categoriaSelected) {
      setCategoriaSelectedReq(categoriaSelected);
      setCategoriaPick(false);
    }
  }, [categoriaPick, categoriaSelected]);

  useEffect(() => {
    setDataList(data);
  }, [data]);

  return (
    <div className="w-full">
      {modalCreate && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <CreateCategoria
            setCategoriaCreated={setCategoriaCreated}
            setModal={setModalCreate}
          />
        </div>
      )}
      {modalUpdate && categoriaSelected && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <UpdateCategoria
            categoriaSelected={categoriaSelected}
            setCategoriaUpdated={setCategoriaUpdated}
            setModal={setModalUpdate}
          />
        </div>
      )}
      <div>
        <div className="w-full flex justify-between items-center">
          <h2 className="text-3xl font-noto_sans">Categoria</h2>
          <div className="flex gap-x-3 items-center">
            <p className="font-noto_sans">Adicionar nova Categoria</p>
            <button
              type="button"
              onClick={openCreate}
              className="px-6 h-11 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
            >
              +
            </button>
          </div>
        </div>
        <div className="border-2 border-custom-orange py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1">
          {dataList &&
            dataList.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item)}
                className={
                  categoriaSelected?.id === item.id
                    ? "font-noto_sans py-2 h-full flex items-center bg-custom-orange text-white ps-5 hover:cursor-pointer transition-colors"
                    : "font-noto_sans py-2 h-full flex items-center hover:bg-custom-orange hover:text-white ps-5 hover:cursor-pointer transition-colors"
                }
              >
                {item.nome}
              </div>
            ))}
        </div>
        <div className="w-full flex justify-between items-center">
          <div className="flex gap-x-3 items-center">
            <button
              type="button"
              onClick={deleteItem}
              className={
                categoriaSelected
                  ? "px-6 h-11 flex items-center hover:cursor-pointer border border-red-600 hover:bg-red-600 transition-colors rounded-lg font-bold text-xl font-noto_sans text-red-600 hover:text-white"
                  : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
              }
            >
              <FontAwesomeIcon icon={faTrash} />
            </button>
            <p
              className={
                categoriaSelected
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
                onClick={openUpdate}
                className={
                  categoriaSelected
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
                }
              >
                <FontAwesomeIcon icon={faPenToSquare} />
              </button>
              <p
                className={
                  categoriaSelected
                    ? "font-noto_sans"
                    : "font-noto_sans text-neutral-500"
                }
              >
                Editar
              </p>
            </div>
            <div>
              <SelectButton
                valid={categoriaSelected ? true : false}
                setClick={setCategoriaPick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageContent;
