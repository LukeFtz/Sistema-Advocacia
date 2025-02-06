import React from "react";
import CreateDiretriz from "./CreateDiretriz";
import Modal from "./ModalCreateDiretriz";

interface pageProps {
  params: Promise<{ artigo: string; atuacao_id: string }>;
}

const Page: React.FC<pageProps> = async ({ params }) => {
  const atuacao_id = (await params).atuacao_id;
  return (
    <div>
      <Modal>
        <CreateDiretriz atuacao={Number.parseInt(atuacao_id)} />
      </Modal>
    </div>
  );
};

export default Page;
