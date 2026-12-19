import { BookOpenCheck, Search, FileSignature, Stamp, Plane, ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, Parallax } from "@/components/animations/Motion";
import { BandCalc } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Elevate IELTS & Careers — "Career Pathway": soft violet, deep indigo, a five-step route line, band calculator. Sora + Newsreader. */

const p = getPhotos("academy-10");
const links = [
  { label: "Pathway", href: "#pathway" },
  { label: "Band calculator", href: "#bands" },
  { label: "Destinations", href: "#destinations" },
  { label: "Free counselling", href: "#counsel" },
];

const steps = [
  [BookOpenCheck, "IELTS prep", "6-week batches, 12 full mocks."],
  [Search, "Shortlist", "Courses and universities that fit your profile."],
  [FileSignature, "Apply", "SOPs, LORs and application tracking."],
  [Stamp, "Visa", "Financial documents and mock interviews."],
  [Plane, "Fly", "Pre-departure briefing and housing help."],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#f8f6ff]/90 font-sora backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-lg font-bold text-[#170f3a]">
          <span className="grid size-9 place-items-center rounded-xl bg-[#5b2be0] text-white"><ArrowRight className="size-5 -rotate-45" aria-hidden /></span> Elevate
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-[#170f3a]/70 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#5b2be0]">{l.label}</a>)}
          <a href="#counsel" className="rounded-full bg-[#5b2be0] px-5 py-2.5 font-semibold text-white hover:bg-[#170f3a]">Free counselling</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#170f3a]" panelClassName="rounded-t-[2rem] bg-white text-[#170f3a]" linkClassName="text-2xl font-semibold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f8f6ff] px-5 pt-12 pb-24 md:px-10">
      <div className="absolute -top-20 -left-32 size-96 rounded-full bg-[#5b2be0]/10 blur-3xl" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="font-newsreader text-xl text-[#5b2be0] italic">IELTS · study abroad · careers</p>
          <h1 className="mt-4 font-sora text-[clamp(2.6rem,6vw,5rem)] leading-[1.05] font-semibold text-[#170f3a]">Your band score is the <span className="font-newsreader font-normal text-[#5b2be0] italic">first step</span> of a much bigger journey.</h1>
          <p className="mt-6 max-w-lg font-sora text-lg font-light text-[#170f3a]/65">IELTS coaching and end-to-end admissions support for the UK, Canada, Australia and Ireland, from your first mock test to your first day on campus.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-sora font-semibold">
            <a href="#counsel" className="rounded-full bg-[#5b2be0] px-7 py-4 text-white hover:bg-[#170f3a]">Book free counselling</a>
            <a href="#bands" className="rounded-full bg-white px-7 py-4 text-[#170f3a] shadow-sm hover:shadow-md">Check my band</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem] rounded-br-[6rem]"><Photo photo={p.hero} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-white p-4 font-sora shadow-xl">
            <p className="text-xs text-[#170f3a]/55">Average band improvement</p>
            <p className="font-newsreader text-3xl text-[#5b2be0]">+1.5 bands</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Pathway() {
  return (
    <section id="pathway" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="text-center"><h2 className="font-sora text-4xl font-semibold text-[#170f3a] md:text-5xl">One pathway, five steps</h2></Reveal>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-4">
          <svg className="absolute top-7 left-0 hidden h-6 w-full md:block" viewBox="0 0 1000 24" preserveAspectRatio="none" aria-hidden><path d="M60 12 Q 250 -8 500 12 T 940 12" fill="none" stroke="#5b2be0" strokeWidth="2" strokeDasharray="6 8" /></svg>
          {steps.map(([Icon, t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.1} className="relative text-center font-sora">
              <span className="relative mx-auto grid size-14 place-items-center rounded-2xl bg-[#5b2be0] text-white shadow-[0_10px_30px_rgba(91,43,224,0.35)]"><Icon className="size-6" aria-hidden /></span>
              <p className="mt-4 font-newsreader text-sm text-[#5b2be0] italic">Step {i + 1}</p>
              <h3 className="text-lg font-semibold text-[#170f3a]">{t}</h3>
              <p className="mt-1 text-sm font-light text-[#170f3a]/60">{d}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Bands() {
  return (
    <section id="bands" className="bg-[#f8f6ff] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-10 text-center">
          <h2 className="font-sora text-4xl font-semibold text-[#170f3a] md:text-5xl">IELTS band calculator</h2>
          <p className="mt-3 font-newsreader text-xl text-[#170f3a]/60 italic">Enter your section bands to see your overall score and which goals you meet.</p>
        </Reveal>
        <BandCalc />
      </div>
    </section>
  );
}

function Destinations() {
  const d = [[p.gallery[0], "United Kingdom", "1-year master's · Graduate Route visa"], [p.gallery[3], "Ireland", "Tech & pharma hub · 2-year stay-back"], [p.gallery[1], "Canada", "Co-op diplomas & degrees"], [p.about, "Australia", "Post-study work up to 4 years"]] as const;
  return (
    <section id="destinations" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-sora text-4xl font-semibold text-[#170f3a] md:text-5xl">Where our students go</h2></Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {d.map(([ph, n, t]) => (
            <StaggerItem key={n} as="article" className="group relative aspect-[3/4] overflow-hidden rounded-[2rem]">
              <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" frameClassName="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#170f3a]/90 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 font-sora">
                <h3 className="font-newsreader text-3xl text-white">{n}</h3>
                <p className="mt-1 text-sm font-light text-white/75">{t}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="mt-12 grid grid-cols-2 gap-6 rounded-[2rem] bg-[#170f3a] p-8 font-sora md:grid-cols-4">
          {[[4200, "+", "students placed"], [97, "%", "visa success"], [7.0, "", "average IELTS band"], [380, "+", "partner universities"]].map(([n, s, l]) => (
            <Reveal key={l as string}>
              <CountUp to={n as number} suffix={s as string} className="font-newsreader text-5xl text-white" />
              <p className="mt-1 text-sm text-white/55">{l as string}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Counsel() {
  return (
    <section id="counsel" className="relative overflow-hidden bg-[#5b2be0] px-5 py-24 md:px-10">
      <Parallax offset={50} className="absolute inset-0 opacity-15"><Photo photo={p.gallery[4]} sizes="100vw" className="object-cover" frameClassName="absolute -inset-16" /></Parallax>
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-sora text-4xl font-semibold text-white md:text-5xl">Free 30-minute counselling</h2>
          <p className="mt-4 font-newsreader text-xl text-white/85 italic">Honest advice on courses, costs and timelines — before you spend a rupee.</p>
          <div className="mt-8 flex items-center gap-4 font-sora">
            <span className="relative size-16 overflow-hidden rounded-full ring-4 ring-white/30"><Photo photo={p.team[0]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="text-sm text-white/80"><span className="block font-semibold text-white">Rohan Kapoor</span>Senior counsellor · 11 years, 1,900 students</p>
          </div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-sora md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "country", label: "Preferred country", type: "select", options: ["United Kingdom", "Canada", "Australia", "Ireland", "Not sure yet"], required: true, half: true },
            { name: "intake", label: "Intake", type: "select", options: ["Jan 2027", "May 2027", "Sep 2027"], required: true, half: true },
            { name: "ielts", label: "IELTS status", type: "select", options: ["Not taken yet", "Booked my test", "Have my score"] },
          ]}
          labelClassName="text-sm font-medium text-[#170f3a]"
          inputClassName="rounded-xl border border-[#170f3a]/15 bg-[#f8f6ff] px-4 py-3 text-[#170f3a] focus:border-[#5b2be0]"
          buttonClassName="w-full rounded-full bg-[#5b2be0] py-4 font-semibold text-white hover:bg-[#170f3a]"
          submitLabel="Book my session"
          successClassName="text-[#170f3a]"
          successTitle="You're booked ✈️"
          successMessage="Your counsellor will call at the time you choose from the link we send."
        />
      </div>
    </section>
  );
}

function Batches() {
  const b = [
    ["Weekday morning", "Mon–Fri · 7:00–9:00", "6 weeks", "₹14,500"],
    ["Weekday evening", "Mon–Fri · 19:00–21:00", "6 weeks", "₹14,500"],
    ["Weekend intensive", "Sat–Sun · 10:00–14:00", "5 weekends", "₹16,000"],
    ["1-to-1 online", "Flexible", "20 hours", "₹22,000"],
  ];
  return (
    <section id="batches" className="bg-white px-5 py-24 font-sora md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-sora text-4xl font-semibold text-[#170f3a] md:text-5xl">
          IELTS batches <span className="font-newsreader font-normal text-[#5b2be0] italic">this month</span>
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {b.map(([t, w, d, p], i) => (
            <Reveal key={t} variant="up" delay={i * 0.08} className="rounded-3xl bg-[#f8f6ff] p-6">
              <h3 className="text-lg font-semibold text-[#170f3a]">{t}</h3>
              <p className="mt-2 text-sm text-[#170f3a]/65">{w}</p>
              <p className="text-sm text-[#170f3a]/65">{d}</p>
              <p className="mt-4 text-2xl font-semibold text-[#5b2be0]">{p}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-sm text-[#170f3a]/55">Includes 8 full mock tests with band-score feedback. Exam fee paid separately.</p>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f8f6ff] px-5 py-24 font-sora md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-sora text-4xl font-semibold text-[#170f3a] md:text-5xl">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Academic or General Training?", content: "Academic for university admissions; General Training for work visas and most permanent-residence applications. We'll confirm in your counselling session." },
              { title: "How long is an IELTS score valid?", content: "Two years from the test date for most universities and immigration authorities." },
              { title: "Do you help with university applications?", content: "Yes. Our counsellors shortlist universities, review your SOP and guide you through visa documentation." },
            ]}
            itemClassName="mb-3 rounded-2xl bg-white"
            buttonClassName="px-6 py-5 font-semibold text-[#170f3a]"
            panelClassName="px-6 pb-5 text-[#170f3a]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#170f3a] px-5 py-10 font-sora text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-semibold text-white">Elevate IELTS &amp; Careers</p>
        <p>Sector 17, Chandigarh · Model Town, Ludhiana</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy10() {
  return (
    <div className="bg-[#f8f6ff]">
      <Header />
      <main>
        <Hero />
        <Pathway />
        <Bands />
        <Destinations />
        <Batches />
        <Faq />
        <Counsel />
      </main>
      <Footer />
    </div>
  );
}
