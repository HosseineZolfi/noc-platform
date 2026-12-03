import { SHIFT_STYLES } from "@/lib/shiftStyles";

const ORDER = ["morning", "evening", "night", "off", "oncall"];

export default function ShiftLegend() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {ORDER.map((key) => {
        const style = SHIFT_STYLES[key];
        return (
          <span
            key={key}
            className="flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-2.5 py-1 text-[11px] text-muted-foreground"
          >
            <span className={`flex h-5 w-5 items-center justify-center rounded border text-[10px] ${style.className}`}>
              {style.letter}
            </span>
            {style.label}
            <span className="font-mono text-[10px] opacity-60">{style.time}</span>
          </span>
        );
      })}
    </div>
  );
}
