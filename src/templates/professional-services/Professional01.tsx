import { Scale, Landmark, Building2, Gavel, ShieldCheck, Briefcase } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Mehta & Associates — "Legal Authority": parchment, burgundy, navy, classical rules and small caps. EB Garamond + Inter Tight. */

const p = getPhotos("professional-01");
const links = [
  { label: "Practice areas", href: "#practice" },
  { label: "Our counsel", href: "#counsel" },
  { label: "Matters", href: "#matters" },
  { label: "Consultation", href: "#consult" },
];

const practice = [
  [Briefcase, "Corporate & commercial", "M&A, joint ventures, shareholder agreements and regulatory approvals."],
  [Gavel, "Litigation & arbitration", "Commercial disputes before the Bombay High Court, NCLT and arbitral tribunals."],
  [Building2, "Real estate", "Title diligence, RERA compliance, development agreements and conveyancing."],
  [Landmark, "Banking & insolvency", "IBC proceedings, SARFAESI recoveries and debt restructuring."],
  [ShieldCheck, "Employment", "Policies, POSH compliance, terminations and labour-court representation."],
  [Scale, "Private client", "Wills, trusts, succession and family settlements."],
] as const;

function Header() {
  return (
    <header className="border-b border-[#0f1b33]/15 bg-[#f7f5f0] font-inter-tight">
      <div className="border-b border-[#0f1b33]/10 bg-[#0f1b33] py-2 text-center text-[11px] tracking-[0.3em] text-[#f7f5f0]/75 uppercase">Advocates & Solicitors · Mumbai · New Delhi · Est. 1974</div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="font-garamond text-3xl text-[#0f1b33]">Mehta <span className="text-[#6d1a2a] italic">&amp;</span> Associates</a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#0f1b33]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#6d1a2a]">{l.label}</a>)}
          <a href="#consult" className="border border-[#6d1a2a] px-5 py-2.5 text-[#6d1a2a] hover:bg-[#6d1a2a] hover:text-[#f7f5f0]">Request a consultation</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#0f1b33]" panelClassName="bg-[#f7f5f0] text-[#0f1b33]" linkClassName="font-garamond text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f7f5f0] px-5 pt-16 pb-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          <p className="text-xs tracking-[0.35em] text-[#6d1a2a] uppercase">Counsel of record for fifty years</p>
          <h1 className="mt-6 font-garamond text-[clamp(3rem,6.5vw,5.8rem)] leading-[1.02] text-[#0f1b33]">Considered advice. <em className="text-[#6d1a2a]">Decisive</em> advocacy.</h1>
          <div className="mt-8 h-px w-24 bg-[#6d1a2a]" />
          <p className="mt-8 max-w-lg font-inter-tight text-lg leading-relaxed text-[#0f1b33]/70">A full-service law firm advising listed companies, family businesses and individuals on their most consequential matters.</p>
          <div className="mt-10 flex flex-wrap gap-4 font-inter-tight text-sm">
            <a href="#consult" className="bg-[#6d1a2a] px-7 py-4 text-[#f7f5f0] hover:bg-[#0f1b33]">Request a consultation</a>
            <a href="#practice" className="border-b border-[#0f1b33] px-1 py-4 text-[#0f1b33] hover:text-[#6d1a2a]">Our practice areas →</a>
          </div>
        </Reveal>
        <Reveal variant="clip" className="relative">
          <div className="relative aspect-[4/5] overflow-hidden"><Photo photo={p.gallery[4]} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <div className="absolute -bottom-6 -left-6 hidden bg-[#0f1b33] p-6 text-[#f7f5f0] md:block">
            <p className="font-garamond text-5xl">50</p>
            <p className="text-xs tracking-[0.25em] text-[#f7f5f0]/70 uppercase">Years in practice</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Practice() {
  return (
    <section id="practice" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center">
          <p className="text-xs tracking-[0.35em] text-[#6d1a2a] uppercase">Practice areas</p>
          <h2 className="mt-3 font-garamond text-5xl text-[#0f1b33]">Where we advise</h2>
        </Reveal>
        <Stagger className="mt-14 grid gap-px bg-[#0f1b33]/12 sm:grid-cols-2 lg:grid-cols-3">
          {practice.map(([Icon, t, d]) => (
            <StaggerItem key={t} as="article" className="group bg-white p-8 transition hover:bg-[#0f1b33]">
              <Icon className="size-7 text-[#6d1a2a] transition group-hover:text-[#e5b8c0]" aria-hidden />
              <h3 className="mt-5 font-garamond text-2xl text-[#0f1b33] transition group-hover:text-[#f7f5f0]">{t}</h3>
              <p className="mt-2 font-inter-tight text-sm text-[#0f1b33]/65 transition group-hover:text-[#f7f5f0]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section className="relative overflow-hidden bg-[#0f1b33] px-5 py-28 md:px-10">
      <Parallax offset={50} className="absolute inset-0 opacity-25"><Photo photo={p.gallery[0]} sizes="100vw" className="object-cover" frameClassName="absolute -inset-16" /></Parallax>
      <Reveal className="relative mx-auto max-w-4xl text-center">
        <p className="font-garamond text-[clamp(2rem,4vw,3.4rem)] leading-tight text-[#f7f5f0] italic">“The best litigation strategy is often the one that keeps you out of court. When it doesn&apos;t, be the best-prepared party in the room.”</p>
        <p className="mt-8 font-inter-tight text-xs tracking-[0.3em] text-[#f7f5f0]/60 uppercase">— Harish Mehta, founding partner, 1974</p>
      </Reveal>
    </section>
  );
}

function Counsel() {
  const c = [
    [p.tall, "Priya Mehta", "Managing Partner", "Corporate & M&A · LL.M., Harvard"],
    [p.team[1], "Anjali Deshmukh", "Partner", "Litigation & arbitration · Bombay High Court"],
    [p.team[2], "Kabir Rao", "Senior Associate", "Real estate & RERA"],
  ] as const;
  return (
    <section id="counsel" className="bg-[#f7f5f0] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-garamond text-5xl text-[#0f1b33]">Our counsel</h2></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {c.map(([ph, n, r, d], i) => (
            <Reveal key={n} delay={i * 0.1} className="font-inter-tight">
              <div className="relative aspect-[3/4] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
              <p className="mt-5 text-xs tracking-[0.25em] text-[#6d1a2a] uppercase">{r}</p>
              <h3 className="mt-1 font-garamond text-3xl text-[#0f1b33]">{n}</h3>
              <p className="text-sm text-[#0f1b33]/60">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Matters() {
  return (
    <section id="matters" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2">
        <div>
          <Reveal><h2 className="font-garamond text-5xl text-[#0f1b33]">Representative matters</h2></Reveal>
          <div className="mt-10 grid grid-cols-2 gap-8 border-y border-[#0f1b33]/15 py-8 font-inter-tight">
            {[[1200, "+", "matters concluded"], [38, "", "lawyers"], [9400, " Cr", "₹ transaction value (FY25)"], [4, "", "offices"]].map(([n, s, l]) => (
              <Reveal key={l as string}>
                <CountUp to={n as number} suffix={s as string} className="font-garamond text-5xl text-[#6d1a2a]" />
                <p className="mt-1 text-sm text-[#0f1b33]/60">{l as string}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="relative mt-8 aspect-[16/9] overflow-hidden"><Photo photo={p.gallery[2]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        </div>
        <Reveal delay={0.1}>
          <Accordion
            className="font-inter-tight"
            itemClassName="border-b border-[#0f1b33]/15"
            buttonClassName="py-6 text-left font-garamond text-2xl text-[#0f1b33]"
            panelClassName="pb-6 text-[#0f1b33]/70"
            defaultOpen={0}
            items={[
              { title: "Acquisition of a specialty-chemicals business", meta: "Corporate · 2025", content: "Advised the acquirer on a ₹1,850 crore share purchase, including CCI approval and a carve-out of two manufacturing units." },
              { title: "Arbitration award upheld", meta: "Arbitration · 2024", content: "Successfully defended a ₹320 crore construction award against a Section 34 challenge before the Bombay High Court." },
              { title: "Resolution plan for a textile mill", meta: "Insolvency · 2024", content: "Represented the successful resolution applicant through CIRP, securing NCLT approval in 11 months." },
              { title: "Township redevelopment", meta: "Real estate · 2023", content: "Structured a joint development agreement for a 14-acre redevelopment with 1,100 existing tenants." },
            ]}
          />
        </Reveal>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="bg-[#6d1a2a] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-garamond text-5xl text-[#f7f5f0]">Request a consultation</h2>
          <p className="mt-5 font-inter-tight text-[#f7f5f0]/80">Initial consultations are confidential and conducted by a partner. We conduct a conflict check before any substantive discussion.</p>
          <address className="mt-10 font-inter-tight text-sm leading-7 text-[#f7f5f0]/80 not-italic">
            Mehta House, 21 Ballard Estate<br />Fort, Mumbai 400001<br />
            <a href="tel:+912222615500" className="underline-offset-4 hover:underline">+91 22 2261 5500</a>
          </address>
        </Reveal>
        <ContactForm
          className="bg-[#f7f5f0] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Full name", type: "text", required: true, half: true },
            { name: "org", label: "Organisation", type: "text", half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "area", label: "Practice area", type: "select", options: practice.map((x) => x[1]), required: true },
            { name: "matter", label: "Brief description (no confidential details yet)", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-xs tracking-[0.2em] text-[#0f1b33]/70 uppercase"
          inputClassName="border-b border-[#0f1b33]/25 bg-transparent px-1 py-2.5 text-[#0f1b33] focus:border-[#6d1a2a]"
          buttonClassName="w-full bg-[#0f1b33] py-4 text-sm tracking-[0.2em] text-[#f7f5f0] uppercase hover:bg-[#6d1a2a]"
          submitLabel="Submit request"
          successClassName="text-[#0f1b33]"
          successTitle="Request received"
          successMessage="Our office will contact you within one business day after a conflict check."
        />
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7f5f0] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#6d1a2a] uppercase">Before you instruct us</p>
          <h2 className="mt-3 font-garamond text-5xl text-[#0f1b33]">Frequently asked</h2>
        </div>
        <Reveal>
          <Accordion
            items={[
              { title: "How are your fees structured?", content: "Advisory work is billed hourly or as a fixed fee agreed in writing. Litigation is quoted by stage, so there are no open-ended bills." },
              { title: "Is my first consultation confidential?", content: "Yes. Attorney-client privilege applies from the first conversation, whether or not you go on to instruct us." },
              { title: "Which courts do you appear before?", content: "The Supreme Court, the Delhi and Bombay High Courts, NCLT benches and commercial arbitration tribunals." },
              { title: "How quickly can you act on an urgent matter?", content: "For injunctions and urgent filings, a partner can review your papers the same day." },
            ]}
            itemClassName="border-b border-[#0f1b33]/15"
            buttonClassName="py-5 text-left font-garamond text-2xl text-[#0f1b33]"
            panelClassName="pb-5 text-[#0f1b33]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f1b33] px-5 py-12 font-inter-tight text-xs text-[#f7f5f0]/55 md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="font-garamond text-2xl text-[#f7f5f0]">Mehta &amp; Associates</p>
        <p className="mt-4 max-w-3xl leading-6">As per the rules of the Bar Council of India, this website is not intended to solicit work. Information here is for general knowledge and is not legal advice.</p>
        <p className="mt-4">© 2026 Mehta &amp; Associates. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function Professional01() {
  return (
    <div className="bg-[#f7f5f0]">
      <Header />
      <main>
        <Hero />
        <Practice />
        <Quote />
        <Counsel />
        <Matters />
        <Faq />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
