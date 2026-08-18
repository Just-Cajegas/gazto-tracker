"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const authRoutes = ["/login", "/register"];
  const internalRoutes = [
    "/dashboard", 
    "/transactions", 
    "/expenses", 
    "/accounts", 
    "/bin", 
    "/settings",
    "/reports"
  ];

  const shouldHide = 
    authRoutes.includes(pathname) || 
    internalRoutes.some(route => pathname.startsWith(route));

  if (shouldHide) {
    return null;
  }

  return (
    <nav className="flex items-center justify-between px-6 md:px-12 py-4 bg-white shadow-sm sticky top-0 z-[100]">
      <Link href="/" className="flex items-center gap-2 font-bold text-black text-xl">
        <Image 
          src="/gaztotrackerlogo.png" 
          alt="Gazto Tracker Logo" 
          width={32} 
          height={32} 
          className="object-contain"
        />
        <span>GAZTO TRACKER</span>
      </Link>

      <div className="hidden md:flex gap-8 text-black text-sm font-medium">
        <Link href="/" className="hover:text-blue-600 transition">HOME</Link>
        <Link href="/#about" className="hover:text-blue-600 transition">ABOUT</Link>
        <Link href="/#features" className="hover:text-blue-600 transition">FEATURES</Link>
      </div>

      <div className="flex items-center gap-4 text-black text-sm">
        <Link href="/login" className="hover:opacity-70 transition font-medium">
          SIGN IN
        </Link>
        <Link href="/register" className="bg-black text-white px-4 py-2 rounded-full text-xs tracking-widest hover:opacity-80 transition">
          GET STARTED
        </Link>
      </div>
    </nav>
  );
}