import React from "react";
import CreateCategory from "./CreateHiddenArticle";
import Modal from "./ModalCreateHiddenArticle";

interface pageProps {
  params: Promise<{ artigo: string; id: string }>;
}

const Page: React.FC<pageProps> = async ({ params }) => {
  const category_id = (await params).id;
  return (
    <div>
      <Modal>
        <CreateCategory category={Number.parseInt(category_id)} />
      </Modal>
    </div>
  );
};

export default Page;
