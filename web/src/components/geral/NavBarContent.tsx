"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { dropDownMouse } from "../../../utilities/layoutTypes";
import { autacaoType } from "../../../utilities/types";
import Image from "next/image";
import artigoIcone from "public/geral/artigosicon.svg";
// import { API_HOST } from "../../../utilities/constants";

// import { Container } from './styles';
const API_HOST = "localhost";
const NavBarContent: React.FC<{ data: autacaoType[] }> = ({ data }) => {
  const [dropAtuacao, setDropAtuacao] = useState<boolean>(false);

  const [inBtnAtuacao, setInBtnAtucao] = useState<boolean>(false);
  const [inContentAtuacao, setInContentAtucao] = useState<boolean>(false);

  const showAtuacao = () => {
    setInBtnAtucao(true);
    setDropAtuacao(true);
  };
  const mouseInAtuacaoContent = () => {
    setInContentAtucao(true);
  };

  const btnOutAtuacao = () => {
    setInBtnAtucao(false);
  };

  const mouseOutAtuacaoContent = () => {
    setInContentAtucao(false);
  };

  useEffect(() => {
    if (!inBtnAtuacao && !inContentAtuacao) {
      setDropAtuacao(false);
    }
  }, [inBtnAtuacao, inContentAtuacao]);

  return (
    <div>
      <div className="w-full h-20 text-white bg-dark-blue grid grid-flow-row grid-cols-6">
        <div className="mx-8 my-auto">asdsa</div>
        <div className="text-white flex flex-row h-full col-span-4 mx-auto gap-1 my-auto font-bai_jamjuree">
          <Link
            href={"#"}
            className="px-6 hover:bg-blue-900 h-full flex items-center"
          >
            Início
          </Link>
          <Link
            href={"#"}
            id="id_btn_areaatuacao"
            onMouseOver={showAtuacao}
            onMouseLeave={btnOutAtuacao}
            className="px-6 hover:bg-blue-900 h-full flex items-center"
          >
            Área de Atuação
          </Link>

          <Link
            href={"#"}
            className="px-6 hover:bg-blue-900 h-full flex items-center"
          >
            Artigos
          </Link>
          <Link
            href={"#"}
            className="px-6 hover:bg-blue-900 h-full flex items-center"
          >
            Sobre
          </Link>
          <Link
            href={"#"}
            className="px-6 hover:bg-blue-900 h-full flex items-center"
          >
            Contato
          </Link>
        </div>
        <div className=""></div>
      </div>
      {dropAtuacao && (
        <div
          id="id_areaatuacao_dropdown"
          className="w-full bg-drop-gray py-10 absolute z-50"
          onMouseOver={mouseInAtuacaoContent}
          onMouseLeave={mouseOutAtuacaoContent}
        >
          <div className="w-9/12 h-full mx-auto grid grid-flow-row grid-cols-4">
            <div className="col-span-3 grid grid-flow-row grid-cols-3 font-raleway gap-y-1">
              {data.map((item) => (
                <Link
                  href={"#"}
                  className="flex flex-row gap-4 hover:bg-slate-400 transition-colors"
                  key={item.id}
                >
                  <div className="my-auto p-1">
                    <Image
                      src={item.icone.replace("api", API_HOST)}
                      width={40}
                      height={40}
                      alt={item.nome}
                    />
                  </div>
                  <div className="my-auto">{item.nome}</div>
                </Link>
              ))}
            </div>
            <div className="my-auto">
              <Image src={artigoIcone} alt="Artigo icone" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NavBarContent;
