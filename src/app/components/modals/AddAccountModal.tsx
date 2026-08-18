"use client";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import Modal from "@/app/components/ui/Modal";
import Toast from "@/app/components/ui/Toast";
import type { Account } from "@/types";

const ACCOUNT_TYPES: Account["type"][] = ["Savings", "Checking", "Credit Card", "Cash"];

export default function AddAccountModal({ onClose }: { onClose: () => void }) {
  const addAccount = useAppStore((s) => s.addAccount);
  const [name, setName] = useState("");
  const [type, setType] = useState<Account["type"]>("Savings");
  const [balance, setBalance] = useState("");
  const [toast, setToast] = useState("");

  const handleSave = () => {
    if (!name.trim()) { setToast("Please enter an account name."); return; }
    const group =
      type === "Credit Card" ? "credit" :
      type === "Savings" ? "savings" : "charges";
    addAccount({ name, type, balance: parseFloat(balance) || 0, group });
    onClose();
  };

  return (
    <>
      <Modal title="Add Account" onClose={onClose}>
        <div className="flex flex-col gap-3">
          <div>
            <label className="form-label">Name</label>
            <input className="form-input" type="text" placeholder="e.g. Maribank" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Account Type</label>
            <select className="form-input" value={type} onChange={(e) => setType(e.target.value as Account["type"])}>
              {ACCOUNT_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">Opening Balance</label>
            <input className="form-input" type="number" placeholder="10000" value={balance} onChange={(e) => setBalance(e.target.value)} />
          </div>
          <div className="flex gap-2 mt-1">
            <button onClick={handleSave} className="btn-primary flex-1 py-2.5">Save Changes</button>
            <button onClick={onClose} className="btn-secondary flex-1 py-2.5">Cancel</button>
          </div>
        </div>
      </Modal>
      {toast && <Toast message={toast} type="error" onDone={() => setToast("")} />}
    </>
  );
}
