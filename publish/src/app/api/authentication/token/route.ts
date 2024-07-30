import { AUTH_END_POINT } from "@/utilities/constants";
import { User } from "next-auth";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  // try {
  //   const body = await req.json();
  //   console.log(body);
  //   const res = await fetch(process.env.API_HOST + AUTH_END_POINT, {
  //     method: "POST",
  //     body: JSON.stringify(body),
  //   });
  //   const data = await res.json();
  //   return Response.json(data);
  // } catch (e) {
  //   console.log(e);
  //   return Response.json(null);
  // }
  try {
    const body = await req.json();

    const res = await fetch(process.env.API_HOST + AUTH_END_POINT, {
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
      body: JSON.stringify(body),
    });
    const data: User = await res.json();
    if (data.not_found) {
      return null;
    }
    return data;
  } catch (e) {
    console.log(e);
    return null;
  }
}
