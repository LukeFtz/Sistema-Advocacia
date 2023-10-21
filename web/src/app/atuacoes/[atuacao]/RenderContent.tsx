import React from "react";
import { dataContent, paragraph } from "../../../../utilities/types";

// import { Container } from './styles';

const RenderContent: React.FC<{ data: dataContent }> = ({ data }) => {
  return <p className="indent-8 text-justify font-noto_sans">{data.text}</p>;
};

export default RenderContent;
