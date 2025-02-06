import React from "react";
import UpdateAtuacao from "./UpdateAtuacao";
import Modal from "./ModalUpdateAtuacao";
import { getAtuacaoItem } from "@/root/utilities/functions/requests";
import { notFound } from "next/navigation";

interface pageProps {
  searchParams: Promise<{ atuacao: string }>;
}

const Page: React.FC<pageProps> = async ({ searchParams }) => {
  const { atuacao } = await searchParams;
  const data = await getAtuacaoItem(Number.parseInt(atuacao));

  if (!data) notFound();

  return (
    <div>
      <Modal>
        <UpdateAtuacao data={data} id={Number.parseInt(atuacao)} />
      </Modal>
    </div>
  );
};

export default Page;
