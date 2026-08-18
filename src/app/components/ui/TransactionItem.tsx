import type { Transaction } from "@/types";
import { formatDate } from "@/lib/utils";
import { CATEGORY_ICONS } from "@/lib/constants";

interface TransactionItemProps {
  transaction: Transaction;
}

export default function TransactionItem({ transaction: t }: TransactionItemProps) {
  const Icon = CATEGORY_ICONS[t.icon] ?? CATEGORY_ICONS["Others"];

  return (
    <div className="flex items-center gap-2.5 py-2 border-b border-gray-100 last:border-0">
      <div
        className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${t.iconClass}`}
      >
        <Icon size={15} color="#111827" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-xs font-medium text-gray-800 truncate">{t.title}</div>
        <div className="text-[11px] text-gray-400">{formatDate(t.date)}</div>
      </div>
      <div className={t.type === "income" ? "amt-income" : "amt-expense"}>
        {t.type === "income" ? "+" : "-"}{t.amount}₱
      </div>
    </div>
  );
}
