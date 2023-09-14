"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { dropDownMouse } from "../../../utilities/layoutTypes";

// import { Container } from './styles';

const NavBarContent: React.FC = () => {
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
          className="w-full h-96 bg-drop-gray"
          onMouseOver={mouseInAtuacaoContent}
          onMouseLeave={mouseOutAtuacaoContent}
        >
          asdsa
        </div>
      )}
    </div>
  );
};

export default NavBarContent;
