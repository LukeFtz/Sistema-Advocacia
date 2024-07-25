"use client";
import { diretrizContentType, diretrizListReq } from "@/utilities/types";
import { faPenToSquare } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const UpdateDiretriz = dynamic(() => import("./UpdateDiretriz"));

const DiretrizContent: React.FC<diretrizContentType> = ({
  data,
  diretrizSelected,
  setDiretrizSelected,
  setUpdateData,
  updateData,
  diretrizUpdateBtn,
  setDiretrizUpdateBtn,
  //   atuacaoSelectedReq,
}) => {
  const [dataList, setDataList] = useState<diretrizListReq[] | null>(null);
  const [diretrizUpdated, setDiretrizUpdated] =
    useState<diretrizListReq | null>(null);

  const selectItem = (item: diretrizListReq) => {
    setDiretrizSelected(item);
  };

  const updateItem = () => {
    setDiretrizUpdateBtn(true);
  };

  // useEffect(() => {
  //     if (atuacaoCreated && dataList) {
  //       const auxData = [...dataList];
  //       auxData.unshift(atuacaoCreated);
  //       setDataList(auxData);
  //       setAtuacaoCreated(null);
  //     }
  //   }, [atuacaoCreated, dataList]);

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

  // useEffect(() => {
  //   if (atuacaoPick && atuacaoSelected) {
  //     setAtuacaoSelectedReq(atuacaoSelected);
  //     setAtuacaoPick(false);
  //   }
  // }, [atuacaoPick, atuacaoSelected]);

  useEffect(() => {
    setDataList(data);
  }, [data]);

  return (
    <div className="w-full ">
      <div>
        <div className="w-full flex justify-start items-center">
          <h2 className="text-3xl font-noto_sans">Área de Atuação</h2>
        </div>
        <div className="border-2 border-custom-orange py-5 px-20 rounded-2xl my-3 grid grid-cols-3 gap-1">
          {dataList &&
            dataList.map((item) => (
              <div
                key={item.id}
                onClick={() => selectItem(item)}
                className={
                  diretrizSelected?.id === item.id
                    ? "font-noto_sans py-2 h-full bg-custom-orange text-white ps-5 hover:cursor-pointer transition-colors"
                    : "font-noto_sans py-2 h-full hover:bg-custom-orange hover:text-white ps-5 hover:cursor-pointer transition-colors"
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
              onClick={updateItem}
              className={
                diretrizSelected
                  ? "px-6 py-1 hover:cursor-pointer border border-custom-orange hover:bg-custom-orange transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
                  : "pointer-events-none px-6 py-1 hover:cursor-pointer border border-neutral-500  transition-colors rounded-lg font-bold text-xl font-noto_sans text-neutral-500"
              }
            >
              <FontAwesomeIcon icon={faPenToSquare} />
            </button>
            <p
              className={
                diretrizSelected
                  ? "font-noto_sans"
                  : "font-noto_sans text-neutral-500"
              }
            >
              Editar
            </p>
          </div>
          <div className="flex gap-x-3 items-center">
            <p className="font-noto_sans">Adicionar nova Área de Atuação</p>
            <div
              //   onClick={openCreate}
              className="px-6 py-1 hover:cursor-pointer border border-custom-orange hover:bg-custom-orange 
                transition-colors rounded-lg font-bold text-xl font-noto_sans text-custom-orange hover:text-white"
            >
              +
            </div>
          </div>
        </div>
        {diretrizUpdateBtn && updateData && diretrizSelected && (
          <UpdateDiretriz
            diretrizSelected={diretrizSelected}
            setDiretrizUpdated={setDiretrizUpdated}
          />
        )}
      </div>
    </div>
  );
};

export default DiretrizContent;
