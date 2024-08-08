import { auth } from "@/root/auth";
import { IMAGES_END_POINT, LINK_AUTH_SIGNIN } from "@/utilities/constants";
import { redirect } from "next/navigation";
import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const url = searchParams.get("url");
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }

  let path = process.env.API_HOST + IMAGES_END_POINT;

  if (url) {
    path = decodeURIComponent(url);
    if (process.env.API_HOST && !path.includes(process.env.API_HOST)) {
      path = process.env.API_HOST + path;
    }
  }

  try {
    const res = await fetch(path, {
      headers: {
        "Content-Type": "application/json",
        Authorization: "Token " + session.user.access_token,
      },
      cache: "no-store",
    });
    if (res.status === 401 || res.status === 403) {
      return Response.json(null);
    }
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}

export async function POST(req: NextRequest) {
  const session = await auth();
  if (!session?.user) {
    redirect(LINK_AUTH_SIGNIN);
  }
  try {
    const auxBody = await req.formData();
    console.log(auxBody);
    const res = await fetch(process.env.API_HOST + IMAGES_END_POINT, {
      method: "POST",
      headers: {
        Authorization: "Token " + session.user.access_token,
      },
      body: auxBody,
    });
    if (res.status === 401 || res.status === 403) {
      return Response.json(null);
    }
    const data = await res.json();
    return Response.json(data);
  } catch (e) {
    console.log(e);
    return Response.json(null);
  }
}
