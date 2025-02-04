import React from "react";
import DeleteCategory from "./DeleteCategory";
import Modal from "./ModalDeleteCategory";

interface pageProps {
  searchParams: Promise<{ artigo: string; name: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { artigo, name } = await searchParams;
  return (
    <div>
      <Modal name={name}>
        <DeleteCategory id={Number.parseInt(artigo)} />
      </Modal>
    </div>
  );
};

export default Page;
