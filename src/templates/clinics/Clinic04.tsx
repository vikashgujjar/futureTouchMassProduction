import { Activity, Award, GraduationCap, HeartPulse, Phone, ShieldAlert } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Heartline Cardiology — "Specialist Authority": navy, cardiac red, credentials-first, ECG line motif. Libre Baskerville + Inter Tight. */

const p = getPhotos("clinic-04");
const links = [
  { label: "Credentials", href: "#credentials" },
  { label: "Procedures", href: "#procedures" },
  { label: "Warning signs", href: "#signs" },
  { label: "Consult", href: "#consult" },
];

function Ecg({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 600 60" fill="none" aria-hidden preserveAspectRatio="none">
      <path d="M0 30h180l14-22 16 44 14-36 10 14h366" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function Header() {
  return (
    <header className="bg-white font-inter-tight">
      <div className="bg-[#c8102e] px-5 py-2 text-center text-sm text-white md:px-10">
        <ShieldAlert className="mr-2 inline size-4" aria-hidden />Chest pain right now? Call <a href="tel:108" className="font-bold underline">108</a> or our 24-hr cardiac line <a href="tel:+914428290000" className="font-bold underline">044 2829 0000</a>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between border-b border-[#0c1b3a]/10 px-5 py-5 md:px-10">
        <a href="#top" className="font-baskerville text-2xl text-[#0c1b3a]">Heartline <span className="text-[#c8102e]">Cardiology</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-8 text-sm text-[#0c1b3a]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#c8102e]">{l.label}</a>)}
          <a href="#consult" className="bg-[#0c1b3a] px-5 py-2.5 font-medium text-white hover:bg-[#c8102e]">Request consultation</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#0c1b3a]" panelClassName="bg-[#0c1b3a] text-white" linkClassName="font-baskerville text-3xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f6f7fb] px-5 pt-16 pb-20 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="font-inter-tight text-sm font-medium tracking-wider text-[#c8102e] uppercase">Interventional cardiology · Chennai</p>
          <h1 className="mt-5 font-baskerville text-[clamp(2.5rem,5vw,4.3rem)] leading-[1.12] text-[#0c1b3a]">Dr. Raghav Iyer, MD, DM (Cardiology), FACC</h1>
          <Ecg className="mt-6 h-10 w-full max-w-lg text-[#c8102e]" />
          <p className="mt-6 max-w-xl font-inter-tight text-lg leading-relaxed text-[#0c1b3a]/70">Twenty-two years and more than 9,000 angioplasties. A practice built on second opinions that change outcomes — and on telling patients when they don&apos;t need a procedure.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-inter-tight text-sm font-medium">
            <a href="#consult" className="bg-[#c8102e] px-7 py-4 text-white hover:bg-[#0c1b3a]">Book a consultation</a>
            <a href="#credentials" className="border border-[#0c1b3a]/20 bg-white px-7 py-4 text-[#0c1b3a] hover:border-[#0c1b3a]">View credentials</a>
          </div>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden">
          <Photo photo={p.hero} priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 bg-[#0c1b3a]/90 p-5 font-inter-tight text-white">
            <p className="text-xs tracking-wider text-white/60 uppercase">Currently</p>
            <p>Senior Consultant, Cath Lab Director</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Credentials() {
  const creds = [
    [GraduationCap, "Training", ["MBBS — Madras Medical College", "MD — AIIMS, New Delhi", "DM Cardiology — PGIMER, Chandigarh", "Fellowship — Cleveland Clinic, USA"]],
    [Award, "Memberships", ["Fellow, American College of Cardiology", "Cardiological Society of India", "European Society of Cardiology"]],
    [Activity, "Focus areas", ["Complex angioplasty (CTO, left main)", "TAVI / valve interventions", "Preventive cardiology for young adults"]],
  ] as const;
  return (
    <section id="credentials" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="grid gap-6 border-b border-[#0c1b3a]/10 pb-12 md:grid-cols-4">
          {[[22, "", "years in practice"], [9400, "+", "angioplasties"], [380, "+", "TAVI procedures"], [46, "", "peer-reviewed papers"]].map(([n, s, l]) => (
            <div key={l as string}>
              <CountUp to={n as number} suffix={s as string} className="font-baskerville text-5xl text-[#0c1b3a]" />
              <p className="mt-1 font-inter-tight text-sm text-[#0c1b3a]/60">{l as string}</p>
            </div>
          ))}
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {creds.map(([Icon, t, items], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <Icon className="size-6 text-[#c8102e]" aria-hidden />
              <h2 className="mt-4 font-baskerville text-2xl text-[#0c1b3a]">{t}</h2>
              <ul className="mt-4 space-y-3 font-inter-tight text-[#0c1b3a]/75">
                {items.map((x) => <li key={x} className="border-l-2 border-[#c8102e]/30 pl-4">{x}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Procedures() {
  const pr = [
    [p.gallery[0], "Coronary angioplasty", "Radial-access stenting, home in 24 hours for most patients."],
    [p.s.cardio, "Cardiac diagnostics", "ECG, 2D echo, TMT, Holter and CT coronary angiography on site."],
    [p.gallery[4], "Valve interventions", "TAVI and balloon valvotomy for patients unsuitable for open surgery."],
    [p.team[2], "Bypass coordination", "Joint decisions with our cardiac surgeons when stents aren't enough."],
  ] as const;
  return (
    <section id="procedures" className="bg-[#0c1b3a] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-baskerville text-4xl text-white md:text-5xl">Procedures &amp; services</h2></Reveal>
        <Stagger className="mt-12 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {pr.map(([ph, t, d]) => (
            <StaggerItem key={t} as="article" className="bg-[#0c1b3a] p-5">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-baskerville text-xl text-white">{t}</h3>
              <p className="mt-2 font-inter-tight text-sm text-white/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Signs() {
  return (
    <section id="signs" className="bg-[#f6f7fb] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden">
          <Photo photo={p.gallery[1]} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal>
          <HeartPulse className="size-8 text-[#c8102e]" aria-hidden />
          <h2 className="mt-4 font-baskerville text-4xl text-[#0c1b3a]">Don&apos;t wait on these warning signs</h2>
          <ul className="mt-6 space-y-3 font-inter-tight text-[#0c1b3a]/80">
            {["Chest pressure or pain spreading to the arm, jaw or back", "Breathlessness while climbing stairs that's new for you", "Palpitations with dizziness or fainting", "Swelling in both ankles with fatigue"].map((x) => (
              <li key={x} className="flex gap-3"><span className="mt-2 size-2 shrink-0 rounded-full bg-[#c8102e]" />{x}</li>
            ))}
          </ul>
          <a href="tel:+914428290000" className="mt-8 inline-flex items-center gap-2 bg-[#c8102e] px-6 py-3.5 font-inter-tight font-medium text-white hover:bg-[#0c1b3a]"><Phone className="size-4" aria-hidden /> 24-hr cardiac line</a>
        </Reveal>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-baskerville text-4xl text-[#0c1b3a] md:text-5xl">Request a consultation or second opinion</h2>
          <p className="mt-5 font-inter-tight text-[#0c1b3a]/70">Send your angiogram CD or reports with your request — Dr. Iyer reviews every second-opinion file personally.</p>
          <dl className="mt-8 space-y-3 border-t border-[#0c1b3a]/10 pt-6 font-inter-tight text-sm">
            <div className="flex justify-between"><dt className="text-[#0c1b3a]/60">OPD</dt><dd className="text-[#0c1b3a]">Mon, Wed, Fri · 10am – 2pm</dd></div>
            <div className="flex justify-between"><dt className="text-[#0c1b3a]/60">Consultation fee</dt><dd className="text-[#0c1b3a]">₹1,500</dd></div>
            <div className="flex justify-between"><dt className="text-[#0c1b3a]/60">Location</dt><dd className="text-right text-[#0c1b3a]">Heartline Centre, Greams Road, Chennai</dd></div>
          </dl>
        </Reveal>
        <ContactForm
          className="border border-[#0c1b3a]/10 bg-[#f6f7fb] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Patient name", type: "text", required: true, half: true },
            { name: "age", label: "Age", type: "number", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "type", label: "Request type", type: "select", options: ["New consultation", "Second opinion", "Follow-up", "Pre-surgery evaluation"], required: true },
            { name: "history", label: "Symptoms or current diagnosis", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-sm font-medium text-[#0c1b3a]"
          inputClassName="border border-[#0c1b3a]/15 bg-white px-4 py-3 text-[#0c1b3a] focus:border-[#0c1b3a]"
          buttonClassName="w-full bg-[#0c1b3a] py-4 font-medium text-white hover:bg-[#c8102e]"
          submitLabel="Submit request"
          successClassName="text-[#0c1b3a]"
          successTitle="Request received"
          successMessage="Our care coordinator will call within one working day."
        />
      </div>
    </section>
  );
}

function Outcomes() {
  const s = [
    { to: 4200, suffix: "+", label: "angioplasties performed" },
    { to: 22, suffix: "", label: "years in interventional cardiology" },
    { to: 98, suffix: "%", label: "patients discharged within 48 hours" },
    { to: 24, suffix: "/7", label: "cath lab on call" },
  ];
  return (
    <section id="outcomes" className="bg-[#0c1b3a] px-5 py-24 font-inter-tight text-white md:px-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs tracking-[0.3em] text-[#c8102e] uppercase">Outcomes</p>
        <h2 className="mt-4 font-baskerville text-3xl text-white md:text-4xl">Experience you can measure</h2>
        <div className="mt-12 grid grid-cols-2 gap-8 md:grid-cols-4">
          {s.map((x, i) => (
            <Reveal key={x.label} variant="up" delay={i * 0.08} className="border-l-2 border-[#c8102e] pl-5">
              <p className="font-baskerville text-4xl md:text-5xl">
                <CountUp to={x.to} suffix={x.suffix} />
              </p>
              <p className="mt-2 text-sm text-white/65">{x.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f6f7fb] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-xs tracking-[0.3em] text-[#c8102e] uppercase">Patient questions</p>
          <h2 className="mt-4 font-baskerville text-3xl text-[#0c1b3a] md:text-4xl">Before your consultation</h2>
        </div>
        <Reveal>
          <Accordion
            items={[
              { title: "What should I bring?", content: "Previous ECGs, echo and angiography reports, a list of current medicines and any discharge summaries." },
              { title: "Do I need a referral?", content: "No. You can book directly, though a note from your physician helps us understand the history." },
              { title: "Can I get a second opinion on a surgery recommendation?", content: "Yes. Share your reports in advance and the consultation will focus on reviewing the recommended treatment." },
            ]}
            itemClassName="border-b border-[#0c1b3a]/15"
            buttonClassName="py-5 text-left text-lg font-medium text-[#0c1b3a]"
            panelClassName="pb-5 text-[#0c1b3a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0c1b3a] px-5 py-10 font-inter-tight text-sm text-white/55 md:px-10">
      <Ecg className="mx-auto mb-8 h-6 w-full max-w-7xl text-[#c8102e]/60" />
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 md:flex-row">
        <p className="font-baskerville text-lg text-white">Heartline Cardiology</p>
        <p>Greams Road, Chennai 600006</p>
        <p>© 2026 · Information on this site is not a substitute for medical advice.</p>
      </div>
    </footer>
  );
}

export default function Clinic04() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Credentials />
        <Procedures />
        <Signs />
        <Outcomes />
        <Faq />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
