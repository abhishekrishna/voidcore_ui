'use client';
import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import BlogsSection from "@/components/sections/blogs_card";
import ContactSection from "@/components/sections/contact";
import Services from "@/components/sections/services";
import Work from "@/components/sections/work";
import CareersSection from "@/components/careers";
import { ArrowUpRight, ArrowDown, Phone, Check, Bell } from "lucide-react";
import { Manrope } from "next/font/google";

// Headline + number font. Swap Manrope for any other next/font/google family.
const display = Manrope({ subsets: ["latin"], weight: ["600", "700"] });

const CALENDLY = "https://calendly.com/abhishekrishna/15min";

const STUDIO_URL = "https://app.voidcore.in/";

// TODO: add your photo link here (e.g. "/abhishek.jpg" in /public, or a full URL).
// Leave empty to show the "A" initial instead.
const PHOTO_URL = "";

// TODO: PLACEHOLDER quotes. Replace with real, approved client quotes
// (anonymised attribution is fine) or delete this array before publishing.
const quotes = [
  {
    text: "Field updates now land in the CRM before the rep is home.",
    by: "Head of Sales, distribution company",
  },
  {
    text: "Contract renewals used to surprise us. They don't anymore.",
    by: "Operations lead, logistics firm",
  },
];

// Demo examples: the problem comes in on the left. The result is drawn per key by OutputVisual.
const examples = [
  {
    key: "tenders",
    tab: "Tenders",
    source: "Govt tender portal",
    meta: "9:02 am",
    text: "New tender: Supply of office furniture, District Magistrate office, Purnia. Last date to apply 18 Dec, 3 pm. EMD ₹40,000. Tender fee ₹1,000.",
    status: "Sent to WhatsApp",
  },
  {
    key: "stock",
    tab: "Stock",
    source: "Supplier website",
    meta: "Checked 2 min ago",
    text: "1.5 ton split AC. Status changed from Out of stock to In stock. Price ₹34,990, down from ₹37,490.",
    status: "Alert sent",
  },
    {
    key: "orders",
    tab: "Orders",
    source: "WhatsApp · Amit (field team)",
    meta: "6:42 pm",
    text: "raj ji se mile sharma traders pe. 40 carton large pack chahiye guruwar tak. payment agle hafte denge abhi nahi. new pack blue mein aata hai kya pooch rahe the",
    status: "Saved to your sheet",
  },
  {
    key: "calls",
    tab: "Calls",
    source: "Sales call · Neha",
    meta: "4 min",
    text: "Spoke to Kabir at Apex Logistics. They're rolling out to the Pune team first, about 25 seats. Budget sits with Meera, who's back on the 12th. He wants pricing before then.",
    status: "Notes saved to CRM",
  },
  {
    key: "bills",
    tab: "Bills",
    source: "Supplier invoice · photo",
    meta: "Received 3:15 pm",
    text: "Invoice 4471, Om Agro Traders, 12 Nov. 50 bags urea at ₹266 each, GST 5%. Payable within 30 days.",
    status: "Added to sheet",
  },
  {
    key: "enquiries",
    tab: "Enquiries",
    source: "Website form · Coaching institute",
    meta: "7:10 pm",
    text: "Name: Pooja Kumari. Class 11, PCM. Purnia. Want a demo class this week, please call after 5 pm.",
    status: "Lead saved, reply sent",
  },
  {
    key: "dealer",
    tab: "Dealer page",
    source: "Dealer calls · Monday morning",
    meta: "20 calls",
    text: "Rate kya chal raha hai? Stock hai ki nahi? Kal tak mil jayega? Same three questions from 20 dealers, every single morning.",
    status: "Replaced by a page",
  },
];

const proof = [
  { num: "35+", label: "Systems running in production" },
  { num: "100%", label: "Of the code is yours" },
  { num: "1 day", label: "Typical reply time" },
];

/* ───────────────────────── Output scenes ───────────────────────── */

type R = { reduce: boolean | null };

const outLabels: Record<string, string> = {
  orders: "Your orders",
  tenders: "Tender alerts",
  stock: "On your phone",
  calls: "Your CRM",
  bills: "Your payables",
  enquiries: "Your leads",
  dealer: "Your dealer page",
};

const rise = (reduce: boolean | null, delay = 0) => ({
  initial: reduce ? false : { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, delay: reduce ? 0 : delay },
});

const fadeIn = (reduce: boolean | null, delay = 0) => ({
  initial: reduce ? false : { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4, delay: reduce ? 0 : delay },
});

const line = "border-black/10 dark:border-white/10";

// Moves a scene through timed steps. Reduced motion jumps straight to the final step.
function useStep(times: number[], reduce: boolean | null) {
  const [step, setStep] = useState(reduce ? times.length : 0);
  useEffect(() => {
    if (reduce) {
      setStep(times.length);
      return;
    }
    const ids = times.map((t, i) => setTimeout(() => setStep(i + 1), t));
    return () => ids.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);
  return step;
}

function Tick({ reduce, delay = 0 }: R & { delay?: number }) {
  return (
    <motion.span
      initial={reduce ? false : { scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: reduce ? 0 : delay, type: "spring", stiffness: 500, damping: 18 }}
      className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-500 text-white"
    >
      <Check className="h-2.5 w-2.5" strokeWidth={3} />
    </motion.span>
  );
}

function Dots({ reduce }: R) {
  return (
    <span className="inline-flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-black/40 dark:bg-white/40"
          animate={reduce ? undefined : { y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

/* Orders: a message turns into an order card */
function OrderView({ reduce }: R) {
  const step = useStep([1000, 2200], reduce);
  const fields = [
    ["Customer", "Sharma Traders"],
    ["Order", "40 cartons, large pack"],
    ["Needed by", "Thursday"],
    ["Payment", "Next week"],
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs text-black/55 dark:text-white/55">
        {step < 1 ? (
          <>
            <Dots reduce={reduce} />
            <span>Reading the message</span>
          </>
        ) : (
          <>
            <Tick reduce={reduce} />
            <span>Order found in the message</span>
          </>
        )}
      </div>

      {step >= 1 && (
        <motion.div
          {...rise(reduce)}
          className={`rounded-xl border border-dashed ${line} bg-black/[0.02] dark:bg-white/[0.03] p-4`}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">New order</p>
            <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
              #231
            </span>
          </div>
          <div className="mt-3 space-y-2">
            {fields.map(([l, v], i) => (
              <motion.div
                key={l}
                {...rise(reduce, i * 0.15)}
                className="flex items-center gap-2 text-[13px]"
              >
                <Tick reduce={reduce} delay={i * 0.15 + 0.1} />
                <span className="w-20 shrink-0 text-black/55 dark:text-white/55">{l}</span>
                <span className="font-medium">{v}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {step >= 2 && (
        <motion.div {...rise(reduce)} className="space-y-2">
          <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#d9fdd3] dark:bg-[#005c4b] p-2.5 text-[13px] leading-snug text-black/85 dark:text-white/90">
            Order saved. Payment reminder set for next week.
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[12px] text-amber-700 dark:text-amber-300">
            <Bell className="h-3 w-3" />
            Follow up: new pack in blue?
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* Tenders: a new row appears on a portal, then a notification lands */
function TenderView({ reduce }: R) {
  const step = useStep([1300, 2300, 3300], reduce);
  const old = ["Road repair work, Katihar", "Medical supplies, Sadar Hospital"];
  return (
    <div className="space-y-3">
      <div className={`overflow-hidden rounded-lg border ${line}`}>
        <div className={`flex items-center gap-2 border-b ${line} bg-black/[0.03] dark:bg-white/[0.04] px-3 py-2`}>
          <span className="flex gap-1">
            <span className="h-2 w-2 rounded-full bg-red-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <div className="ml-2 flex-1 truncate rounded-md bg-white dark:bg-white/10 px-2.5 py-1 text-[11px] text-black/55 dark:text-white/55">
            tenders.example.gov
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-black/50 dark:text-white/50">
            <span className="relative flex h-2 w-2">
              {!reduce && (
                <motion.span
                  className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/60"
                  animate={{ scale: [1, 2.4], opacity: [0.7, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Watching
          </span>
        </div>
        <div className="relative space-y-1.5 overflow-hidden p-2">
          {step >= 1 && (
            <motion.div
              {...rise(reduce)}
              className="flex items-center justify-between gap-2 rounded-md border border-indigo-500/40 bg-indigo-500/10 px-2.5 py-1.5 text-xs font-medium"
            >
              <span className="truncate">Supply of office furniture, DM office Purnia</span>
              <motion.span
                animate={reduce ? undefined : { opacity: [1, 0.4, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="shrink-0 rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-semibold text-white"
              >
                NEW
              </motion.span>
            </motion.div>
          )}
          {old.map((t) => (
            <div
              key={t}
              className="rounded-md border border-black/5 dark:border-white/10 px-2.5 py-1.5 text-xs text-black/50 dark:text-white/50"
            >
              {t}
            </div>
          ))}
          {!reduce && step < 1 && (
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-transparent via-indigo-500/25 to-transparent"
              initial={{ y: -32 }}
              animate={{ y: 110 }}
              transition={{ duration: 1.2, ease: "linear" }}
            />
          )}
        </div>
      </div>

      {step >= 2 && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0, rotate: reduce ? 0 : [0, -2, 2, -1.5, 0] }}
          transition={{ duration: 0.6 }}
          className={`flex gap-3 rounded-xl border ${line} bg-white dark:bg-[#202c33] p-3 shadow-sm`}
        >
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-emerald-500 text-white">
            <Bell className="h-4 w-4" />
          </div>
          <div className="min-w-0 text-[13px] leading-snug">
            <div className="flex items-center justify-between text-[11px] text-black/50 dark:text-white/50">
              <span>Tender alert</span>
              <span>now</span>
            </div>
            <p className="mt-0.5 font-semibold">New tender matches “furniture”</p>
            <p className="text-black/65 dark:text-white/65">
              Office furniture, DM office Purnia. Last date 18 Dec, 3 pm. EMD ₹40,000.
            </p>
          </div>
        </motion.div>
      )}

      {step >= 3 && (
        <motion.div
          {...rise(reduce)}
          className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[12px] text-amber-700 dark:text-amber-300"
        >
          <Bell className="h-3 w-3" />
          Reminder set for 16 Dec, 2 days before
        </motion.div>
      )}
    </div>
  );
}

/* Stock: the badge flips, then a lock-screen notification drops in */
function StockView({ reduce }: R) {
  const step = useStep([1200, 2300], reduce);
  const inStock = step >= 1;
  return (
    <div className="space-y-3">
      <div className={`rounded-lg border ${line} p-3`}>
        <div className="flex items-center justify-between text-[11px] text-black/50 dark:text-white/50">
          <span>supplier.example.in/ac-1-5-ton</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              {!reduce && (
                <motion.span
                  className="absolute inline-flex h-full w-full rounded-full bg-emerald-500/60"
                  animate={{ scale: [1, 2.4], opacity: [0.7, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Watching
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold">1.5 ton split AC</p>
            <p className="mt-1 text-sm">
              {inStock ? (
                <>
                  <span className="mr-2 text-black/40 line-through dark:text-white/40">₹37,490</span>
                  <span className="font-semibold">₹34,990</span>
                </>
              ) : (
                "₹37,490"
              )}
            </p>
          </div>
          <motion.span
            key={inStock ? "in" : "out"}
            initial={reduce ? false : { scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={
              "rounded-full px-3 py-1 text-xs font-semibold " +
              (inStock
                ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                : "bg-red-500/15 text-red-700 dark:text-red-400")
            }
          >
            {inStock ? "In stock" : "Out of stock"}
          </motion.span>
        </div>
      </div>

      {step >= 2 && (
        <div className="rounded-xl bg-neutral-900 px-4 py-4 text-white">
          <p className="text-center text-3xl font-light tracking-tight">2:14</p>
          <p className="mt-0.5 text-center text-xs text-white/60">Saturday</p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0, rotate: reduce ? 0 : [0, -2, 2, -1.5, 0] }}
            transition={{ duration: 0.6 }}
            className="mt-4 rounded-2xl bg-white/15 p-3"
          >
            <div className="flex items-center gap-2 text-[11px] text-white/70">
              <span className="grid h-5 w-5 place-items-center rounded-md bg-indigo-500 text-[10px] font-bold text-white">
                S
              </span>
              <span>Stock alert</span>
              <span className="ml-auto">now</span>
            </div>
            <p className="mt-2 text-sm font-medium">1.5 ton split AC is back in stock</p>
            <p className="mt-0.5 text-[13px] text-white/75">
              Price dropped to ₹34,990, down ₹2,500.
            </p>
          </motion.div>
        </div>
      )}
    </div>
  );
}

/* Calls: the phone rings, connects, and notes are saved */
function CallView({ reduce }: R) {
  const step = useStep([2600, 3500], reduce);
  const notes = [
    ["Account", "Apex Logistics"],
    ["Rollout", "Pune team first, 25 seats"],
    ["Budget", "Meera, back on the 12th"],
    ["Next step", "Send pricing before then"],
  ];
  return (
    <div className="space-y-3">
      {step < 1 ? (
        <div className="flex flex-col items-center py-4">
          <div className="relative grid h-16 w-16 place-items-center">
            {!reduce &&
              [0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="absolute inset-0 rounded-full border-2 border-emerald-500/60"
                  animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.5 }}
                />
              ))}
            <motion.div
              animate={reduce ? undefined : { rotate: [0, -16, 16, -16, 16, 0] }}
              transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 0.5 }}
              className="grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white"
            >
              <Phone className="h-6 w-6" />
            </motion.div>
          </div>
          <p className="mt-5 text-sm font-semibold">Kabir, Apex Logistics</p>
          <p className="text-xs text-black/55 dark:text-white/55">Incoming call…</p>
        </div>
      ) : (
        <motion.div
          {...fadeIn(reduce)}
          className={`flex items-center gap-3 rounded-lg border ${line} px-3 py-2`}
        >
          <div className="grid h-8 w-8 place-items-center rounded-full bg-emerald-500 text-white">
            <Phone className="h-4 w-4" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-medium">Kabir, Apex Logistics</p>
            <p className="text-[11px] text-black/50 dark:text-white/50">
              {step >= 2 ? "Call ended · 4 min" : "On call"}
            </p>
          </div>
          <div className="ml-auto flex h-5 items-end gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                className="w-0.5 rounded bg-emerald-500"
                animate={
                  reduce || step >= 2
                    ? { height: 6 }
                    : { height: [4, 16, 6, 14, 4] }
                }
                transition={{ duration: 0.9, repeat: step >= 2 ? 0 : Infinity, delay: i * 0.12 }}
              />
            ))}
          </div>
        </motion.div>
      )}

      {step >= 2 && (
        <motion.div {...rise(reduce)} className={`rounded-xl border ${line} p-4`}>
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">Call notes</p>
            <span className="text-[11px] text-black/50 dark:text-white/50">Saved to CRM</span>
          </div>
          <div className="mt-3 space-y-2">
            {notes.map(([l, v], i) => (
              <motion.div
                key={l}
                {...rise(reduce, i * 0.15)}
                className="flex items-center gap-2 text-[13px]"
              >
                <Tick reduce={reduce} delay={i * 0.15 + 0.1} />
                <span className="w-16 shrink-0 text-black/55 dark:text-white/55">{l}</span>
                <span className="font-medium">{v}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* Bills: an invoice gets scanned, the key fields pop out */
function BillView({ reduce }: R) {
  const step = useStep([800, 1400, 2000, 2700], reduce);
  const hl = (n: number) =>
    "rounded px-1 transition-colors duration-300 " +
    (step >= n ? "bg-indigo-500/25 ring-1 ring-indigo-500/50" : "");
  const chips = [
    ["Vendor", "Om Agro Traders"],
    ["Amount", "₹13,965 incl. 5% GST"],
    ["Due", "12 Dec"],
  ];
  return (
    <div className="grid grid-cols-[1.1fr_1fr] gap-3">
      <div className="relative overflow-hidden rounded-lg border border-black/10 bg-white p-3 text-neutral-800 dark:border-white/20">
        <div className="flex items-center justify-between text-[10px] text-neutral-500">
          <span>Tax invoice</span>
          <span>No. 4471</span>
        </div>
        <p className="mt-2 text-[13px] font-semibold">
          <span className={hl(1)}>Om Agro Traders</span>
        </p>
        <p className="text-[11px] text-neutral-500">12 Nov</p>
        <div className="my-2 h-px bg-neutral-200" />
        <div className="flex justify-between text-[11px]">
          <span>Urea, 50 bags</span>
          <span>₹266 each</span>
        </div>
        <div className="mt-1 flex justify-between text-[11px] text-neutral-500">
          <span>GST</span>
          <span>5%</span>
        </div>
        <div className="my-2 h-px bg-neutral-200" />
        <div className="flex items-center justify-between text-[13px] font-semibold">
          <span>Total</span>
          <span className={hl(2)}>₹13,965</span>
        </div>
        <p className="mt-2 text-[11px] text-neutral-500">
          <span className={hl(3)}>Payable within 30 days</span>
        </p>
        {!reduce && step < 4 && (
          <motion.div
            className="pointer-events-none absolute inset-x-0 h-0.5 bg-indigo-500"
            initial={{ top: "0%" }}
            animate={{ top: "100%" }}
            transition={{ duration: 2.6, ease: "linear" }}
          />
        )}
      </div>

      <div className="space-y-2">
        {step < 4 ? (
          <div className="flex items-center gap-2 text-xs text-black/55 dark:text-white/55">
            <Dots reduce={reduce} />
            <span>Reading invoice</span>
          </div>
        ) : (
          <>
            {chips.map(([l, v], i) => (
              <motion.div
                key={l}
                {...rise(reduce, i * 0.15)}
                className={`rounded-lg border ${line} px-2.5 py-2`}
              >
                <p className="text-[10px] text-black/50 dark:text-white/50">{l}</p>
                <p className="text-[13px] font-medium">{v}</p>
              </motion.div>
            ))}
            <motion.div
              {...rise(reduce, 0.5)}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[12px] text-amber-700 dark:text-amber-300"
            >
              <Bell className="h-3 w-3" />
              Reminder 10 Dec
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}

/* Enquiries: a website form is submitted, the lead is saved and answered */
function EnquiryView({ reduce }: R) {
  const step = useStep([1700, 2600, 3600], reduce);
  const fields = [
    ["Name", "Pooja Kumari"],
    ["Class", "11, PCM"],
    ["Message", "Demo this week, call after 5 pm"],
  ];
  const stages = ["New", "Replied", "Demo booked"];
  return (
    <div className="space-y-3">
      {step < 1 ? (
        <div className={`space-y-2 rounded-lg border ${line} p-3`}>
          <p className="text-[11px] text-black/50 dark:text-white/50">
            Admission enquiry · your website
          </p>
          {fields.map(([l, v], i) => (
            <motion.div
              key={l}
              {...fadeIn(reduce, 0.2 + i * 0.4)}
              className={`flex items-center gap-2 rounded-md border ${line} px-2.5 py-1.5 text-[13px]`}
            >
              <span className="w-14 shrink-0 text-black/45 dark:text-white/45">{l}</span>
              <span className="truncate">{v}</span>
            </motion.div>
          ))}
          <motion.div
            animate={reduce ? undefined : { scale: [1, 0.96, 1] }}
            transition={{ duration: 0.3, delay: 1.4 }}
            className="rounded-md bg-indigo-600 py-1.5 text-center text-sm font-semibold text-white"
          >
            Request a demo
          </motion.div>
        </div>
      ) : (
        <motion.div
          {...fadeIn(reduce)}
          className="flex items-center gap-2 text-xs text-black/55 dark:text-white/55"
        >
          <Tick reduce={reduce} />
          Form submitted · 7:10 pm
        </motion.div>
      )}

      {step >= 2 && (
        <motion.div {...rise(reduce)} className={`rounded-lg border ${line} p-3`}>
          <div className="flex items-center gap-3">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-500/15 text-xs font-semibold text-indigo-600 dark:text-indigo-400">
              PK
            </div>
            <div className="leading-tight">
              <p className="text-sm font-medium">Pooja Kumari</p>
              <p className="text-xs text-black/55 dark:text-white/55">Class 11, PCM · Purnia</p>
            </div>
            <span className="ml-auto text-[11px] text-black/45 dark:text-white/45">New lead</span>
          </div>
          <div className="mt-3 flex items-center gap-1.5 text-[11px]">
            {stages.map((s, i) => (
              <span
                key={s}
                className={
                  "rounded-full px-2.5 py-1 font-medium " +
                  (i < (step >= 3 ? 2 : 1)
                    ? "bg-indigo-600 text-white"
                    : "border border-black/15 text-black/50 dark:border-white/15 dark:text-white/50")
                }
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>
      )}

      {step >= 3 && (
        <motion.div {...rise(reduce)} className="space-y-2">
          <div className="ml-auto max-w-[88%] rounded-lg rounded-tr-none bg-[#d9fdd3] dark:bg-[#005c4b] p-2.5 text-[13px] leading-snug text-black/85 dark:text-white/90">
            Hi Pooja, thanks for your enquiry. We have demo slots this week. Which day works?
          </div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[12px] text-amber-700 dark:text-amber-300">
            <Bell className="h-3 w-3" />
            Task: call tomorrow, 5 pm
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* Dealer page: a rates page where a dealer places an order */
function DealerView({ reduce }: R) {
  const rows = [
    ["Large pack", "₹420 / carton", "In stock", true],
    ["Small pack", "₹260 / carton", "In stock", true],
    ["Blue pack", "₹440 / carton", "Arrives Thu", false],
  ] as const;
  return (
    <div className={`relative overflow-hidden rounded-lg border ${line}`}>
      <div className={`flex items-center gap-2 border-b ${line} bg-black/[0.03] dark:bg-white/[0.04] px-3 py-2`}>
        <span className="flex gap-1">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </span>
        <div className="ml-2 flex-1 truncate rounded-md bg-white dark:bg-white/10 px-2.5 py-1 text-[11px] text-black/55 dark:text-white/55">
          rates.yourcompany.in
        </div>
      </div>
      <div className="p-3">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-semibold">{"Today's rates"}</p>
          <p className="text-[11px] text-black/50 dark:text-white/50">Updated 9:00 am</p>
        </div>
        <div className={`mt-2 divide-y divide-black/5 rounded-lg border dark:divide-white/10 ${line}`}>
          {rows.map((r, i) => (
            <motion.div
              key={r[0]}
              {...fadeIn(reduce, 0.2 + i * 0.15)}
              className="flex items-center justify-between px-3 py-2 text-[13px]"
            >
              <span className="font-medium">{r[0]}</span>
              <span className="text-black/60 dark:text-white/60">{r[1]}</span>
              <span
                className={
                  r[3]
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-amber-600 dark:text-amber-400"
                }
              >
                {r[2]}
              </span>
            </motion.div>
          ))}
        </div>
        <motion.button
          type="button"
          animate={reduce ? undefined : { scale: [1, 0.96, 1] }}
          transition={{ duration: 0.3, delay: 1.5 }}
          className="mt-3 w-full rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white"
        >
          Place order
        </motion.button>
        <motion.p
          {...fadeIn(reduce, 1.9)}
          className="mt-2 h-4 text-center text-xs text-emerald-600 dark:text-emerald-400"
        >
          Order sent to your sheet
        </motion.p>
      </div>
      {!reduce && (
        <motion.div
          className="pointer-events-none absolute bottom-[3.2rem] left-[58%]"
          initial={{ x: 70, y: -80, opacity: 0 }}
          animate={{ x: 0, y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 3l14 8-6 2-2 6z" fill="#111" stroke="#fff" strokeWidth="1.5" />
          </svg>
        </motion.div>
      )}
    </div>
  );
}

function OutputVisual({ k, reduce }: { k: string; reduce: boolean | null }) {
  switch (k) {
    case "orders":
      return <OrderView reduce={reduce} />;
    case "tenders":
      return <TenderView reduce={reduce} />;
    case "stock":
      return <StockView reduce={reduce} />;
    case "calls":
      return <CallView reduce={reduce} />;
    case "bills":
      return <BillView reduce={reduce} />;
    case "enquiries":
      return <EnquiryView reduce={reduce} />;
    case "dealer":
      return <DealerView reduce={reduce} />;
    default:
      return null;
  }
}

/* ───────────────────────── Page ───────────────────────── */

export default function HeroModern() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const ex = examples[active];
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => {
      setActive((a) => (a + 1) % examples.length);
    }, 7000);
    return () => clearTimeout(id);
  }, [active, paused, reduce]);
  return (
    <div className="relative min-h-screen w-full bg-white dark:bg-[#0B0B0F] text-black dark:text-white overflow-hidden transition-colors duration-300">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 pt-28 md:pt-40 pb-20 grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 items-center">
        {/* Left */}
        <div>
          <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
            AI Systems Studio
          </p>

          <h1 className={`${display.className} mt-4 text-4xl md:text-[3.5rem] font-semibold leading-[1.08] tracking-[-0.02em] max-w-xl text-balance`}>
            Your business runs on information. Almost none of it is structured.
          </h1>

          <p className="mt-6 text-lg text-black/65 dark:text-white/65 max-w-md leading-relaxed">
            Emails, calls, documents. We turn them into something your team can
            search and use.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={CALENDLY}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              See it on your own data
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#work"
              className="text-sm font-medium text-black/65 dark:text-white/65 underline underline-offset-4 decoration-black/20 dark:decoration-white/20 hover:text-black dark:hover:text-white"
            >
              See what we've built
            </a>
          </div>

          <p className="mt-5 text-sm text-black/60 dark:text-white/60">
            Not ready for a call?{" "}
            <a href="#contact" className="underline underline-offset-4 decoration-black/25 dark:decoration-white/25 hover:text-black dark:hover:text-white">
              Send us a messy one.
            </a>
          </p>

          {/* Founder note */}
          <div className="mt-12 flex items-center gap-3 max-w-md">
            {PHOTO_URL ? (
              // TODO: set PHOTO_URL at the top of this file
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={PHOTO_URL}
                alt="Abhishek, founder of Voidcore"
                className="h-10 w-10 shrink-0 rounded-full object-cover"
              />
            ) : (
              <div
                className="h-10 w-10 shrink-0 rounded-full grid place-items-center text-sm font-semibold bg-black/10 text-black dark:bg-white/15 dark:text-white"
                aria-hidden
              >
                A
              </div>
            )}
            {/* <p className="text-sm text-black/60 dark:text-white/60 leading-snug">
              I'm Krishna, Your message comes to me, not the sales team.
            </p> */}
          </div>
        </div>

        {/* Right: the demo */}
        <div
          className="w-full max-w-md lg:ml-auto"
          aria-label="Example: a messy input turned into a structured result"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Tabs */}
          <div className="mb-4">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs text-black/60 dark:text-white/60">
                Pick an example
              </span>
              <span className="text-xs text-black/60 dark:text-white/60">Example</span>
            </div>
            <div role="tablist" className="flex flex-wrap gap-2">
              {examples.map((e, i) => (
                <button
                  key={e.key}
                  role="tab"
                  aria-selected={i === active}
                  onClick={() => setActive(i)}
                  className={
                    "px-3.5 py-1.5 rounded-full text-sm font-medium border transition-colors " +
                    (i === active
                      ? "bg-black text-white dark:bg-white dark:text-black border-transparent"
                      : "border-black/10 dark:border-white/10 text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.06]")
                  }
                >
                  {e.tab}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-5">
            <div className="flex items-center justify-between text-xs text-black/60 dark:text-white/60">
              <span>{ex.source}</span>
              <span>{ex.meta}</span>
            </div>
            <p className="mt-3 min-h-[7.5rem] text-[15px] leading-relaxed text-black/80 dark:text-white/80">
              {ex.text}
            </p>
          </div>

          {/* Connector */}
          <div className="flex justify-center py-2.5" aria-hidden>
            <span className="h-8 w-8 rounded-full grid place-items-center border border-black/10 dark:border-white/15 text-black/60 dark:text-white/60 bg-white dark:bg-[#0B0B0F]">
              <ArrowDown className="h-4 w-4" />
            </span>
          </div>

          {/* Output */}
          <div className="min-h-[27rem] rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#15151C] p-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)]">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-black/65 dark:text-white/65">
                {outLabels[ex.key]}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
                {ex.status}
              </span>
            </div>
            <div key={ex.key} className="mt-4">
              <OutputVisual k={ex.key} reduce={reduce} />
            </div>
          </div>
        </div>
      </section>

      {/* Proof */}
      <div className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-black/10 dark:border-white/10 pt-8">
          {proof.map((s) => (
            <div key={s.label}>
              <div className={`${display.className} text-2xl font-semibold tracking-tight`}>{s.num}</div>
              <div className="mt-1 text-sm text-black/65 dark:text-white/65">{s.label}</div>
            </div>
          ))}
        </div>

        {/* TODO: placeholder quotes, see top of file */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 border-t border-black/10 dark:border-white/10 pt-8">
          {quotes.map((q) => (
            <figure key={q.by}>
              <blockquote className="text-lg leading-snug text-black/85 dark:text-white/85">
                {q.text}
              </blockquote>
              <figcaption className="mt-3 text-sm text-black/60 dark:text-white/60">
                {q.by}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Sections */}
      <Work />
      <BlogsSection />
      <Services />
      {/* <CareersSection /> */}
      <ContactSection />
      <Footer />
    </div>
  );
}