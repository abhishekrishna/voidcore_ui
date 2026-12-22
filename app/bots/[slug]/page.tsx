import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { bots } from "@/lib/bots";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

const line = "border-black/10 dark:border-white/10";
const muted = "text-black/60 dark:text-white/60";

export function generateStaticParams() {
  return bots.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const bot = bots.find((b) => b.slug === slug);
  return bot ? { title: `${bot.name} | Voidcore`, description: bot.summary } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const bot = bots.find((b) => b.slug === slug);
  if (!bot) notFound();

  const chat = `https://wa.me/919572200808?text=${encodeURIComponent(`Hi Voidcore, I'm interested in the ${bot.name}.`)}`;

  return (
    <main className="mx-auto max-w-3xl px-6 pt-36 pb-24">
          <Link
        href="/#bots"
        className="mb-12 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em]
                  text-black/35 dark:text-white/35 hover:text-black dark:hover:text-white
                  transition-colors duration-300"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All bots
      </Link>
      <header className="text-center">
        <h1 className="text-4xl md:text-6xl font-semibold leading-tight">{bot.title}</h1>
        <p className={`mt-6 leading-relaxed ${muted}`}>{bot.intro}</p>
      </header>

  

      <section className="mt-20">
        <h2 className="text-2xl font-semibold mb-10">One day with it</h2>
        <ol className={`border-l ${line}`}>
          {bot.day.map((d) => (
            <li key={d.time} className="relative pl-8 pb-10 last:pb-0">
              <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-black dark:bg-white" />
              <time className={`text-sm ${muted}`}>{d.time}</time>
              <p className="mt-2 w-fit rounded-2xl rounded-tl-sm bg-black/5 dark:bg-white/10 px-4 py-3">{d.message}</p>
              <p className="mt-3 font-medium">{d.action}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24 rounded-3xl bg-black text-white dark:bg-white dark:text-black p-8 md:p-10">
        <h2 className="text-2xl font-semibold mb-6">When it calls you instead</h2>
        <ul className="divide-y divide-white/20 dark:divide-black/20">
          {bot.handoff.map((h) => (
            <li key={h} className="py-4">{h}</li>
          ))}
        </ul>
      </section>

      <section className="mt-24">
        <h2 className="text-2xl font-semibold mb-6">What we need from you</h2>
        <div className="flex flex-wrap gap-3">
          {bot.needs.map((n) => (
            <span key={n} className={`rounded-full border ${line} px-5 py-3 text-sm`}>{n}</span>
          ))}
        </div>
      </section>

      <section className="mt-24">
        {bot.faqs.map((f) => (
          <details key={f.q} className={`border-t ${line} py-5`}>
            <summary className="cursor-pointer font-medium">{f.q}</summary>
            <p className={`mt-3 text-sm ${muted}`}>{f.a}</p>
          </details>
        ))}
      </section>

      <div className="mt-16 text-center">
        <a href={chat} target="_blank" rel="noopener noreferrer"
          className="inline-block rounded-full bg-black text-white dark:bg-white dark:text-black px-8 py-4 text-sm font-semibold">
          Message us about your task
        </a>
      </div>
    </main>
  );
}