import React from "react";
import Modal from "./ModalUpdateArticle";
import { getHiddenArtigoItem } from "@/root/utilities/functions/requests";
import UpdateHiddenArticle from "./UpdateHiddenArticle";
import { notFound } from "next/navigation";

interface pageProps {
  params: Promise<{ artigo: string; id: string }>;
  searchParams: Promise<{ hidden_article: string }>;
}

const Page: React.FC<pageProps> = async ({ params, searchParams }) => {
  const category_id = (await params).id;
  const { hidden_article } = await searchParams;
  const data = await getHiddenArtigoItem(Number.parseInt(hidden_article));
  // console.log(data);
  if (!data) notFound();
  return (
    <div>
      <Modal>
        <UpdateHiddenArticle
          hidden_category={Number.parseInt(category_id)}
          hidden_article={Number.parseInt(hidden_article)}
          data_props={data}
        />
      </Modal>
    </div>
  );
};

export default Page;
