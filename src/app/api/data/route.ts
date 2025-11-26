// app/api/data/route.ts
import { NextRequest, NextResponse } from "next/server"
import { getToken } from "next-auth/jwt"

export async function GET(req: NextRequest) {
  const token = await getToken({ req })
  if (!token?.access_token) {
    return NextResponse.json({ error: "Not authenticated" , status: 401 ,token})
  }
 /////
    return  NextResponse.json(token);
  
  const result = await fetch("https://api.example.com/protected-data", {
    headers: {
      Authorization: `Bearer ${token?.access_token}`
    }
  })

  const data = await result.json()
  return  NextResponse.json(data)
}
