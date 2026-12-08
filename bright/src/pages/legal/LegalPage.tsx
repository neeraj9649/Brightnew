import type { ReactNode } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import { contactChannels } from "../../data/contact";

type LegalSection = { id: string; title: string; body: ReactNode };

type LegalPageProps = {
  title: string;
  description: string;
  sections: LegalSection[];
  related: { to: string; label: string };
};

const textLink = "font-semibold text-ink underline decoration-gold decoration-2 underline-offset-4";

export function LegalEmail() {
  const [email] = contactChannels.email.lines;
  return <a className={`break-words ${textLink}`} href={email.href}>{email.text}</a>;
}

export default function LegalPage({ title, description, sections, related }: LegalPageProps) {
  return (
    <article className="bg-cream font-sans">
      <Helmet>
        <title>{title} | Bright Wings Travel &amp; Tourism</title>
        <meta name="description" content={description} />
      </Helmet>
      <header className="bg-linear-to-br from-navy to-primary-color px-4 py-12 text-white sm:px-6 sm:py-18">
        <div className="mx-auto max-w-6xl">
          <div className="mb-5 h-1 w-12 rounded-full bg-gold" aria-hidden="true" />
          <h1 className="font-display text-4xl font-bold sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">{description}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-8">
        <nav aria-label="On this page" className="self-start rounded-2xl border border-gold/25 bg-white p-5 lg:sticky lg:top-26">
          <p className="mb-3 font-semibold text-ink">On this page</p>
          <ul className="space-y-1 text-sm">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <a href={`#${id}`} className="block rounded-md px-2 py-1.5 text-gray hover:bg-cream hover:text-ink focus-visible:outline-2 focus-visible:outline-ink">
                  {title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 rounded-2xl border border-gold/25 bg-white px-5 sm:px-9">
          {sections.map(({ id, title, body }) => (
            <section key={id} id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className="scroll-mt-26 border-b border-gold/20 py-7">
              <h2 id={`${id}-heading`} className="font-heading text-2xl text-ink sm:text-3xl">{title}</h2>
              <div className="mt-3 space-y-3 text-sm leading-7 text-gray sm:text-base">{body}</div>
            </section>
          ))}
          <Link to={related.to} className="my-6 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-navy hover:bg-gold-dark">
            {related.label} <LuArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
