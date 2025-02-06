import React from "react";
import DeleteArticle from "./DeleteArticle";
import Modal from "./ModalDeleteArticle";

interface pageProps {
  searchParams: Promise<{ article: string; name: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { article, name } = await searchParams;

  return (
    <div>
      <Modal name={name}>
        <DeleteArticle id={Number.parseInt(article)} />
      </Modal>
    </div>
  );
};

export default Page;
