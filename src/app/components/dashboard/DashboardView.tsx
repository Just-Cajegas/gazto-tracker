"use client";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { formatCurrency } from "@/lib/utils";
import { CATEGORY_ICONS, CATEGORY_COLORS } from "@/lib/constants";
import TransactionItem from "@/app/components/ui/TransactionItem";
import NewTransactionModal from "@/app/components/modals/NewTransactionModal";
import NewBudgetModal from "@/app/components/modals/NewBudgetModal";

function getProgressColor(pct: number) {
  if (pct < 50) return "#16a34a";
  if (pct < 80) return "#d97706";
  return "#dc2626";
}

const CARD: React.CSSProperties = {
  background: "#fff",
  borderRadius: "16px",
  border: "1px solid #e5e7eb",
  padding: "20px",
  boxShadow: "0 1px 6px rgba(0,0,0,0.05)",
};

export default function DashboardView() {
  const transactions = useAppStore((s) => s.transactions);
  const budgets = useAppStore((s) => s.budgets);
  const upsertBudget = useAppStore((s) => s.upsertBudget);
  const totalIncome = useAppStore((s) => s.totalIncome);
  const totalExpenses = useAppStore((s) => s.totalExpenses);
  const balance = useAppStore((s) => s.balance);
  const netBalance = useAppStore((s) => s.netBalance);

  const [showTxModal, setShowTxModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [drafts, setDrafts] = useState<{ category: string; limit: number }[]>([]);
  const [newlyAdded, setNewlyAdded] = useState<string[]>([]);
  const [savedState, setSavedState] = useState<string[]>([]);

  const recent = [...transactions].reverse().slice(0, 5);

  const handleDraftReady = (category: string, limit: number) => {
    setDrafts((prev) => {
      const exists = prev.find((d) => d.category === category);
      if (exists) return prev.map((d) => d.category === category ? { category, limit } : d);
      return [...prev, { category, limit }];
    });
  };

  const handleSaveDraft = (category: string, limit: number) => {
    upsertBudget({ category, limit });
    setDrafts((prev) => prev.filter((d) => d.category !== category));
    setNewlyAdded((prev) => prev.includes(category) ? prev : [...prev, category]);
    setSavedState((prev) => prev.includes(category) ? prev : [...prev, category]);
  };

  const handleRemoveDraft = (category: string) => {
    setDrafts((prev) => prev.filter((d) => d.category !== category));
  };

  const handleRemoveSaved = (category: string) => {
    setNewlyAdded((prev) => prev.filter((c) => c !== category));
    setSavedState((prev) => prev.filter((c) => c !== category));
    useAppStore.setState((s) => ({
      budgets: s.budgets.filter((b) => b.category !== category),
    }));
  };

  return (
    <div className="pb-20 md:pb-0">
      <style>{`
        .responsive-grid {
          display: grid;
          gap: 12px;
          align-items: start;
          grid-template-columns: 1fr;
        }
        @media (min-width: 768px) {
          .responsive-grid {
            grid-template-columns: 1fr 1fr 1fr;
            grid-template-rows: auto auto;
          }
          .col-3-desktop {
            grid-column: 3;
            grid-row: 1 / 3;
          }
        }
      `}</style>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "16px" }}>
        <h1 style={{ fontSize: "20px", fontWeight: 700, color: "#111827" }}>DashBoard</h1>
        <button
          onClick={() => setShowTxModal(true)}
          style={{
            background: "#4f46e5", color: "#fff", fontSize: "12px", fontWeight: 600,
            padding: "8px 18px", borderRadius: "10px", border: "none", cursor: "pointer",
            display: "inline-flex", alignItems: "center", gap: "5px",
            boxShadow: "0 2px 8px rgba(79,70,229,0.3)",
          }}
        >
          + New transaction
        </button>
      </div>

      <div className="responsive-grid">
        <div style={{
          background: "#1e1e1e", borderRadius: "16px", border: "1px solid #333",
          padding: "20px", minHeight: "140px", display: "flex", flexDirection: "column",
          justifyContent: "space-between", boxShadow: "0 1px 6px rgba(0,0,0,0.15)",
        }}>
          <div>
            <p style={{ fontSize: "15px", fontWeight: 700, color: "#a0a0c0" }}>Balance:</p>
          </div>
          <p style={{ fontSize: "30px", fontWeight: 700, color: "#ffffff", textAlign: "center" }}>
            {formatCurrency(balance())} ₱
          </p>
        </div>

        <div style={{ ...CARD, minHeight: "140px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <p style={{ fontSize: "15px", fontWeight: 700, color: "#111827" }}>Income</p>
            <p style={{ fontSize: "11px", color: "#9ca3af" }}>Total Income:</p>
          </div>
          <p style={{ fontSize: "30px", fontWeight: 700, color: "#111827", textAlign: "center" }}>
            {formatCurrency(totalIncome())} ₱
          </p>
        </div>

        <div className="col-3-desktop" style={{ ...CARD, padding: "16px", alignSelf: "start" }}>
          <p style={{ fontSize: "14px", fontWeight: 700, color: "#111827", marginBottom: "10px" }}>
            Budget Management
          </p>
          <button
            onClick={() => setShowBudgetModal(true)}
            style={{
              background: "#1e2235", color: "#fff", fontSize: "11px", fontWeight: 500,
              padding: "6px 14px", borderRadius: "20px", border: "none", cursor: "pointer",
              display: "inline-flex", alignItems: "center", gap: "4px", marginBottom: "10px",
            }}
          >
            + Set budget
          </button>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "420px", overflowY: "auto" }}>

            {drafts.map((d) => {
              const spent = transactions.filter((t) => t.category === d.category && t.type === "expense").reduce((s, t) => s + t.amount, 0);
              const pct = Math.min(100, Math.round((spent / d.limit) * 100));
              const barColor = getProgressColor(pct);
              const Icon = CATEGORY_ICONS[d.category] ?? CATEGORY_ICONS["Others"];
              const bgClass = CATEGORY_COLORS[d.category] ?? "bg-blue-100";
              return (
                <div key={d.category} style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "12px", padding: "10px 12px", position: "relative" }}>
                  <button onClick={() => handleRemoveDraft(d.category)} style={{ position: "absolute", top: "8px", right: "8px", background: "none", border: "none", cursor: "pointer", color: "#9ca3af" }}>✕</button>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "4px", marginBottom: "8px", paddingRight: "20px" }}>
                    {[{ label: "Amount", value: `${spent} ₱` }, { label: "Budget limit", value: String(d.limit) }, { label: "Category", value: d.category }].map(({ label, value }) => (
                      <div key={label} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "5px 4px", textAlign: "center" }}>
                        <p style={{ fontSize: "9px", color: "#9ca3af", marginBottom: "2px" }}>{label}</p>
                        <p style={{ fontSize: "10px", fontWeight: 600, color: "#111827", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><span className={`inline-flex items-center justify-center w-4 h-4 rounded-full ${bgClass}`}><Icon size={9} color="#111827" /></span><span style={{ fontSize: "10px", color: "#374151" }}>{d.category}</span></span>
                    <span style={{ fontSize: "10px", fontWeight: 600, color: barColor }}>{pct}%</span>
                  </div>
                  <div style={{ width: "100%", height: "5px", background: "#e5e7eb", borderRadius: "4px", overflow: "hidden", marginBottom: "8px" }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: barColor, borderRadius: "4px", transition: "width 0.4s ease" }} />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <button onClick={() => handleSaveDraft(d.category, d.limit)} style={{ background: "#4f46e5", color: "#fff", fontSize: "10px", fontWeight: 600, padding: "4px 12px", borderRadius: "6px", border: "none", cursor: "pointer" }}>Save Details</button>
                    <button disabled style={{ background: "#e5e7eb", color: "#9ca3af", fontSize: "9px", fontWeight: 500, padding: "4px 10px", borderRadius: "20px", border: "none", cursor: "not-allowed" }}>+ Expenses</button>
                  </div>
                </div>
              );
            })}
            {/* SAVED CARDS */}
            {budgets.map((b) => {
              const spent = transactions.filter((t) => t.category === b.category && t.type === "expense").reduce((s, t) => s + t.amount, 0);
              const pct = Math.min(100, Math.round((spent / b.limit) * 100));
              const barColor = getProgressColor(pct);
              const Icon = CATEGORY_ICONS[b.category] ?? CATEGORY_ICONS["Others"];
              const bgClass = CATEGORY_COLORS[b.category] ?? "bg-blue-100";
              const isNew = newlyAdded.includes(b.category);
              const isSuccess = savedState.includes(b.category);
              return (
                <div key={b.category} style={{ background: isNew ? "#f0fdf4" : "#f9fafb", border: "1px solid #e5e7eb", borderRadius: "12px", padding: "10px 12px", position: "relative" }}>
                  <button onClick={() => handleRemoveSaved(b.category)} style={{ position: "absolute", top: "8px", right: "8px", background: "none", border: "none", cursor: "pointer", color: "#9ca3af" }}>✕</button>
                  <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "4px", height: "12px" }}>{isNew && <span style={{ fontSize: "10px", fontWeight: 600, color: "#16a34a" }}>New added</span>}</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "4px", marginBottom: "8px", paddingRight: "20px" }}>
                    {[{ label: "Amount", value: `${spent} ₱` }, { label: "Budget limit", value: String(b.limit) }, { label: "Category", value: b.category }].map(({ label, value }) => (
                      <div key={label} style={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: "8px", padding: "5px 4px", textAlign: "center" }}>
                        <p style={{ fontSize: "9px", color: "#9ca3af", marginBottom: "2px" }}>{label}</p>
                        <p style={{ fontSize: "10px", fontWeight: 600, color: "#111827", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{value}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><span className={`inline-flex items-center justify-center w-4 h-4 rounded-full ${bgClass}`}><Icon size={9} color="#111827" /></span><span style={{ fontSize: "10px", color: "#374151" }}>{b.category}</span></span>
                    <span style={{ fontSize: "10px", fontWeight: 600, color: barColor }}>{pct}%</span>
                  </div>
                  <div style={{ width: "100%", height: "5px", background: "#e5e7eb", borderRadius: "4px", overflow: "hidden", marginBottom: "8px" }}>
                    <div style={{ width: `${pct}%`, height: "100%", background: barColor, borderRadius: "4px", transition: "width 0.4s ease" }} />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "#16a34a", fontWeight: 600 }}><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>{isSuccess ? "Details Saved!" : "Saved"}</span>
                    <button onClick={() => setShowTxModal(true)} style={{ background: "#1e2235", color: "#fff", fontSize: "9px", fontWeight: 500, padding: "4px 10px", borderRadius: "20px", border: "none", cursor: "pointer" }}>+ Expenses</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ ...CARD, padding: "16px" }}>
          <h2 style={{ fontSize: "14px", fontWeight: 700, color: "#111827", marginBottom: "10px" }}>Recent Transaction</h2>
          <div style={{ maxHeight: "220px", overflowY: "auto" }}>
            {recent.length === 0 ? <p style={{ fontSize: "12px", color: "#9ca3af", textAlign: "center", padding: "16px 0" }}>No transactions yet</p> : recent.map((tx) => <TransactionItem key={tx.id} transaction={tx} />)}
          </div>
        </div>

        <div style={{ ...CARD, minHeight: "140px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div>
            <p style={{ fontSize: "15px", fontWeight: 700, color: "#111827" }}>Expenses</p>
            <p style={{ fontSize: "11px", color: "#9ca3af" }}>Total Expenses:</p>
          </div>
          <p style={{ fontSize: "30px", fontWeight: 700, color: "#111827", textAlign: "center" }}>
            {formatCurrency(totalExpenses())} ₱
          </p>
        </div>
      </div>

      {showTxModal && <NewTransactionModal onClose={() => setShowTxModal(false)} />}
      {showBudgetModal && <NewBudgetModal onClose={() => setShowBudgetModal(false)} onDraftReady={handleDraftReady} />}
    </div>
  );
}