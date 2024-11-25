import React from "react";
import dynamic from "next/dynamic";
import { auth } from "@/root/auth";
import PageContent from "./PageContent";

// const PageContent = dynamic(() => import("./PageContent"));

const Page: React.FC = async () => {
  const session = await auth();

  if (!session?.user) return <div />;

  return (
    <div className="w-screen">
      <h1 className="text-center text-3xl font-noto_sans mt-10">
        Publicar Artigos
      </h1>
      <div className="mt-10">
        <PageContent role={session.user.role} />
      </div>
    </div>
  );
};

export default Page;
