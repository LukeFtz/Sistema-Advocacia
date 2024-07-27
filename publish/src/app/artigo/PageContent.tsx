"use client";
import {
  getArtigoList,
  getAtuacaoList,
  getCategoriaList,
  getDiretrizItem,
  getDiretrizList,
} from "@/utilities/functions/requests";
import {
  artigoContent,
  artigoListReq,
  atuacaoContent,
  atuacaoListReq,
  categoriaListReq,
} from "@/utilities/types";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const CategoriaContent = dynamic(() => import("./CategoriaContent"));
const ArtigoContent = dynamic(() => import("./ArtigoContent"));

const PageContent: React.FC = () => {
  const [categoriaData, setCategoriaData] = useState<categoriaListReq[] | null>(
    null
  );
  const [categoriaSelectedReq, setCategoriaSelectedReq] =
    useState<categoriaListReq | null>(null);
  const [artigoData, setArtigoData] = useState<artigoListReq[] | null>(null);
  const [artigoSelected, setArtigoSelected] = useState<artigoListReq | null>(
    null
  );

  const [updateArtigoData, setUpdateArtigoData] =
    useState<artigoContent | null>(null);

  const [artigoUpdateBtn, setArtigoUpdateBtn] = useState<boolean>(false);

  const getCategoriaData = async () => {
    const auxData = await getCategoriaList();
    setCategoriaData(auxData);
  };

  const getArtigoData = async () => {
    if (categoriaSelectedReq) {
      const auxData = await getArtigoList(categoriaSelectedReq.id);
      // console.log(auxData);
      // console.log(auxData);
      setArtigoData(auxData);
      // setAtuacaoSelectedReq(null);
    }
  };

  // const getDiretrizItemData = async () => {
  //   if (diretrizSelected) {
  //     const auxData = await getDiretrizItem(diretrizSelected.id);
  //     setUpdateDiretrizData(auxData);
  //   }
  // };

  useEffect(() => {
    if (categoriaSelectedReq) {
      setUpdateArtigoData(null);
      setArtigoSelected(null);
      setArtigoData(null);
      getArtigoData();
    }
  }, [categoriaSelectedReq]);

  // useEffect(() => {
  //   if (diretrizUpdateBtn) {
  //     getDiretrizItemData();
  //   }
  // }, [diretrizUpdateBtn, diretrizSelected]);

  useEffect(() => {
    getCategoriaData();
  }, []);

  return (
    <div className="w-full">
      <div className="w-9/12 mx-auto mt-16">
        <CategoriaContent
          data={categoriaData}
          setCategoriaSelectedReq={setCategoriaSelectedReq}
        />
      </div>
      {artigoData && categoriaSelectedReq && (
        <div className="w-9/12 mx-auto mt-16">
          <ArtigoContent
            data={artigoData}
            artigoSelected={artigoSelected}
            setArtigoSelected={setArtigoSelected}
            setUpdateData={setUpdateArtigoData}
            updateData={updateArtigoData}
            setArtigoUpdateBtn={setArtigoUpdateBtn}
            artigoUpdateBtn={artigoUpdateBtn}
            categoriaSelectedReq={categoriaSelectedReq}
          />
        </div>
      )}
    </div>
  );
};

export default PageContent;
