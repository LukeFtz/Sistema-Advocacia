import React from "react";
import CreateCategory from "./CreateAtuacao";
import Modal from "./ModalCreateAtuacao";

const Page: React.FC = () => {
  return (
    <div>
      <Modal>
        <CreateCategory />
      </Modal>
    </div>
  );
};

export default Page;
