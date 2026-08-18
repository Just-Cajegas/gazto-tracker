"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/store/useAppStore";
import Sidebar from "@/app/components/layout/Sidebar";
import Topbar from "@/app/components/layout/Topbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const setUser = useAppStore((s) => s.setUser);
  const loadAllData = useAppStore((s) => s.loadAllData);
  const router = useRouter();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem("gazto_token");

      if (!token) {
        router.replace("/login");
        return;
      }

      // Decode the JWT to get user info (without verifying — server does that)
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));

        // Check if token is expired
        if (payload.exp * 1000 < Date.now()) {
          localStorage.removeItem("gazto_token");
          router.replace("/login");
          return;
        }

        setUser({ name: payload.email.split("@")[0], email: payload.email });

        // Load all user data from MySQL
        await loadAllData();
        setHydrated(true);
      } catch {
        localStorage.removeItem("gazto_token");
        router.replace("/login");
      }
    };

    init();
  }, []);

  if (!hydrated) {
    return (
      <div style={{ display: "flex", height: "100vh", alignItems: "center", justifyContent: "center", background: "#f0f2f5" }}>
        <div style={{ textAlign: "center", color: "#6b7280" }}>
          <div style={{ fontSize: "13px", marginBottom: "8px" }}>Loading your data...</div>
          <div style={{ width: "32px", height: "32px", border: "3px solid #e5e7eb", borderTop: "3px solid #4f46e5", borderRadius: "50%", animation: "spin 0.8s linear infinite", margin: "0 auto" }} />
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    // ← Changed: flex-col so Topbar goes on top first, then sidebar+content below
    <div className="flex flex-col h-screen overflow-hidden" style={{ background: "#f0f2f5" }}>

      {/* Topbar spans full width at the top */}
      <Topbar />

      {/* Below topbar: sidebar and main content side by side */}
      <div className="flex flex-1 overflow-hidden">

        {/* Sidebar starts here — below the topbar, not beside it */}
        <Sidebar />

        {/* Main scrollable content */}
        <main className="flex-1 overflow-y-auto p-5">{children}</main>

      </div>
    </div>
  );
}
