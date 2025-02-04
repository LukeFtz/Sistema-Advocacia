import React from "react";
import Modal from "./ModalCreateHiddenCategory";
import CreateHiddenCategory from "./CreateHiddenCategory";

const Page: React.FC = () => {
  return (
    <div>
      <Modal>
        <CreateHiddenCategory />
      </Modal>
    </div>
  );
};

export default Page;
