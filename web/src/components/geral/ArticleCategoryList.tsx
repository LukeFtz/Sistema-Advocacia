import Image from "next/image";
import React from "react";
import cafe from "public/geral/cafe.png";
import { categoryList } from "@/utilities/types";
import Link from "next/link";

const ArticleCategoryList: React.FC<{ data: categoryList[] }> = ({ data }) => {
  return (
    <div>
      <div className="grid grid-cols-2 my-auto">
        <div className="w-full">
          <Image
            src={cafe}
            alt="Image de café com jornais"
            width={572}
            height={572}
          />
        </div>
        <div className="flex flex-col gap-y-1 text-center my-auto">
          <p className="font-playfair text-xl mb-5">Veja outros artigos:</p>
          {data.map((item) => (
            <Link
              href={"/artigos/" + item.nome + "/1"}
              key={item.nome}
              className="flex gap-x-5 items-center mx-10 hover:bg-custom-orange p-1
              hover:text-white transition-colors"
            >
              <Image
                src={process.env.API_HOST_CLIENT + item.icone}
                alt={"icone " + item.nome}
                width={45}
                height={45}
              />
              <p className="font-playfair">{item.nome}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArticleCategoryList;
