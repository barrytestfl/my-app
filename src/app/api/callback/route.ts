// app/api/callback/route.ts
import { NextRequest, NextResponse } from "next/server"
import * as client from "../../../lib/oidc"

export async function GET(req: NextRequest) {
 
 
  const tokenSet = await client.tokens
  // tokenSet شامل access_token، id_token، expires_at
  // ذخیره جلسه/کوکی امن
  return NextResponse.redirect("/")
}
