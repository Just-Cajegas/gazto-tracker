"use client";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { formatDate } from "@/lib/utils";
import { CATEGORY_ICONS } from "@/lib/constants";
import type { BinItem } from "@/types";
import ConfirmModal from "@/app/components/ui/ConfirmModal";
import Toast from "@/app/components/ui/Toast";

export default function BinView() {
  const binItems = useAppStore((s) => s.binItems);
  const restoreFromBin = useAppStore((s) => s.restoreFromBin);
  const deleteFromBin = useAppStore((s) => s.deleteFromBin);
  const emptyBin = useAppStore((s) => s.emptyBin);

  const [confirmType, setConfirmType] = useState<"single" | "all" | null>(null);
  const [targetId, setTargetId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const handleRestore = (id: number) => {
    const item = binItems.find((b) => b.id === id);
    restoreFromBin(id);
    setToast({ msg: `"${item?.title}" restored!`, type: "success" });
  };

  const handleDeleteConfirm = () => {
    if (confirmType === "single" && targetId !== null) {
      deleteFromBin(targetId);
    } else if (confirmType === "all") {
      emptyBin();
    }
    setConfirmType(null);
    setTargetId(null);
  };

  return (
    <>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-medium text-gray-900">Bin</h1>
        <button
          disabled={binItems.length === 0}
          onClick={() => setConfirmType("all")}
          className="btn-danger flex items-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Trash2 size={12} /> Empty Bin
        </button>
      </div>

      {binItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-gray-300 gap-3">
          <Trash2 size={48} strokeWidth={1.2} />
          <p className="text-sm">The bin is empty</p>
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {["Category", "Title", "Date", "Description", "Amount", "Type", "Actions"].map((h) => (
                  <th key={h} className="text-left px-3 py-2.5 text-[10px] font-medium text-gray-400 uppercase tracking-wide">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {binItems.map((item) => (
                <BinRow
                  key={item.id}
                  item={item}
                  onRestore={() => handleRestore(item.id)}
                  onDelete={() => { setTargetId(item.id); setConfirmType("single"); }}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}

      {confirmType && (
        <ConfirmModal
          title={confirmType === "all" ? "Empty Bin" : "Delete Permanently"}
          description={
            confirmType === "all"
              ? "Permanently delete ALL transactions in the bin? This cannot be undone."
              : "Are you sure you want to permanently delete this transaction? This cannot be undone."
          }
          confirmLabel="Yes, Delete"
          onConfirm={handleDeleteConfirm}
          onCancel={() => { setConfirmType(null); setTargetId(null); }}
        />
      )}

      {toast && <Toast message={toast.msg} type={toast.type} onDone={() => setToast(null)} />}
    </>
  );
}

function BinRow({
  item,
  onRestore,
  onDelete,
}: {
  item: BinItem;
  onRestore: () => void;
  onDelete: () => void;
}) {
  // item.icon = category name string → look up Lucide component
  const Icon = CATEGORY_ICONS[item.icon] ?? CATEGORY_ICONS["Others"];

  return (
    <tr className="border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
      <td className="px-3 py-2.5 text-xs text-gray-800">
        <span className="flex items-center gap-1.5">
          <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full flex-shrink-0 ${item.iconClass}`}>
            <Icon size={15} color="#111827" />
          </span>
          {item.category}
        </span>
      </td>
      <td className="px-3 py-2.5 text-xs text-gray-800">{item.title}</td>
      <td className="px-3 py-2.5 text-xs text-gray-400">{formatDate(item.date)}</td>
      <td className="px-3 py-2.5 text-xs text-gray-400 max-w-[120px] truncate">{item.desc || "—"}</td>
      <td className={`px-3 py-2.5 text-xs font-medium ${item.type === "income" ? "text-green-600" : "text-red-600"}`}>
        {item.type === "income" ? "+" : "-"}{item.amount}$
      </td>
      <td className="px-3 py-2.5">
        <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${item.type === "income" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {item.type === "income" ? "Income" : "Expense"}
        </span>
      </td>
      <td className="px-3 py-2.5">
        <div className="flex gap-1.5">
          <button onClick={onRestore} className="btn-restore text-[10px] px-2 py-1">
            Restore
          </button>
          <button onClick={onDelete} className="btn-danger text-[10px] px-2 py-1">
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
}
