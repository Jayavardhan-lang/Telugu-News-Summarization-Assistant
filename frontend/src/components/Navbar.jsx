import { Sun, Moon, LogOut, Menu } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../hooks/useTheme";

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[var(--bg-card)] border-b border-[var(--border)] backdrop-blur-sm">
      <div className="flex items-center gap-3">
        <button
          id="menu-toggle"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden lg:block">
          <h1 className="text-sm font-semibold text-[var(--text-primary)]">
            Telugu News Summarization Assistant
          </h1>
          <p className="text-xs text-[var(--text-muted)]">AI-powered journalism tools</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          id="theme-toggle"
          onClick={toggle}
          className="p-2 rounded-xl hover:bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all duration-200"
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <div className="flex items-center gap-2 pl-2 border-l border-[var(--border)]">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-xs font-bold">
            {user?.username?.[0]?.toUpperCase() || "A"}
          </div>
          <span className="hidden sm:block text-sm font-medium text-[var(--text-primary)]">
            {user?.username}
          </span>
          <button
            id="logout-btn"
            onClick={logout}
            className="p-2 rounded-lg hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-400 transition-all duration-200"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
