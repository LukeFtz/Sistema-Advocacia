import React from "react";
import UpdateCategory from "./UpdateCategory";
import Modal from "./ModalUpdateCategory";

interface pageProps {
  searchParams: Promise<{ artigo: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { artigo } = await searchParams;
  return (
    <div>
      <Modal>
        <UpdateCategory id={Number.parseInt(artigo)} />
      </Modal>
    </div>
  );
};

export default Page;
