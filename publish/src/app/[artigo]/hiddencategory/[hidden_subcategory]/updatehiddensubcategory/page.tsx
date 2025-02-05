import React from "react";
import UpdateHiddenSubcategory from "./UpdateHiddenSubcategory";
import Modal from "./ModalUpdateHiddenSubcategory";
import { getHiddenSubcategoriaItem } from "@/root/utilities/functions/requests";
import { notFound } from "next/navigation";

interface pageProps {
  params: Promise<{ artigo: string; hidden_subcategory: string }>;
  searchParams: Promise<{ hidden_subcategory_select: string }>;
}

const Page: React.FC<pageProps> = async ({ params, searchParams }) => {
  const hidden_subcategory = (await params).hidden_subcategory;
  const { hidden_subcategory_select } = await searchParams;
  const data = await getHiddenSubcategoriaItem(
    Number.parseInt(hidden_subcategory_select)
  );

  if (!data) notFound();

  return (
    <div>
      <Modal>
        <UpdateHiddenSubcategory
          hidden_subcategory={Number.parseInt(hidden_subcategory)}
          hidden_subcategory_select={Number.parseInt(hidden_subcategory_select)}
          data={data}
        />
      </Modal>
    </div>
  );
};

export default Page;
