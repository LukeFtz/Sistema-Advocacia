import React from "react";
import { getArtigosCategoryList } from "../../../../../utilities/requests/layoutRequests";
import Image from "next/image";
import Pagination from "../../../../components/geral/Pagination";
import cafe from "public/geral/cafe.png";

const Page: React.FC<{
  params: { categoria: string; pagination: string };
}> = async ({ params }) => {
  let page: string = "";
  if (params.pagination) {
    page = params.pagination;
  } else {
    page = "1";
  }
  const data = await getArtigosCategoryList(params.categoria, page);
  if (!data) return <div />;
  return (
    <div className="w-full">
      <h2 className="w-full font-raleway text-center text-3xl my-5">Artigos</h2>
      <div className="w-20 h-20 mx-auto">
        <Image
          src={process.env.API_HOST_CLIENT + data.icone}
          alt={"Icone " + data.categoria}
          width={100}
          height={100}
          sizes="100vw"
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </div>
      <h2 className="w-full font-raleway text-center text-3xl my-5">
        {data.categoria}
      </h2>
      <div className="w-3/5 mx-auto">
        <div className="shadow-card-options">
          <div className="h-128  overflow-y-hidden">
            <Image
              src={process.env.API_HOST + data.artigos[0].imagem}
              alt={"Imagem " + data.artigos[0].titulo}
              width={100}
              height={100}
              sizes="100vw"
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </div>
          <h2 className="font-playfair text-xl text-center mt-3">
            {data.artigos[0].titulo}
          </h2>
          <p className="font-raleway text-center mt-5 pb-3">Leia Sobre</p>
        </div>
        <div className="grid grid-cols-3 my-5 gap-3">
          {data.artigos.map((item, index) => {
            if (index !== 0) {
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-center shadow-card-options"
                >
                  <div className="h-56 overflow-y-hidden">
                    <Image
                      src={process.env.API_HOST + item.imagem}
                      alt={"Imagem " + item.titulo}
                      width={100}
                      height={100}
                      sizes="100vw"
                      style={{
                        width: "100%",
                        height: "auto",
                      }}
                    />
                  </div>
                  <h2 className="font-playfair text-xl text-center mt-3">
                    {item.titulo}
                  </h2>
                  <p className="font-raleway text-center mt-5 pb-3">
                    Leia Sobre
                  </p>
                </div>
              );
            }
          })}
        </div>
        <div className="py-5">
          <Pagination
            paginacao={data.paginacao}
            path={"/artigos/" + params.categoria[0] + "/"}
          />
        </div>
        <div className="grid grid-cols-2">
          <div className="w-full">
            <Image
              src={cafe}
              alt="Image de café com jornais"
              width={572}
              height={572}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
