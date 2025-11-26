"use client";
import "./globals.css";
import Link from "next/link";

import { SessionProvider } from "next-auth/react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa">
      <body className="min-h-screen flex flex-col bg-gray-100">
        {/* Header */}
        <header className="bg-white shadow-md">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-blue-600">My App</h1>
            <nav className="space-x-6">
              <Link href="/signin" className="text-gray-700 hover:text-blue-600">ورود</Link>
              <Link href="/signup" className="text-gray-700 hover:text-blue-600">ثبت‌نام</Link>
              <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">داشبورد</Link>
              <Link href="/providers" className="text-gray-700 hover:text-blue-600">providers</Link>
              <Link href="/authentication" className="text-gray-700 hover:text-blue-600">Authentication</Link>
            </nav>
          </div>
        </header>

        {/* Main */}
        <main className="flex-grow container mx-auto px-6 py-8">
     
        <SessionProvider>
          {children}
        </SessionProvider>
        </main>

        {/* Footer */}
        <footer className="bg-white shadow-inner">
          <div className="container mx-auto px-6 py-4 text-center text-gray-500">
            © 2025 My App
          </div>
        </footer>
      </body>
    </html>
  );
}
