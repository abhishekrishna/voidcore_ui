const css = `
.bc-fly{animation:bc-fly 4s ease-in-out infinite}
.bc-press{animation:bc-press 4s ease infinite}
.bc-done{animation:bc-done 4s ease infinite}
.bc-line{animation:bc-line 6s steps(1) infinite both}
.bc-clip{animation:bc-clip 4s ease-out infinite both}
.bc-cut{animation:bc-cut 4s ease-in-out infinite}
@keyframes bc-fly{0%,30%{transform:none;opacity:1}60%{transform:translate(150px,-6px) scale(.3);opacity:1}61%,90%{transform:translate(150px,-6px) scale(.3);opacity:0}100%{transform:none;opacity:1}}
@keyframes bc-press{0%,18%,32%,100%{transform:scale(1)}25%{transform:scale(.88)}}
@keyframes bc-done{0%,58%{opacity:0;transform:translateY(8px)}68%,92%{opacity:1;transform:none}100%{opacity:0}}
@keyframes bc-line{0%{opacity:0}15%,100%{opacity:1}}
@keyframes bc-cut{0%{left:0}45%,100%{left:100%}}
@keyframes bc-clip{0%,35%{opacity:0;transform:translateY(-16px) scale(.7)}55%,90%{opacity:1;transform:none}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.bc-fly,.bc-press,.bc-done,.bc-line,.bc-clip,.bc-cut{animation:none}}
`;

const box = "relative h-44 w-full overflow-hidden border-b border-black/10 dark:border-white/10 text-xs";

function Cart() {
  return (
    <div className={`${box} bg-black/[0.04] dark:bg-white/[0.04]`}>
      <div className="bc-fly absolute left-8 top-8 w-24 rounded-xl bg-white dark:bg-neutral-800 p-3 shadow-lg">
        <div className="h-12 rounded-lg bg-black/10 dark:bg-white/15" />
        <p className="mt-2 font-semibold">₹1,499</p>
      </div>
      <div className="absolute left-[190px] top-9 text-3xl">🛒</div>
      <div className="bc-press absolute bottom-5 left-8 rounded-lg bg-black text-white dark:bg-white dark:text-black px-5 py-2 font-semibold">
        Buy now
      </div>
      <p className="bc-done absolute bottom-6 right-6 font-semibold text-emerald-600">✓ Order placed</p>
    </div>
  );
}

function Terminal() {
  const lines = ["$ python check_stock.py", "14:00:00  out of stock", "14:00:30  out of stock", "14:01:00  IN STOCK", "→ sent to Telegram"];
  return (
    <div className={`${box} bg-[#0B0B0F] p-5 font-mono leading-6 text-white/70`}>
      {lines.map((l, i) => (
        <p key={l} className={`bc-line whitespace-pre ${i > 2 ? "text-emerald-400" : ""}`} style={{ animationDelay: `${i * 0.7}s` }}>
          {l}
        </p>
      ))}
    </div>
  );
}

function Clips() {
  return (
    <div className={`${box} bg-black/[0.04] dark:bg-white/[0.04] px-8 pt-5`}>
      <div className="relative h-10 rounded-lg bg-black/15 dark:bg-white/15">
        <span className="absolute inset-y-0 left-3 flex items-center">▶</span>
        <span className="bc-cut absolute -inset-y-1 w-0.5 bg-red-500" />
      </div>
      <div className="mt-4 flex justify-center gap-4">
        {[0, 1, 2].map((i) => (
          <div key={i} className="bc-clip flex h-20 w-12 items-center justify-center rounded-lg bg-black text-white dark:bg-white dark:text-black" style={{ animationDelay: `${i * 0.25}s` }}>
            ▶
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BotCover({ type }: { type: string }) {
  return (
    <div aria-hidden="true">
      <style>{css}</style>
      {type === "cart" ? <Cart /> : type === "terminal" ? <Terminal /> : <Clips />}
    </div>
  );
}