"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, FileText, DollarSign,
  CreditCard, Trash2, Settings, BarChart2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/transactions", icon: FileText, label: "Transactions" },
  { href: "/expenses", icon: DollarSign, label: "Expenses" },
  { href: "/accounts", icon: CreditCard, label: "Accounts" },
  { href: "/reports", icon: BarChart2, label: "Reports" },
];

const NAV_BOTTOM = [
  { href: "/bin", icon: Trash2, label: "Bin", danger: true },
  { href: "/settings", icon: Settings, label: "Settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <>
      <aside className="hidden md:flex p-3 pt-3 flex-shrink-0 self-start sticky top-0">
        <div className="w-14 bg-white rounded-2xl shadow-lg flex flex-col items-center py-4 gap-2"
          style={{ height: "calc(100vh - 64px - 24px)" }}
        >
          {NAV.map(({ href, icon: Icon, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                title={label}
                className={cn(
                  "w-10 h-10 flex items-center justify-center rounded-lg transition-colors",
                  active
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                )}
              >
                <Icon size={15} />
              </Link>
            );
          })}

          <div className="flex flex-col gap-2 mt-auto">
            {NAV_BOTTOM.map(({ href, icon: Icon, label, danger }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  title={label}
                  className={cn(
                    "w-10 h-10 flex items-center justify-center rounded-lg transition-colors",
                    active && danger ? "bg-red-50 text-red-500" :
                    active ? "bg-indigo-50 text-indigo-600" :
                    "text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                  )}
                >
                  <Icon size={15} />
                </Link>
              );
            })}
          </div>
        </div>
      </aside>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-1 flex justify-around items-center z-50">
        {[...NAV, ...NAV_BOTTOM].map(({ href, icon: Icon, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center gap-1 p-2 rounded-lg transition-colors",
                active ? "text-indigo-600" : "text-gray-400"
              )}
            >
              <Icon size={18} />
              <span className="text-[9px] font-medium">{label}</span>
            </Link>
          );
        })}
      </nav>
    </>
  );
}