import React from "react";
import DeleteArticle from "./DeleteHiddenSubcategory";
import Modal from "./ModalDeleteHiddenSubcategory";

interface pageProps {
  searchParams: Promise<{ hiddensubcategory: string; name: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { hiddensubcategory, name } = await searchParams;

  return (
    <div>
      <Modal name={name}>
        <DeleteArticle id={Number.parseInt(hiddensubcategory)} />
      </Modal>
    </div>
  );
};

export default Page;
