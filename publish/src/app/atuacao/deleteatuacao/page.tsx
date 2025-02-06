import React from "react";
import DeleteCategory from "./DeleteAtuacao";
import Modal from "./ModalDeleteAtuacao";

interface pageProps {
  searchParams: Promise<{ atuacao: string; name: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { atuacao, name } = await searchParams;
  return (
    <div>
      <Modal name={name}>
        <DeleteCategory id={Number.parseInt(atuacao)} />
      </Modal>
    </div>
  );
};

export default Page;
