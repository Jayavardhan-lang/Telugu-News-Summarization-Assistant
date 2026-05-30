import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, FileText, History, Newspaper } from "lucide-react";

const links = [
  { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/article", icon: FileText, label: "New Article" },
  { to: "/history", icon: History, label: "History" },
];

export default function Sidebar({ open, onClose }) {
  const location = useLocation();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`
          fixed top-0 left-0 h-full w-64 z-30 flex flex-col
          bg-[var(--bg-card)] border-r border-[var(--border)]
          transform transition-transform duration-300 ease-in-out
          ${open ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:z-auto
        `}
      >
        <div className="flex items-center gap-3 p-6 border-b border-[var(--border)]">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center shadow-lg shadow-primary-600/30">
            <Newspaper className="w-5 h-5 text-white" />
          </div>
          <div className="leading-tight">
            <p className="text-xs font-semibold text-[var(--text-primary)]">Telugu News</p>
            <p className="text-xs text-[var(--text-muted)]">Summarization AI</p>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {links.map(({ to, icon: Icon, label }) => {
            const active = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                onClick={onClose}
                className={`sidebar-link ${active ? "sidebar-link-active" : ""}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[var(--border)]">
          <p className="text-xs text-[var(--text-muted)] text-center">
            Powered by Google Gemini
          </p>
        </div>
      </aside>
    </>
  );
}
