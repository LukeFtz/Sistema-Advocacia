import { JSONContent } from "@/utilities/types";
import React from "react";
import RenderText from "./RenderText";
import Image from "next/image";
import checked from "public/svg/checked.svg";
import unchecked from "public/svg/unchecked.svg";

const RenderContent: React.FC<{ data: JSONContent[] }> = ({ data }) => {
  return (
    <span className="w-full">
      {data.map((item, _i) => (
        <span key={_i}>
          {item.type === "heading" && (
            <h2 className="text-center sm:text-start font-noto_sans_display text-custom-orange text-lg sm:text-2xl my-8">
              {item.content && <RenderContent data={item.content} />}
            </h2>
          )}
          {item.type === "paragraph" && (
            <p className="text-justify font-noto_sans my-2">
              {item.content ? <RenderContent data={item.content} /> : <br />}
            </p>
          )}
          {item.type === "bulletList" && (
            <ul className="text-justify ms-10 font-noto_sans my-2">
              {item.content ? <RenderContent data={item.content} /> : <br />}
            </ul>
          )}
          {item.type === "listItem" && (
            <li className="text-justify list-disc font-noto_sans my-2">
              {item.content && <RenderContent data={item.content} />}
            </li>
          )}
          {item.type === "taskList" && (
            <span className="text-justify font-noto_sans my-2">
              {item.content && <RenderContent data={item.content} />}
            </span>
          )}
          {item.type === "taskItem" && item.attrs && item.attrs.checked && (
            <div key={_i} className="flex gap-x-5 ms-5">
              <Image src={checked} alt="icone verificado" className="" />
              {item.content && <RenderContent data={item.content} />}
            </div>
          )}
          {item.type === "taskItem" && item.attrs && !item.attrs.checked && (
            <div key={_i} className="flex gap-x-5 ms-5">
              <Image src={unchecked} alt="icone não verificado" />
              {item.content && <RenderContent data={item.content} />}
            </div>
          )}
          {item.type === "image" && item.attrs && item.attrs.src && (
            <div className="w-full my-5">
              <Image
                src={item.attrs.src}
                alt={item.attrs.title + ""}
                width={2000}
                height={1300}
                sizes="100vw"
                style={{
                  width: "100%",
                  height: "auto",
                }}
                unoptimized
              />
            </div>
          )}
          {item.type === "imagelink" &&
            item.attrs &&
            item.attrs.src &&
            item.attrs.link && (
              <div className="w-full my-5">
                <a href={item.attrs.link} target="_blank" rel="nofollow">
                  <Image
                    src={item.attrs.src}
                    alt={item.attrs.title + ""}
                    width={2000}
                    height={1300}
                    sizes="100vw"
                    style={{
                      width: "100%",
                      height: "auto",
                    }}
                    unoptimized
                  />
                </a>
              </div>
            )}
          {item.type === "text" && item.text && (
            <RenderText text={item.text} marks={item.marks} />
          )}
        </span>
      ))}
    </span>
  );
};

export default RenderContent;
