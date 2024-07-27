import {
  FULL_ATUACAO_END_POINT,
  LIST_ARTIGO_END_POINT,
  LIST_DIRETRIZ_END_POINT,
} from "@/utilities/constants";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const categoria = searchParams.get("categoria");
  try {
    const res = await fetch(
      process.env.API_HOST + LIST_ARTIGO_END_POINT + "?categoria=" + categoria,
      {
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}

export async function POST(req: NextRequest) {
  try {
    const auxBody = await req.formData();
    const res = await fetch(process.env.API_HOST + LIST_DIRETRIZ_END_POINT, {
      method: "POST",
      body: auxBody,
    });
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");
    const auxBody = await req.formData();
    const res = await fetch(
      process.env.API_HOST + FULL_ATUACAO_END_POINT + id + "/",
      {
        method: "PATCH",
        body: auxBody,
      }
    );
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}
