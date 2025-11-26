"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return <p>در حال بارگذاری...</p>;
  }

  if (!session) {
    router.push("/signin"); // اگر لاگین نکرده باشه، بره به صفحه ورود
    return null;
  }
 
  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-2xl font-bold text-blue-600">داشبورد</h2>
      <p>خوش آمدی {session.user?.name} 🎉</p>
       <p>نقش شما: {session?.user?.email}</p>
        <p>نقش شما: {session?.user?.role}</p> 
    </div>
  );
}
