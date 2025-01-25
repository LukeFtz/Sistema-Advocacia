import React from "react";
import { auth } from "@/root/auth";
import { getCategoriaList } from "@/root/utilities/functions/requests";

const Page: React.FC = async () => {
  const session = await auth();
  const data = await getCategoriaList();

  if (!session?.user) return <div />;

  // console.log(data);

  return (
    <div className="w-screen">
      <h1 className="text-center text-3xl font-noto_sans mt-10">
        Publicar Artigos
      </h1>
    </div>
  );
};

export default Page;
