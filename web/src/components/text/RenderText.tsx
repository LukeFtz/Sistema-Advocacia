import { JSONText, marksAttrs } from "@/utilities/types";
import React from "react";

const RenderText: React.FC<JSONText> = ({ text, marks }) => {
  let textClass: string = "";
  let isLink: boolean = false;
  let markAttrs = {} as marksAttrs;

  if (marks) {
    marks.map((item) => {
      if (item.type === "bold") {
        textClass += " font-bold";
      } else if (item.type === "italic") {
        textClass += " italic";
      } else if (item.type === "link") {
        isLink = true;
        if (item.attrs) {
          markAttrs = item.attrs;
        }
      }
    });
  }

  return (
    <span className={textClass}>
      {isLink ? (
        <a
          href={markAttrs.href}
          rel={markAttrs.rel}
          className="underline text-blue-800 visited:text-purple-600"
          target="_blank"
        >
          {text}
        </a>
      ) : (
        text
      )}
    </span>
  );
};

export default RenderText;
