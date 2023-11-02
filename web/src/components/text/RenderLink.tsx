import React from "react";
import { dataContent } from "../../../utilities/types";

const RenderLink: React.FC<{ data: dataContent }> = ({ data }) => {
  if (data.link) return <h2 className="">{data.link}</h2>;
};

export default RenderLink;
