import { useState } from "react";
import { Sparkles, Trash2, Save, AlertCircle, Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import { generateSummary } from "../services/api";
import ResultsPanel from "../components/ResultsPanel";
import LoadingSpinner from "../components/LoadingSpinner";

const SAMPLE_ARTICLE = `హైదరాబాద్: తెలంగాణ ప్రభుత్వం రాష్ట్రంలో కొత్త ఐటీ పాలసీని ప్రకటించింది. ఈ పాలసీ ద్వారా రాష్ట్రంలో లక్ష కొత్త ఉద్యోగాలు సృష్టించాలని లక్ష్యంగా పెట్టుకున్నారు. ముఖ్యమంత్రి రేవంత్ రెడ్డి శుక్రవారం ఈ పాలసీని విడుదల చేశారు. ఈ పాలసీ కింద స్టార్టప్‌లకు ప్రత్యేక ప్రోత్సాహకాలు, పన్ను మినహాయింపులు ఇవ్వనున్నారు. హైదరాబాద్‌లో నూతన ఐటీ హబ్‌ నిర్మించాలని కూడా నిర్ణయించారు.`;

export default function ArticlePage() {
  const [article, setArticle] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [charCount, setCharCount] = useState(0);

  const handleChange = (e) => {
    setArticle(e.target.value);
    setCharCount(e.target.value.length);
    if (error) setError(null);
  };

  const handleGenerate = async () => {
    if (!article.trim()) {
      toast.error("Please paste a Telugu article first");
      return;
    }
    if (article.trim().length < 50) {
      toast.error("Article is too short. Please paste a complete news article.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await generateSummary(article);
      setResult(res.data);
      toast.success("Analysis complete!");
    } catch (err) {
      const msg = err.response?.data?.detail || "Failed to generate summary. Please try again.";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setArticle("");
    setCharCount(0);
    setResult(null);
    setError(null);
  };

  const handleSample = () => {
    setArticle(SAMPLE_ARTICLE);
    setCharCount(SAMPLE_ARTICLE.length);
    setError(null);
  };

  const wordCount = article.trim() ? article.trim().split(/\s+/).length : 0;

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text-primary)]">
          Article <span className="gradient-text">Processor</span>
        </h1>
        <p className="text-[var(--text-muted)] mt-1">
          Paste your Telugu news article below and generate AI-powered content instantly
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="section-title">Telugu Article Input</h2>
              <button
                id="sample-btn"
                onClick={handleSample}
                className="text-xs text-primary-400 hover:text-primary-300 transition-colors border border-primary-600/30 px-2.5 py-1 rounded-lg hover:bg-primary-600/10"
              >
                Try sample
              </button>
            </div>

            <textarea
              id="article-input"
              value={article}
              onChange={handleChange}
              className="input-field resize-none min-h-[360px] leading-relaxed"
              placeholder="తెలుగు వార్తా వ్యాసాన్ని ఇక్కడ పేస్ట్ చేయండి..."
              dir="ltr"
              lang="te"
            />

            <div className="flex items-center justify-between mt-2 text-xs text-[var(--text-muted)]">
              <span>{wordCount} words • {charCount} characters</span>
              {charCount > 0 && charCount < 50 && (
                <span className="text-amber-400 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  Too short
                </span>
              )}
            </div>
          </div>

          {error && (
            <div className="flex items-start gap-3 p-4 rounded-xl border border-red-500/30 bg-red-500/5 text-red-400 animate-fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-sm">{error}</p>
            </div>
          )}

          <div className="flex gap-3 flex-wrap">
            <button
              id="generate-btn"
              onClick={handleGenerate}
              disabled={loading || !article.trim()}
              className="btn-primary flex-1 justify-center py-3"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              {loading ? "Generating..." : "Generate Summary"}
            </button>
            <button
              id="clear-btn"
              onClick={handleClear}
              disabled={loading}
              className="btn-secondary px-4"
            >
              <Trash2 className="w-4 h-4" />
              Clear
            </button>
          </div>

          <div className="card p-4">
            <p className="text-xs text-[var(--text-muted)] font-medium mb-2">What will be generated:</p>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                "Short Summary",
                "Detailed Summary",
                "Key Points",
                "Highlights",
                "5 Headlines",
                "Social Captions",
                "Tags & Keywords",
                "Category",
              ].map(item => (
                <div key={item} className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-500 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          {loading ? (
            <div className="card p-8 h-full flex items-center justify-center min-h-[400px]">
              <LoadingSpinner />
            </div>
          ) : result ? (
            <ResultsPanel data={result} />
          ) : (
            <div className="card p-8 h-full min-h-[400px] flex flex-col items-center justify-center text-center gap-4 border-dashed">
              <div className="w-16 h-16 rounded-2xl bg-primary-600/10 border border-primary-600/20 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-primary-400" />
              </div>
              <div>
                <p className="text-[var(--text-primary)] font-semibold">Results will appear here</p>
                <p className="text-[var(--text-muted)] text-sm mt-1">
                  Paste your Telugu article and click "Generate Summary"
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
