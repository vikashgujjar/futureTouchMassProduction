import { Check, BookOpen, Receipt, LineChart, Landmark } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Ledger & Co. — "Finance Trust": cream, forest green, ruled-ledger lines, soft serif. Fraunces + Manrope. */

const p = getPhotos("professional-03");
const links = [
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Team", href: "#team" },
  { label: "Book a call", href: "#call" },
];
const ruled = "[background-image:repeating-linear-gradient(transparent_0,transparent_31px,#1f4d3b14_31px,#1f4d3b14_32px)]";

const plans = [
  { n: "Starter", price: "4,500", for: "Freelancers & sole proprietors", f: ["Monthly bookkeeping (≤ 80 entries)", "GST returns (GSTR-1, 3B)", "Annual ITR filing", "Email support"] },
  { n: "Growth", price: "12,000", for: "Startups & SMEs up to ₹10 Cr", f: ["Bookkeeping on Zoho / Tally", "GST, TDS & PF filings", "Monthly MIS & cash-flow report", "Payroll for up to 25 staff", "Dedicated accountant"], pop: true },
  { n: "Virtual CFO", price: "35,000", for: "Funded & scaling companies", f: ["Everything in Growth", "Board-ready monthly pack", "Budgeting & forecasting", "Investor & audit liaison", "Quarterly CA review meeting"] },
];

function Header() {
  return (
    <header className="bg-[#f5f1e6] font-manrope">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="font-fraunces text-2xl font-semibold text-[#1f4d3b]">Ledger <span className="font-normal italic">&amp; Co.</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium text-[#16211c]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#1f4d3b]">{l.label}</a>)}
          <a href="#call" className="rounded-full bg-[#1f4d3b] px-5 py-2.5 text-[#f5f1e6] hover:bg-[#16211c]">Book a free call</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#1f4d3b]" panelClassName="bg-[#f5f1e6] text-[#16211c] border-b border-[#1f4d3b]/15" linkClassName="font-fraunces text-2xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className={`bg-[#f5f1e6] px-5 pt-10 pb-24 md:px-10 ${ruled}`}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-full border border-[#1f4d3b]/25 bg-white/60 px-4 py-1.5 font-manrope text-sm text-[#1f4d3b]"><Check className="size-4" aria-hidden /> ICAI-registered firm · FRN 128451W</p>
          <h1 className="mt-6 font-fraunces text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.02] font-medium text-[#16211c]">Books that balance. <em className="text-[#1f4d3b]">Sleep</em> that doesn&apos;t get interrupted.</h1>
          <p className="mt-6 max-w-lg font-manrope text-lg text-[#16211c]/70">Chartered accountants for founders and family businesses: bookkeeping, GST, tax and a CFO&apos;s eye on your numbers, for a fixed monthly fee.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-manrope font-semibold">
            <a href="#pricing" className="rounded-full bg-[#1f4d3b] px-7 py-4 text-[#f5f1e6] hover:bg-[#16211c]">See fixed-fee plans</a>
            <a href="#call" className="rounded-full border border-[#1f4d3b] px-7 py-4 text-[#1f4d3b] hover:bg-[#1f4d3b]/5">Talk to a CA</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem]"><Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <Float className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-4 font-manrope shadow-xl">
            <p className="text-xs text-[#16211c]/55">March close · completed</p>
            <p className="mt-1 font-fraunces text-2xl text-[#1f4d3b]">Day 4 ✓</p>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Services() {
  const s = [
    [BookOpen, "Bookkeeping", "Clean books on Zoho, Tally or QuickBooks, reconciled every month.", p.s.accounting],
    [Receipt, "GST & TDS", "Filings, reconciliations with GSTR-2B and notices handled.", p.gallery[4]],
    [Landmark, "Income tax", "Business and personal returns, advance tax and scrutiny support.", p.gallery[1]],
    [LineChart, "Virtual CFO", "MIS, forecasting and fundraising support for growing companies.", p.gallery[3]],
  ] as const;
  return (
    <section id="services" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl"><h2 className="font-fraunces text-5xl font-medium text-[#16211c]">Everything finance, under one roof.</h2></Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([Icon, t, d, ph]) => (
            <StaggerItem key={t} as="article" className="overflow-hidden rounded-3xl bg-[#f5f1e6] font-manrope">
              <div className="relative aspect-[4/3]"><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <div className="p-6">
                <Icon className="size-6 text-[#1f4d3b]" aria-hidden />
                <h3 className="mt-3 font-fraunces text-2xl text-[#16211c]">{t}</h3>
                <p className="mt-1 text-sm text-[#16211c]/65">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className={`bg-[#f5f1e6] px-5 py-24 md:px-10 ${ruled}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <h2 className="font-fraunces text-5xl font-medium text-[#16211c]">Fixed monthly fees</h2>
          <p className="mt-3 font-manrope text-[#16211c]/65">No hourly billing. No surprise invoices. GST extra.</p>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map((pl, i) => (
            <Reveal key={pl.n} delay={i * 0.08} className={`flex flex-col rounded-[2rem] p-8 font-manrope ${pl.pop ? "bg-[#1f4d3b] text-[#f5f1e6] shadow-2xl md:-translate-y-4" : "bg-white text-[#16211c]"}`}>
              {pl.pop && <span className="self-start rounded-full bg-[#f5f1e6] px-3 py-1 text-xs font-semibold text-[#1f4d3b]">Most chosen</span>}
              <h3 className="mt-3 font-fraunces text-3xl">{pl.n}</h3>
              <p className={`text-sm ${pl.pop ? "text-[#f5f1e6]/70" : "text-[#16211c]/60"}`}>{pl.for}</p>
              <p className="mt-6 font-fraunces text-5xl">₹{pl.price}<span className="font-manrope text-base opacity-60">/mo</span></p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {pl.f.map((f) => <li key={f} className="flex gap-2"><Check className={`size-4 shrink-0 ${pl.pop ? "text-[#a7d7b8]" : "text-[#1f4d3b]"}`} aria-hidden />{f}</li>)}
              </ul>
              <a href="#call" className={`mt-8 rounded-full py-3 text-center font-semibold ${pl.pop ? "bg-[#f5f1e6] text-[#1f4d3b] hover:bg-white" : "bg-[#1f4d3b] text-[#f5f1e6] hover:bg-[#16211c]"}`}>Choose {pl.n}</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  const t = [[p.team[0], "CA Nandini Iyer", "Founding partner · 18 yrs"], [p.team[2], "CA Rohan Bhat", "Partner, tax & advisory"], [p.tall, "CA Sara Thomas", "Head of Virtual CFO"]] as const;
  return (
    <section id="team" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-fraunces text-5xl font-medium text-[#16211c]">The people behind your numbers</h2></Reveal>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {t.map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.1} className="flex items-center gap-5 rounded-3xl border border-[#1f4d3b]/15 p-4 font-manrope">
              <span className="relative size-24 shrink-0 overflow-hidden rounded-2xl"><Photo photo={ph} sizes="96px" className="object-cover" frameClassName="absolute inset-0" /></span>
              <div><h3 className="font-fraunces text-xl text-[#16211c]">{n}</h3><p className="text-sm text-[#16211c]/60">{r}</p></div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 rounded-[2rem] bg-[#f5f1e6] p-8 md:p-12">
          <p className="font-fraunces text-3xl leading-snug text-[#16211c] italic">“We closed our seed round in six weeks. The data room Ledger built had every investor question answered before it was asked.”</p>
          <p className="mt-5 font-manrope text-sm text-[#16211c]/60">— Founder, D2C skincare brand, Bengaluru</p>
        </Reveal>
      </div>
    </section>
  );
}

function Call() {
  return (
    <section id="call" className="bg-[#1f4d3b] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-fraunces text-5xl font-medium text-[#f5f1e6]">Book a free 30-minute call</h2>
          <p className="mt-4 font-manrope text-[#f5f1e6]/75">We&apos;ll review your current books and compliance and tell you honestly which plan you need, if any.</p>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-[#f5f1e6] p-6 font-manrope md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "company", label: "Business name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "turnover", label: "Annual turnover", type: "select", options: ["Under ₹50 L", "₹50 L – ₹2 Cr", "₹2 – 10 Cr", "Above ₹10 Cr"], required: true, half: true },
            { name: "date", label: "Preferred date", type: "date", half: true },
          ]}
          labelClassName="text-sm font-medium text-[#16211c]"
          inputClassName="rounded-xl border border-[#1f4d3b]/20 bg-white px-4 py-3 text-[#16211c] focus:border-[#1f4d3b]"
          buttonClassName="w-full rounded-full bg-[#1f4d3b] py-4 font-semibold text-[#f5f1e6] hover:bg-[#16211c]"
          submitLabel="Book my call"
          successClassName="text-[#16211c]"
          successTitle="You're booked"
          successMessage="A calendar invite with a video link is on its way."
        />
      </div>
    </section>
  );
}

function Deadlines() {
  const d = [
    ["11th", "GSTR-1", "Outward supplies for the previous month"],
    ["15th", "TDS payment & PF", "Deposit deducted tax and provident fund"],
    ["20th", "GSTR-3B", "Monthly summary return and tax payment"],
    ["15 Jun · Sep · Dec · Mar", "Advance tax", "Quarterly instalments for businesses"],
  ];
  return (
    <section id="deadlines" className="bg-[#f5f1e6] px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-fraunces text-5xl font-medium text-[#16211c]">Dates we never miss</h2>
        <p className="mt-3 max-w-lg text-[#16211c]/65">We track every due date and remind you a week ahead. Here are the regulars.</p>
        <div className="mt-12 border-t-2 border-[#1f4d3b]">
          {d.map(([dt, t, s], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.07} className="grid gap-2 border-b border-[#1f4d3b]/25 py-5 md:grid-cols-[220px_1fr_2fr]">
              <span className="font-fraunces text-xl text-[#1f4d3b]">{dt}</span>
              <span className="font-semibold text-[#16211c]">{t}</span>
              <span className="text-[#16211c]/65">{s}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-fraunces text-5xl font-medium text-[#16211c]">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Which accounting software do you work with?", content: "We work in whatever you already use, and can migrate you to cloud accounting if spreadsheets are holding you back." },
              { title: "Do I need to send paper bills?", content: "No. Snap a photo or forward the email to your dedicated inbox and we book it within two working days." },
              { title: "Can you help with a tax notice?", content: "Yes. Send us the notice and we'll draft the response and represent you before the department if needed." },
            ]}
            itemClassName="border-b border-[#16211c]/15"
            buttonClassName="py-5 font-fraunces text-xl text-[#16211c]"
            panelClassName="pb-5 text-[#16211c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#16211c] px-5 py-10 font-manrope text-sm text-[#f5f1e6]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-fraunces text-xl text-[#f5f1e6]">Ledger &amp; Co. Chartered Accountants</p>
        <p>Koregaon Park, Pune · hello@ledgerco.in</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Professional03() {
  return (
    <div className="bg-[#f5f1e6]">
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Team />
        <Deadlines />
        <Faq />
        <Call />
      </main>
      <Footer />
    </div>
  );
}
