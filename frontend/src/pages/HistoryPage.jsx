import { useEffect, useState } from "react";
import { Trash2, FileText, Search, ChevronRight, AlertCircle } from "lucide-react";
import { getHistory, deleteArticle, getArticle } from "../services/api";
import ResultsPanel from "../components/ResultsPanel";
import toast from "react-hot-toast";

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

export default function HistoryPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [selectedData, setSelectedData] = useState(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [deleting, setDeleting] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await getHistory();
      setArticles(res.data);
    } catch {
      toast.error("Failed to load history");
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = async (article) => {
    if (selected?.id === article.id) {
      setSelected(null);
      setSelectedData(null);
      return;
    }
    setSelected(article);
    setLoadingDetail(true);
    try {
      const res = await getArticle(article.id);
      const d = res.data;
      setSelectedData({
        short_summary: d.short_summary,
        detailed_summary: d.detailed_summary,
        key_points: d.key_points || [],
        highlights: d.highlights || [],
        headlines: d.headlines || [],
        social_posts: d.social_posts || {},
        tags: d.tags || {},
        category: { category_en: d.category_en, category_te: d.category_te },
        processing_time_ms: d.processing_time_ms,
      });
    } catch {
      toast.error("Failed to load article details");
    } finally {
      setLoadingDetail(false);
    }
  };

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (!window.confirm("Delete this article?")) return;
    setDeleting(id);
    try {
      await deleteArticle(id);
      setArticles(prev => prev.filter(a => a.id !== id));
      if (selected?.id === id) {
        setSelected(null);
        setSelectedData(null);
      }
      toast.success("Article deleted");
    } catch {
      toast.error("Failed to delete article");
    } finally {
      setDeleting(null);
    }
  };

  const filtered = articles.filter(a =>
    !search || a.short_summary?.toLowerCase().includes(search.toLowerCase()) ||
    a.category_en?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[var(--text-primary)]">
            Article <span className="gradient-text">History</span>
          </h1>
          <p className="text-[var(--text-muted)] mt-1">
            {articles.length} articles processed
          </p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
          <input
            id="history-search"
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="input-field pl-10 w-64"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-2 space-y-3">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-24 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] shimmer" />
            ))
          ) : !filtered.length ? (
            <div className="card p-12 text-center">
              <AlertCircle className="w-10 h-10 text-[var(--text-muted)] mx-auto mb-3 opacity-40" />
              <p className="text-[var(--text-secondary)] font-medium">No articles found</p>
              <p className="text-[var(--text-muted)] text-sm mt-1">
                {search ? "Try a different search term" : "Process your first article to see it here"}
              </p>
            </div>
          ) : (
            filtered.map(article => (
              <div
                key={article.id}
                id={`article-item-${article.id}`}
                onClick={() => handleSelect(article)}
                className={`card-hover p-4 cursor-pointer ${selected?.id === article.id ? "border-primary-500/50 bg-primary-600/5" : ""}`}
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary-600/10 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-primary-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="telugu-text text-[var(--text-primary)] text-sm font-medium line-clamp-2 leading-relaxed">
                      {article.short_summary || "Processing..."}
                    </p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                      {article.category_en && (
                        <span className={`badge border text-xs ${categoryColors[article.category_en] || "bg-primary-500/10 text-primary-400 border-primary-500/20"}`}>
                          {article.category_en}
                        </span>
                      )}
                      <span className="text-xs text-[var(--text-muted)]">{article.word_count}w</span>
                      <span className="text-xs text-[var(--text-muted)]">{formatDate(article.created_at)}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      id={`delete-${article.id}`}
                      onClick={(e) => handleDelete(e, article.id)}
                      disabled={deleting === article.id}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-[var(--text-muted)] hover:text-red-400 transition-all"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <ChevronRight className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${selected?.id === article.id ? "rotate-90 text-primary-400" : ""}`} />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="xl:col-span-3">
          {loadingDetail ? (
            <div className="card p-8 flex items-center justify-center min-h-[400px]">
              <div className="flex flex-col items-center gap-4">
                <div className="w-10 h-10 rounded-full border-4 border-primary-600 border-t-transparent animate-spin" />
                <p className="text-[var(--text-muted)] text-sm">Loading article details...</p>
              </div>
            </div>
          ) : selectedData ? (
            <ResultsPanel data={selectedData} />
          ) : (
            <div className="card p-12 min-h-[400px] flex flex-col items-center justify-center text-center border-dashed">
              <FileText className="w-12 h-12 text-[var(--text-muted)] mb-4 opacity-30" />
              <p className="text-[var(--text-secondary)] font-medium">Select an article</p>
              <p className="text-[var(--text-muted)] text-sm mt-1">
                Click any article on the left to view its full AI analysis
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
