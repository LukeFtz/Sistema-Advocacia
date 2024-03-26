import React from "react";
import { redirect } from "next/navigation";

const Page: React.FC<{
  params: { categoria: string };
}> = async ({ params }) => {
  redirect(`/artigos/${params.categoria}/1`);
  return <div />;
};

export default Page;
