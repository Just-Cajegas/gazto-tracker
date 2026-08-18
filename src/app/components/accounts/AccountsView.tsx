"use client";
import { useState } from "react";
import { useAppStore } from "@/store/useAppStore";
import { formatCurrency } from "@/lib/utils";
import type { Account } from "@/types";
import TransactionItem from "@/app/components/ui/TransactionItem";
import AddAccountModal from "@/app/components/modals/AddAccountModal";

function ConfirmDialog({
  title,
  message,
  confirmLabel,
  confirmColor = "#dc2626",
  onConfirm,
  onCancel,
}: {
  title: string;
  message: string;
  confirmLabel: string;
  confirmColor?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 60 }}>
      <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", width: "320px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
        <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#111827", marginBottom: "10px" }}>{title}</h3>
        <p style={{ fontSize: "12px", color: "#6b7280", lineHeight: 1.6, marginBottom: "20px" }}>{message}</p>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={onConfirm}
            style={{ flex: 1, padding: "9px", borderRadius: "8px", background: confirmColor, color: "#fff", border: "none", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}
          >
            {confirmLabel}
          </button>
          <button
            onClick={onCancel}
            style={{ flex: 1, padding: "9px", borderRadius: "8px", background: "#f3f4f6", color: "#374151", border: "1px solid #e5e7eb", fontSize: "12px", fontWeight: 500, cursor: "pointer" }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

function AccountDetailPanel({
  account,
  onClose,
  onArchive,
  onEdit,
}: {
  account: Account;
  onClose: () => void;
  onArchive: () => void;
  onEdit: () => void;
}) {
  const isCreditCard = account.type === "Credit Card";
  const groupBg: Record<string, string> = { savings: "bg-blue-100", charges: "bg-green-100", credit: "bg-pink-100" };
  const bgClass = groupBg[account.group] ?? "bg-blue-100";

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.35)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50 }}>
      <div style={{ background: "#fff", borderRadius: "20px", padding: "24px", width: "320px", boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}>
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
          <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#111827" }}>Account Details</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", fontSize: "18px", lineHeight: 1 }}>✕</button>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0 ${bgClass}`}>
            🏦
          </div>
          <div>
            <p style={{ fontSize: "14px", fontWeight: 700, color: "#111827" }}>{account.name}</p>
            <span style={{
              fontSize: "10px", fontWeight: 500, padding: "2px 8px", borderRadius: "20px",
              background: isCreditCard ? "#fce7f3" : "#dbeafe",
              color: isCreditCard ? "#9d174d" : "#1d4ed8",
            }}>
              {account.type}
            </span>
          </div>
        </div>

        {[
          { label: "Account Name", value: account.name },
          { label: "Account Type", value: account.type },
          {
            label: "Balance",
            value: isCreditCard
              ? `-₱${account.balance.toLocaleString()}.00 (liability)`
              : `₱${account.balance.toLocaleString()}.00`,
          },
        ].map(({ label, value }) => (
          <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 0", borderBottom: "0.5px solid #f3f4f6" }}>
            <span style={{ fontSize: "12px", color: "#6b7280" }}>{label}</span>
            <span style={{ fontSize: "12px", fontWeight: 600, color: "#111827" }}>{value}</span>
          </div>
        ))}

        <div style={{ display: "flex", gap: "8px", marginTop: "20px" }}>
          <button
            onClick={onEdit}
            style={{ flex: 1, padding: "9px", borderRadius: "8px", background: "#4f46e5", color: "#fff", border: "none", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}
          >
            Edit
          </button>
          <button
            onClick={onArchive}
            style={{ flex: 1, padding: "9px", borderRadius: "8px", background: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}
          >
            Archive
          </button>
        </div>
      </div>
    </div>
  );
}

// edit account modal
function EditAccountModal({ account, onClose }: { account: Account; onClose: () => void }) {
  const updateAccount = useAppStore((s) => s.updateAccount);
  const [name, setName] = useState(account.name);
  const [balance, setBalance] = useState(String(account.balance));
  const [type, setType] = useState(account.type);

  const handleSave = () => {
    const group = type === "Credit Card" ? "credit" : type === "Savings" ? "savings" : "charges";
    updateAccount(account.id, { name, balance: parseFloat(balance) || 0, type, group });
    onClose();
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 60 }}>
      <div style={{ background: "#fff", borderRadius: "16px", padding: "24px", width: "300px", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#111827" }}>Edit Account</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", fontSize: "18px" }}>✕</button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <label className="form-label">Account Name</label>
            <input className="form-input" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label className="form-label">Account Type</label>
            <select className="form-input" value={type} onChange={(e) => setType(e.target.value as Account["type"])}>
              <option>Savings</option>
              <option>Checking</option>
              <option>Credit Card</option>
              <option>Cash</option>
            </select>
          </div>
          <div>
            <label className="form-label">Balance</label>
            <input className="form-input" type="number" value={balance} onChange={(e) => setBalance(e.target.value)} />
          </div>
          <div style={{ display: "flex", gap: "8px", marginTop: "4px" }}>
            <button onClick={handleSave} className="btn-primary" style={{ flex: 1, justifyContent: "center", padding: "9px" }}>Save Changes</button>
            <button onClick={onClose} className="btn-secondary" style={{ flex: 1, justifyContent: "center", padding: "9px" }}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// single account card
function AccountCard({
  account,
  bgClass,
  onClick,
}: {
  account: Account;
  bgClass: string;
  onClick: () => void;
}) {
  const isCreditCard = account.type === "Credit Card";
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 p-3 flex items-center gap-3 mb-2 hover:border-primary transition-colors cursor-pointer shadow"
    >
      <div className={`w-9 h-9 rounded-full flex items-center justify-center text-base flex-shrink-0 ${bgClass}`}>
        🏦
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-medium text-gray-800 truncate">{account.name}</span>
          <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded-full ${isCreditCard ? "bg-pink-100 text-pink-700" : "bg-blue-100 text-blue-700"}`}>
            {account.type}
          </span>
        </div>
        <p className="text-[11px] text-gray-400">Bank account</p>
      </div>
      <p className={`text-xs font-medium flex-shrink-0 ${isCreditCard ? "text-red-600" : "text-gray-900"}`}>
        {isCreditCard ? "-" : ""}₱{account.balance.toLocaleString()}.00
      </p>
    </div>
  );
}

// main view 
export default function AccountsView() {
  const accounts = useAppStore((s) => s.accounts);
  const netBalance = useAppStore((s) => s.netBalance);
  const archiveAccount = useAppStore((s) => s.archiveAccount);
  const restoreAccount = useAppStore((s) => s.restoreAccount);
  const transactions = useAppStore((s) => s.transactions);
  const totalIncome = useAppStore((s) => s.totalIncome);

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const [showArchiveConfirm, setShowArchiveConfirm] = useState(false);
  const [showRestoreConfirm, setShowRestoreConfirm] = useState<Account | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);

  const activeAccounts = accounts.filter((a) => !a.archived);
  const archivedAccounts = accounts.filter((a) => a.archived);

  const recentIncome = transactions.filter((t) => t.type === "income").slice(-3).reverse();

  const groupBg: Record<string, string> = {
    savings: "bg-blue-100",
    charges: "bg-green-100",
    credit: "bg-pink-100",
  };

  const byGroup = (group: Account["group"]) =>
    activeAccounts.filter((a) => a.group === group);

  const handleArchiveConfirm = () => {
    if (!selectedAccount) return;
    archiveAccount(selectedAccount.id);
    setShowArchiveConfirm(false);
    setSelectedAccount(null);
  };

  const handleRestoreConfirm = () => {
    if (!showRestoreConfirm) return;
    restoreAccount(showRestoreConfirm.id);
    setShowRestoreConfirm(null);
  };

  return (
    <>
      <div className="flex items-start justify-between mb-5">
        <div>
          <p className="text-xs text-gray-400 mb-1">Net Balance</p>
          {/* Uses netBalance() which subtracts credit cards */}
          <p className="text-3xl font-medium text-gray-900">₱{formatCurrency(netBalance())}.00</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn-primary flex items-center gap-1">
          <span>+</span> Add Account
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 items-start">

        <div>
          {(["savings", "charges", "credit"] as Account["group"][]).map((group) => {
            const list = byGroup(group);
            if (list.length === 0) return null;
            return (
              <div key={group} className="mb-5">
                <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest mb-2">
                  {group === "savings" ? "Savings" : group === "charges" ? "Charges" : "Credit Cards"}
                </p>
                {list.map((acc) => (
                  <AccountCard
                    key={acc.id}
                    account={acc}
                    bgClass={groupBg[group]}
                    onClick={() => setSelectedAccount(acc)}
                  />
                ))}
              </div>
            );
          })}

          {archivedAccounts.length > 0 && (
            <div className="mt-6">
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                <p className="text-[10px] font-medium text-gray-400 uppercase tracking-widest">
                  Archived Accounts
                </p>
                <span style={{ fontSize: "10px", background: "#f3f4f6", color: "#6b7280", padding: "1px 7px", borderRadius: "20px", fontWeight: 500 }}>
                  {archivedAccounts.length}
                </span>
              </div>
              {archivedAccounts.map((acc) => {
                const isCreditCard = acc.type === "Credit Card";
                return (
                  <div
                    key={acc.id}
                    style={{
                      background: "#f9fafb",
                      borderRadius: "12px",
                      border: "1px dashed #d1d5db",
                      padding: "10px 12px",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginBottom: "8px",
                      opacity: 0.8,
                    }}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${groupBg[acc.group] ?? "bg-blue-100"}`}>
                      🏦
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ fontSize: "12px", fontWeight: 500, color: "#6b7280" }}>{acc.name}</span>
                        <span style={{ fontSize: "9px", background: "#e5e7eb", color: "#6b7280", padding: "1px 6px", borderRadius: "20px" }}>
                          {acc.type}
                        </span>
                        <span style={{ fontSize: "9px", background: "#fef9c3", color: "#92400e", padding: "1px 6px", borderRadius: "20px" }}>
                          Archived
                        </span>
                      </div>
                      <p style={{ fontSize: "10px", color: "#9ca3af" }}>₱{acc.balance.toLocaleString()}.00</p>
                    </div>
                    <button
                      onClick={() => setShowRestoreConfirm(acc)}
                      style={{
                        background: "#dcfce7", color: "#166534", border: "1px solid #86efac",
                        fontSize: "10px", fontWeight: 600, padding: "4px 10px",
                        borderRadius: "8px", cursor: "pointer", flexShrink: 0,
                      }}
                    >
                      Restore
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="card">
          <p className="text-xs text-gray-400 mb-1">Total Income:</p>
          <p className="text-xl font-medium text-gray-900 mb-4">{formatCurrency(totalIncome())} ₱</p>
          <h2 className="text-xs font-medium text-gray-800 mb-3">Recent Transactions</h2>
          {recentIncome.length === 0 ? (
            <p className="text-xs text-gray-400">No income transactions yet</p>
          ) : (
            recentIncome.map((tx) => <TransactionItem key={tx.id} transaction={tx} />)
          )}
        </div>
      </div>

      {showAddModal && <AddAccountModal onClose={() => setShowAddModal(false)} />}

      {selectedAccount && !showArchiveConfirm && !showEditModal && (
        <AccountDetailPanel
          account={selectedAccount}
          onClose={() => setSelectedAccount(null)}
          onArchive={() => setShowArchiveConfirm(true)}
          onEdit={() => setShowEditModal(true)}
        />
      )}

      {showEditModal && selectedAccount && (
        <EditAccountModal
          account={selectedAccount}
          onClose={() => { setShowEditModal(false); setSelectedAccount(null); }}
        />
      )}

      {showArchiveConfirm && selectedAccount && (
        <ConfirmDialog
          title="Archive this account?"
          message="This account will be hidden from your active list. All transactions will remain, but the account will no longer appear in active balances."
          confirmLabel="Confirm Archive"
          confirmColor="#d97706"
          onConfirm={handleArchiveConfirm}
          onCancel={() => { setShowArchiveConfirm(false); setSelectedAccount(null); }}
        />
      )}

      {showRestoreConfirm && (
        <ConfirmDialog
          title="Restore this account?"
          message={`"${showRestoreConfirm.name}" will be moved back to your active accounts and included in your balance.`}
          confirmLabel="Restore Account"
          confirmColor="#16a34a"
          onConfirm={handleRestoreConfirm}
          onCancel={() => setShowRestoreConfirm(null)}
        />
      )}
    </>
  );
}
