import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface User {
    access_token: string;
    user_id: number;
    not_found?: boolean;
  }
  interface session {
    // token: {
    //   access_token: string;
    //   user_id: number;
    // };
  }

  interface JWT {
    access_token: string;
    user_id: number;
  }

  // interface Session {
  //   user: {
  //     /** The user's postal address. */
  //   };
  // }
}
