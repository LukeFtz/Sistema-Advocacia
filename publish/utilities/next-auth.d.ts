import NextAuth from "next-auth";

declare module "next-auth" {
  interface User {
    access_token: string;
    not_found?: boolean;
  }
  // interface Session {
  //   user: {
  //     /** The user's postal address. */
  //   };
  // }
}
