export default function LoadingSpinner({ text = "Processing..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-6 animate-fade-in">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-primary-600/20" />
        <div className="absolute inset-0 rounded-full border-4 border-primary-600 border-t-transparent animate-spin" />
        <div className="absolute inset-3 rounded-full border-2 border-accent-400 border-b-transparent animate-spin" style={{ animationDirection: "reverse", animationDuration: "0.8s" }} />
      </div>
      <div className="text-center">
        <p className="text-[var(--text-primary)] font-semibold">{text}</p>
        <p className="text-[var(--text-muted)] text-sm mt-1">Gemini AI is analyzing your article...</p>
      </div>
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map(i => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-bounce"
            style={{ animationDelay: `${i * 0.1}s` }}
          />
        ))}
      </div>
    </div>
  );
}
