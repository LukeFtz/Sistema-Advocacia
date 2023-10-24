import React from "react";
// import InitialScreenLabel from "./InitialScreenLabel";
import dynamic from "next/dynamic";
import Contact from "../components/geral/Contact";
import National from "./National";
import Atuacoes from "./Atuacoes";
import { getFrontPage } from "../../utilities/requests/layoutRequests";
import { data } from "autoprefixer";
import { frontpage } from "../../utilities/types";
import Valores from "./Valores";
import ConteConosco from "./ConteConosco";
import Artigos from "./Artigos";
// import { Container } from './styles';

const InitialScreen: React.FC = async () => {
  const Label = dynamic(() => import("./InitialScreenLabel"), {
    loading: () => <p>Loading...</p>,
  });

  const frontdata: frontpage | null = await getFrontPage();

  if (!frontdata) {
    return (
      <div className="w-full">
        <div className="w-screen bg-home-bg bg-no-repeat bg-fill-width">
          <div className="w-full h-screen flex flex-row justify-center">
            <div className="w-1/3 h-3/4 grid content-center">
              <Label />
            </div>
            <div className="w-1/12"></div>
            <div
              className="w-1/3 h-fit backdrop-blur-sm backdrop-brightness-150 backdrop-contrast-125 mb-5 mt-5 rounded-2xl
                          border-8 border-black/50 shadow-card "
            >
              <Contact />
            </div>
          </div>
          <div className="">
            <National />
          </div>
          {/* <Atuacoes data={frontdata.atuacao} /> */}
          <Valores />
          <ConteConosco />
          <p className="text-center font-raleway font-semibold w-11/12 sm:w-1/2 mx-auto sm:mb-0">
            Visamos abordar assuntos que mantenha as pessoas informadas além de
            manter a clareza dos processos constitucionais para isso temos nossa
            seção de artigos.
          </p>
          {/* <Artigos data={frontdata.artigos} /> */}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full ">
      <div className="w-full bg-home-bg-mobile sm:bg-home-bg bg-no-repeat bg-fill-width overflow-x-hidden">
        <div className="w-full h-fit sm:h-screen flex flex-col sm:flex-row justify-center items-center gap-y-6 sm:items-start lg:items-center">
          <div className="w-full md:w-1/4 xl:w-1/3 h-2/3 sm:h-1/2 xl:h-3/4 grid content-center mt-20 sm:mt-0">
            <Label />
          </div>
          <div className="w-0 sm:w-1/12"></div>
          <div
            className="w-11/12 sm:w-1/2 xl:w-2/5 2xl:w-1/3 h-fit backdrop-blur-sm backdrop-brightness-150 backdrop-contrast-125 mb-5 mt-5 rounded-2xl
                          border-8 border-black/50 shadow-card flex items-center"
          >
            <Contact />
          </div>
        </div>
        <div className="">
          <National />
        </div>
        <Atuacoes data={frontdata.atuacao} />
        <Valores />
        <ConteConosco />
        <p className="text-center text-base sm:text-xl font-raleway font-semibold w-11/12 sm:w-1/2 mx-auto">
          Visamos abordar assuntos que mantenha as pessoas informadas além de
          manter a clareza dos processos constitucionais para isso temos nossa
          seção de artigos.
        </p>
        <Artigos data={frontdata.artigos} />
      </div>
    </div>
  );
};

export default InitialScreen;
