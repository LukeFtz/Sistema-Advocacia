import Image from "next/image";
import React from "react";
import verified from "public/svg/verified.svg";
import time from "public/svg/time.svg";
import advogados from "public/geral/advogados.png";

// import { Container } from './styles';

const ConteConosco: React.FC = () => {
  return (
    // <div className="w-11/12 mx-auto mt-20 mb-10 flex flex-row items-end">
    <div className="w-11/12 pb-5 grid grid-cols-1 sm:grid-cols-2 mx-auto mt-20 sm:mb-32">
      <div className="w-full bottom-0 mb-negative">
        <div className="w-full h-full sm:bg-custom-blue mb-20 sm:mb-0 sm:ml-negative">
          <div className="w-full h-full bg-white rounded-br-large">
            <div className="w-10/12 ove">
              <Image src={advogados} alt="advogados" />
            </div>
          </div>
        </div>
        <div className="absolute invisible sm:visible sm:relative sm:w-full">
          <div className="w-full h-5 bg-custom-blue rounded-l-large shadow-to-right"></div>
        </div>
      </div>
      <div
        className="w-full h-fit bg-custom-light-orange px-5 sm:px-0 rounded-t-3xl rounded-b-3xl 
      sm:rounded-r-large sm:rounded-t-large shadow-to-bottom sm:shadow-to-right"
      >
        <div
          className="w-full bg-custom-blue rounded-t-3xl rounded-b-3xl sm:rounded-r-large 
        sm:rounded-t-large z-10 mt-negative-large mb-10 sm:mt-5 sm:mb-negative sm:ms-negative shadow-to-bottom sm:shadow-to-right"
        >
          <div className="grid grid-cols-6">
            <div className="ms-5 sm:ms-10 mt-5 col-span-1 sm:col-span-1">
              <div className="w-full">
                <Image src={verified} alt="selo de verificacao" />
              </div>
            </div>
            <div className="mt-4 sm:mt-0 h-full flex items-center justify-center text-white w-full col-span-5 sm:col-span-5">
              <p className="font-cinzel text-center text-xl sm:text-3xl me-2">
                Você pode contar conosco!
              </p>
            </div>
            <div className="col-span-0 sm:col-span-1"></div>
            <div className="col-span-6 sm:col-span-5 text-white">
              <p className="font-playfair text-center mt-10 sm:mt-3 mx-10 text-sm sm:text-base">
                Aqui trabalhamos incansavelmente pela sua satisfação. Buscamos a
                aplicação da justiça a fim de cumprir com o compromisso prestado
                quando adentramos nessa profissão.
              </p>
              <p className="font-playfair text-center mt-10 mx-10 sm:text-2xl">
                Confira nosso horário de funcionamento
              </p>
              <div className="grid grid-cols-5 mt-5 text-xs sm:text-base me-2 items-center gap-y-3">
                <p className="col-span-2 font-raleway font-bold text-end">
                  Segunda-feira - Sexta-feira
                </p>
                <div className="flex justify-center">
                  <Image src={time} alt="horario icone" />
                </div>
                <p className="col-span-2 font-raleway font-bold text-start">
                  Sem parar
                </p>
                <p className="col-span-2 font-raleway font-bold text-end">
                  Sábado - Domingo
                </p>
                <div className="flex justify-center">
                  <Image src={time} alt="horario icone" />
                </div>
                <p className="col-span-2 font-raleway font-bold text-start">
                  09:00 am – 12:00 pm
                  <br />
                  Apenas com horário marcado
                </p>
              </div>
              <div className="flex justify-center my-10">
                <button
                  className="w-8/12 sm:w-1/2 text-center p-5 bg-green-600/80 hover:bg-green-600 rounded-full
                    font-cinzel sm:text-xl text-white transition-colors hover:cursor-pointer"
                >
                  Entar Em Contato
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConteConosco;
