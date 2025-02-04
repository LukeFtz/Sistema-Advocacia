import React from "react";
import UpdateHiddenCategory from "./UpdateHiddenCategory";
import Modal from "./ModalUpdateHiddenCategory";

interface pageProps {
  searchParams: Promise<{ artigo: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { artigo } = await searchParams;
  return (
    <div>
      <Modal>
        <UpdateHiddenCategory id={Number.parseInt(artigo)} />
      </Modal>
    </div>
  );
};

export default Page;
