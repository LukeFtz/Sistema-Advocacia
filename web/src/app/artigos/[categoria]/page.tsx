import React from "react";
import { getArtigosCategoryList } from "../../../../utilities/requests/layoutRequests";

const Page: React.FC<{ params: { categoria: string } }> = async ({
  params,
}) => {
  const data = await getArtigosCategoryList(params.categoria);
  //   console.log(data);
  if (!data) return <div />;
  return (
    <div className="w-full">
      <h2 className="w-full font-raleway text-center text-3xl my-5">Artigos</h2>
    </div>
  );
};

export default Page;
