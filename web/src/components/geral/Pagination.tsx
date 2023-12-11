import React from "react";
import { paginationComponent } from "../../../utilities/types";
import Button from "./Button";

// import { Container } from './styles';

const Pagination: React.FC<paginationComponent> = ({
  currentPage,
  prevPage,
  nextPage,
  setPrevPage,
  setNextPage,
  paginacao,
}) => {
  return (
    <div className="w-3/4 flex">
      <div>
        <Button able={true} text="next" />
      </div>
    </div>
  );
};

export default Pagination;
