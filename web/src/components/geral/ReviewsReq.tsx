import { formatReviewData } from "@/utilities/functions/general";
import React from "react";
// import Reviews from "./Reviews";
import dynamic from "next/dynamic";

const ReviewsReq: React.FC = async () => {
  const data = formatReviewData();
  const Reviews = dynamic(() => import("./Reviews"), {
    loading: () => <p>Loading ...</p>,
  });

  if (!data) {
    return <div />;
  }
  return (
    <div>
      <Reviews data={data} />
    </div>
  );
};

export default ReviewsReq;
