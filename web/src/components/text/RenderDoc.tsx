import { JSONContent } from "@/utilities/types";
import React from "react";
import RenderContent from "./RenderContent";

const RenderDoc: React.FC<{ data: JSONContent }> = ({ data }) => {
  return (
    <div className="w-full">
      {data.type && data.type === "doc" && data.content && (
        <RenderContent data={data.content} />
      )}
    </div>
  );
};

export default RenderDoc;
