"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  CreditCard,
  ShieldCheck,
  AlertTriangle,
  LogOut
} from "lucide-react";
import "./Sidebar.css";

const navigationItems = [
  { label: "Dashboard", href: "/employee/dashboard", icon: LayoutDashboard },
  { label: "Loan Applications", href: "/employee/applications", icon: FileText },
  { label: "Credit Assessment", href: "/employee/credit-assessment", icon: CreditCard },
  { label: "Risk Analysis", href: "/employee/risk-assessment", icon: ShieldCheck },
  { label: "Fraud Detection", href: "/employee/fraud-detection", icon: AlertTriangle }
];

function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <h2>Rainbow Bank</h2>
        <p>Employee Portal</p>
      </div>

      <nav className="sidebar-navigation" aria-label="Employee navigation">
        <ul className="sidebar-nav">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`sidebar-link${isActive ? " active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <Icon size={20} strokeWidth={2} />
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Link href="/login" className="logout">
        <LogOut size={20} />
        <span>Logout</span>
      </Link>
    </aside>
  );
}

export default Sidebar;
