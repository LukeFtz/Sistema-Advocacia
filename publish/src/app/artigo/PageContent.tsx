"use client";
import {
  getArtigoItem,
  getArtigoList,
  getCategoriaList,
  getHiddenArtigoItem,
  getHiddenArtigoList,
  getHiddenSubcategoriaList,
} from "@/utilities/functions/requests";
import {
  artigoContent,
  artigoListReq,
  categoriaListReq,
  hiddenArtigoContent,
  hiddenArtigoListReq,
  hiddenCategoriaListReq,
  hiddenSubcategoriaListReq,
  userAuthData,
} from "@/utilities/types";
import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import {
  animate,
  AnimatePresence,
  delay,
  motion,
  useMotionValue,
} from "framer-motion";
import HiddenSubcategoriaContent from "./HiddenSubcategoriaContent";
import CategoriaContent from "./CategoriaContent";
import ArtigoContent from "./ArtigoContent";
import HiddenCategoriaContent from "./HiddenCategoriaContent";

// const CategoriaContent = dynamic(() => import("./CategoriaContent"));
// const ArtigoContent = dynamic(() => import("./ArtigoContent"));

// const HiddenCategoriaContent = dynamic(
//   () => import("./HiddenCategoriaContent")
// );

// const HiddenSubcategoriaContent = dynamic(
//   () => import("./HiddenSubcategoriaContent")
// );
const HiddenArtigoContent = dynamic(() => import("./HiddenArtigoContent"));

const DARK_YELLOW_COLOR = "#966C1B";
const WHITE_COLOR = "#ffffff";

const PageContent: React.FC<userAuthData> = ({ role }) => {
  const [categoriaData, setCategoriaData] = useState<categoriaListReq[] | null>(
    null
  );
  const [categoriaSelectedReq, setCategoriaSelectedReq] =
    useState<categoriaListReq | null>(null);
  const [artigoData, setArtigoData] = useState<artigoListReq[] | null>(null);
  const [artigoSelected, setArtigoSelected] = useState<artigoListReq | null>(
    null
  );

  const [hiddenCategoriaData, setHiddenCategoriaData] = useState<
    hiddenCategoriaListReq[] | null
  >(null);
  const [hiddenCategoriaSelectedReq, setHiddenCategoriaSelectedReq] =
    useState<hiddenCategoriaListReq | null>(null);
  const [hiddenSubcategoriaData, setHiddenSubcategoriaData] = useState<
    hiddenSubcategoriaListReq[] | null
  >(null);
  const [hiddenSubcategoriaSelectedReq, setHiddenSubcategoriaSelectedReq] =
    useState<hiddenSubcategoriaListReq | null>(null);

  const [hiddenArtigoData, setHiddenArtigoData] = useState<
    hiddenArtigoListReq[] | null
  >(null);
  const [hiddenArtigoSelected, setHiddenArtigoSelected] =
    useState<hiddenArtigoListReq | null>(null);

  const [updateHiddenData, setUpdateHiddenData] =
    useState<hiddenArtigoContent | null>(null);
  const [hiddenArtigoUpdateBtn, setHiddenArtigoUpdateBtn] =
    useState<boolean>(false);

  const [updateArtigoData, setUpdateArtigoData] =
    useState<artigoContent | null>(null);

  const [artigoUpdateBtn, setArtigoUpdateBtn] = useState<boolean>(false);

  const [toggleVisibleContent, setToggleVisibleContent] =
    useState<boolean>(false);
  const [toggleHiddenContent, setToggleHiddenContent] =
    useState<boolean>(false);

  // *********** Animations *******************
  const visibleDropicon = useMotionValue<string>(DARK_YELLOW_COLOR);
  const hiddenDropicon = useMotionValue<string>(DARK_YELLOW_COLOR);

  const getCategoriaData = async () => {
    const auxData = await getCategoriaList();
    if (auxData) {
      setCategoriaData(auxData.category);
      setHiddenCategoriaData(auxData.hidden_category);
    }
  };

  const getHiddenSubCategoriaData = async () => {
    if (hiddenCategoriaSelectedReq) {
      const auxData = await getHiddenSubcategoriaList(
        hiddenCategoriaSelectedReq.id
      );
      setHiddenSubcategoriaData(auxData);
    }
  };

  const getHiddenArticlesData = async () => {
    if (hiddenSubcategoriaSelectedReq) {
      const auxData = await getHiddenArtigoList(
        hiddenSubcategoriaSelectedReq.id
      );
      setHiddenArtigoData(auxData);
    }
  };

  const getArtigoData = async () => {
    if (categoriaSelectedReq) {
      const auxData = await getArtigoList(categoriaSelectedReq.id);
      setArtigoData(auxData);
    }
  };

  const getDiretrizItemData = async () => {
    if (artigoSelected) {
      const auxData = await getArtigoItem(artigoSelected.id);
      setUpdateArtigoData(auxData);
    }
  };

  const getHiddenArticleItemData = async () => {
    if (hiddenArtigoSelected) {
      const auxData = await getHiddenArtigoItem(hiddenArtigoSelected.id);
      setUpdateHiddenData(auxData);
    }
  };

  const toggleVisibleContentFunc = () => {
    if (toggleVisibleContent) {
      setToggleVisibleContent(false);
    } else {
      setToggleVisibleContent(true);
      setToggleHiddenContent(false);
    }
  };

  const toggleHiddenContentFunc = () => {
    if (toggleHiddenContent) {
      setToggleHiddenContent(false);
    } else {
      setToggleHiddenContent(true);
      setToggleVisibleContent(false);
    }
  };

  const hoverVisibleContentFunc = () => {
    if (!toggleVisibleContent) {
      animate(visibleDropicon, WHITE_COLOR, { duration: 0.25 });
    }
  };

  const notHoverVisibleContentFunc = () => {
    if (!toggleVisibleContent) {
      animate(visibleDropicon, DARK_YELLOW_COLOR, { duration: 0.25 });
    }
  };

  const hoverHiddenContentFunc = () => {
    if (!toggleHiddenContent) {
      animate(hiddenDropicon, WHITE_COLOR, { duration: 0.25 });
    }
  };

  const notHoverHiddenContentFunc = () => {
    if (!toggleHiddenContent) {
      animate(hiddenDropicon, DARK_YELLOW_COLOR, { duration: 0.25 });
    }
  };

  useEffect(() => {
    if (categoriaSelectedReq) {
      setUpdateArtigoData(null);
      setArtigoSelected(null);
      setArtigoData([]);
      getArtigoData();
    }
  }, [categoriaSelectedReq]);

  useEffect(() => {
    if (hiddenCategoriaSelectedReq) {
      setUpdateHiddenData(null);
      setHiddenSubcategoriaSelectedReq(null);
      setHiddenArtigoSelected(null);
      setHiddenArtigoData([]);
      getHiddenSubCategoriaData();
    } else {
      setHiddenSubcategoriaData(null);
    }
  }, [hiddenCategoriaSelectedReq]);

  useEffect(() => {
    if (hiddenSubcategoriaSelectedReq) {
      setUpdateHiddenData(null);
      setHiddenArtigoSelected(null);
      setHiddenArtigoData([]);
      getHiddenArticlesData();
    } else {
      setHiddenArtigoData(null);
    }
  }, [hiddenSubcategoriaSelectedReq]);

  useEffect(() => {
    if (artigoUpdateBtn) {
      getDiretrizItemData();
    }
  }, [artigoUpdateBtn, artigoSelected]);

  useEffect(() => {
    if (hiddenArtigoUpdateBtn) {
      // setHiddenArtigoUpdateBtn(false);
      getHiddenArticleItemData();
    }
  }, [hiddenArtigoUpdateBtn, hiddenArtigoSelected]);

  useEffect(() => {
    if (toggleVisibleContent) {
      animate(visibleDropicon, WHITE_COLOR, { duration: 0.25 });
    } else {
      animate(visibleDropicon, DARK_YELLOW_COLOR, { duration: 0.25 });
    }
  }, [toggleVisibleContent]);

  useEffect(() => {
    if (toggleHiddenContent) {
      animate(hiddenDropicon, WHITE_COLOR, { duration: 0.25 });
    } else {
      animate(hiddenDropicon, DARK_YELLOW_COLOR, { duration: 0.25 });
    }
  }, [toggleHiddenContent]);

  useEffect(() => {
    getCategoriaData();
  }, []);

  return (
    <div className="w-full overflow-x-hidden">
      <div className="w-11/12 overflow-x-hidden mx-auto flex flex-col items-center justify-center gap-y-10 mb-20">
        {/* ################################### contudo visivel ########################################## */}
        <div className="w-full flex flex-col items-center justify-center">
          <div
            className={
              toggleVisibleContent
                ? "w-9/12 flex text-3xl bg-dark-blue z-10 items-center text-white border-dark-blue hover:cursor-pointer transition-all justify-between border px-10 py-3"
                : "w-9/12 flex text-3xl bg-white z-10 items-center text-custom-orange hover:text-white hover:bg-dark-blue/95 hover:border-dark-blue/95 hover:cursor-pointer transition-all justify-between border border-custom-orange px-10 py-3"
            }
            onClick={toggleVisibleContentFunc}
            onMouseOver={hoverVisibleContentFunc}
            onMouseLeave={notHoverVisibleContentFunc}
          >
            <p className="font-noto_sans">Conteúdo Visível</p>
            <div
              className={
                toggleVisibleContent
                  ? "w-7 h-7 transition-all rotate-180"
                  : "w-7 h-7 transition-all"
              }
            >
              <svg
                viewBox="0 0 26 23"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M13 0L25.9904 22.5H0.00961876L13 0Z"
                  fill={visibleDropicon}
                />
              </svg>
            </div>
          </div>
          <AnimatePresence>
            {toggleVisibleContent && (
              <motion.div
                className="w-11/12 h-fit border rounded-3xl border-dark-blue mt-negative-label pb-16 mb-16 transition-transform overflow-y-hidden"
                layout
                initial={{
                  height: 0,
                }}
                animate={{
                  height: "auto",
                }}
                exit={{ height: 0, padding: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="w-11/12 mx-auto mt-16">
                  <CategoriaContent
                    data={categoriaData}
                    categoriaSelectedReq={categoriaSelectedReq}
                    setCategoriaSelectedReq={setCategoriaSelectedReq}
                    role={role}
                  />
                </div>
                {artigoData && categoriaSelectedReq && (
                  <div className="w-11/12 mx-auto mt-16 overflow-y-hidden">
                    <ArtigoContent
                      data={artigoData}
                      artigoSelected={artigoSelected}
                      setArtigoSelected={setArtigoSelected}
                      setUpdateData={setUpdateArtigoData}
                      updateData={updateArtigoData}
                      setArtigoUpdateBtn={setArtigoUpdateBtn}
                      artigoUpdateBtn={artigoUpdateBtn}
                      categoriaSelectedReq={categoriaSelectedReq}
                      role={role}
                    />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ################################### contudo oculto ########################################## */}
        <div className="w-full flex flex-col items-center justify-center">
          <div
            className={
              toggleHiddenContent
                ? "w-9/12 flex text-3xl bg-dark-blue z-10 items-center text-white border-dark-blue hover:cursor-pointer transition-all justify-between border px-10 py-3"
                : "w-9/12 flex text-3xl bg-white z-10 items-center text-custom-orange hover:text-white hover:bg-dark-blue/95 hover:border-dark-blue/95 hover:cursor-pointer transition-all justify-between border border-custom-orange px-10 py-3"
            }
            onClick={toggleHiddenContentFunc}
            onMouseOver={hoverHiddenContentFunc}
            onMouseLeave={notHoverHiddenContentFunc}
          >
            <p className="font-noto_sans">Conteúdo Oculto</p>
            <div
              className={
                toggleHiddenContent
                  ? "w-7 h-7 transition-all rotate-180"
                  : "w-7 h-7 transition-all"
              }
            >
              <svg
                viewBox="0 0 26 23"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.path
                  d="M13 0L25.9904 22.5H0.00961876L13 0Z"
                  fill={hiddenDropicon}
                />
              </svg>
            </div>
          </div>
          <AnimatePresence>
            {toggleHiddenContent && (
              <motion.div
                className="w-11/12 h-fit border rounded-3xl border-dark-blue mt-negative-label pb-16 mb-16 transition-transform overflow-y-hidden"
                layout
                initial={{
                  height: 0,
                }}
                animate={{
                  height: "auto",
                }}
                exit={{ height: 0, padding: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
              >
                <div className="w-11/12 mx-auto mt-16">
                  <HiddenCategoriaContent
                    data={hiddenCategoriaData}
                    hiddenCategoriaSelectedReq={hiddenCategoriaSelectedReq}
                    setHiddenCategoriaSelectedReq={
                      setHiddenCategoriaSelectedReq
                    }
                    role={role}
                  />
                </div>
                {hiddenSubcategoriaData && hiddenCategoriaSelectedReq && (
                  <div className="w-11/12 mx-auto mt-16">
                    <HiddenSubcategoriaContent
                      data={hiddenSubcategoriaData}
                      mainCategoria={hiddenCategoriaSelectedReq.id}
                      hiddenSubcategoriaSelectedReq={
                        hiddenSubcategoriaSelectedReq
                      }
                      setHiddenSubcategoriaSelectedReq={
                        setHiddenSubcategoriaSelectedReq
                      }
                      role={role}
                    />
                  </div>
                )}
                {hiddenArtigoData && hiddenSubcategoriaSelectedReq && (
                  <div className="w-11/12 mx-auto mt-16 overflow-y-hidden">
                    <HiddenArtigoContent
                      data={hiddenArtigoData}
                      hiddenArtigoSelected={hiddenArtigoSelected}
                      setHiddenArtigoSelected={setHiddenArtigoSelected}
                      setUpdateHiddenData={setUpdateHiddenData}
                      updateHiddenData={updateHiddenData}
                      setHiddenArtigoUpdateBtn={setHiddenArtigoUpdateBtn}
                      hiddenArtigoUpdateBtn={hiddenArtigoUpdateBtn}
                      hiddenSubcategoriaSelectedReq={
                        hiddenSubcategoriaSelectedReq
                      }
                      role={role}
                    />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PageContent;
