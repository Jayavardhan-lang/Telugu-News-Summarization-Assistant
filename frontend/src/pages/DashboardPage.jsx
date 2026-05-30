import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, CheckCircle, Tag, Clock, ChevronRight, BarChart3 } from "lucide-react";
import StatsCard from "../components/StatsCard";
import { getDashboardStats } from "../services/api";
import { useAuth } from "../context/AuthContext";

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("te-IN", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const categoryColors = {
  Politics: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Crime: "bg-red-500/10 text-red-400 border-red-500/20",
  Sports: "bg-green-500/10 text-green-400 border-green-500/20",
  Business: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  Technology: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  Entertainment: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  Health: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Education: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  "Local News": "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats()
      .then(res => setStats(res.data))
      .catch(() => setStats(null))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)]">
            Welcome back,{" "}
            <span className="gradient-text">{user?.username}</span> 👋
          </h1>
          <p className="text-[var(--text-muted)] mt-1">
            Your AI-powered Telugu newsroom dashboard
          </p>
        </div>
        <Link to="/article" id="new-article-btn" className="btn-primary">
          <FileText className="w-4 h-4" />
          New Article
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          icon={FileText}
          label="Total Articles"
          value={loading ? "..." : stats?.total_articles ?? 0}
          color="primary"
        />
        <StatsCard
          icon={CheckCircle}
          label="Summaries Generated"
          value={loading ? "..." : stats?.total_summaries ?? 0}
          color="green"
        />
        <StatsCard
          icon={Tag}
          label="Categories Used"
          value={loading ? "..." : Object.keys(stats?.categories_breakdown || {}).length}
          color="accent"
        />
        <StatsCard
          icon={BarChart3}
          label="This Session"
          value={loading ? "..." : stats?.recent_articles?.length ?? 0}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="section-title">
              <Clock className="w-4 h-4 text-primary-400" />
              Recent Articles
            </h2>
            <Link to="/history" className="text-sm text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1">
              View all <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 rounded-xl bg-[var(--bg-secondary)] shimmer" />
              ))}
            </div>
          ) : !stats?.recent_articles?.length ? (
            <div className="text-center py-12">
              <FileText className="w-10 h-10 text-[var(--text-muted)] mx-auto mb-3 opacity-40" />
              <p className="text-[var(--text-secondary)] font-medium">No articles yet</p>
              <p className="text-[var(--text-muted)] text-sm mt-1">Process your first Telugu article to get started</p>
              <Link to="/article" className="btn-primary inline-flex mt-4">Get Started</Link>
            </div>
          ) : (
            <div className="space-y-3">
              {stats.recent_articles.map(article => (
                <div key={article.id} className="flex items-start gap-3 p-4 rounded-xl border border-[var(--border)] hover:border-primary-500/30 bg-[var(--bg-secondary)] transition-all duration-200">
                  <div className="w-8 h-8 rounded-lg bg-primary-600/10 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-primary-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="telugu-text text-[var(--text-primary)] text-sm font-medium truncate">
                      {article.short_summary || "Processing..."}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      {article.category_en && (
                        <span className={`badge border text-xs ${categoryColors[article.category_en] || "bg-primary-500/10 text-primary-400 border-primary-500/20"}`}>
                          {article.category_en}
                        </span>
                      )}
                      <span className="text-xs text-[var(--text-muted)]">{article.word_count} words</span>
                      <span className="text-xs text-[var(--text-muted)]">•</span>
                      <span className="text-xs text-[var(--text-muted)]">{formatDate(article.created_at)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-6">
          <h2 className="section-title mb-5">
            <BarChart3 className="w-4 h-4 text-primary-400" />
            Categories
          </h2>
          {loading ? (
            <div className="space-y-2">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-10 rounded-lg bg-[var(--bg-secondary)] shimmer" />
              ))}
            </div>
          ) : !Object.keys(stats?.categories_breakdown || {}).length ? (
            <p className="text-[var(--text-muted)] text-sm text-center py-8">No data yet</p>
          ) : (
            <div className="space-y-3">
              {Object.entries(stats.categories_breakdown)
                .sort(([, a], [, b]) => b - a)
                .map(([cat, count]) => {
                  const total = Object.values(stats.categories_breakdown).reduce((a, b) => a + b, 0);
                  const pct = Math.round((count / total) * 100);
                  return (
                    <div key={cat}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[var(--text-secondary)] font-medium">{cat}</span>
                        <span className="text-[var(--text-muted)]">{count} ({pct}%)</span>
                      </div>
                      <div className="h-2 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary-600 to-primary-400 transition-all duration-500"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>

      <div className="card p-6 bg-gradient-to-r from-primary-600/10 to-accent-500/5 border-primary-600/20">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h3 className="text-lg font-bold text-[var(--text-primary)]">Ready to process an article?</h3>
            <p className="text-[var(--text-muted)] text-sm mt-1">
              Paste your Telugu news article and get AI-powered summaries in seconds
            </p>
          </div>
          <Link to="/article" id="cta-new-article" className="btn-primary">
            <FileText className="w-4 h-4" />
            Process Article
          </Link>
        </div>
      </div>
    </div>
  );
}
