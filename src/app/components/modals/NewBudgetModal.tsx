"use client";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { CATEGORIES } from "@/lib/constants";
import Modal from "@/app/components/ui/Modal";
import Toast from "@/app/components/ui/Toast";

// 1. updated the interface to include onDraftReady
interface NewBudgetModalProps {
  onClose: () => void;
  onDraftReady: (category: string, limit: number) => void;
}

export default function NewBudgetModal({ onClose, onDraftReady }: NewBudgetModalProps) {
  // we don't need upsertBudget here anymore because the Dashboard handles the save
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [amount, setAmount] = useState("");
  const [toast, setToast] = useState("");

  const handleAdd = () => {
    if (!amount || parseFloat(amount) <= 0) { 
      setToast("Please enter a valid amount."); 
      return; 
    }

    // 2. call onDraftReady instead of upsertBudget
    onDraftReady(category, parseFloat(amount));
    
    // 3. close the modal
    onClose();
  };

  return (
    <>
      <Modal title="Set Budget" onClose={onClose}>
        <div className="flex flex-col gap-3">
          <div>
            <label className="form-label">Category</label>
            <select className="form-input" value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="form-label">Budget Amount</label>
            <input 
              className="form-input" 
              type="number" 
              placeholder="e.g. 1500" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
            />
          </div>
          <div className="flex gap-2 mt-1">
            <button onClick={handleAdd} className="btn-primary flex-1 py-2.5">
              Add Budget
            </button>
            <button onClick={onClose} className="btn-secondary flex-1 py-2.5">
              Cancel
            </button>
          </div>
        </div>
      </Modal>
      {toast && <Toast message={toast} type="error" onDone={() => setToast("")} />}
    </>
  );
}