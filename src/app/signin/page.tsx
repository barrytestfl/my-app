"use client"
import { signIn } from "next-auth/react";
import { useState } from "react";

import { useRouter } from "next/navigation";


export default function SignIn() {
    const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    const res = await signIn("credentials", {
      redirect: false,
      username,
      password
    });
    if (res?.error) alert(res.error);
    else
        router.push("/dashboard"); // ریدایرکت بعد از ورود موفق
      // alert("Login successful");
  }

  return (
    <div>
      <h1>Sign In</h1>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" />
      <button onClick={handleLogin}>ورود</button>
    </div>
  );
}
