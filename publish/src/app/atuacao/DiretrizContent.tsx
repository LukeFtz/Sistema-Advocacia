"use client";
import { diretrizContentType, diretrizListReq } from "@/utilities/types";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { deleteDiretriz } from "@/utilities/functions/requests";
import DeleteComponent from "../../components/geral/DeleteComponent";

const UpdateDiretriz = dynamic(() => import("./UpdateDiretriz"));
const CreateDiretriz = dynamic(() => import("./CreateDiretriz"));

const DiretrizContent: React.FC<diretrizContentType> = ({
  data,
  diretrizSelected,
  setDiretrizSelected,
  setUpdateData,
  updateData,
  diretrizUpdateBtn,
  setDiretrizUpdateBtn,
  atuacaoSelectedReq,
  role,
}) => {
  const [dataList, setDataList] = useState<diretrizListReq[] | null>(null);
  const [diretrizUpdated, setDiretrizUpdated] =
    useState<diretrizListReq | null>(null);
  const [diretrizCreated, setDiretrizCreated] =
    useState<diretrizListReq | null>(null);

  const [diretrizCreateBtn, setDiretrizCreateBtn] = useState<boolean>(false);
  const [diretrizPick, setDiretrizPick] = useState<diretrizListReq | null>(
    null
  );

  const [modalDelete, setModalDelete] = useState<boolean>(false);
  const [deleteConfirm, setDeleteConfirm] = useState<boolean>(false);

  const selectItem = (item: diretrizListReq) => {
    setDiretrizPick(item);
  };

  const openDelete = () => {
    setModalDelete(true);
  };

  const deleteItem = async () => {
    if (diretrizPick) {
      const auxData = await deleteDiretriz(diretrizPick.id);
      if (auxData && dataList) {
        let auxList = dataList.filter((item) => {
          return item.id !== auxData.id;
        });
        setDataList(auxList);
        setDiretrizPick(null);
      }
      setModalDelete(false);
    }
  };

  const updateItem = () => {
    setDiretrizCreateBtn(false);
    setDiretrizSelected(diretrizPick);
    setDiretrizUpdateBtn(true);
  };

  const createItem = () => {
    setDiretrizPick(null);
    setDiretrizUpdateBtn(false);
    setDiretrizCreateBtn(true);
    setUpdateData(null);
    setDiretrizSelected(null);
  };

  useEffect(() => {
    if (diretrizCreated && dataList) {
      const auxData = [...dataList];
      auxData.unshift(diretrizCreated);
      setDataList(auxData);
      setDiretrizCreated(null);
      setDiretrizCreateBtn(false);
    }
  }, [diretrizCreated, dataList]);

  useEffect(() => {
    if (diretrizUpdated && dataList) {
      let auxData = [...dataList];
      auxData.map((item) => {
        if (
          item.id === diretrizUpdated.id &&
          item.nome !== diretrizUpdated.nome
        ) {
          item.nome = diretrizUpdated.nome;
        }
      });
      setDataList(auxData);
      setDiretrizSelected(null);
      setDiretrizUpdated(null);
    }
  }, [diretrizUpdated, dataList]);

  useEffect(() => {
    if (deleteConfirm) {
      deleteItem();
    }
  }, [deleteConfirm]);

  useEffect(() => {
    setDataList(data);
  }, [data]);

  return (
    <div className="w-full ">
      {modalDelete && diretrizPick && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <DeleteComponent
            type="GUIDELINE_ACTUATION"
            name={diretrizPick.nome}
            setConfirm={setDeleteConfirm}
            setModal={setModalDelete}
          />
        </div>
      )}
      <div>
        <div className="w-full flex justify-start items-center">
          <h2 className="text-3xl font-noto_sans">Diretriz</h2>
        </div>
        <div className="border-2 border-custom-orange py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1">
          {dataList &&
            dataList.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item)}
                className={
                  diretrizPick?.id === item.id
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
                  diretrizPick
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-red-600 hover:bg-red-600 transition-colors rounded-lg font-bold text-xl font-noto_sans text-red-600 hover:text-white"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
                }
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
              <p
                className={
                  diretrizPick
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
                  diretrizPick &&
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
                  diretrizPick &&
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
              <p className="font-noto_sans">Criar diretriz</p>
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
        {diretrizUpdateBtn && updateData && diretrizSelected && (
          <UpdateDiretriz
            diretrizSelected={diretrizSelected}
            setDiretrizUpdated={setDiretrizUpdated}
          />
        )}
        {diretrizCreateBtn && atuacaoSelectedReq && (
          <CreateDiretriz
            atuacaoSelected={atuacaoSelectedReq}
            setDiretrizCreated={setDiretrizCreated}
          />
        )}
      </div>
    </div>
  );
};

export default DiretrizContent;
