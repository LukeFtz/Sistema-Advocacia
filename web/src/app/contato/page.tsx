import React from "react";
import ContactHeader from "./ContactHeader";
import ContactComponent from "./ContactComponent";
import OthersContacts from "./OthersContacts";
import WorkingTime from "./WorkingTime";

const Page: React.FC = () => {
  return (
    <div className="sm:mt-20 w-screen">
      <ContactHeader />
      <div className="w-10/12 mx-auto">
        <p className="font-bai_jamjuree text-5xl ms-32 text-custom-orange">
          Resposta rápida para
          <br />
          solução do seu
          <br />
          problema
        </p>
        <div>
          <ContactComponent />
        </div>
      </div>
      <div className="w-full">
        <OthersContacts />
      </div>
      <div className="w-10/12 flex mx-auto items-center">
        <div className="w-1/2">
          <p className="font-bai_jamjuree text-3xl text-center">
            Se prefirir venha ao nosso escritório
          </p>
        </div>
        <div className="w-1/2 flex flex-col gap-y-5">
          <p className="font-bai_jamjuree text-center text-2xl">
            Estamos localizados no seguinte endereço
          </p>
          <p className="font-bai_jamjuree text-center text-xl text-neutral-600">
            SHS quadra 6 Bloco C, salas 226/227 - Brasil 21 -<br /> Asa Sul,
            Brasília - DF, 70316-109 <br />
            Brasília, Distrito Federal BR
          </p>
        </div>
      </div>
      <div>
        <WorkingTime />
      </div>
      <div className="font-bai_jamjuree text-center my-28 text-4xl">
        Estamos te aguardando!
      </div>
    </div>
  );
};

export default Page;
