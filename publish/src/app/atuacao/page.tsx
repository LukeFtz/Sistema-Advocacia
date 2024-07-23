import React from "react";
import dynamic from "next/dynamic";

const PageContent = dynamic(() => import("./PageContent"));

const Page: React.FC = () => {
  return (
    <div className="w-screen">
      <h1 className="text-center text-3xl font-noto_sans mt-10">
        Publicar Área de Atuação
      </h1>
      <div>
        <PageContent />
      </div>
    </div>
  );
};

export default Page;
