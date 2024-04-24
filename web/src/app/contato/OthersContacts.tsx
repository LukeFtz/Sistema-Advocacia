import React from "react";
import whatsapp from "public/svg/whatsapp.svg";
import Image from "next/image";

const OthersContacts: React.FC = () => {
  return (
    <div className="w-full h-fit flex my-20">
      <div className="w-1/3 bg-custom-orange h-32 my-auto"></div>
      <div className="w-1/3 bg-dark-blue py-16">
        <p className="font-bai_jamjuree text-white text-center text-2xl mb-10">
          Você também pode nos encontrar através
        </p>
        <div className="w-full flex flex-col gap-y-3">
          <div className="w-full flex text-white gap-x-10">
            <div className="w-1/3 text-end">do telefone</div>
            <div className="w-2/3">(61) 99426-7511</div>
          </div>
          <div className="w-full flex text-white gap-x-10 items-center">
            <div className="w-1/3 text-end">pelo Whatsapp</div>
            <div className="w-2/3">
              <div className="w-8">
                <Image src={whatsapp} alt="whatsapp icone" />
              </div>
            </div>
          </div>
          <div className="w-full flex text-white gap-x-10">
            <div className="w-1/3 text-end">por e-email</div>
            <div className="w-2/3">nascimentopeixotoadvogados@gmail.com</div>
          </div>
        </div>
      </div>
      <div className="w-1/3 bg-custom-orange h-32 my-auto"></div>
    </div>
  );
};

export default OthersContacts;
