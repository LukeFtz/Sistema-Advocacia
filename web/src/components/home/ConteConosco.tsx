import Image from "next/image";
import React from "react";
import verified from "public/svg/verified.svg";
import time from "public/svg/time.svg";
import advogados from "public/geral/advogados.png";

// import { Container } from './styles';

const ConteConosco: React.FC = () => {
  return (
    // <div className="w-11/12 mx-auto mt-20 mb-10 flex flex-row items-end">
    <div className="w-11/12 grid grid-cols-2 mx-auto mt-20 mb-52  flex items-end justify-center">
      <div className="w-full bottom-0 mb-negative">
        <div className="w-full h-full bg-custom-blue ml-negative">
          <div className="w-full h-full bg-white rounded-br-large ">
            <div className="w-10/12">
              <Image src={advogados} alt="advogados" />
            </div>
          </div>
        </div>
        <div className="w-full ">
          <div className="w-full h-5 bg-custom-blue rounded-l-large shadow-to-right"></div>
          {/* <Image src={advogados} alt="advogados" /> */}
        </div>
      </div>
      <div className="w-full h-fit bg-custom-light-orange rounded-r-large rounded-t-large shadow-to-right">
        <div className="w-full bg-custom-blue rounded-r-large rounded-t-large z-10 mt-5 mb-negative ms-negative shadow-to-right">
          <div className="flex flex-row">
            <div className="m-10">
              <Image src={verified} alt="selo de verificacao" />
            </div>
            <div className="mt-10 text-white w-full">
              <p className="font-cinzel text-center text-2xl">
                Você pode contar conosco!
              </p>
              <p className="font-playfair text-center mt-10 mx-10 text-lg">
                Aqui trabalhamos incansavelmente pela sua satisfação. Buscamos a
                aplicação da justiça a fim de cumprir com o compromisso prestado
                quando adentramos nessa profissão.
              </p>
              <p className="font-playfair text-center mt-10 mx-10 text-xl">
                Confira nosso horário de funcionamento
              </p>
              <div className="grid grid-cols-5 mt-5 flex items-center gap-y-3">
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
                  className="w-1/2 text-center p-5 bg-green-600/80 hover:bg-green-600 rounded-full
                    font-cinzel text-xl text-white transition-colors hover:cursor-pointer"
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
