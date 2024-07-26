import { LIST_DIRETRIZ_END_POINT } from "@/utilities/constants";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const id = searchParams.get("id");
  try {
    const res = await fetch(
      process.env.API_HOST + LIST_DIRETRIZ_END_POINT + id,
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

export async function PATCH(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");
    const auxBody = await req.formData();
    console.log("******");
    console.log(auxBody);

    const res = await fetch(
      process.env.API_HOST + LIST_DIRETRIZ_END_POINT + id + "/",
      {
        method: "PATCH",
        body: auxBody,
      }
    );
    const data = await res.json();
    console.log(data);
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");
    const res = await fetch(
      process.env.API_HOST + LIST_DIRETRIZ_END_POINT + id + "/",
      {
        method: "DELETE",
      }
    );
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}
