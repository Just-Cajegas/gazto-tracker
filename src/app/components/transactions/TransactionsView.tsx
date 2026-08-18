"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import { formatDate } from "@/lib/utils";
import { CATEGORY_ICONS } from "@/lib/constants";
import type { Transaction } from "@/types";
import ConfirmModal from "@/app/components/ui/ConfirmModal";
import EditTransactionModal from "@/app/components/modals/EditTransactionModal";
import Toast from "@/app/components/ui/Toast";

export default function TransactionsView() {
  const transactions = useAppStore((s) => s.transactions);
  const moveToBin = useAppStore((s) => s.moveToBin);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const filtered = transactions.filter((t) => {
    const matchQ = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase());
    const matchF = !filter || t.type === filter;
    return matchQ && matchF;
  });

  const selected = transactions.find((t) => t.id === selectedId) ?? null;

  const handleMoveToBin = () => {
    if (!selectedId) return;
    moveToBin(selectedId);
    setSelectedId(null);
    setShowConfirm(false);
    setToast({ msg: "Moved to bin.", type: "success" });
  };

  return (
    <div className="pb-20 md:pb-0">
      {/* Dynamic Layout Styles */}
      <style>{`
        .transactions-layout {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .tx-grid {
          display: grid;
          grid-template-columns: repeat(1, minmax(0, 1fr));
          gap: 8px;
        }
        .detail-panel {
          width: 100%;
        }
        @media (min-width: 640px) {
          .tx-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (min-width: 1024px) {
          .transactions-layout { flex-direction: row; }
          .tx-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .detail-panel { width: 192px; } /* 48 * 4px */
        }
        @media (min-width: 1280px) {
          .tx-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
        }
      `}</style>

      <h1 className="text-lg font-lg text-black-900 mb-4">Transactions</h1>

      <div className="card shadow p-4">
        {/* Filters - Now Stacks on Mobile */}
        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <div className="relative flex-1">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search for category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-xs rounded-lg border border-gray-200 bg-white text-gray-900 focus:outline-none focus:border-primary"
            />
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-lg border border-gray-200 bg-white text-gray-700 focus:outline-none focus:border-primary"
          >
            <option value="">Transaction type</option>
            <option value="expense">Expenses</option>
            <option value="income">Income</option>
          </select>
        </div>

        {/* Grid + Detail Panel Container */}
        <div className="transactions-layout">
          {/* Transaction Grid */}
          <div className="flex-1">
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-gray-400 text-sm">No transactions found</div>
            ) : (
              <div className="tx-grid">
                {filtered.map((tx) => (
                  <TxCard
                    key={tx.id}
                    tx={tx}
                    selected={selectedId === tx.id}
                    onClick={() => setSelectedId(tx.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Detail Panel */}
          <div className="detail-panel bg-white rounded-xl border border-gray-200 p-3 flex flex-col flex-shrink-0">
            {!selected ? (
              <div className="flex flex-col items-center justify-center h-full text-gray-300 text-xs gap-2 py-8">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                  <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" />
                  <rect x="9" y="3" width="6" height="4" rx="1" />
                </svg>
                Select a transaction
              </div>
            ) : (
              <DetailPanel
                tx={selected}
                onBack={() => setSelectedId(null)}
                onEdit={() => setShowEdit(true)}
                onBin={() => setShowConfirm(true)}
              />
            )}
          </div>
        </div>
      </div>

      {showConfirm && (
        <ConfirmModal
          title="Move to Bin"
          description="Are you sure you want to move this transaction to the bin?"
          confirmLabel="Yes"
          onConfirm={handleMoveToBin}
          onCancel={() => setShowConfirm(false)}
        />
      )}

      {showEdit && selected && (
        <EditTransactionModal
          transaction={selected}
          onClose={() => setShowEdit(false)}
        />
      )}

      {toast && (
        <Toast message={toast.msg} type={toast.type} onDone={() => setToast(null)} />
      )}
    </div>
  );
}

function TxCard({ tx, selected, onClick }: { tx: Transaction; selected: boolean; onClick: () => void }) {
  const Icon = CATEGORY_ICONS[tx.icon] ?? CATEGORY_ICONS["Others"];

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-xl border p-3 cursor-pointer transition-colors hover:border-primary shadow ${selected ? "border-primary border-[1.5px]" : "border-gray-200"}`}
    >
      <div className="flex items-center gap-2 mb-1.5">
        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${tx.iconClass}`}>
          <Icon size={11} color="#111827" />
        </div>
        <div>
          <div className="text-[11px] font-medium text-gray-800 leading-tight">{tx.title}</div>
          <div className="text-[10px] text-gray-400">{formatDate(tx.date)}</div>
        </div>
      </div>
      <div className={`text-xs font-medium ${tx.type === "income" ? "text-green-600" : "text-red-600"}`}>
        {tx.type === "income" ? "+" : "-"}{tx.amount}₱
      </div>
    </div>
  );
}

function DetailPanel({
  tx,
  onBack,
  onEdit,
  onBin,
}: {
  tx: Transaction;
  onBack: () => void;
  onEdit: () => void;
  onBin: () => void;
}) {
  const Icon = CATEGORY_ICONS[tx.icon] ?? CATEGORY_ICONS["Others"];

  return (
    <div className="flex flex-col h-full">
      <button onClick={onBack} className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-gray-700 mb-3 transition-colors">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back
      </button>

      <p className="text-sm font-medium text-gray-900 mb-3">Transaction Details</p>

      <span className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2 py-1 rounded-lg mb-3 self-start ${tx.type === "income" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
        <Icon size={11} color={tx.type === "income" ? "#166534" : "#991b1b"} />
        {tx.title}
      </span>

      {[
        { label: "Transaction type", value: tx.type === "income" ? "Income" : "Expense" },
        { label: "Category", value: tx.category },
        { label: "Date", value: formatDate(tx.date) },
        { label: "Amount", value: `${tx.type === "income" ? "+" : "-"}${tx.amount}₱` },
        { label: "Title", value: tx.title },
        { label: "Description", value: tx.desc || "—" },
      ].map(({ label, value }) => (
        <div key={label} className="mb-2">
          <p className="text-[10px] text-gray-400">{label}</p>
          <p className="text-[11px] text-gray-800">{value}</p>
        </div>
      ))}

      <div className="flex flex-col gap-2 mt-auto pt-3">
        <button onClick={onEdit} className="btn-secondary w-full flex items-center justify-center gap-1 text-[11px]">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          Edit
        </button>
        <button onClick={onBin} className="btn-danger w-full flex items-center justify-center gap-1 text-[11px]">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" />
          </svg>
          Move to Bin
        </button>
      </div>
    </div>
  );
}