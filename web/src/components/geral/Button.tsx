import React from "react";
import { buttonComponentType } from "../../../utilities/layoutTypes";

// import { Container } from './styles';

const Button: React.FC<buttonComponentType> = ({ able, text }) => {
  return (
    <div
      className={
        able
          ? "w-full bg-custom-orange-btn hover:bg-custom-orange hover:cursor-pointer transition-colors"
          : "w-full bg-disable"
      }
    >
      <div
        className={
          able
            ? "py-3 text-center hover:text-white"
            : "py-3 text-white text-center"
        }
      >
        {text}
      </div>
    </div>
  );
};

export default Button;
