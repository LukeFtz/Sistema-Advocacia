"use client";
import React from "react";
import { pagination, paginationComponent } from "../../../utilities/types";
import Button from "./Button";
import Link from "next/link";

const Pagination: React.FC<paginationComponent> = ({ paginacao, path }) => {
  return (
    <div className="w-11/12 mx-auto sm:w-full flex justify-center">
      <Link
        href={path + (Number.parseInt(paginacao.current) - 1)}
        className={paginacao.prev ? "w-28" : "w-28 pointer-events-none"}
        aria-disabled={!paginacao.prev}
        tabIndex={paginacao.prev ? undefined : -1}
      >
        <Button able={paginacao.prev ? true : false} text="Anterior" />
      </Link>
      <div className="gap-x-1 sm:gap-x-3 flex items-center mx-1 sm:mx-3">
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
                  <Link
                    className="h-8 w-8 flex justify-center items-center rounded-full
                 hover:bg-custom-orange-btn hover:cursor-pointer hover:text-white transition-colors"
                    href={path + item}
                  >
                    {item}
                  </Link>
                )}
              {item === "…" && (
                <div className="h-8 w-8 flex justify-center items-center rounded-full">
                  {item}
                </div>
              )}
            </div>
          ))}
      </div>
      <Link
        href={path + (Number.parseInt(paginacao.current) + 1)}
        className={paginacao.next ? "w-28" : "w-28 pointer-events-none"}
        aria-disabled={!paginacao.next}
        tabIndex={paginacao.next ? undefined : -1}
      >
        <Button able={paginacao.next ? true : false} text="Próximo" />
      </Link>
    </div>
  );
};

export default Pagination;
