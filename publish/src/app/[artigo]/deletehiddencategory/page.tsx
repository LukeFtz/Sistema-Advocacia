import React from "react";
import DeleteHiddenCategory from "./DeleteHiddenCategory";
import Modal from "./ModalDeleteHiddenCategory";

interface pageProps {
  searchParams: Promise<{ artigo: string; name: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { artigo, name } = await searchParams;
  return (
    <div>
      <Modal name={name}>
        <DeleteHiddenCategory id={Number.parseInt(artigo)} />
      </Modal>
    </div>
  );
};

export default Page;
