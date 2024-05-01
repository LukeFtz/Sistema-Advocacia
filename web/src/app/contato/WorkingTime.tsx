import Image from "next/image";
import React from "react";
import time from "public/svg/time.svg";

const WorkingTime: React.FC = () => {
  return (
    <div className="w-full h-60h my-5 flex justify-center items-center">
      <div className=" absolute h-60h w-full flex">
        <div className="w-1/5 sm:w-1/3 h-10" />
        <div className="w-4/5 sm:w-2/3 h-60h bg-dark-blue" />
      </div>
      <div className="sm:w-2/3 z-10 flex flex-col sm:flex-row items-center">
        <div className="w-11/12 sm:w-1/2 bg-custom-orange text-white flex flex-col gap-y-3 sm:gap-y-8 py-8 sm:py-16">
          <p className="font-bai_jamjuree text-xl text-white text-center">
            Confira nosso horário de funcionamento
          </p>
          <div className="grid grid-cols-5 mt-5 text-xs sm:text-base me-2 items-center gap-y-3">
            <p className="col-span-2 font-bai_jamjuree font-medium text-end sm:text-xs xl:text-base">
              Segunda-feira - Sexta-feira
            </p>
            <div className="flex justify-center w-1/2 lg:w-full mx-auto">
              <Image src={time} alt="horario icone" />
            </div>
            <p className="col-span-2 font-bai_jamjuree font-medium text-start sm:text-xs xl:text-base">
              Sem parar
            </p>
            <p className="col-span-2 font-bai_jamjuree font-medium text-end sm:text-xs xl:text-base">
              Sábado - Domingo
            </p>
            <div className="flex justify-center w-1/2 lg:w-full mx-auto">
              <Image src={time} alt="horario icone" />
            </div>
            <p className="col-span-2 font-bai_jamjuree font-medium text-start sm:text-xs xl:text-base">
              09:00 am – 12:00 pm
              <br />
              Apenas com horário marcado
            </p>
          </div>
        </div>
        <div className="w-full sm:w-1/2 absolute invisible sm:relative sm:visible text-white font-bebas_neue text-lg sm:text-7xl ps-16">
          A quase todo
          <br />
          momento estamos
          <br />
          disponíveis
        </div>
        <div className="w-full sm:w-1/2 text-center mt-5 sm:mt-0 sm:text-start sm:hidden text-white font-bebas_neue text-lg sm:text-7xl ps-16">
          A quase todo momento
          <br />
          estamos disponíveis
        </div>
      </div>
    </div>
  );
};

export default WorkingTime;
