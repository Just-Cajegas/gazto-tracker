"use client";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { formatCurrency, getProgressColor, getProgressTextColor } from "@/lib/utils";
import { CATEGORY_ICONS, CATEGORY_COLORS } from "@/lib/constants";
import TransactionItem from "@/app/components/ui/TransactionItem";
import NewBudgetModal from "@/app/components/modals/NewBudgetModal";

export default function ExpensesView() {
  const transactions = useAppStore((s) => s.transactions);
  const budgets = useAppStore((s) => s.budgets);
  const totalExpenses = useAppStore((s) => s.totalExpenses);
  const upsertBudget = useAppStore((s) => s.upsertBudget);
  const [showBudgetModal, setShowBudgetModal] = useState(false);

  const recentExpenses = transactions
    .filter((t) => t.type === "expense")
    .slice(-3)
    .reverse();

  const catMap: Record<string, number> = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      catMap[t.category] = (catMap[t.category] ?? 0) + t.amount;
    }
  });
  
  const topCats = Object.entries(catMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="pb-8">
      <h1 className="text-lg font-medium text-gray-900 mb-4">Expenses</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 items-start">
        <div className="flex flex-col gap-3">
          <div className="card shadow">
            <p className="text-xs text-gray-400 mb-1">Total Expenses:</p>
            <p className="text-2xl font-medium text-gray-900">{formatCurrency(totalExpenses())} ₱</p>
          </div>
          <div className="card shadow">
            <h2 className="text-xs font-medium text-gray-800 mb-3">Recent Transactions</h2>
            {recentExpenses.length === 0 ? (
              <p className="text-xs text-gray-400 py-2">No expenses yet</p>
            ) : (
              recentExpenses.map((tx) => <TransactionItem key={tx.id} transaction={tx} />)
            )}
            <button className="btn-secondary mt-3 text-[11px] flex items-center gap-1">
              <span>+</span> Note
            </button>
          </div>
        </div>

        <div className="card shadow">
          <h2 className="text-xs font-medium text-gray-800 mb-3">Top Category Expenses</h2>
          {topCats.length === 0 ? (
            <p className="text-xs text-gray-400">No data yet</p>
          ) : (
            topCats.map(([cat, val], i) => {
              const Icon = CATEGORY_ICONS[cat] ?? CATEGORY_ICONS["Others"];
              const bgClass = CATEGORY_COLORS[cat] ?? "bg-blue-100";
              return (
                <div key={cat} className="flex items-center gap-2 py-1.5 border-b border-gray-100 last:border-0">
                  <span className="text-[11px] text-gray-400 w-3">{i + 1}</span>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${bgClass}`}>
                    <Icon size={15} color="#111827" />
                  </div>
                  <span className="text-[11px] text-gray-800 flex-1 truncate">{cat}</span>
                  <span className="text-[11px] font-medium text-gray-800">{formatCurrency(val)} ₱</span>
                </div>
              );
            })
          )}
        </div>

        <div className="card shadow md:col-span-2 lg:col-span-1">
          <h2 className="text-xs font-medium text-gray-800 mb-3">Budget Management</h2>
          {budgets.length === 0 ? (
            <p className="text-xs text-gray-400 mb-3">No budgets set yet</p>
          ) : (
            budgets.map((b) => {
              const spent = transactions
                .filter((t) => t.category === b.category && t.type === "expense")
                .reduce((s, t) => s + t.amount, 0);
              const pct = Math.min(100, Math.round((spent / b.limit) * 100));
              return (
                <div key={b.category} className="mb-4 last:mb-0">
                  <div className="flex justify-between mb-1">
                    <span className="text-[11px] font-medium text-gray-800">{b.category}</span>
                  </div>
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] text-gray-400">Limit: {formatCurrency(b.limit)} ₱</span>
                    <span className="text-[10px] text-gray-400">Spent: {formatCurrency(spent)} ₱</span>
                  </div>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-[10px] text-gray-400">Progress</span>
                    <span className={`text-[10px] font-medium ${getProgressTextColor(pct)}`}>{pct}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${getProgressColor(pct)}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })
          )}
          <button
            onClick={() => setShowBudgetModal(true)}
            className="btn-success w-full mt-3 flex items-center justify-center gap-1 text-[11px]"
          >
            <span>+</span> Set Budget
          </button>
        </div>
      </div>

      {showBudgetModal && (
        <NewBudgetModal
          onClose={() => setShowBudgetModal(false)}
          onDraftReady={(category, limit) => {
            upsertBudget({ category, limit });
          }}
        />
      )}
    </div>
  );
}