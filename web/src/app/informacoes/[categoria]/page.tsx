import { getInformationCategoryPage } from "@/utilities/requests/layoutRequests";
import { notFound } from "next/navigation";
import React from "react";

const Page: React.FC<{
  params: { categoria: string };
}> = async ({ params }) => {
  const data = await getInformationCategoryPage(params.categoria);
  if (!data) notFound();

  return (
    <div className="w-full mt-20 ">
      <div className="mt-5">
        <h1 className="font-raleway text-center text-4xl sm:text-2xl lg:text-3xl xl:text-4xl">
          {data.category}
        </h1>
      </div>
    </div>
  );
};

export default Page;
