import { TrendingUp, Factory, ShoppingBag, HeartPulse, Cpu, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Northstar Consulting — "Consulting Corporate": navy, teal, metric-led case studies, insights grid. Plus Jakarta Sans. */

const p = getPhotos("professional-04");
const links = [
  { label: "Capabilities", href: "#capabilities" },
  { label: "Case studies", href: "#cases" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

const cases = [
  { label: "Manufacturing", icon: Factory, client: "Auto-components group, ₹4,200 Cr revenue", ch: "Margins eroding across 9 plants as steel prices rose.", res: [["+4.1 pts", "EBITDA margin"], ["₹186 Cr", "annual savings"], ["7 mo", "to full run-rate"]] },
  { label: "Retail", icon: ShoppingBag, client: "Fashion retailer, 320 stores", ch: "Online growth cannibalising stores with no shared inventory.", res: [["+22%", "full-price sell-through"], ["−31%", "dead stock"], ["2.3×", "omnichannel orders"]] },
  { label: "Healthcare", icon: HeartPulse, client: "Hospital chain, 14 hospitals", ch: "Bed occupancy below 65% despite long OPD queues.", res: [["+11 pts", "occupancy"], ["−38%", "discharge time"], ["₹92 Cr", "added revenue"]] },
  { label: "Technology", icon: Cpu, client: "B2B SaaS, Series C", ch: "Sales cycles lengthening; CAC payback above 30 months.", res: [["−40%", "CAC payback"], ["+18%", "net revenue retention"], ["3", "new verticals launched"]] },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#0b1f33]/10 bg-white/90 font-jakarta backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-extrabold text-[#0b1f33]">
          <svg viewBox="0 0 24 24" className="size-7 text-[#0f8b8d]" aria-hidden><path fill="currentColor" d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" /></svg>
          Northstar
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm font-medium text-[#0b1f33]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#0f8b8d]">{l.label}</a>)}
          <a href="#contact" className="rounded-lg bg-[#0b1f33] px-5 py-2.5 text-white hover:bg-[#0f8b8d]">Talk to a partner</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#0b1f33]" panelClassName="bg-white text-[#0b1f33] border-b border-[#0b1f33]/10" linkClassName="text-xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#0b1f33] px-5 pt-20 pb-28 md:px-10">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <Photo photo={p.s.consulting} priority sizes="50vw" className="object-cover" frameClassName="absolute inset-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1f33] to-[#0b1f33]/20" />
      </div>
      <div className="relative mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wider text-[#5fd4d6] uppercase">Strategy · Operations · Transformation</p>
          <h1 className="mt-5 font-jakarta text-[clamp(2.6rem,5.5vw,4.8rem)] leading-[1.05] font-extrabold text-white">We measure our work in your P&amp;L, not in slides.</h1>
          <p className="mt-6 max-w-lg font-jakarta text-lg text-white/70">Management consultants for India&apos;s mid-market leaders. 60% of our fees are tied to the outcomes we agree up front.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-jakarta font-semibold">
            <a href="#cases" className="rounded-lg bg-[#0f8b8d] px-7 py-4 text-white hover:bg-white hover:text-[#0b1f33]">See case studies</a>
            <a href="#contact" className="rounded-lg border border-white/30 px-7 py-4 text-white hover:border-white">Talk to a partner</a>
          </div>
        </Reveal>
        <Reveal delay={0.2} className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-white/15 pt-8 font-jakarta">
          {[[140, "+", "engagements"], [2.4, "×", "average ROI on fees"], [86, "%", "repeat clients"]].map(([n, s, l]) => (
            <div key={l as string}>
              <CountUp to={n as number} suffix={s as string} className="text-4xl font-extrabold text-white" />
              <p className="mt-1 text-sm text-white/55">{l as string}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Capabilities() {
  const c = [
    [p.gallery[0], "Growth strategy", "Market entry, portfolio choices and M&A screening."],
    [p.about, "Operations excellence", "Lean, procurement and supply-chain redesign."],
    [p.gallery[4], "Organisation & people", "Operating models, spans and layers, leadership."],
    [p.s.office, "Digital & analytics", "Pricing engines, demand forecasting and dashboards."],
  ] as const;
  return (
    <section id="capabilities" className="bg-[#f4f7fa] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-jakarta text-4xl font-extrabold text-[#0b1f33] md:text-5xl">Capabilities</h2>
          <p className="max-w-sm font-jakarta text-[#0b1f33]/60">Senior-led teams of 3–6. Partners on the ground every week.</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {c.map(([ph, t, d]) => (
            <StaggerItem key={t} as="article" className="group overflow-hidden rounded-2xl bg-white font-jakarta shadow-sm">
              <div className="relative aspect-[4/3] overflow-hidden"><Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
              <div className="p-5">
                <h3 className="flex items-center justify-between font-bold text-[#0b1f33]">{t}<ArrowUpRight className="size-4 text-[#0f8b8d] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></h3>
                <p className="mt-1 text-sm text-[#0b1f33]/60">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Cases() {
  return (
    <section id="cases" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-jakarta text-4xl font-extrabold text-[#0b1f33] md:text-5xl">Case studies</h2></Reveal>
        <Tabs
          listClassName="mt-8 flex flex-wrap gap-2 font-jakarta"
          tabClassName="rounded-lg border border-[#0b1f33]/15 px-4 py-2.5 text-sm font-semibold text-[#0b1f33]/70"
          activeClassName="text-white! border-transparent"
          indicatorClassName="rounded-lg bg-[#0f8b8d]"
          panelClassName="mt-10"
          tabs={cases.map((c) => ({
            label: c.label,
            content: (
              <div className="grid gap-8 rounded-3xl bg-[#f4f7fa] p-6 font-jakarta md:grid-cols-[1fr_1.4fr] md:p-10">
                <div>
                  <c.icon className="size-9 text-[#0f8b8d]" aria-hidden />
                  <p className="mt-4 text-sm font-semibold text-[#0f8b8d]">{c.client}</p>
                  <h3 className="mt-2 text-2xl font-bold text-[#0b1f33]">{c.ch}</h3>
                </div>
                <div className="grid gap-4 sm:grid-cols-3">
                  {c.res.map(([n, l]) => (
                    <div key={l} className="rounded-2xl bg-white p-5">
                      <TrendingUp className="size-5 text-[#0f8b8d]" aria-hidden />
                      <p className="mt-3 text-3xl font-extrabold text-[#0b1f33]">{n}</p>
                      <p className="text-sm text-[#0b1f33]/60">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Insights() {
  const a = [
    [p.gallery[5], "Pricing", "Why India's mid-market leaves 3% of revenue on the table", "8 min read"],
    [p.gallery[1], "Supply chain", "China+1 in practice: what 40 CXOs told us", "12 min read"],
    [p.s.accounting, "Finance", "Zero-based budgeting without the trauma", "6 min read"],
  ] as const;
  return (
    <section id="insights" className="bg-[#f4f7fa] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-jakarta text-4xl font-extrabold text-[#0b1f33] md:text-5xl">Insights</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {a.map(([ph, tag, t, r], i) => (
            <Reveal key={t} delay={i * 0.08} className="group font-jakarta">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl"><Photo photo={ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
              <p className="mt-4 text-xs font-bold tracking-wider text-[#0f8b8d] uppercase">{tag} · {r}</p>
              <h3 className="mt-2 text-xl font-bold text-[#0b1f33] group-hover:underline">{t}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[#0b1f33] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-jakarta text-4xl font-extrabold text-white md:text-5xl">Talk to a partner</h2>
          <p className="mt-4 font-jakarta text-white/65">A 45-minute conversation about your biggest problem. No pitch deck, no junior analysts.</p>
          <div className="mt-8 flex items-center gap-4 font-jakarta">
            <span className="relative size-16 overflow-hidden rounded-full"><Photo photo={p.team[1]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="text-sm text-white/70"><span className="block font-semibold text-white">Aditi Narang</span>Managing Partner, Mumbai</p>
          </div>
        </Reveal>
        <ContactForm
          className="rounded-2xl bg-white p-6 font-jakarta md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "title", label: "Title", type: "text", required: true, half: true },
            { name: "company", label: "Company", type: "text", required: true, half: true },
            { name: "email", label: "Work email", type: "email", required: true, half: true },
            { name: "topic", label: "Topic", type: "select", options: ["Growth strategy", "Operations", "Organisation", "Digital & analytics", "Something else"], required: true },
            { name: "msg", label: "What's on your mind?", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-sm font-semibold text-[#0b1f33]"
          inputClassName="rounded-lg border border-[#0b1f33]/15 bg-[#f4f7fa] px-4 py-3 text-[#0b1f33] focus:border-[#0f8b8d]"
          buttonClassName="w-full rounded-lg bg-[#0f8b8d] py-4 font-bold text-white hover:bg-[#0b1f33]"
          submitLabel="Request a conversation"
          successClassName="text-[#0b1f33]"
          successTitle="Thank you"
          successMessage="A partner's office will be in touch within two business days."
        />
      </div>
    </section>
  );
}

function Industries() {
  const i = [
    ["Manufacturing", "34 engagements", "Plant footprint, procurement and working capital."],
    ["Financial services", "28 engagements", "Digital lending, risk and branch network design."],
    ["Consumer & retail", "22 engagements", "Pricing, assortment and D2C growth."],
    ["Healthcare", "15 engagements", "Hospital operations and payer strategy."],
  ];
  return (
    <section id="industries" className="bg-white px-5 py-24 font-jakarta md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-jakarta text-4xl font-extrabold text-[#0b1f33] md:text-5xl">Industries we know deeply</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {i.map(([t, n, d], k) => (
            <Reveal key={t} delay={k * 0.08} className="rounded-2xl border border-[#0b1f33]/10 p-6 transition hover:border-[#0f8b8d]">
              <p className="text-sm font-semibold text-[#0f8b8d]">{n}</p>
              <h3 className="mt-2 text-xl font-bold text-[#0b1f33]">{t}</h3>
              <p className="mt-2 text-sm text-[#0b1f33]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Approach() {
  const s = [
    ["Weeks 1–2", "Diagnose", "Data deep-dive and 40+ stakeholder interviews."],
    ["Weeks 3–6", "Design", "Options tested with your leadership, not presented to them."],
    ["Weeks 7–12", "Deliver", "Pilots with clear KPIs, owned by your teams."],
    ["Month 4+", "Sustain", "Quarterly check-ins until targets are met."],
  ];
  return (
    <section id="approach" className="bg-[#0b1f33] px-5 py-24 font-jakarta text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-jakarta text-4xl font-extrabold md:text-5xl">How an engagement runs</h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/10 md:grid-cols-4">
          {s.map(([w, t, d], i) => (
            <Reveal key={t} variant="up" delay={i * 0.08} className="bg-[#0b1f33] p-6">
              <p className="text-xs font-semibold tracking-widest text-[#5fd4d6] uppercase">{w}</p>
              <h3 className="mt-3 text-2xl font-bold">{t}</h3>
              <p className="mt-2 text-sm text-white/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0b1f33] px-5 py-10 font-jakarta text-sm text-white/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-extrabold text-white">Northstar Consulting</p>
        <p>Mumbai · Bengaluru · Gurugram · Singapore</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Professional04() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Capabilities />
        <Cases />
        <Insights />
        <Industries />
        <Approach />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
