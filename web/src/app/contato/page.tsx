import React from "react";
import ContactHeader from "./ContactHeader";
import ContactComponent from "./ContactComponent";
import OthersContacts from "./OthersContacts";
import WorkingTime from "./WorkingTime";
import logo from "public/geral/logo.jpg";
import { Metadata } from "next";
import Location from "./Location";

import { getNavbarData } from "@/utilities/requests/layoutRequests";
import dynamic from "next/dynamic";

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

const Page: React.FC = async () => {
  const data = await getNavbarData();

  const DynamicNavbar = dynamic(
    () => import("../../components/geral/NavBarContent"),
    {
      loading: () => <p>Loading ...</p>,
    }
  );

  if (!data) {
    return <div />;
  }

  return (
    // <div className="sm:mt-20 w-screen">
    <div className=" w-screen">
      <div className="absolute top-0 w-screen">
        <DynamicNavbar artigo={data.artigo} atuacao={data.atuacao} />
      </div>
      {/* Take this mt-20 outer div */}
      <div className="sm:mt-20 w-full">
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

        <div>
          <Location />
        </div>
        <div>
          <WorkingTime />
        </div>
        <div className="font-bai_jamjuree text-center my-20 sm:my-28 text-2xl sm:text-4xl">
          Estamos te aguardando!
        </div>
      </div>
      {/* </div> */}
    </div>
  );
};

export default Page;
