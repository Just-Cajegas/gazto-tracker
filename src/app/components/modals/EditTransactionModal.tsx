"use client";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import type { Transaction } from "@/types";
import Modal from "@/app/components/ui/Modal";

interface Props {
  transaction: Transaction;
  onClose: () => void;
}

export default function EditTransactionModal({ transaction: tx, onClose }: Props) {
  const updateTransaction = useAppStore((s) => s.updateTransaction);
  const [title, setTitle] = useState(tx.title);
  const [amount, setAmount] = useState(String(tx.amount));
  const [date, setDate] = useState(tx.date);
  const [desc, setDesc] = useState(tx.desc);

  const handleSave = () => {
    updateTransaction(tx.id, {
      title,
      amount: parseFloat(amount) || tx.amount,
      date,
      desc,
    });
    onClose();
  };

  return (
    <Modal title="Edit Transaction" onClose={onClose}>
      <div className="flex flex-col gap-3">
        <div>
          <label className="form-label">Title</label>
          <input className="form-input" type="text" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div>
          <label className="form-label">Amount</label>
          <input className="form-input" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </div>
        <div>
          <label className="form-label">Date</label>
          <input className="form-input" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <div>
          <label className="form-label">Description</label>
          <input className="form-input" type="text" value={desc} onChange={(e) => setDesc(e.target.value)} />
        </div>
        <button onClick={handleSave} className="btn-primary w-full py-2.5 mt-1">
          Save Changes
        </button>
      </div>
    </Modal>
  );
}
