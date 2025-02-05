import React from "react";
import DeleteArticle from "./DeleteArticle";
import Modal from "./ModalDeleteArticle";

interface pageProps {
  searchParams: Promise<{ hidden_category: string; name: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { hidden_category, name } = await searchParams;

  return (
    <div>
      <Modal name={name}>
        <DeleteArticle id={Number.parseInt(hidden_category)} />
      </Modal>
    </div>
  );
};

export default Page;
