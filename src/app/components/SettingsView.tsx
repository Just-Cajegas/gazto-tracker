"use client";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import Toast from "@/app/components/ui/Toast";

export default function SettingsView() {
  const user = useAppStore((s) => s.user);
  const setUser = useAppStore((s) => s.setUser);

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [currency, setCurrency] = useState("₱ Philippine Peso");
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      setToast({ msg: "Name and email are required.", type: "error" });
      return;
    }
    setUser({ name, email });
    setToast({ msg: "Settings saved!", type: "success" });
  };

  return (
    <>
      <h1 className="text-lg font-medium text-gray-900 mb-4">Settings</h1>

      <div className="max-w-sm">
        <div className="card">
          <h2 className="text-sm font-medium text-gray-800 mb-4">Profile</h2>
          <div className="flex flex-col gap-3">
            <div>
              <label className="form-label">Display Name</label>
              <input
                className="form-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input
                className="form-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="form-label">Currency</label>
              <select
                className="form-input"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
              >
                <option>₱ Philippine Peso</option>
                <option>$ US Dollar</option>
                <option>€ Euro</option>
                <option>£ British Pound</option>
              </select>
            </div>
            <button onClick={handleSave} className="btn-primary w-full py-2.5 mt-1">
              Save Settings
            </button>
          </div>
        </div>

        <div className="card mt-4 border-red-100">
          <h2 className="text-sm font-medium text-red-700 mb-3">Danger Zone</h2>
          <p className="text-xs text-gray-500 mb-3">These actions are irreversible. Please be careful.</p>
          <button
            onClick={() => setToast({ msg: "Account reset (demo only).", type: "error" })}
            className="btn-danger w-full"
          >
            Reset All Data
          </button>
        </div>
      </div>

      {toast && <Toast message={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </>
  );
}
