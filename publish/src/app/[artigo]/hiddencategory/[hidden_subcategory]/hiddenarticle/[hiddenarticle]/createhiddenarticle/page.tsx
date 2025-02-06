import React from "react";
import CreateHiddenArticle from "./CreateHiddenArticle";
import Modal from "./ModalCreateHiddenArticle";

interface pageProps {
  params: Promise<{ hiddenarticle: string }>;
}

const Page: React.FC<pageProps> = async ({ params }) => {
  const hidden_category_id = (await params).hiddenarticle;
  return (
    <div>
      <Modal>
        <CreateHiddenArticle
          hidden_category_id={Number.parseInt(hidden_category_id)}
        />
      </Modal>
    </div>
  );
};

export default Page;
