"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { mobileNavbar } from "../../../utilities/layoutTypes";
import { iconItems, navbarType } from "../../../utilities/types";
import logo from "public/svg/logo.svg";
import Image from "next/image";
import Menu from "./Menu";
import { Elsie } from "next/font/google";

const NavBarContent: React.FC<navbarType> = ({ artigo, atuacao }) => {
  const [dropAtuacao, setDropAtuacao] = useState<boolean>(false);
  const [dropArtigos, setDropArtigos] = useState<boolean>(false);
  const [dropMobileMenu, setDropMobileMenu] = useState<mobileNavbar>({
    open: false,
  });
  const [dropAtuacaoMobile, setDropAtuacaoMobile] = useState<boolean>(false);
  const [inBtnAtuacao, setInBtnAtucao] = useState<boolean>(false);
  const [inContentAtuacao, setInContentAtucao] = useState<boolean>(false);

  const [inContentArtigos, setInContentArtigos] = useState<boolean>(false);

  const [dropArtigosMobile, setDropArtigosMobile] = useState<boolean>(false);
  const [inBtnArtigos, setInBtnArtigos] = useState<boolean>(false);

  const showAtuacao = () => {
    setInBtnAtucao(true);
    setDropAtuacao(true);
  };
  const dropMobileNavbar = () => {
    const aux: mobileNavbar = dropMobileMenu;
    setDropMobileMenu({ open: !aux.open });
  };
  const toggleAtuacao = () => {
    setDropAtuacaoMobile((prev) => !prev);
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

  const showArtigos = () => {
    setInBtnArtigos(true);
    setDropArtigos(true);
  };

  const toggleArtigos = () => {
    setDropArtigosMobile((prev) => !prev);
  };

  const mouseInArtigosContent = () => {
    setInContentArtigos(true);
  };
  const btnOutArtigos = () => {
    setInBtnArtigos(false);
  };
  const mouseOutArtigosContent = () => {
    setInContentArtigos(false);
  };

  useEffect(() => {
    if (!inBtnAtuacao && !inContentAtuacao) {
      setDropAtuacao(false);
    }
  }, [inBtnAtuacao, inContentAtuacao]);

  useEffect(() => {
    if (!inBtnArtigos && !inContentArtigos) {
      setDropArtigos(false);
    }
  }, [inBtnArtigos, inContentArtigos]);

  return (
    <div className="w-full">
      <div className="w-full invisible absolute sm:static sm:visible overflow-x-hidden">
        <div className="w-full h-20 absolute z-infinty sm:h-14 lg:h-16 xl:h-20 text-white bg-dark-blue grid grid-flow-row grid-cols-6">
          <Link href="/" className="mx-8 my-auto w-24">
            <Image src={logo} alt="Logo" />
          </Link>
          <div className="text-white flex flex-row h-full col-span-4 mx-auto gap-1 my-auto font-bai_jamjuree">
            <Link
              href="/"
              className="px-6 hover:bg-blue-900 text-base sm:text-sm lg:text-base h-full flex items-center"
            >
              Início
            </Link>
            <Link
              href={"/atuacoes"}
              id="id_btn_areaatuacao"
              onMouseOver={showAtuacao}
              onMouseLeave={btnOutAtuacao}
              className="px-6 hover:bg-blue-900 text-base sm:text-sm lg:text-base h-full flex items-center"
            >
              Área de Atuação
            </Link>
            <Link
              href={"/artigos"}
              onMouseOver={showArtigos}
              onMouseLeave={btnOutArtigos}
              className="px-6 hover:bg-blue-900 text-base sm:text-sm lg:text-base h-full flex items-center"
            >
              Artigos
            </Link>
            <Link
              href={"/sobre"}
              className="px-6 hover:bg-blue-900 text-base sm:text-sm lg:text-base h-full flex items-center"
            >
              Sobre
            </Link>
            <Link
              href={"/contato"}
              className="px-6 hover:bg-blue-900 text-base sm:text-sm lg:text-base h-full flex items-center"
            >
              Contato
            </Link>
          </div>
          <div className=""></div>
        </div>
        {/* **************************** Atuacao ******************************** */}
        {dropAtuacao && (
          <div
            id="id_areaatuacao_dropdown"
            className="w-full bg-drop-gray py-10 sm:py-5 lg:py-6 xl:py-10 absolute z-infinty mt-20"
            onMouseOver={mouseInAtuacaoContent}
            onMouseLeave={mouseOutAtuacaoContent}
          >
            <div className="w-9/12 sm:w-9/12 lg:w-8/12 xl:lg:w-7/12 h-full mx-auto grid grid-flow-row grid-cols-4">
              <div className="col-span-4 grid grid-flow-row grid-cols-3 font-raleway gap-y-1">
                {atuacao.map((item) => {
                  if (item.nome === "Geral") {
                    return <div key={item.id} />;
                  } else {
                    return (
                      <Link
                        href={"/atuacoes/" + item.nome}
                        className="flex flex-row gap-4 hover:bg-slate-400 transition-colors sm:pe-1"
                        key={item.id}
                      >
                        <div className="my-auto p-1 invisible absolute sm:visible sm:relative sm:z-10 lg:hidden">
                          <Image
                            src={
                              process.env.NEXT_PUBLIC_API_HOST_CLIENT +
                              item.icone
                            }
                            width={30}
                            height={30}
                            alt={item.nome}
                            unoptimized
                          />
                        </div>
                        <div className="my-auto p-1 visible relative z-10 sm:invisible sm:absolute sm:z-0 lg:visible lg:relative lg:z-10">
                          <Image
                            src={
                              process.env.NEXT_PUBLIC_API_HOST_CLIENT +
                              item.icone
                            }
                            width={40}
                            height={40}
                            alt={item.nome}
                            unoptimized
                          />
                        </div>
                        <div className="my-auto text-base sm:text-sm lg:text-base">
                          {item.nome}
                        </div>
                      </Link>
                    );
                  }
                })}
              </div>
            </div>
          </div>
        )}
        {/* **************************** Artigos ******************************** */}
        {dropArtigos && (
          <div
            id="id_artigo_dropdown"
            className="w-full bg-drop-gray py-10 sm:py-5 lg:py-6 xl:py-10 absolute z-infinty mt-20"
            onMouseOver={mouseInArtigosContent}
            onMouseLeave={mouseOutArtigosContent}
          >
            <div className="w-9/12 sm:w-9/12 lg:w-8/12 xl:lg:w-7/12 h-full mx-auto grid grid-flow-row grid-cols-4">
              <div className="col-span-4 grid grid-flow-row grid-cols-3 font-raleway gap-y-1">
                {artigo.map((item) => {
                  if (item.nome === "Destaques" || item.nome === "Gerais") {
                    return <div key={item.id} />;
                  } else {
                    return (
                      <Link
                        href={"/artigos/" + item.nome + "/pagina/1"}
                        className="flex flex-row gap-4 hover:bg-slate-400 transition-colors sm:pe-1"
                        key={item.id}
                      >
                        <div className="my-auto p-1 invisible absolute sm:visible sm:relative sm:z-10 lg:hidden">
                          <Image
                            src={
                              process.env.NEXT_PUBLIC_API_HOST_CLIENT +
                              item.icone
                            }
                            width={30}
                            height={30}
                            alt={item.nome}
                            unoptimized
                          />
                        </div>
                        <div className="my-auto p-1 visible relative z-10 sm:invisible sm:absolute sm:z-0 lg:visible lg:relative lg:z-10">
                          <Image
                            src={
                              process.env.NEXT_PUBLIC_API_HOST_CLIENT +
                              item.icone
                            }
                            width={40}
                            height={40}
                            alt={item.nome}
                            unoptimized
                          />
                        </div>
                        <div className="my-auto text-base sm:text-sm lg:text-base">
                          {item.nome}
                        </div>
                      </Link>
                    );
                  }
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ################################# Mobile ######################################## */}
      <div className="w-full sm:hidden z-10">
        <div className="w-full flex flex-row justify-between items-center h-20 text-white bg-dark-blue">
          <Link href="/" className="mx-5 my-auto w-20">
            <Image src={logo} alt="Logo" />
          </Link>
          <div className="me-8" onClick={dropMobileNavbar}>
            <Menu {...dropMobileMenu} />
          </div>
        </div>
        {dropMobileMenu.open && (
          <div className="w-full bg-dark-blue absolute z-50">
            <div className="bg-gradient-to-r from-transparent to-transparent via-white h-line w-full" />
            <div className="text-white flex flex-col h-full  gap-1 font-bai_jamjuree pb-8 will-change-scroll relative">
              <Link
                href={"/"}
                className="py-2 ps-5  h-full w-full flex items-center mt-3"
              >
                Início
              </Link>
              <div className="ms-5 bg-gradient-to-r from-white to-transparent  h-line w-full" />

              <Link
                href={"#"}
                onClick={toggleAtuacao}
                className="py-2 ps-5  h-full w-full flex items-center"
              >
                Área de Atuação
              </Link>
              <div className="ms-5 bg-gradient-to-r from-white to-transparen h-line w-full" />
              {dropAtuacaoMobile && (
                <div className="flex justify-center z-50 flex-col h-fit">
                  {atuacao.map((item) => {
                    if (item.nome === "Geral") {
                      return <div className="hidden" key={item.id} />;
                    } else {
                      return (
                        <div className="flex flex-col" key={item.id}>
                          <Link
                            href={"/atuacoes/" + item.nome}
                            className="flex flex-row gap-4 ms-10 me-10"
                            onClick={() => {
                              toggleAtuacao();
                              dropMobileNavbar();
                            }}
                          >
                            <div className="my-auto p-1">
                              <Image
                                src={
                                  process.env.NEXT_PUBLIC_API_HOST_CLIENT +
                                  item.icone
                                }
                                width={30}
                                height={30}
                                alt={item.nome}
                                unoptimized
                              />
                            </div>
                            <div className="my-auto">{item.nome}</div>
                          </Link>
                          <div className="ms-10 me-10 bg-gradient-to-r from-white to-transparent  h-line w-full my-1" />
                        </div>
                      );
                    }
                  })}
                </div>
              )}
              <Link
                href={"#"}
                onClick={toggleArtigos}
                className="py-2 ps-5  h-full w-full flex items-center"
              >
                Artigos
              </Link>
              <div className="ms-5 bg-gradient-to-r from-white to-transparent z-50 h-line w-full" />
              {dropArtigosMobile && (
                <div className="flex justify-center flex-col h-fit">
                  {artigo.map((item) => {
                    if (item.nome === "Destaques" || item.nome === "Gerais") {
                      return <div className="hidden" key={item.id} />;
                    } else {
                      return (
                        <div className="flex flex-col" key={item.id}>
                          <Link
                            href={"/artigos/" + item.nome + "/pagina/1"}
                            className="flex flex-row gap-4 ms-10 me-10"
                            onClick={() => {
                              toggleAtuacao();
                              dropMobileNavbar();
                            }}
                          >
                            <div className="my-auto p-1">
                              <Image
                                src={
                                  process.env.NEXT_PUBLIC_API_HOST_CLIENT +
                                  item.icone
                                }
                                width={30}
                                height={30}
                                alt={item.nome}
                                unoptimized
                              />
                            </div>
                            <div className="my-auto">{item.nome}</div>
                          </Link>
                          <div className="ms-10 me-10 bg-gradient-to-r from-white to-transparent  h-line w-full my-1" />
                        </div>
                      );
                    }
                  })}
                </div>
              )}
              <Link
                href={"/sobre"}
                className="py-2 ps-5  h-full w-full flex items-center"
                onClick={() => {
                  dropMobileNavbar();
                }}
              >
                Sobre
              </Link>
              <div className="ms-5 bg-gradient-to-r from-white to-transparent  h-line w-full" />

              <Link
                href={"/contato"}
                className="py-2 ps-5  h-full w-full flex items-center"
                onClick={() => {
                  dropMobileNavbar();
                }}
              >
                Contato
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NavBarContent;
