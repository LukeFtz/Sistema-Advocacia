import { selectImageComponent } from "@/utilities/types";
import React from "react";

const SelectImage: React.FC<selectImageComponent> = ({ setModal, setUrl }) => {
  return (
    <div className="w-full h-full absolute backdrop-blur-sm flex justify-center items-center">
      <div className="w-11/12 h-80vh bg-neutral-100 border border-custom-orange rounded-xl flex flex-col">
        <div className="w-full px-10 grid grid-cols-3 mt-5">
          <div />
          <div>
            <p className="font-noto_sans text-center text-2xl text-neutral-600">
              Selecione uma imagem
            </p>
          </div>
          <div className="w-full flex justify-end">
            <button>X</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectImage;
