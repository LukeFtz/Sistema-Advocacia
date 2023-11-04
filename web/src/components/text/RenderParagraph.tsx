import React from "react";
import { dataContent, paragraph, textClean } from "../../../utilities/types";
import { clearText } from "../../../utilities/functions/general";

// import { Container } from './styles';

const RenderParagraph: React.FC<{ data: dataContent }> = ({ data }) => {
  let textClean = [] as textClean[];
  if (data.text) {
    textClean = clearText(data.text);
  }
  return (
    <div>
      {textClean.map((item, _index) => {
        if (item.type === "TEXT") {
          return (
            <p
              className="indent-8 text-justify font-noto_sans my-2"
              key={_index}
            >
              {item.content}
            </p>
          );
        }
        if (item.type === "PARAGRAPH") {
          return (
            <span
              className="indent-8 text-justify font-noto_sans my-2"
              key={_index}
            >
              {item.content}
            </span>
          );
        }
        if (item.type === "BOLD") {
          return (
            <span
              className="indent-8 text-justify font-noto_sans my-2 font-bold"
              key={_index}
            >
              {item.content}
            </span>
          );
        }
        if (item.type === "ITALIC") {
          return (
            <span
              className="indent-8 text-justify font-noto_sans my-2 italic"
              key={_index}
            >
              {item.content}
            </span>
          );
        }
        if (item.type === "LINK" && item.href) {
          return (
            <span
              className="indent-8 text-justify font-noto_sans my-2 text-blue-500 hover:text-blue-700 font-semibold"
              key={_index}
            >
              <a href={item.href} target="_blank">
                {item.content}
              </a>
            </span>
          );
        }
      })}
    </div>
  );
};

export default RenderParagraph;
