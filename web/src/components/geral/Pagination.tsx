import React from "react";
import { pagination } from "../../../utilities/types";
import Button from "./Button";

// import { Container } from './styles';

const Pagination: React.FC<pagination> = ({ paginacao }) => {
  return (
    <div className="w-full flex justify-center">
      <div className="w-28">
        <Button able={false} text="Anterior" />
      </div>
      <div className="gap-x-3 flex items-center mx-3">
        {typeof paginacao.range !== "number" &&
          paginacao.range.map((item) => (
            <div key={item}>
              {Number.parseInt(item) === Number.parseInt(paginacao.current) && (
                <div
                  className={
                    "bg-custom-orange h-8 w-8 flex justify-center items-center rounded-full text-white font-noto_sans"
                  }
                >
                  {item}
                </div>
              )}
              {Number.parseInt(item) !== Number.parseInt(paginacao.current) &&
                item !== "…" && (
                  <div
                    className="h-8 w-8 flex justify-center items-center rounded-full
                 hover:bg-custom-orange-btn hover:cursor-pointer hover:text-white transition-colors"
                  >
                    {item}
                  </div>
                )}
              {item === "…" && (
                <div className="h-8 w-8 flex justify-center items-center rounded-full">
                  {item}
                </div>
              )}
            </div>
          ))}
      </div>
      <div className="w-28">
        <Button able={true} text="Próximo" />
      </div>
    </div>
  );
};

export default Pagination;
