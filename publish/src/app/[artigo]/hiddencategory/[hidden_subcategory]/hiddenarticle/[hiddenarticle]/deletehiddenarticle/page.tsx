import React from "react";
import Modal from "./ModalDeleteHiddenArticle";
import DeleteHiddenArticle from "./DeleteHiddenArticle";

interface pageProps {
  searchParams: Promise<{ hidden_article: string; name: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { hidden_article, name } = await searchParams;

  return (
    <div>
      <Modal name={name}>
        <DeleteHiddenArticle id={Number.parseInt(hidden_article)} />
      </Modal>
    </div>
  );
};

export default Page;
