import React from "react";
import CreateCategory from "./CreateCategory";
import Modal from "./ModalCreateCategory";

// import { Container } from './styles';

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
