"use client";
import {
  getAtuacaoList,
  getDiretrizItem,
  getDiretrizList,
} from "@/utilities/functions/requests";
import {
  atuacaoListReq,
  diretrizContent,
  diretrizListReq,
  userAuthData,
} from "@/utilities/types";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const AtuacaoContent = dynamic(() => import("./AtuacaoContent"));
const DiretrizContent = dynamic(() => import("./DiretrizContent"));

const PageContent: React.FC<userAuthData> = ({ role }) => {
  const [atuacaoData, setAtuacaoData] = useState<atuacaoListReq[] | null>(null);
  const [atuacaoSelectedReq, setAtuacaoSelectedReq] =
    useState<atuacaoListReq | null>(null);
  const [diretrizData, setDiretrizoData] = useState<diretrizListReq[] | null>(
    null
  );
  const [diretrizSelected, setDiretrizSelected] =
    useState<diretrizListReq | null>(null);

  const [updateDiretrizData, setUpdateDiretrizData] =
    useState<diretrizContent | null>(null);

  const [diretrizUpdateBtn, setDiretrizUpdateBtn] = useState<boolean>(false);

  const getAtuacaoData = async () => {
    const auxData = await getAtuacaoList();
    setAtuacaoData(auxData);
  };

  const getDiretrizData = async () => {
    if (atuacaoSelectedReq) {
      const auxData = await getDiretrizList(atuacaoSelectedReq.id);
      // console.log(auxData);
      setDiretrizoData(auxData);
      // setAtuacaoSelectedReq(null);
    }
  };

  const getDiretrizItemData = async () => {
    if (diretrizSelected) {
      const auxData = await getDiretrizItem(diretrizSelected.id);
      setUpdateDiretrizData(auxData);
    }
  };

  useEffect(() => {
    if (atuacaoSelectedReq) {
      setUpdateDiretrizData(null);
      setDiretrizSelected(null);
      setDiretrizoData(null);
      getDiretrizData();
    }
  }, [atuacaoSelectedReq]);

  useEffect(() => {
    if (diretrizUpdateBtn) {
      getDiretrizItemData();
    }
  }, [diretrizUpdateBtn, diretrizSelected]);

  useEffect(() => {
    getAtuacaoData();
  }, []);

  return (
    <div className="w-full">
      <div className="w-9/12 mx-auto mt-16">
        <AtuacaoContent
          data={atuacaoData}
          setAtuacaoSelectedReq={setAtuacaoSelectedReq}
          role={role}
        />
      </div>
      {diretrizData && atuacaoSelectedReq && (
        <div className="w-9/12 mx-auto mt-16">
          <DiretrizContent
            data={diretrizData}
            diretrizSelected={diretrizSelected}
            setDiretrizSelected={setDiretrizSelected}
            setUpdateData={setUpdateDiretrizData}
            updateData={updateDiretrizData}
            setDiretrizUpdateBtn={setDiretrizUpdateBtn}
            diretrizUpdateBtn={diretrizUpdateBtn}
            atuacaoSelectedReq={atuacaoSelectedReq}
            role={role}
            // data={atuacaoData}
            // setAtuacaoSelectedReq={setAtuacaoSelectedReq}
          />
        </div>
      )}
    </div>
  );
};

export default PageContent;
