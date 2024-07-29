import React from "react";
import Link from "next/link";
import logo from "public/svg/logo.svg";
import Image from "next/image";
import { auth, signOut } from "@/root/auth";
import { LINK_ARTIGO, LINK_ATUACAO } from "@/utilities/constants";
import { SignoutButton } from "./Button";

const NavBar: React.FC = async () => {
  const session = await auth();
  return (
    <div className="w-full">
      <div className="w-full h-20 z-infinty sm:h-14 lg:h-16 xl:h-20 text-white bg-dark-blue grid grid-flow-row grid-cols-6 overflow-x-hidden">
        <Link href="/" className="mx-8 my-auto w-24">
          <Image src={logo} alt="Logo" />
        </Link>
        <div className="text-white flex flex-row h-full col-span-4 mx-auto gap-1 my-auto font-bai_jamjuree">
          <Link
            href="/"
            className="px-6 hover:bg-blue-900 text-base sm:text-sm lg:text-base h-full flex items-center"
          >
            Início
          </Link>
          <Link
            href={LINK_ATUACAO}
            id="id_btn_areaatuacao"
            className="px-6 hover:bg-blue-900 text-base sm:text-sm lg:text-base h-full flex items-center"
          >
            Área de Atuação
          </Link>
          <Link
            href={LINK_ARTIGO}
            className="px-6 hover:bg-blue-900 text-base sm:text-sm lg:text-base h-full flex items-center"
          >
            Artigos
          </Link>
        </div>
        <div className="flex items-center">
          {!!session && (
            <div className="flex items-center gap-x-2 h-full">
              {session?.user?.name}
              <form
                action={async () => {
                  "use server";
                  await signOut();
                }}
              >
                <SignoutButton />
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;
