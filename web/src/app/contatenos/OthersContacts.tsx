import React from "react";
import whatsapp from "public/svg/whatsapp.svg";
import Image from "next/image";

const OthersContacts: React.FC = () => {
  return (
    <div className="w-full h-fit flex my-10 sm:my-20">
      <div className="w-1/12 sm:w-1/3 bg-custom-orange h-32 my-auto"></div>
      <div className="w-10/12 sm:w-1/3 bg-dark-blue py-8 sm:py-16">
        <p className="font-bai_jamjuree text-white text-center text-lg sm:text-2xl mb-10">
          Você também pode nos encontrar através
        </p>
        <div className="w-full flex flex-col gap-y-3">
          <div className="w-full flex text-white gap-x-5 sm:gap-x-10">
            <div className="w-1/2 sm:w-1/3 text-end text-sm sm:text-base">
              do telefone
            </div>
            <div className="w-1/2 sm:w-2/3 text-sm sm:text-base">
              (61) 99426-7511
            </div>
          </div>
          <div className="w-full flex text-white gap-x-5 sm:gap-x-10 items-center">
            <div className="w-1/2 sm:w-1/3 text-end text-sm sm:text-base">
              pelo Whatsapp
            </div>
            <div className="w-1/2 sm:w-2/3">
              <div className="w-8">
                <Image src={whatsapp} alt="whatsapp icone" />
              </div>
            </div>
          </div>
          <div className="w-full flex flex-col sm:flex-row text-white gap-x-10">
            <div className="w-full sm:w-1/3 text-center sm:text-end text-sm sm:text-base">
              por e-email
            </div>
            <div className="w-full text-center sm:text-start sm:w-2/3 text-sm sm:text-base">
              nascimentopeixotoadvogados@gmail.com
            </div>
          </div>
        </div>
      </div>
      <div className="w-1/12 sm:w-1/3 bg-custom-orange h-32 my-auto"></div>
    </div>
  );
};

export default OthersContacts;
