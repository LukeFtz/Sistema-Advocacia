import React from "react";
import mailIcon from "public/svg/mail.svg";
import Image from "next/image";

// import { Container } from './styles';

const Contact: React.FC<{ background: boolean }> = ({ background }) => {
  if (background) {
    return (
      <div className="w-full p-2 xl:p-5">
        <div className="flex flex-row justify-center mt-5 sm:mt-2 lg:mt-5">
          <div className="basis-12 lg:basis-1/5 my-auto flex justify-center">
            <Image src={mailIcon} alt="e-mail icone" />
          </div>
          <div className="basis-9/12">
            <p className="font-playfair text-white text-xl lg:text-2xl 2xl:text-3xl text-center">
              Converse Agora Com Um Advogado Especialista
            </p>
          </div>
        </div>
        <div className="m-2 mt-5 sm:mt-4 lg:mt-5 xl:mt-14">
          <input
            className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
            placeholder="Nome Completo"
          />
        </div>
        <div className="m-2">
          <input
            className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
            placeholder="Numero: (xx) xxxxxx-xxxx"
          />
        </div>
        <div className="m-2  ">
          <input
            className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
            placeholder="Email: exemplo@exemplo.com"
          />
        </div>
        <div className="m-2 ">
          <textarea
            className="w-full  py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base h-32 sm:h-24 lg:h-32 xl:h-40"
            placeholder="menssagem"
          />
        </div>
        <div className="m-2 flex justify-center">
          <button
            className="sm:w-9/12 lg:w-1/2 xl:w-4/5 text-center p-3 bg-green-600/80 hover:bg-green-600 rounded-xl
                      font-cinzel text-xl sm:text-base xl:text-xl text-white transition-colors hover:cursor-pointer"
          >
            Entar Em Contato
          </button>
        </div>
        {/* </div> */}
      </div>
    );
  }

  return (
    <div className="w-full p-2 xl:p-5 bg-gray-700 rounded-2xl">
      <div className="flex flex-row justify-center mt-5 sm:mt-2 lg:mt-5">
        <div className="basis-12 lg:basis-1/5 my-auto flex justify-center">
          <Image src={mailIcon} alt="e-mail icone" />
        </div>
        <div className="basis-9/12">
          <p className="font-playfair text-white text-xl lg:text-2xl 2xl:text-3xl text-center">
            Converse Agora Com Um Advogado Especialista
          </p>
        </div>
      </div>
      <div className="m-2 mt-5 sm:mt-4 lg:mt-5 xl:mt-14">
        <input
          className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
          placeholder="Nome Completo"
        />
      </div>
      <div className="m-2">
        <input
          className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
          placeholder="Numero: (xx) xxxxxx-xxxx"
        />
      </div>
      <div className="m-2  ">
        <input
          className="w-full py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base"
          placeholder="Email: exemplo@exemplo.com"
        />
      </div>
      <div className="m-2 ">
        <textarea
          className="w-full  py-2 sm:py-1 lg:py-1 xl:py-3 px-5 rounded-2xl text-base sm:text-sm lg:text-base h-32 sm:h-24 lg:h-32 xl:h-40"
          placeholder="menssagem"
        />
      </div>
      <div className="m-2 flex justify-center">
        <button
          className="sm:w-9/12 lg:w-1/2 xl:w-4/5 text-center p-3 bg-green-600/80 hover:bg-green-600 rounded-xl
                    font-cinzel text-xl sm:text-base xl:text-xl text-white transition-colors hover:cursor-pointer"
        >
          Entar Em Contato
        </button>
      </div>
      {/* </div> */}
    </div>
  );
};

export default Contact;
