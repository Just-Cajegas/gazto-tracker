"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import Image from "next/image";
import { useAppStore } from "@/store/useAppStore";
import NewTransactionModal from "@/app/components/modals/NewTransactionModal";

export default function Topbar() {
  const user = useAppStore((s) => s.user);
  const setUser = useAppStore((s) => s.setUser);
  const router = useRouter();
  const [showTxModal, setShowTxModal] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("gazto_token");
    setUser(null);
    router.push("/");
  };

  return (
    <>
      <div className="px-3 pt-3">
        <header className="bg-white rounded-2xl shadow-sm px-4 py-2.5 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <Image
              src="/gaztotrackerlogo.png"
              alt="Gazto Tracker Logo"
              width={32}
              height={32}
              style={{ borderRadius: "8px", objectFit: "cover" }}
            />
            <span className="text-sm font-semibold text-gray-800">Gazto Tracker</span>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <span className="text-xs text-black">Hi, {user.name}</span>
            )}
            <button></button>
            <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">
              <Bell size={14} />
            </button>
            <button
              onClick={handleLogout}
              className="text-xs text-gray-400 hover:text-gray-700 px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Logout
            </button>
          </div>
        </header>
      </div>
      {showTxModal && <NewTransactionModal onClose={() => setShowTxModal(false)} />}
    </>
  );
}