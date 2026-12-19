import { ArrowRight, Mic, Mail } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { SplitWords, Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Clarity Business Coaching — "Personal Brand": warm beige, burnt orange, editorial serif, first-person voice. Instrument Serif + Figtree. */

const p = getPhotos("professional-07");
const links = [
  { label: "About", href: "#about" },
  { label: "Programmes", href: "#programmes" },
  { label: "Stories", href: "#stories" },
  { label: "Discovery call", href: "#call" },
];

function Header() {
  return (
    <header className="bg-[#f3ece2] font-figtree">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <a href="#top" className="font-instrument-serif text-3xl text-[#1c1714]">Anaya Kapoor<span className="text-[#e2582c]">.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#1c1714]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#e2582c]">{l.label}</a>)}
          <a href="#call" className="rounded-full bg-[#1c1714] px-5 py-2.5 text-[#f3ece2] hover:bg-[#e2582c]">Book a discovery call</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#1c1714]" panelClassName="bg-[#f3ece2] text-[#1c1714]" linkClassName="font-instrument-serif text-5xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f3ece2] px-5 pt-8 pb-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-end gap-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal><p className="font-figtree text-sm tracking-[0.2em] text-[#e2582c] uppercase">Business coaching for founders</p></Reveal>
          <h1 className="mt-6 font-instrument-serif text-[clamp(3.2rem,8vw,7rem)] leading-[0.95] text-[#1c1714]">
            <SplitWords text="Build a business that doesn't need you every hour." />
          </h1>
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-md font-figtree text-lg text-[#1c1714]/70">I help founders of ₹5–100 crore companies hire leaders, set a clear strategy and get their weekends back. Twelve years, 210 founders.</p>
            <a href="#call" className="group mt-8 inline-flex items-center gap-3 font-figtree text-lg font-semibold text-[#1c1714]">
              <span className="grid size-12 place-items-center rounded-full bg-[#e2582c] text-white transition group-hover:translate-x-1"><ArrowRight className="size-5" aria-hidden /></span>
              Book a free discovery call
            </a>
          </Reveal>
        </div>
        <Reveal variant="clip" className="relative">
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full"><Photo photo={p.tall} priority sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <p className="absolute -bottom-4 -left-4 rotate-[-4deg] rounded-full bg-[#1c1714] px-5 py-2 font-instrument-serif text-xl text-[#f3ece2] italic">hi, I&apos;m Anaya</p>
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-[#1c1714] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal className="relative aspect-[4/5] overflow-hidden"><Parallax offset={30} className="absolute inset-0"><Photo photo={p.about} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute -inset-8" /></Parallax></Reveal>
        <Reveal delay={0.1} className="self-center font-figtree text-lg leading-relaxed text-[#f3ece2]/80">
          <p className="font-instrument-serif text-4xl leading-tight text-[#f3ece2]">I&apos;ve been the founder working 90-hour weeks. <em className="text-[#e2582c]">It isn&apos;t a strategy.</em></p>
          <p className="mt-6">I built and sold a logistics company in my thirties, and only learned how to step back after nearly burning out. Since 2014 I&apos;ve coached founders through the same transition: from doing everything to designing the business.</p>
          <p className="mt-4">My work is practical. We set a one-page plan, build your leadership team and install a weekly rhythm that keeps everyone accountable — including you.</p>
          <p className="mt-6 text-sm text-[#f3ece2]/50">ICF Professional Certified Coach · EO Mumbai forum facilitator</p>
        </Reveal>
      </div>
    </section>
  );
}

function Programmes() {
  const pr = [
    ["01", "1:1 Founder Coaching", "Fortnightly sessions for six months, with WhatsApp access between calls.", "₹1,80,000 / 6 months"],
    ["02", "Leadership Team Offsite", "A two-day facilitated offsite to set annual priorities and owners.", "₹2,40,000 / offsite"],
    ["03", "The Founder Circle", "Eight founders, one evening a month, a year of peer accountability.", "₹96,000 / year"],
  ];
  return (
    <section id="programmes" className="bg-[#f3ece2] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-instrument-serif text-6xl text-[#1c1714]">Ways we can work together</h2></Reveal>
        <div className="mt-12 border-t border-[#1c1714]/20">
          {pr.map(([n, t, d, price], i) => (
            <Reveal key={n} delay={i * 0.08} className="group grid gap-4 border-b border-[#1c1714]/20 py-8 font-figtree md:grid-cols-[4rem_1fr_1.2fr_auto] md:items-baseline">
              <span className="font-instrument-serif text-3xl text-[#e2582c]">{n}</span>
              <h3 className="font-instrument-serif text-4xl text-[#1c1714] transition group-hover:italic">{t}</h3>
              <p className="text-[#1c1714]/65">{d}</p>
              <p className="text-sm font-semibold whitespace-nowrap text-[#1c1714]">{price}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories() {
  const s = [
    [p.team[0], "Vikram, CEO of a 140-person SaaS company", "In eight months I went from approving every hire to having a leadership team that runs the weekly meeting without me."],
    [p.team[1], "Shreya, founder of a D2C home brand", "Revenue grew 2.4× and I took my first two-week holiday in six years. The one-page plan is still on my wall."],
    [p.team[2], "Arvind, MD of a family manufacturing business", "Anaya helped my father and me agree on succession — something three consultants before her could not."],
  ] as const;
  return (
    <section id="stories" className="bg-white px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-instrument-serif text-6xl text-[#1c1714]">Founders, in their words</h2></Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {s.map(([ph, who, q], i) => (
            <Reveal key={who} delay={i * 0.1} className="flex flex-col rounded-3xl bg-[#f3ece2] p-7 font-figtree">
              <p className="flex-1 font-instrument-serif text-2xl leading-snug text-[#1c1714]">“{q}”</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="relative size-12 overflow-hidden rounded-full"><Photo photo={ph} sizes="48px" className="object-cover" frameClassName="absolute inset-0" /></span>
                <p className="text-sm text-[#1c1714]/65">{who}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Media() {
  return (
    <section className="bg-[#e2582c] px-5 py-16 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
        <Reveal className="flex items-start gap-4 rounded-3xl bg-[#1c1714] p-7 font-figtree text-[#f3ece2]">
          <Mic className="size-8 shrink-0 text-[#e2582c]" aria-hidden />
          <div><h3 className="font-instrument-serif text-3xl">The Unbusy Founder podcast</h3><p className="mt-1 text-sm text-[#f3ece2]/65">Weekly, 30 minutes. 118 episodes with founders who learned to delegate.</p></div>
        </Reveal>
        <Reveal delay={0.1} className="flex items-start gap-4 rounded-3xl bg-[#f3ece2] p-7 font-figtree text-[#1c1714]">
          <Mail className="size-8 shrink-0 text-[#e2582c]" aria-hidden />
          <div><h3 className="font-instrument-serif text-3xl">Sunday Clarity letter</h3><p className="mt-1 text-sm text-[#1c1714]/65">One idea every Sunday, read by 9,400 founders. Sign up in the form below.</p></div>
        </Reveal>
      </div>
    </section>
  );
}

function Call() {
  return (
    <section id="call" className="bg-[#f3ece2] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-instrument-serif text-6xl leading-none text-[#1c1714]">Let&apos;s talk for <em className="text-[#e2582c]">30 minutes.</em></h2>
          <p className="mt-6 font-figtree text-lg text-[#1c1714]/70">No pitch. We&apos;ll look at where you are, where you want to be, and whether coaching is the right next step.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl"><Photo photo={p.gallery[5]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-white p-6 font-figtree md:p-8"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "size", label: "Team size", type: "select", options: ["Under 20", "20 – 100", "100 – 500", "500+"], required: true, half: true },
            { name: "goal", label: "What would change if this year went brilliantly?", type: "textarea", rows: 4 },
            { name: "letter", label: "Newsletter", type: "select", options: ["Yes, send me the Sunday letter", "No thanks"] },
          ]}
          labelClassName="text-sm font-medium text-[#1c1714]"
          inputClassName="rounded-xl border border-[#1c1714]/15 bg-[#f3ece2]/50 px-4 py-3 text-[#1c1714] focus:border-[#e2582c]"
          buttonClassName="w-full rounded-full bg-[#e2582c] py-4 font-semibold text-white hover:bg-[#1c1714]"
          submitLabel="Request my call"
          successClassName="text-[#1c1714]"
          successTitle="Talk soon ✨"
          successMessage="You'll get a calendar link to pick a time that suits you."
        />
      </div>
    </section>
  );
}

function Fit() {
  const yes = ["You run a business with 10 to 200 people", "You've hit a ceiling and know it's you, not the market", "You're ready to be challenged, every fortnight"];
  const no = ["You want someone to tell you you're doing great", "You're looking for a quick hack or a script", "You won't make time for the work between sessions"];
  return (
    <section id="fit" className="bg-white px-5 py-24 font-figtree md:px-8">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-instrument-serif text-6xl text-[#1c1714]">
          Is this <span className="text-[#e2582c] italic">for you?</span>
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Reveal variant="left" className="rounded-3xl bg-[#f3ece2] p-8">
            <h3 className="font-instrument-serif text-3xl text-[#1c1714]">It&apos;s a fit if…</h3>
            <ul className="mt-5 space-y-3">
              {yes.map((x) => (
                <li key={x} className="flex gap-3 text-[#1c1714]/80">
                  <span className="text-[#e2582c]">✓</span>
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal variant="right" delay={0.1} className="rounded-3xl border border-[#1c1714]/15 p-8">
            <h3 className="font-instrument-serif text-3xl text-[#1c1714]">It&apos;s not, if…</h3>
            <ul className="mt-5 space-y-3">
              {no.map((x) => (
                <li key={x} className="flex gap-3 text-[#1c1714]/60">
                  <span>✕</span>
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1c1714] px-5 py-10 font-figtree text-sm text-[#f3ece2]/55 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-instrument-serif text-2xl text-[#f3ece2]">Clarity Business Coaching</p>
        <a href="mailto:anaya@claritycoaching.in" className="hover:text-[#e2582c]">anaya@claritycoaching.in</a>
        <p>© 2026 · Mumbai</p>
      </div>
    </footer>
  );
}

export default function Professional07() {
  return (
    <div className="bg-[#f3ece2]">
      <Header />
      <main>
        <Hero />
        <About />
        <Programmes />
        <Stories />
        <Media />
        <Fit />
        <Call />
      </main>
      <Footer />
    </div>
  );
}
