import React from "react";
import { buttonComponentType } from "../../../utilities/layoutTypes";

// import { Container } from './styles';

const Button: React.FC<buttonComponentType> = ({ able, text }) => {
  return (
    <div className={able ? "w-full bg-custom-orange" : "w-full bg-disable"}>
      <div className="py-3">{text}</div>
    </div>
  );
};

export default Button;
