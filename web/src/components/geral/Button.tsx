import React from "react";
import { buttonComponentType } from "../../../utilities/layoutTypes";

// import { Container } from './styles';

const Button: React.FC<buttonComponentType> = ({ able, text }) => {
  return (
    <div
      className={
        able
          ? "w-full px-2 bg-custom-orange-btn text-center hover:bg-custom-orange hover:cursor-pointer transition-colors"
          : "w-full px-2 bg-disable text-center"
      }
    >
      <div
        className={
          able
            ? "py-3 px-2 text-center hover:text-white"
            : "py-3 px-2 text-white text-center"
        }
      >
        {text}
      </div>
    </div>
  );
};

export default Button;
