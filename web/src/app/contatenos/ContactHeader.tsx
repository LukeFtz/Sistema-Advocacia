import Image from "next/image";
import React from "react";
import contato from "public/geral/contato.jpg";

const ContactHeader: React.FC = () => {
  return (
    <div className="w-full sm:w-10/12 h-30h sm:h-80h mx-auto sm:mt-32">
      <div className="w-full sm:w-full h-2/3 sm:h-2/3 bg-dark-blue flex">
        <div className="w-full sm:w-2/3 h-full ms-3 sm:ms-10 mt-8 sm:mt-20">
          <Image
            src={contato}
            alt="Imagem da página de contato"
            width={1200}
            height={800}
            sizes="100%"
            style={{
              width: "90%",
              height: "auto",
            }}
            priority
            unoptimized
          />
        </div>
        <div className="w-1/3 h-full flex items-end">
          <div className="font-bebas_neue text-white text-2xl sm:text-8xl">
            Estamos
            <br />
            prontos
            <br />
            para te
          </div>
        </div>
      </div>
      <div className="w-full flex">
        <div className="w-full sm:w-2/3 sm:ms-10" />
        <div className="w-1/3 h-full flex items-end">
          <div className="font-bebas_neue text-neutral-700 text-2xl sm:text-8xl">
            Atender
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactHeader;
