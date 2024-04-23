import React from "react";
import ContactHeader from "./ContactHeader";
import ContactComponent from "./ContactComponent";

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
    </div>
  );
};

export default Page;
