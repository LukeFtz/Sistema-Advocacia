import React from "react";
import DeleteDiretriz from "./DeleteDiretriz";
import Modal from "./ModalDeleteDiretriz";

interface pageProps {
  searchParams: Promise<{ diretriz_id: string; name: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { diretriz_id, name } = await searchParams;

  return (
    <div>
      <Modal name={name}>
        <DeleteDiretriz id={Number.parseInt(diretriz_id)} />
      </Modal>
    </div>
  );
};

export default Page;
