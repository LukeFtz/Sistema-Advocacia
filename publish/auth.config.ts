import Credentials from "next-auth/providers/credentials";
import type { NextAuthConfig, User } from "next-auth";
import { userAuth } from "./utilities/functions/requests";
import { AUTH_END_POINT, LINK_AUTH_SIGNIN } from "./utilities/constants";
import { signInSchema } from "./utilities/lib/zod";

// export default { providers: [Credentials] } satisfies NextAuthConfig;
export default {
  providers: [
    Credentials({
      name: "credentials",
      id: "credentials",
      // You can specify which fields should be submitted, by adding keys to the `credentials` object.
      // e.g. domain, username, password, 2FA token, etc.
      // credentials: {
      //   username: { label: "username", type: "text", placeholder: "jsmith" },
      //   password: { label: "password", type: "password" },
      // },
      authorize: async (credentials) => {
        try {
          let user: User | null = null;

          // const { username, password } = await signInSchema.parseAsync(
          //   credentials
          // );
          // logic to verify if the user exists
          // user = await userAuth({
          //   username,
          //   password,
          // });

          user = await userAuth({
            username: credentials.username + "",
            password: credentials.password + "",
          });

          if (user) {
            // return user object with their profile data

            return user;
          }

          // if (!user) {
          // No user found, so this is their first attempt to login
          // meaning this is also the place you could do registration
          // throw LINK_AUTH_SIGNIN
          throw new Error("Provided credentials are invalid.");
          // }
        } catch (error) {
          console.log("error");
          console.log(error);
          // if (error instanceof ZodError) {
          // Return `null` to indicate that the credentials are invalid
          return null;
          // }
        }
      },
    }),
  ],
  debug: process.env.NODE_ENV === "development" ? true : false,
  session: {
    strategy: "jwt",
  },
  basePath: AUTH_END_POINT,
  // basePath: "/auth",
  callbacks: {
    authorized: async ({ auth }) => {
      // Logged in users are authenticated, otherwise redirect to login page
      console.log("auth:");
      console.log(auth);
      if (!auth) {
        console.log("unauthtorized");
        console.log(auth);
        return false;
      }
      return !!auth;
    },
    async signIn({ user, account, profile, email, credentials }) {
      if (user && user.access_token) {
        return true;
      }
      return false;
    },
    async redirect({ url, baseUrl }) {
      return baseUrl;
    },
    async session({ session, token, user }) {
      // console.log(session);
      // console.log("##########");
      // console.log(user);
      // console.log("*******");
      // console.log(token);
      return session;
    },
    async jwt({ token, user, account, profile, isNewUser }) {
      if (account && profile) {
        token.accessToken = account.access_token;
        token.id = account.id_token;
        console.log(token.accessToken);
      }
      return token;
    },
  },
  pages: {
    signIn: LINK_AUTH_SIGNIN,
    error: LINK_AUTH_SIGNIN,
  },
} satisfies NextAuthConfig;
