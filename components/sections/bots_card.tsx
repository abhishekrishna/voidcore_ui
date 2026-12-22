import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { bots } from "@/lib/bots";
import BotCover from "../botcover";


export default function BotsSection() {
  return (
    <section id="bots" className="mx-auto max-w-7xl px-6 py-24">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-black/40 dark:text-white/40 mb-3">
            Automation & Bots
          </p>
          <h2 className="text-3xl md:text-5xl font-semibold">Scripts, Bots &amp; Automation</h2>
        </div>
        <p className="text-black/60 dark:text-white/60 max-w-sm text-sm leading-relaxed">
          For the jobs someone on your team repeats every day.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {bots.map((bot) => (
          <Link
            key={bot.slug}
            href={`/bots/${bot.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--vc-border)]
                       bg-black/[0.03] dark:bg-white/[0.03] backdrop-blur-xl
                       hover:bg-black/[0.07] dark:hover:bg-white/[0.07]
                       hover:border-black/20 dark:hover:border-white/20
                       hover:shadow-xl hover:shadow-black/5 dark:hover:shadow-black/20
                       transition-all duration-300"
          >
            <BotCover type={bot.cover} />
            

            {/* Body */}
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[10px] uppercase tracking-[0.18em] text-black/40 dark:text-white/40 mb-3">
                {bot.tag}
              </p>
              <h3 className="text-base font-semibold leading-snug mb-3 line-clamp-2">
                {bot.title}
              </h3>
              <p className="text-sm text-black/60 dark:text-white/60 leading-relaxed line-clamp-3 mb-6">
                {bot.summary}
              </p>

              <div className="mt-auto flex items-center justify-between pt-4
                              border-t border-black/[0.06] dark:border-white/[0.06]">
                <span className="text-xs font-medium text-black/40 dark:text-white/40
                                 group-hover:text-black dark:group-hover:text-white transition-colors">
                  View {bot.tag.toLowerCase()}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-black/30 dark:text-white/30
                                         group-hover:text-black dark:group-hover:text-white transition-colors" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}