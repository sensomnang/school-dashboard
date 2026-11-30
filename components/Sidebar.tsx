"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { label: "Dashboard", href: "/", icon: "bi-grid-1x2" },
  { label: "Inbox", href: "/inbox", icon: "bi-envelope" },
  { label: "Calendar", href: "/calendar", icon: "bi-calendar3" },
  { label: "Teachers", href: "/teachers", icon: "bi-person-video3" },
  { label: "Students", href: "/students", icon: "bi-mortarboard" },
  { label: "Attendance", href: "/attendance", icon: "bi-person-check" },
  { label: "Finance", href: "/finance", icon: "bi-currency-dollar" },
  { label: "Notice Board", href: "/notice-board", icon: "bi-card-text" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <i className="bi bi-layers-fill me-2" style={{ color: "#f58ae8" }}></i>
        Schola
      </div>

      <nav>
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`sidebar-link ${pathname === item.href ? "active" : ""}`}
          >
            <i className={`bi ${item.icon}`}></i>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}