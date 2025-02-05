import React from "react";
import UpdateArticle from "./UpdateArticle";
import Modal from "./ModalUpdateArticle";
import { getArtigoItem } from "@/root/utilities/functions/requests";

interface pageProps {
  params: Promise<{ artigo: string; id: string }>;
  searchParams: Promise<{ article: string }>;
}

const Page: React.FC<pageProps> = async ({ params, searchParams }) => {
  const category_id = (await params).id;
  const { article } = await searchParams;
  const data = await getArtigoItem(Number.parseInt(article));
  return (
    <div>
      <Modal>
        <UpdateArticle
          category={Number.parseInt(category_id)}
          article={Number.parseInt(article)}
          data={data}
        />
      </Modal>
    </div>
  );
};

export default Page;
