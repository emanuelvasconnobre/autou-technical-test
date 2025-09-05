import React, { JSX, ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Mail } from "lucide-react";
import Head from "next/head";

type LayoutProps = {
  children: ReactNode;
};

const Layout = ({ children }: LayoutProps): JSX.Element => {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-sky-900 to-slate-900">
      <Head>
        <title>EmailAnalyzer - IA Analista de emails</title>
        <meta
          name="description"
          content="Analise produtividade de emails com IA"
        />
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
      </Head>
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/5 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Mail className="w-8 h-8 text-sky-400" />
              <span className="text-xl font-bold text-white">
                EmailAnalyzer
              </span>
            </Link>
            <div className="flex space-x-6">
              <Link
                href="/"
                className={`px-4 py-2 rounded-lg transition-all ${
                  router.pathname === "/"
                    ? "bg-sky-600 text-white"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                Home
              </Link>
              <Link
                href="/chat"
                className={`px-4 py-2 rounded-lg transition-all ${
                  router.pathname === "/chat"
                    ? "bg-sky-600 text-white"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                Chat
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <main className="flex-1">{children}</main>
    </div>
  );
};

export default Layout;
