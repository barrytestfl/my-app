import NextAuth from "next-auth";

declare module "next-auth" {
  interface AuthOptions{
    trustHost:boolean
  }
  interface Session {
    access_token?:string,
    user: {
      id: string;
      name: string;
      email:string;
      role?: string;
    };

  }
}