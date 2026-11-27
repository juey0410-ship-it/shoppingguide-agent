import { cn } from "@/lib/utils";

import type { ProductTone } from "@/lib/demo-data/products";

const tones: Record<
  ProductTone,
  { shell: string; screen: string; glow: string; base: string }
> = {
  violet: {
    shell: "from-[#ddd7f8] via-[#afa3e1] to-[#7064b3]",
    screen: "from-[#383153] via-[#5c527d] to-[#b8a8e7]",
    glow: "bg-[#c5baff]",
    base: "bg-[#8e84a8]",
  },
  blue: {
    shell: "from-[#d8e7f4] via-[#92b5d0] to-[#466a8a]",
    screen: "from-[#1d3549] via-[#315775] to-[#87b6d5]",
    glow: "bg-[#b9dcf4]",
    base: "bg-[#738fa3]",
  },
  charcoal: {
    shell: "from-[#c9cbd0] via-[#838792] to-[#40434d]",
    screen: "from-[#1a1b20] via-[#292c34] to-[#656b78]",
    glow: "bg-[#cfd6df]",
    base: "bg-[#62656d]",
  },
};

export function ProductVisual({
  tone,
  compact = false,
  className,
}: {
  tone: ProductTone;
  compact?: boolean;
  className?: string;
}) {
  const t = tones[tone];
  return (
    <div
      aria-label="笔记本电脑示意缩略图"
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-[10px] border border-black/[0.045] bg-[radial-gradient(circle_at_50%_18%,#ffffff,rgba(255,255,255,0.3)_50%,transparent_74%)]",
        compact ? "h-[58px] w-[78px]" : "h-[120px] w-full",
        className,
      )}
    >
      <div
        className={cn(
          "absolute rounded-full opacity-20 blur-xl",
          t.glow,
          compact ? "h-7 w-16" : "h-14 w-36",
        )}
      />
      <div
        className={cn(
          "relative origin-center -rotate-[3deg]",
          compact ? "mt-1 w-[58px]" : "mt-2 w-[144px]",
        )}
      >
        <div
          className={cn(
            "relative border bg-gradient-to-br p-[2px] shadow-[0_6px_10px_rgba(23,23,36,0.16)]",
            t.shell,
            compact
              ? "h-[34px] rounded-[4px]"
              : "h-[78px] rounded-[7px]",
          )}
        >
          <div
            className={cn(
              "flex h-full w-full items-center justify-center overflow-hidden rounded-[2px] bg-gradient-to-br",
              t.screen,
            )}
          >
            <div className="flex flex-col items-center gap-1 opacity-70">
              <span
                className={cn(
                  "rounded-full bg-white/75",
                  compact ? "size-1.5" : "size-3",
                )}
              />
              <span
                className={cn(
                  "rounded-sm bg-white/20",
                  compact ? "h-px w-6" : "h-0.5 w-14",
                )}
              />
            </div>
            <span className="absolute left-[8%] top-[8%] size-1 rounded-full bg-white/40" />
          </div>
        </div>
        <div
          className={cn(
            "mx-auto h-[3px] rounded-b-[4px] bg-gradient-to-b shadow-sm",
            t.base,
            compact ? "w-[68px]" : "w-[164px]",
          )}
        />
        <div
          className={cn(
            "mx-auto h-px rounded-full bg-white/40",
            compact ? "w-[20px]" : "w-[42px]",
          )}
        />
      </div>
    </div>
  );
}
