"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function SessionNav() {
  const { data: session } = useSession();

  if (session) {
    return (
      <div className="flex items-center gap-4">
        <Link href="/history" className="text-sm font-medium text-blue-100 hover:text-white transition-colors">
          Mis Compras
        </Link>
        <span className="text-sm font-medium text-white bg-blue-500 px-2 py-1 rounded">
          {session.user?.name}
        </span>
        <button
          onClick={() => signOut()}
          className="bg-blue-700 hover:bg-blue-800 px-3 py-1 rounded text-sm transition-colors"
        >
          Salir
        </button>
      </div>
    );
  }

  return (
    <Link
      href="/auth/login"
      className="bg-white text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-bold transition-colors"
    >
      Entrar
    </Link>
  );
}