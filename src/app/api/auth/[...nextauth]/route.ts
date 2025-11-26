import NextAuth from "next-auth"
import * as client from '../../../../lib/oidc'

 

const handler = NextAuth({
  providers: [
    {
      id: "oidc",
      name: "OIDC",
      type: "oauth",
      version: "2.0",
      wellKnown: process.env.OIDC_WELL_KNOWN, // https://id.example.com/.well-known/openid-configuration
      clientId: process.env.OIDC_CLIENT_ID,
     // clientSecret: process.env.OIDC_CLIENT_SECRET, // برای کلاینت محرمانه؛ اگر Public + PKCE، خالی بگذارید
      authorization: { params: { scope: "openid profile email" } },
      checks: ["pkce", "state"], // PKCE + state
      client: {
          token_endpoint_auth_method: "none" // یا "client_secret_post" بسته به سرور
        },
      profile(profile) {
        return {
          id: profile.sub,
          name: profile.name ?? profile.preferred_username ?? profile.email,
          email: profile.email,
          image: profile.picture
        }
      }
    }
  ],
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        token.access_token = account.access_token;
        token.id_token = account.id_token;
        token.refreshToken = account.refresh_token;
           /// token.expiresAt = new Date (account.expires_at as string) 
      }

      
      return token
    },
    async session({ session, token }) {
     ////////// session.access_token = token.access_token as string
      return session
    }
  },
  trustHost: true,
   
 // secret: process.env.NEXTAUTH_SECRET
})

export { handler as GET, handler as POST }







// import NextAuth from "next-auth";
// import CredentialsProvider from "next-auth/providers/credentials";
// import { db } from "../../../../lib/db";
// import bcrypt from "bcrypt";

// const handler = NextAuth({
//   secret: process.env.NEXTAUTH_SECRET,
//   providers: [
//     CredentialsProvider({
//       name: "Credentials",
//       credentials: {
//         username: { label: "Username", type: "text" },
//         password: { label: "Password", type: "password" }
//       },
//       async authorize(credentials) {
//         const user = await db.user.findUnique({
//           where: { username: credentials?.username }
//         });

//         if (!user) throw new Error("کاربر یافت نشد");

//         const isValid = await bcrypt.compare(credentials!.password, user.passwordHash);
//         if (!isValid) throw new Error("پسورد اشتباه است");

//         return { id: user.id, name: user.username , role: "admin"} as any;
//       }
//     })
//   ],
//   session: { strategy: "jwt" },
//   callbacks: {
//     async jwt({ token, user }) {
//       // وقتی کاربر لاگین می‌کنه، claim اضافه می‌کنیم
//       if (user) {
//         token.role = "admin"; // اضافه کردن claim به JWT
//       }
//       return token;
//     },
//     async session({ session, token }) {
//       // claim رو به session اضافه می‌کنیم
//       //if (token?.role) {  
//        session.user.email="ss@gmail.com";
//        session.user.role = token.role as string;
//       //}
//       return session;
//     }
//   },
//   pages: { signIn: "/signin" }
// });

// export { handler as GET, handler as POST };
// app/api/auth/[...nextauth]/route.ts 