"use client";

import { useEffect, useState } from "react";
import { getProviders, signIn } from "next-auth/react";

export default function SigninPage() {
  const [providers, setProviders] = useState<any>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    getProviders().then(setProviders);
  }, []);

  async function handleLogin() {
    const res = await signIn("credentials", {
      redirect: false,
      username,
      password
    });
    if (res?.error) alert(res.error);
    else alert("Login successful");
  }

  return (
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-600">ورود</h2>

      {/* فرم ورود با Credentials */}
      <form className="space-y-4">
        <input
          value={username}
          onChange={e => setUsername(e.target.value)}
          placeholder="Username"
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full border rounded px-3 py-2"
        />
        <button
          type="button"
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          ورود با نام کاربری
        </button>
      </form>

      {/* سایر Providerها */}
      {providers &&
        Object.values(providers).map((provider: any) => {
          if (provider.id === "credentials") return null; // چون بالا داریم
          return (
            <div key={provider.name} className="mt-4">
              <button
                onClick={() => signIn(provider.id)}
                className="w-full bg-gray-800 text-white py-2 rounded hover:bg-gray-900 transition"
              >
                ورود با {provider.name}
              </button>
            </div>
          );
        })}
    </div>
  );
}
