import Image from "next/image";
import React from "react";
import valores from "public/svg/valores/valores.svg";

const Valores: React.FC = () => {
  return (
    <div className="w-9/12 grid grid-cols-2 mx-auto">
      <div className="grid grid-cols-6 flex items-center">
        <Image src={valores} alt="valores icone" />
        <div className="col-span-5">
          Sempre estaremos pautados por nossas diretrizes de conduta que
          garantem a excelência do nosso serviço.
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default Valores;
