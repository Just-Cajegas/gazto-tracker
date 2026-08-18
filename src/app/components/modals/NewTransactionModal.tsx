"use client";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Modal from "@/app/components/ui/Modal";
import Toast from "@/app/components/ui/Toast";

export default function NewTransactionModal({ onClose }: { onClose: () => void }) {
  const addTransaction = useAppStore((s) => s.addTransaction);
  const [type, setType] = useState<"expense" | "income">("expense");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("2024-11-17");
  const [desc, setDesc] = useState("");
  const [toast, setToast] = useState("");

  const handleAdd = () => {
    if (!title.trim() || !amount) { setToast("Title and amount are required."); return; }
    addTransaction({ title, category, date, amount: parseFloat(amount), type, desc });
    onClose();
  };

  return (
    <>
      <Modal title="Add Transaction" onClose={onClose}>
        <div className="flex gap-2 mb-4">
          {(["expense", "income"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={cn(
                "flex-1 py-2 text-xs font-medium rounded-lg transition-colors border",
                type === t
                  ? "bg-primary text-white border-primary"
                  : "bg-gray-100 text-gray-600 border-gray-200 hover:bg-gray-200"
              )}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <div>
            <label className="form-label">Category</label>
            <select className="form-input" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">Title *</label>
            <input className="form-input" type="text" placeholder="e.g. Weekly groceries" value={title} onChange={(e) => setTitle(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Amount *</label>
            <input className="form-input" type="number" placeholder="0.00" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Date</label>
            <input className="form-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Description</label>
            <input className="form-input" type="text" placeholder="Optional note" value={desc} onChange={(e) => setDesc(e.target.value)} />
          </div>
          <button onClick={handleAdd} className="btn-primary w-full py-2.5 mt-1">
            Add Transaction
          </button>
        </div>
      </Modal>
      {toast && <Toast message={toast} type="error" onDone={() => setToast("")} />}
    </>
  );
}
