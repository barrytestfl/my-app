// app/login/route.ts
import { NextResponse } from "next/server"
import * as client from "../../lib/oidc"

export async function GET() {
 const authUrl=client.redirectTo;
//   const authUrl = client.authorizationUrl({
//     scope: "openid profile email",
//     code_challenge: client.code_challenge,
//     code_challenge_method: "S256",
//     state:client.state
//   })

  return NextResponse.redirect(authUrl)
}
