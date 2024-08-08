import { pagination, paginationUpdateComponent } from "@/root/utilities/types";
import React, { useEffect, useState, memo } from "react";
import { ButtonPaginationNavigate } from "./Button";
import { IMAGES_END_POINT_PAGINATION } from "@/root/utilities/constants";
import { getImagesListPage } from "@/root/utilities/functions/requests";

// const PaginationUpdate: React.FC<paginationUpdateComponent> = ({
//   pagination,
//   setNewData,
// }) => {
const PaginationUpdate: React.FC<paginationUpdateComponent> = ({
  pagination,
  setNewData,
}) => {
  const [navigateBack, setNavigateBack] = useState<boolean>(false);
  const [navigateFoward, setNavigateFoward] = useState<boolean>(false);

  const navigatePrev = async () => {
    if (pagination.previous) {
      const path = pagination.previous;
      const resData = await getImagesListPage(path);
      setNewData(resData);
      setNavigateBack(false);
    }
  };

  const navigateNext = async () => {
    if (pagination.next) {
      const path = pagination.next;
      const resData = await getImagesListPage(path);
      setNewData(resData);
      setNavigateFoward(false);
    }
  };

  const navigateToPage = async (page: number) => {
    const path = IMAGES_END_POINT_PAGINATION + page;
    const resData = await getImagesListPage(path);
    setNewData(resData);
  };

  useEffect(() => {
    if (navigateBack) {
      navigatePrev();
    }
  }, [navigateBack]);

  useEffect(() => {
    if (navigateFoward) {
      navigateNext();
    }
  }, [navigateFoward]);

  return (
    <div className="w-full flex justify-center">
      <div className="w-full flex justify-evenly">
        <div
          className={pagination.previous ? "w-28" : "w-28 pointer-events-none"}
        >
          <ButtonPaginationNavigate
            able={pagination.previous ? true : false}
            text="Anterior"
            setClick={setNavigateBack}
          />
        </div>
        <div className="gap-x-1 sm:gap-x-3 flex items-center mx-1 sm:mx-3">
          {typeof pagination.range !== "number" ? (
            pagination.range.map((item) => (
              <div key={item}>
                {item === pagination.current && (
                  <button
                    type="button"
                    className={
                      "bg-custom-orange h-8 w-8 flex justify-center items-center rounded-full text-white font-noto_sans"
                    }
                  >
                    {item}
                  </button>
                )}
                {item !== pagination.current && item + "" !== "…" && (
                  <button
                    type="button"
                    onClick={() => navigateToPage(item)}
                    className="h-8 w-8 flex justify-center items-center rounded-full
                 hover:bg-custom-orange-btn hover:cursor-pointer hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                )}
                {/* {item === pagination.current  && (
                )} */}
                {item + "" === "…" && (
                  <div className="h-8 w-8 flex justify-center items-center rounded-full">
                    {item}
                  </div>
                )}
              </div>
            ))
          ) : (
            <div
              className="h-8 w-8 flex justify-center items-center rounded-full
            bg-disable text-white transition-colors pointer-events-none"
            >
              {pagination.current}
            </div>
          )}
        </div>
        <div className={pagination.next ? "w-28" : "w-28 pointer-events-none"}>
          <ButtonPaginationNavigate
            able={pagination.next ? true : false}
            text="Próxima"
            setClick={setNavigateFoward}
          />
        </div>
      </div>
    </div>
  );
};

export default PaginationUpdate;
