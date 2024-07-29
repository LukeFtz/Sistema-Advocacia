import { LINK_ARTIGO, LINK_ATUACAO } from "@/utilities/constants";
import Image from "next/image";
import Link from "next/link";
import logo_page from "public/svg/logo_page.svg";

export default async function Home() {
  return (
    <main className="w-screen flex flex-col items-center justify-between mt-10">
      <div className="w-10/12 flex flex-col items-center gap-y-5">
        <div className="w-1/5">
          <Image
            src={logo_page}
            alt={"Logo"}
            width={100}
            height={100}
            sizes="100%"
            style={{
              width: "100%",
              height: "auto",
            }}
            unoptimized
          />
        </div>
        <h1 className="font-noto_sans text-custom-orange text-center text-4xl">
          Publicação
        </h1>
      </div>
      <div className="w-10/12 flex flex-col items-center mt-20 gap-y-5">
        <p className="font-noto_sans text-center text-3xl">
          O que deseja publicar?
        </p>
        <div className="w-full flex justify-center gap-x-16 mt-10">
          <Link
            href={LINK_ATUACAO}
            className="w-80 h-28 flex justify-center items-center border-2 border-custom-orange hover:bg-custom-orange
             text-custom-orange hover:text-white transition-colors  rounded-lg text-2xl"
          >
            Área de Atuação
          </Link>
          <Link
            href={LINK_ARTIGO}
            className="w-80 h-28 flex justify-center items-center border-2 border-custom-orange hover:bg-custom-orange
             text-custom-orange hover:text-white transition-colors  rounded-lg text-2xl"
          >
            Artigos
          </Link>
        </div>
        {/* <Login /> */}
      </div>
    </main>
  );
}
