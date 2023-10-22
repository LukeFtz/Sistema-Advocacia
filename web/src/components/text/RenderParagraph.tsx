import React from "react";
import { dataContent, paragraph } from "../../../utilities/types";

// import { Container } from './styles';

const RenderHeader: React.FC<{ data: dataContent }> = ({ data }) => {
  return (
    <p className="indent-8 text-justify font-noto_sans my-2">{data.text}</p>
  );
};

export default RenderHeader;
