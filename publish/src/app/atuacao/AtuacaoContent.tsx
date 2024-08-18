"use client";
import { atuacaoContentType, atuacaoListReq } from "@/utilities/types";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import SelectButton from "@/components/geral/Button";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { deleteAtuacaoItem } from "@/utilities/functions/requests";
import DeleteComponent from "../../components/geral/DeleteComponent";

const CreateAtuacao = dynamic(() => import("./CreateAtuacao"));
const UpdateAtuacao = dynamic(() => import("./UpdateAtuacao"));

const PageContent: React.FC<atuacaoContentType> = ({
  data,
  setAtuacaoSelectedReq,
  role,
}) => {
  const [dataList, setDataList] = useState<atuacaoListReq[] | null>(null);
  const [atuacaoSelected, setAtuacaoSelected] = useState<atuacaoListReq | null>(
    null
  );
  const [atuacaoCreated, setAtuacaoCreated] = useState<atuacaoListReq | null>(
    null
  );
  const [atuacaoUpdated, setAtuacaoUpdated] = useState<atuacaoListReq | null>(
    null
  );
  const [modalCreate, setModalCreate] = useState<boolean>(false);
  const [modalUpdate, setModalUpdate] = useState<boolean>(false);
  const [modalDelete, setModalDelete] = useState<boolean>(false);
  const [atuacaoPick, setAtuacaoPick] = useState<boolean>(false);

  const [deleteConfirm, setDeleteConfirm] = useState<boolean>(false);

  const selectItem = (item: atuacaoListReq) => {
    setAtuacaoSelected(item);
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
    if (atuacaoSelected) {
      const auxData = await deleteAtuacaoItem(atuacaoSelected.id);
      if (auxData && dataList) {
        let auxList = dataList.filter((item) => {
          return item.id !== auxData.id;
        });
        setDataList(auxList);
        setDeleteConfirm(false);
        setAtuacaoSelected(null);
      }
      setModalDelete(false);
    }
  };

  useEffect(() => {
    if (atuacaoCreated && dataList) {
      const auxData = [...dataList];
      auxData.unshift(atuacaoCreated);
      setDataList(auxData);
      setAtuacaoCreated(null);
    }
  }, [atuacaoCreated, dataList]);

  useEffect(() => {
    if (atuacaoUpdated && dataList) {
      let auxData = [...dataList];
      auxData.map((item) => {
        if (
          item.id === atuacaoUpdated.id &&
          item.nome !== atuacaoUpdated.nome
        ) {
          item.nome = atuacaoUpdated.nome;
        }
      });
      setDataList(auxData);
      setAtuacaoUpdated(null);
    }
  }, [atuacaoUpdated, dataList]);

  useEffect(() => {
    if (atuacaoPick && atuacaoSelected) {
      setAtuacaoSelectedReq(atuacaoSelected);
      setAtuacaoPick(false);
    }
  }, [atuacaoPick, atuacaoSelected]);

  useEffect(() => {
    if (deleteConfirm) {
      deleteItem();
    }
  }, [deleteConfirm]);

  useEffect(() => {
    setDataList(data);
  }, [data]);

  return (
    <div className="w-full">
      {modalCreate && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <CreateAtuacao
            setAtuacaoCreated={setAtuacaoCreated}
            setModal={setModalCreate}
          />
        </div>
      )}
      {modalUpdate && atuacaoSelected && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <UpdateAtuacao
            atuacaoSelected={atuacaoSelected}
            setAtuacaoUpdated={setAtuacaoUpdated}
            setModal={setModalUpdate}
          />
        </div>
      )}
      {modalDelete && atuacaoSelected && (
        <div className="fixed w-screen h-screen top-0 left-0 z-10">
          <DeleteComponent
            type="ACTUATION"
            name={atuacaoSelected.nome}
            setConfirm={setDeleteConfirm}
            setModal={setModalDelete}
          />
        </div>
      )}
      <div>
        <div className="w-full flex justify-between items-center">
          <h2 className="text-3xl font-noto_sans">Área de Atuação</h2>
          <div className="flex gap-x-3 items-center">
            <p className="font-noto_sans">Adicionar nova Área de Atuação</p>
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
        <div className="border-2 border-custom-orange py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1">
          {dataList &&
            dataList.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item)}
                className={
                  atuacaoSelected?.id === item.id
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
                  atuacaoSelected && atuacaoSelected.nome !== "Geral"
                    ? "px-6 h-11 flex items-center hover:cursor-pointer border border-red-600 hover:bg-red-600 transition-colors rounded-lg font-bold text-xl font-noto_sans text-red-600 hover:text-white"
                    : "pointer-events-none px-6 h-11 flex items-center hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
                }
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
              <p
                className={
                  atuacaoSelected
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
                  atuacaoSelected &&
                  atuacaoSelected.nome !== "Geral" &&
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
                  atuacaoSelected &&
                  atuacaoSelected.nome !== "Geral" &&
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
                  atuacaoSelected &&
                  (role.includes("Publicacao") ||
                    role.includes("Administrativo"))
                    ? true
                    : false
                }
                setClick={setAtuacaoPick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PageContent;
