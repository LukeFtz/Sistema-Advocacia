import React from "react";
import mailIcon from "public/svg/mail.svg";
import Image from "next/image";

// import { Container } from './styles';

const Contact: React.FC = () => {
  return (
    <div className="w-full p-5">
      {/* <div className="w-11/12 p-5  "> */}
      {/* <div className="absolute w-full h-full" /> */}
      <div className="flex flex-row justify-center mt-5">
        <div className="basis-1/5 my-auto flex justify-center">
          <Image src={mailIcon} alt="e-mail icone" />
        </div>
        <div className="basis-9/12">
          <p className="font-playfair text-white text-3xl text-center">
            Converse Agora Com Um Advogado Especialista
          </p>
        </div>
      </div>
      <div className="m-5 mt-14">
        <input
          className="w-full text-lg p-2 px-5 rounded-2xl"
          placeholder="Nome Completo"
        />
      </div>
      <div className="m-5">
        <input
          className="w-full text-lg p-2 px-5 rounded-2xl"
          placeholder="Numero: (xx) xxxxxx-xxxx"
        />
      </div>
      <div className="m-5">
        <input
          className="w-full text-lg p-2 px-5 rounded-2xl"
          placeholder="Email: exemplo@exemplo.com"
        />
      </div>
      <div className="m-5">
        <textarea
          className="w-full text-lg p-2 px-5 rounded-2xl h-52"
          placeholder="menssagem"
        />
      </div>
      <div className="m-5 flex justify-center">
        <button
          className="w-4/5 text-center p-5 bg-green-600/80 hover:bg-green-600 rounded-xl
                    font-cinzel text-xl text-white transition-colors hover:cursor-pointer"
        >
          Entar Em Contato
        </button>
      </div>
      {/* </div> */}
    </div>
  );
};

export default Contact;
