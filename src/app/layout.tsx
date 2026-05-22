import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Link from "next/link";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "AndroidParts - Tienda de Repuestos",
  description: "Encuentra pantallas, baterías y repuestos para tu teléfono Android",
};

import AuthProvider from "@/components/AuthProvider";
import SessionNav from "@/components/SessionNav";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentYear = new Date().getFullYear();
  
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 text-gray-900 flex flex-col min-h-screen`}
        suppressHydrationWarning
      >
        <AuthProvider>
          <header className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
              <Link href="/" className="text-2xl font-bold tracking-tight">
                AndroidParts
              </Link>
              <nav className="space-x-4 flex items-center">
                <div className="hidden md:flex space-x-4 mr-4 border-r pr-4 border-blue-400">
                  <Link href="/" className="hover:text-blue-200">Inicio</Link>
                  <Link href="/brands" className="hover:text-blue-200">Marcas</Link>
                </div>
                <SessionNav />
              </nav>
            </div>
          </header>
          <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
            {children}
          </main>
          <footer className="bg-gray-800 text-white py-6 text-center">
            <p>© {currentYear} AndroidParts. Reservados todos los derechos.</p>
          </footer>
        </AuthProvider>
      </body>
    </html>
  );
}
