import React from "react";
import UpdateArticle from "./UpdateDiretriz";
import Modal from "./ModalUpdateDiretriz";
import { getDiretrizItem } from "@/root/utilities/functions/requests";

interface pageProps {
  params: Promise<{ atuacao_id: string }>;
  searchParams: Promise<{ diretriz_selected: string }>;
}

const Page: React.FC<pageProps> = async ({ params, searchParams }) => {
  const atuacao_id = (await params).atuacao_id;
  const { diretriz_selected } = await searchParams;
  const data = await getDiretrizItem(Number.parseInt(diretriz_selected));

  if (!data) return <div></div>;

  console.log(data);

  return (
    <div>
      <Modal>
        <UpdateArticle
          diretriz_selected={Number.parseInt(diretriz_selected)}
          atuacao_id={Number.parseInt(atuacao_id)}
          data={data}
        />
      </Modal>
    </div>
  );
};

export default Page;
