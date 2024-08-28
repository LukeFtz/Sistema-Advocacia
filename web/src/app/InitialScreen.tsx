import React from "react";
// import InitialScreenLabel from "./InitialScreenLabel";
import dynamic from "next/dynamic";
import Contact from "@/components/geral/Contact";
import National from "./National";
// import Atuacoes from "./Atuacoes";
import { getFrontPage } from "@/utilities/requests/layoutRequests";
import { frontpage } from "../../utilities/types";
import Valores from "./Valores";
import ConteConosco from "./ConteConosco";
import Artigos from "./Artigos";
import Label from "./InitialScreenLabel";

const Atuacoes = dynamic(() => import("./Atuacoes"));

// import { Container } from './styles';

const InitialScreen: React.FC = async () => {
  // const Label = dynamic(() => import("./InitialScreenLabel"), {
  //   loading: () => <p>Loading...</p>,
  // });

  const frontdata: frontpage | null = await getFrontPage();
  // This is fallback Div

  if (!frontdata) {
    return (
      <div className="w-full">
        <div className="w-full bg-home-bg-mobile sm:bg-home-bg bg-no-repeat bg-fill-width overflow-x-hidden">
          <div
            className="w-full mt-20 sm:mt-1 lg:mt-0 h-fit xl:h-screen flex flex-col sm:flex-row 
          justify-start sm:justify-center items-center gap-y-6 sm:items-start lg:items-center"
          >
            <div
              className="w-full sm:w-1/4 md:w-1/4 xl:w-1/3 h-20 sm:h-1/2 xl:h-3/4 grid content-center
            mt-20 sm:my-auto"
            >
              <Label />
            </div>
            <div className="w-0 sm:w-1/12"></div>
            <div
              className="w-11/12 sm:w-1/2 xl:w-2/5 2xl:w-1/3 h-fit backdrop-blur-sm backdrop-brightness-150 backdrop-contrast-125
                 mb-5 mt-5 rounded-2xl 
                 border-8 border-black/50 shadow-card flex items-center z-0"
            >
              <Contact background={true} />
            </div>
          </div>
          <div className="">
            <National />
          </div>
          <Valores />
          <div>
            <ConteConosco />
          </div>
          <p
            className="text-center text-base xl:text-xl font-raleway font-semibold
            w-11/12 mt-10 sm:mt-0 sm:w-9/12 sm: xl:sm:w-1/2 mx-auto"
          >
            Visamos abordar assuntos que mantenha as pessoas informadas além de
            manter a clareza dos processos constitucionais para isso temos nossa
            seção de artigos.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full sm:mt-20">
      <div className="w-full bg-home-bg-mobile sm:bg-home-bg bg-no-repeat bg-fill-width overflow-x-hidden">
        <div
          className="w-full mt-20 sm:mt-1 lg:mt-0 h-fit xl:h-screen flex flex-col sm:flex-row 
          justify-start sm:justify-center items-center gap-y-6 sm:items-start lg:items-center"
        >
          <div
            className="w-full sm:w-1/4 md:w-1/4 xl:w-1/3 h-20 sm:h-1/2 xl:h-3/4 grid content-center
            mt-20 sm:my-auto"
          >
            <Label />
          </div>
          <div className="w-0 sm:w-1/12"></div>
          <div
            className="w-11/12 sm:w-1/2 xl:w-2/5 2xl:w-1/3 h-fit backdrop-blur-sm backdrop-brightness-150 backdrop-contrast-125 mb-5 mt-5 rounded-2xl
                          border-8 border-black/50 shadow-card flex items-center z-0"
          >
            <Contact background={true} />
          </div>
        </div>
        <div className="">
          <National />
        </div>
        <Atuacoes data={frontdata.atuacao} />
        <Valores />
        <div>
          <ConteConosco />
        </div>
        <p
          className="text-center text-base xl:text-xl font-raleway font-semibold
            w-11/12 mt-10 sm:mt-0 sm:w-9/12 sm: xl:sm:w-1/2 mx-auto"
        >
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
