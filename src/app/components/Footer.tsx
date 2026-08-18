import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 px-6 md:px-12 lg:px-20">
      <div className="container mx-auto flex flex-col justify-center items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-2">
          <Link href="/" className="font-extrabold text-black text-xl tracking-tighter">
            GAZTO TRACKER
          </Link>
          <p className="text-gray-400 text-sm">
            © 2026 Gazto Tracker. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}