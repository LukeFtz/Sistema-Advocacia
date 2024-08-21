import Image from "next/image";
import React from "react";
import cafe from "public/geral/cafe.png";
import { categoryList } from "@/utilities/types";
import Link from "next/link";

const ArticleCategoryList: React.FC<{ data: categoryList[] }> = ({ data }) => {
  return (
    <div>
      <div className="grid grid-cols-2 my-auto">
        <div className="w-full my-auto">
          <Image
            src={cafe}
            alt="Image de café com jornais"
            width={572}
            height={572}
            sizes="100%"
            style={{
              width: "100%",
              height: "auto",
            }}
            unoptimized
          />
        </div>
        <div className="flex flex-col gap-y-1 text-center my-auto">
          <p className="font-playfair text-lg sm:text-xl mb-5">
            Veja outros artigos:
          </p>
          {data.map((item) => (
            <Link
              href={"/artigos/" + item.nome + "/pagina" + "/1"}
              key={item.nome}
              className="flex gap-x-1 sm:gap-x-5 items-center sm:mx-10 hover:bg-custom-orange p-1
              hover:text-white transition-colors"
            >
              <Image
                src={process.env.API_HOST_CLIENT + item.icone}
                alt={"icone " + item.nome}
                width={45}
                height={45}
                unoptimized
              />
              <p className="font-raleway">{item.nome}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArticleCategoryList;
