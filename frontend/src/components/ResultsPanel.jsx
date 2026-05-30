import { useState } from "react";
import { Copy, Check } from "lucide-react";
import toast from "react-hot-toast";

function CopyButton({ text, id }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <button
      id={id}
      onClick={handleCopy}
      className="p-1.5 rounded-lg hover:bg-[var(--bg-secondary)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-all duration-200"
    >
      {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
    </button>
  );
}

const TABS = [
  { id: "summary", label: "Summaries" },
  { id: "headlines", label: "Headlines" },
  { id: "social", label: "Social Media" },
  { id: "tags", label: "Tags & Keywords" },
];

export default function ResultsPanel({ data }) {
  const [activeTab, setActiveTab] = useState("summary");

  if (!data) return null;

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

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-bold text-[var(--text-primary)]">AI Analysis Results</h2>
          {data.category?.category_en && (
            <span className={`badge border ${categoryColors[data.category.category_en] || "bg-primary-500/10 text-primary-400 border-primary-500/20"}`}>
              {data.category.category_te || data.category.category_en}
            </span>
          )}
        </div>
        {data.processing_time_ms && (
          <span className="text-xs text-[var(--text-muted)] bg-[var(--bg-secondary)] px-3 py-1 rounded-full border border-[var(--border)]">
            ⚡ Generated in {(data.processing_time_ms / 1000).toFixed(1)}s
          </span>
        )}
      </div>

      <div className="flex gap-1 p-1 bg-[var(--bg-secondary)] rounded-xl border border-[var(--border)] w-fit flex-wrap">
        {TABS.map(tab => (
          <button
            key={tab.id}
            id={`tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn ${activeTab === tab.id ? "tab-btn-active" : ""}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "summary" && (
        <div className="grid gap-4 animate-slide-up">
          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="section-title">
                <span className="w-2 h-2 rounded-full bg-primary-500" />
                Short Summary
              </h3>
              <CopyButton id="copy-short" text={data.short_summary} />
            </div>
            <p className="telugu-text text-[var(--text-secondary)] leading-relaxed">{data.short_summary}</p>
          </div>

          <div className="card p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="section-title">
                <span className="w-2 h-2 rounded-full bg-accent-400" />
                Detailed Summary
              </h3>
              <CopyButton id="copy-detailed" text={data.detailed_summary} />
            </div>
            <p className="telugu-text text-[var(--text-secondary)] leading-relaxed">{data.detailed_summary}</p>
          </div>

          <div className="card p-5">
            <h3 className="section-title mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Key Points
            </h3>
            <ul className="space-y-2">
              {data.key_points?.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-primary-600/20 text-primary-400 text-xs flex items-center justify-center shrink-0 mt-0.5 font-bold">
                    {i + 1}
                  </span>
                  <span className="telugu-text text-[var(--text-secondary)] leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {data.highlights?.length > 0 && (
            <div className="card p-5">
              <h3 className="section-title mb-3">
                <span className="w-2 h-2 rounded-full bg-violet-500" />
                Highlights
              </h3>
              <div className="space-y-2">
                {data.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border)]">
                    <span className="text-accent-400 font-bold shrink-0">→</span>
                    <span className="telugu-text text-[var(--text-secondary)]">{h}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "headlines" && (
        <div className="card p-5 animate-slide-up">
          <h3 className="section-title mb-4">
            <span className="w-2 h-2 rounded-full bg-primary-500" />
            SEO-Friendly Headline Suggestions
          </h3>
          <div className="space-y-3">
            {data.headlines?.map((headline, i) => {
              const labels = ["Breaking", "Feature", "Analysis", "SEO", "Social"];
              const colors = [
                "text-red-400 bg-red-500/10 border-red-500/20",
                "text-blue-400 bg-blue-500/10 border-blue-500/20",
                "text-violet-400 bg-violet-500/10 border-violet-500/20",
                "text-green-400 bg-green-500/10 border-green-500/20",
                "text-pink-400 bg-pink-500/10 border-pink-500/20",
              ];
              return (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl border border-[var(--border)] hover:border-primary-500/30 bg-[var(--bg-secondary)] transition-all duration-200 group">
                  <span className={`badge border text-xs shrink-0 mt-0.5 ${colors[i] || colors[0]}`}>
                    {labels[i] || `H${i + 1}`}
                  </span>
                  <p className="telugu-text text-[var(--text-primary)] font-medium flex-1 leading-relaxed">{headline}</p>
                  <CopyButton id={`copy-headline-${i}`} text={headline} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === "social" && (
        <div className="grid gap-4 animate-slide-up">
          {[
            { key: "facebook", label: "Facebook", emoji: "📘", color: "border-blue-500/20" },
            { key: "instagram", label: "Instagram", emoji: "📸", color: "border-pink-500/20" },
            { key: "whatsapp", label: "WhatsApp", emoji: "💬", color: "border-green-500/20" },
            { key: "twitter", label: "Twitter / X", emoji: "🐦", color: "border-sky-500/20" },
          ].map(({ key, label, emoji, color }) => (
            <div key={key} className={`card p-5 border ${color}`}>
              <div className="flex items-center justify-between mb-3">
                <h3 className="section-title">
                  <span>{emoji}</span>
                  {label}
                </h3>
                <CopyButton id={`copy-${key}`} text={data.social_posts?.[key] || ""} />
              </div>
              <p className="telugu-text text-[var(--text-secondary)] leading-relaxed whitespace-pre-wrap">
                {data.social_posts?.[key] || "—"}
              </p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "tags" && (
        <div className="grid gap-4 animate-slide-up">
          {[
            { key: "topic_tags", label: "Topic Tags", color: "bg-primary-600/10 text-primary-400 border-primary-600/20" },
            { key: "location_tags", label: "Location Tags", color: "bg-amber-500/10 text-amber-400 border-amber-500/20" },
            { key: "person_tags", label: "Person Tags", color: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" },
            { key: "organization_tags", label: "Organization Tags", color: "bg-violet-500/10 text-violet-400 border-violet-500/20" },
            { key: "keywords", label: "SEO Keywords", color: "bg-pink-500/10 text-pink-400 border-pink-500/20" },
          ].map(({ key, label, color }) => {
            const tags = data.tags?.[key] || [];
            if (!tags.length) return null;
            return (
              <div key={key} className="card p-5">
                <h3 className="section-title mb-3">{label}</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, i) => (
                    <span key={i} className={`badge border px-3 py-1.5 text-sm ${color}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
