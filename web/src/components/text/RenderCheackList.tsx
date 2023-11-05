import React from "react";
import { dataContent, paragraph } from "../../../utilities/types";
import checked from "public/svg/checked.svg";
import unchecked from "public/svg/unchecked.svg";
import Image from "next/image";

// import { Container } from './styles';

const RenderCheckList: React.FC<{ data: dataContent }> = ({ data }) => {
  return (
    <div className="w-full flex justify-center">
      <div className="w-3/4">
        {data.items?.map((item, index) => {
          if (item.checked) {
            return (
              <div key={index} className="flex flex-row gap-x-5 my-1">
                <Image src={checked} alt="icone verificado" />
                <p className="font-noto_sans">{item.text}</p>
              </div>
            );
          }
          return (
            <div key={index} className="flex flex-row gap-x-5 my-1">
              <Image src={unchecked} alt="icone não verificado" />
              <p className="font-noto_sans">{item.text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RenderCheckList;
