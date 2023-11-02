import React from "react";
import { dataContent } from "../../../utilities/types";

const RenderHeader: React.FC<{ data: dataContent }> = ({ data }) => {
  // if (data.level === 2)
  //   return (
  //     <h2 className="text-center font-noto_sans font-light my-8">
  //       {data.text}
  //     </h2>
  //   );
  if (data.level === 2)
    return (
      <h2 className="text-center sm:text-start font-noto_sans_display text-custom-orange text-lg sm:text-2xl my-8">
        {data.text}
      </h2>
    );
};

export default RenderHeader;
