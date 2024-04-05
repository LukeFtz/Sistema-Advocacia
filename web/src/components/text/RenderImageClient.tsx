"use client";
import React from "react";
import { dataContent } from "../../../utilities/types";
import Image from "next/image";

const RenderImageClient: React.FC<{ data: dataContent }> = ({ data }) => {
  if (data.file && data.file.url && process.env.NEXT_PUBLIC_API_HOST_CLIENT) {
    return (
      <div className="w-full my-5">
        <Image
          src={process.env.NEXT_PUBLIC_API_HOST_CLIENT + data.file.url}
          alt={data.caption ? "Imagem " + data.caption : "Imagem Auxiliar"}
          width={2000}
          height={1300}
          sizes="100vw"
          style={{
            width: "100%",
            height: "auto",
          }}
          unoptimized
        />
        <p className="text-sm font-raleway text-center mt-3">{data.caption}</p>
      </div>
    );
  }
};

export default RenderImageClient;
