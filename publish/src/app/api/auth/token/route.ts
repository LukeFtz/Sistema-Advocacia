import { AUTH_END_POINT } from "@/utilities/constants";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log(body);
    const res = await fetch(process.env.API_HOST + AUTH_END_POINT, {
      method: "POST",
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}
