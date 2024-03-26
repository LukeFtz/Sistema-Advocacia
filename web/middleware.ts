// import { NextResponse, NextRequest } from "next/server";
// import { get } from "@vercel/edge-config";

// type RedirectEntry = {
//   destination: string;
//   permanent: boolean;
// };

// export async function middleware(request: NextRequest) {
//   const pathname = request.nextUrl.pathname;
//   const redirectData = await get(pathname);

//   if (redirectData && typeof redirectData === "string") {
//     const redirectEntry: RedirectEntry = JSON.parse(redirectData);
//     const statusCode = redirectEntry.permanent ? 308 : 307;
//     return NextResponse.redirect(redirectEntry.destination, statusCode);
//   }

//   // No redirect found, continue without redirecting
//   return NextResponse.next();
// }
