import Image from "next/image";
import Link from "next/link";
import React from "react";
import facebook from "public/svg/social/facebook.svg";
import instagram from "public/svg/social/instagram.svg";
import twitter from "public/svg/social/twitter.svg";
import youtube from "public/svg/social/youtube.svg";
import logo from "public/svg/logo.svg";

const Footer: React.FC = () => {
  return (
    <div className="bg-custom-blue w-full flex flex-col items-center overflow-x-hidden">
      <div className="w-50 sm:w-80">
        <Image src={logo} alt="Logo" className="w-full" />
      </div>
      <div className="flex justify-center py-10">
        <div className="w-11/12 sm:w-3/4 grid grid-cols-5 sm:grid-cols-3 gap-x-5">
          <div className="flex sm:flex-col flex-wrap gap-y-6 col-span-5 sm:col-span-1 mb-10 sm:mb-0">
            <div className="w-1/2 sm:w-full">
              <p className="font-raleway text-2xl text-white">Endereço</p>
              <p className="w-10/12 font-raleway text-white ml-2 text-sm sm:text-base sm:ml-6 mt-3">
                SHS quadra 6 Bloco C, salas 226/227 - Brasil 21 - Asa Sul,
                Brasília - DF, 70316-109Brasília, Distrito Federal, 70316-109,
                BR
              </p>
            </div>
            <div className="w-1/2">
              <p className="font-raleway text-2xl text-white">Telefone</p>
              <p className="w-10/12 font-raleway text-white ml-6 mt-3">
                (61) 99426-7511
              </p>
            </div>
            <div className="">
              <p className="font-raleway text-2xl text-white text-center sm:text-start">
                Email
              </p>
              <p className="w-10/12 font-raleway text-white text-sm sm:text-base text-center sm:text-start sm:ml-6 mt-3 ">
                faleconosco@nascimentopeixotoadvogados.com.br
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-y-6 col-span-2 sm:col-span-1 items-center">
            <div>
              <p className="font-raleway text-2xl text-white">Páginas</p>
            </div>
            <div className="flex flex-col gap-y-2">
              <Link href={"/"} className="font-raleway text-white">
                Início
              </Link>
              <Link href={"/atuacoes"} className="font-raleway text-white">
                Área de Atuação
              </Link>
              <Link href={"/artigos"} className="font-raleway text-white">
                Artigos
              </Link>
              <Link href={"/sobre"} className="font-raleway text-white">
                Sobre
              </Link>
              <Link href={"/contato"} className="font-raleway text-white">
                Contato
              </Link>
            </div>
          </div>
          <div className="sm:hidden"></div>
          <div className="flex flex-col gap-y-6 col-span-2 sm:col-span-1 items-center">
            <div>
              <p className="font-raleway text-2xl text-white">Siga-nos</p>
            </div>
            <div className="flex flex-col gap-y-2 ms-5">
              <Link
                href={"https://www.facebook.com/nascimentopeixotoadv/"}
                target="_blank"
                className="flex flex-row gap-x-2"
              >
                <Image
                  width={20}
                  height={21}
                  src={facebook}
                  alt="facebook icon"
                />
                <p className="font-raleway text-white">Facebook</p>
              </Link>
              <Link
                href={
                  "https://twitter.com/i/flow/login?redirect_after_login=%2Fnp_advogados"
                }
                target="_blank"
                className="flex flex-row gap-x-2"
              >
                <Image
                  width={20}
                  height={21}
                  src={twitter}
                  alt="twitter icon"
                />

                <p className="font-raleway text-white">Twitter</p>
              </Link>
              <Link
                href={
                  "https://www.instagram.com/nascimentopeixotoadv/?igshid=1b1xe2o4c6td7"
                }
                target="_blank"
                className="flex flex-row gap-x-2"
              >
                <Image
                  width={20}
                  height={21}
                  src={instagram}
                  alt="instagram icon"
                />
                <p className="font-raleway text-white">Instagram</p>
              </Link>
              <Link
                href={
                  "https://www.youtube.com/channel/UC1irDhU1641chYFQ0B39PAw/about?view_as=subscriber"
                }
                target="_blank"
                className="flex flex-row gap-x-2 "
              >
                <Image
                  width={20}
                  height={24}
                  src={youtube}
                  alt="youtube icon"
                />

                <p className="font-raleway text-white">YouTube</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
