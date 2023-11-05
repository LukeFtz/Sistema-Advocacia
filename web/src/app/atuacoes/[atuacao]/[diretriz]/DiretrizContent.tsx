"use client";
import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { diretrizMainContentType } from "../../../../../utilities/types";
import RenderHeader from "@/components/text/RenderHeader";
import RenderParagraph from "@/components/text/RenderParagraph";
import RenderImage from "@/components/text/RenderImage";
import RenderLink from "@/components/text/RenderLink";
import RenderCheackList from "@/components/text/RenderCheackList";
import RenderImageClient from "@/components/text/RenderImageClient";
import Contact from "@/components/geral/Contact";

// import { Container } from './styles';

const DiretrizContent: React.FC<{ data: diretrizMainContentType }> = ({
  data,
}) => {
  const ref = useRef(null);
  return (
    <div className="w-full sm:w-3/4 flex justify-center mx-auto gap-x-2 mt-2">
      <div className="w-11/12 sm:w-3/5">
        {data.conteudo.blocks.map((item, index) => {
          if (item.type === "Header" && item.data.text && item.data.level) {
            return <RenderHeader key={item.data.id} data={item.data} />;
          }
          if (item.type === "paragraph" && item.data.text) {
            return <RenderParagraph key={item.data.id} data={item.data} />;
          }
          if (item.type === "Checklist" && item.data.items) {
            return <RenderCheackList key={item.data.id} data={item.data} />;
          }
          if (item.type === "Image" && item.data.file) {
            return <RenderImageClient key={item.data.id} data={item.data} />;
          }
          <div>{item.type}</div>;
          if (item.type === "LinkTool" && item.data.file) {
            return <RenderLink key={item.data.id} data={item.data} />;
          }
          return <div key={item.data.id} />;
        })}
      </div>
      <div className="sm:w-2/5" ref={ref}>
        <Contact background={false} />
      </div>
    </div>
  );
};

export default DiretrizContent;
