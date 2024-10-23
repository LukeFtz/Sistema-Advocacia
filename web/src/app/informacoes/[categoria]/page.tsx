import { getInformationCategoryPage } from "@/utilities/requests/layoutRequests";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";

const Page: React.FC<{
  params: { categoria: string };
}> = async ({ params }) => {
  const data = await getInformationCategoryPage(params.categoria);
  if (!data) notFound();

  return (
    <div className="w-full flex flex-col items-center mt-20 ">
      <div className="mt-5 mb-10">
        <h1 className="font-raleway text-center text-4xl sm:text-2xl lg:text-3xl xl:text-4xl">
          {data.category}
        </h1>
      </div>
      <div className="w-7/12">
        {data.subcategory.map((category) => (
          <div key={category.id} className="mb-10">
            <h2 className="mb-5 font-noto_sans font-semibold text-lg text-custom-orange ">
              {category.name}
            </h2>
            <ul className="ms-10">
              {category.items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={
                      "/informacoes/" +
                      encodeURI(data.category) +
                      "/" +
                      encodeURI(category.name) +
                      "/" +
                      encodeURI(item.titulo)
                    }
                    target="_self"
                    className="font-noto_sans text-blue-700 hover:text-blue-link visited:text-purple-600"
                  >
                    {item.titulo}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Page;
