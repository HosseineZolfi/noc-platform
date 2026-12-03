export default function ScorePicker({ label, value, onChange }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="font-mono text-xs text-primary">{value}/5</span>
      </div>
      <div className="mt-1.5 flex gap-1">
        {[1, 2, 3, 4, 5].map((score) => (
          <button
            key={score}
            type="button"
            onClick={() => onChange(score)}
            className={`h-8 flex-1 rounded-md border font-mono text-[11px] transition ${
              score <= value
                ? "border-primary/40 bg-primary/15 text-primary"
                : "border-border bg-background/40 text-muted-foreground hover:border-primary/30"
            }`}
          >
            {score}
          </button>
        ))}
      </div>
    </div>
  );
}
