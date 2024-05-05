import React from "react";
import ContactHeader from "./ContactHeader";
import ContactComponent from "./ContactComponent";
import OthersContacts from "./OthersContacts";
import logo from "public/geral/logo.jpg";
import WorkingTime from "./WorkingTime";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "NP Advocacia - Contato",
  description:
    "Disponibilizamos os nossos contatos, entre em contato agora mesmo!",
  openGraph: {
    images: logo.src,
    title: "NP Advocacia - Contato",
    description:
      "Disponibilizamos os nossos contatos, entre em contato agora mesmo!",
  },
};

const Page: React.FC = () => {
  return (
    <div className="sm:mt-20 w-screen">
      <ContactHeader />
      <div className="w-screen sm:w-10/12 mx-auto">
        <p className="font-bai_jamjuree text-2xl sm:text-5xl ms-10 sm:ms-32 text-custom-orange">
          Resposta rápida para
          <br />
          solução do seu
          <br />
          problema
        </p>
        <div className="w-full">
          <ContactComponent />
        </div>
      </div>
      <div className="w-full">
        <OthersContacts />
      </div>
      <div className="w-10/12 flex flex-col sm:flex-row mx-auto items-center">
        <div className="w-full sm:w-1/2 mt-10 sm:mt-0">
          <p className="font-bai_jamjuree text-xl sm:text-3xl text-start sm:text-center">
            Se prefirir venha ao nosso escritório
          </p>
        </div>
        <div className="w-full mt-10 sm:mt-0 sm:w-1/2 flex flex-col gap-y-5">
          <p className="font-bai_jamjuree text-center font-semibold sm:font-normal sm:text-2xl">
            Estamos localizados no seguinte endereço
          </p>
          <p className="font-bai_jamjuree text-center sm:text-xl text-neutral-600">
            SHS quadra 6 Bloco C, salas 226/227 - Brasil 21 -<br /> Asa Sul,
            Brasília - DF, 70316-109 - BR
            <br />
          </p>
        </div>
      </div>
      <div>
        <WorkingTime />
      </div>
      <div className="font-bai_jamjuree text-center my-20 sm:my-28 text-2xl sm:text-4xl">
        Estamos te aguardando!
      </div>
    </div>
  );
};

export default Page;
