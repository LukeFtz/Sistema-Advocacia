import React from "react";
import CreateHiddenSubcategory from "./CreateHiddenSubcategory";
import Modal from "./ModalCreateHiddenSubcategory";

interface pageProps {
  params: Promise<{ artigo: string; hidden_subcategory: string }>;
}

const Page: React.FC<pageProps> = async ({ params }) => {
  const hidden_subcategory = (await params).hidden_subcategory;
  return (
    <div>
      <Modal>
        <CreateHiddenSubcategory
          hiddenSubcategory={Number.parseInt(hidden_subcategory)}
        />
      </Modal>
    </div>
  );
};

export default Page;
