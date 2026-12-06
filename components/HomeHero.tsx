"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

/**
 * The first screen of the home page.
 *
 * Before this, the page opened on the assistants block: a visitor's first
 * words were "Assistants for pros", followed immediately by ten cards. What
 * the company does, who for, and what happens after a request were nowhere on
 * the page -- the reader had to infer all three from the cards.
 *
 * Deliberately no numbers and no customer names: there are no paying
 * customers yet, and invented proof on the first screen is the one thing that
 * cannot be walked back. The three facts under the buttons are things that are
 * true today.
 */
export default function HomeHero() {
  const { t } = useLanguage();

  return (
    <section className="border-b border-gray-100 bg-gray-50 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
          {t.homeHeroTitle}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-700">
          {t.homeHeroText}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            href="#consultation"
            className="inline-flex items-center rounded-md bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
          >
            {t.homeHeroPrimary}
          </a>
          <Link
            href="/director-assistant"
            className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 hover:border-gray-400"
          >
            {t.homeHeroSecondary}
            <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden />
          </Link>
        </div>

        <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-8">
          {t.homeHeroFacts.map((fact) => (
            <li key={fact} className="flex gap-2.5 text-sm text-gray-700">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-gray-900"
                strokeWidth={2}
                aria-hidden
              />
              <span>{fact}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
