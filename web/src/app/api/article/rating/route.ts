import { headers } from "next/headers";
import { ratingData, ratingReq, ratingRes } from "@/utilities/types";

export async function POST(req: Request) {
  const body: ratingData = await req.json();
  const headersList = headers();
  const ip = headersList.get("x-forwarded-for");
  const bodyReq: ratingReq = {
    ipaddress: ip + "",
    article: body.article,
    rating: body.rating,
  };
  let resData: ratingRes | null = null;
  if (process.env.API_HOST && process.env.RATING_END_POINT) {
    const response = await fetch(
      process.env.API_HOST + process.env.RATING_END_POINT,
      {
        cache: "no-cache",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bodyReq),
        method: "POST",
      }
    );
    resData = await response.json();
  }
  return new Response(resData ? JSON.stringify(resData) : null);
}
