import React from "react";
import { getAtuacaoList } from "@/utilities/requests/layoutRequests";
import AtuacaoList from "./AtuacaoList";
import { Metadata } from "next";
import logo from "public/geral/logo.jpg";

export const metadata: Metadata = {
  title: "Áreas de Atuações",
  description: "Áreas os quais prestamos serviços",
  openGraph: {
    images: logo.src,
    title: "Áreas de Atuações",
    description: "Áreas os quais prestamos serviços",
  },
};

const Page: React.FC = async () => {
  const data = await getAtuacaoList();

  if (!data) return <div />;
  return (
    <div className="flex justify-center sm:mt-20">
      <AtuacaoList atuacaoList={data} />
    </div>
  );
};

export default Page;
