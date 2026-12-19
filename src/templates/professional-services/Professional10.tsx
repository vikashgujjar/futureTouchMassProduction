import { Heart, Search, UsersRound, Sprout, MapPin, Clock, ArrowRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { CountUp, Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Insight HR Partners — "People First": warm white, coral, rounded shapes, human photography. Urbanist + Newsreader. */

const p = getPhotos("professional-10");
const links = [
  { label: "For employers", href: "#employers" },
  { label: "Open roles", href: "#roles" },
  { label: "Our approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

const roles = [
  ["Head of Finance", "Series B fintech", "Bengaluru", "Full-time", "₹55–70 L"],
  ["Plant HR Manager", "Auto-components MNC", "Chennai", "Full-time", "₹22–28 L"],
  ["Senior Product Designer", "Consumer health app", "Remote (India)", "Full-time", "₹30–40 L"],
  ["Regional Sales Lead", "Specialty chemicals", "Ahmedabad", "Full-time", "₹25–32 L"],
  ["People Partner", "D2C beauty brand", "Mumbai", "Full-time", "₹18–24 L"],
];

function Header() {
  return (
    <header className="bg-[#fff8f5] font-urbanist">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="flex items-center gap-2 text-xl font-bold text-[#2a1f2d]">
          <span className="grid size-10 place-items-center rounded-full bg-[#ff5a4e] text-white"><Heart className="size-5" aria-hidden /></span>
          insight<span className="font-light">hr</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-[15px] font-medium text-[#2a1f2d]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff5a4e]">{l.label}</a>)}
          <a href="#contact" className="rounded-full bg-[#2a1f2d] px-5 py-2.5 text-white hover:bg-[#ff5a4e]">Hire with us</a>
        </nav>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#2a1f2d]" panelClassName="rounded-t-[2rem] bg-[#fff8f5] text-[#2a1f2d]" linkClassName="text-3xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fff8f5] px-5 pt-10 pb-24 md:px-10">
      <div className="absolute -top-40 -right-40 size-[34rem] rounded-full bg-[#ffd9d3]" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="font-newsreader text-xl text-[#ff5a4e] italic">Recruitment &amp; HR advisory</p>
          <h1 className="mt-4 font-urbanist text-[clamp(2.8rem,6.5vw,5.6rem)] leading-[1] font-bold text-[#2a1f2d]">The right people change <span className="font-newsreader font-normal text-[#ff5a4e] italic">everything.</span></h1>
          <p className="mt-6 max-w-lg font-urbanist text-lg text-[#2a1f2d]/70">We find leaders and specialists for growing Indian companies, and help you build the culture that keeps them.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-urbanist font-semibold">
            <a href="#contact" className="rounded-full bg-[#ff5a4e] px-7 py-4 text-white hover:bg-[#2a1f2d]">I&apos;m hiring</a>
            <a href="#roles" className="rounded-full border-2 border-[#2a1f2d] px-7 py-4 text-[#2a1f2d] hover:bg-[#2a1f2d] hover:text-white">I&apos;m looking for a role</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[3rem] rounded-tr-[8rem]"><Photo photo={p.gallery[1]} priority sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
          <Float className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-full bg-white py-2 pr-5 pl-2 font-urbanist shadow-xl">
            <span className="relative size-11 overflow-hidden rounded-full"><Photo photo={p.team[2]} sizes="44px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <span className="text-sm"><span className="block font-bold text-[#2a1f2d]">Offer accepted 🎉</span><span className="text-[#2a1f2d]/60">VP Operations · 34 days</span></span>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Employers() {
  const s = [
    [Search, "Leadership hiring", "CXO, VP and director searches with a 90-day replacement guarantee.", p.cta],
    [UsersRound, "Volume & specialist hiring", "Engineering, sales and plant roles at scale, with assessment centres.", p.s.consulting],
    [Sprout, "HR advisory", "Policies, performance systems, compensation benchmarking and POSH.", p.gallery[3]],
  ] as const;
  return (
    <section id="employers" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <h2 className="font-urbanist text-5xl font-bold text-[#2a1f2d]">For employers</h2>
          <p className="mt-3 font-newsreader text-xl text-[#2a1f2d]/65 italic">Fewer CVs. Better conversations. People who stay.</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {s.map(([Icon, t, d, ph]) => (
            <StaggerItem key={t} as="article" className="overflow-hidden rounded-[2rem] bg-[#fff8f5] font-urbanist">
              <div className="relative aspect-[4/3]"><Photo photo={ph} sizes="(min-width:768px) 32vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <div className="p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-[#ff5a4e] text-white"><Icon className="size-6" aria-hidden /></span>
                <h3 className="mt-4 text-2xl font-bold text-[#2a1f2d]">{t}</h3>
                <p className="mt-2 text-[#2a1f2d]/65">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Roles() {
  return (
    <section id="roles" className="bg-[#2a1f2d] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-5xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-urbanist text-5xl font-bold text-white">Open roles</h2>
          <p className="font-newsreader text-lg text-white/60 italic">Updated every Monday</p>
        </Reveal>
        <ul className="mt-10 space-y-3">
          {roles.map(([t, co, loc, type, sal], i) => (
            <Reveal as="li" key={t} delay={i * 0.05}>
              <a href="#contact" className="group flex flex-wrap items-center gap-x-6 gap-y-2 rounded-3xl bg-white/5 p-5 font-urbanist ring-1 ring-white/10 transition hover:bg-white hover:ring-white">
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#2a1f2d]">{t}</h3>
                  <p className="text-sm text-white/55 group-hover:text-[#2a1f2d]/60">{co}</p>
                </div>
                <span className="flex items-center gap-1 text-sm text-white/70 group-hover:text-[#2a1f2d]/70"><MapPin className="size-4" aria-hidden />{loc}</span>
                <span className="flex items-center gap-1 text-sm text-white/70 group-hover:text-[#2a1f2d]/70"><Clock className="size-4" aria-hidden />{type}</span>
                <span className="rounded-full bg-[#ff5a4e] px-3 py-1 text-sm font-semibold text-white">{sal}</span>
                <ArrowRight className="size-5 text-white/40 transition group-hover:translate-x-1 group-hover:text-[#ff5a4e]" aria-hidden />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="bg-[#fff8f5] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal><h2 className="font-urbanist text-5xl font-bold text-[#2a1f2d]">People first, always.</h2></Reveal>
          <div className="mt-10 grid grid-cols-2 gap-6 font-urbanist">
            {[[1450, "+", "placements"], [92, "%", "still in role after 1 year"], [28, "", "days average to shortlist"], [4.8, "/5", "candidate rating"]].map(([n, s, l]) => (
              <Reveal key={l as string} className="rounded-3xl bg-white p-6 shadow-sm">
                <CountUp to={n as number} suffix={s as string} className="text-4xl font-bold text-[#ff5a4e]" />
                <p className="mt-1 text-sm text-[#2a1f2d]/60">{l as string}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={0.1} className="rounded-[2.5rem] bg-white p-8 shadow-sm md:p-10">
          <p className="font-newsreader text-3xl leading-snug text-[#2a1f2d] italic">“They spent more time understanding our team than any firm we&apos;d worked with. Both leaders they placed are still with us three years on.”</p>
          <div className="mt-8 flex items-center gap-4 font-urbanist">
            <span className="relative size-14 overflow-hidden rounded-full"><Photo photo={p.team[0]} sizes="56px" className="object-cover" frameClassName="absolute inset-0" /></span>
            <p className="text-sm text-[#2a1f2d]/65"><span className="block font-bold text-[#2a1f2d]">Kavya Menon</span>CHRO, healthcare group</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[#ff5a4e] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-urbanist text-5xl font-bold text-white">Let&apos;s talk people.</h2>
          <p className="mt-4 font-newsreader text-xl text-white/90 italic">Employers and candidates — we read every message.</p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-[2rem]"><Photo photo={p.gallery[0]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-white p-6 font-urbanist md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "who", label: "I am", type: "select", options: ["An employer hiring", "A candidate", "Looking for HR advisory"], required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", half: true },
            { name: "role", label: "Role or requirement", type: "text" },
            { name: "msg", label: "Message", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#2a1f2d]"
          inputClassName="rounded-2xl border-2 border-[#2a1f2d]/10 bg-[#fff8f5] px-4 py-3 text-[#2a1f2d] focus:border-[#ff5a4e]"
          buttonClassName="w-full rounded-full bg-[#2a1f2d] py-4 font-semibold text-white hover:bg-[#ff5a4e]"
          submitLabel="Send message"
          successClassName="text-[#2a1f2d]"
          successTitle="Thank you 💛"
          successMessage="A consultant will get back to you within one working day."
        />
      </div>
    </section>
  );
}

function Candidates() {
  const s = [
    ["Share your story", "Send your CV or just a LinkedIn link. No cover letters needed."],
    ["A real conversation", "A 30-minute call about what you want next, not just your last title."],
    ["Only relevant roles", "We put you forward only with your yes, and never without telling you the company."],
    ["Feedback, always", "Win or lose, you hear back within five working days of every interview."],
  ];
  return (
    <section id="candidates" className="bg-white px-5 py-24 font-urbanist md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-urbanist text-5xl font-bold text-[#2a1f2d]">
          For candidates, <span className="font-newsreader font-normal text-[#ff5a4e] italic">with care</span>
        </h2>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2">
          {s.map(([t, d], i) => (
            <StaggerItem key={t} className="flex gap-5 rounded-[2rem] bg-[#fff8f5] p-7">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#ffd9d3] font-newsreader text-xl text-[#ff5a4e] italic">{i + 1}</span>
              <div>
                <h3 className="text-xl font-bold text-[#2a1f2d]">{t}</h3>
                <p className="mt-1 text-[#2a1f2d]/70">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#fff8f5] px-5 py-24 font-urbanist md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-urbanist text-5xl font-bold text-[#2a1f2d]">Good to know</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do candidates pay anything?", content: "Never. Our fees are paid by employers only." },
              { title: "How do you charge employers?", content: "A success fee of 8.33% of the first-year CTC, with a 90-day free replacement guarantee." },
              { title: "How fast can you fill a role?", content: "We share a shortlist within 10 working days for most mid-level roles." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-5 text-lg font-bold text-[#2a1f2d]"
            panelClassName="px-6 pb-5 text-[#2a1f2d]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2a1f2d] px-5 py-10 font-urbanist text-sm text-white/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="text-lg font-bold text-white">insight<span className="font-light">hr</span> partners</p>
        <p>Bengaluru · Mumbai · Gurugram · <a href="mailto:talk@insighthr.in" className="hover:text-white">talk@insighthr.in</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Professional10() {
  return (
    <div className="bg-[#fff8f5]">
      <Header />
      <main>
        <Hero />
        <Employers />
        <Roles />
        <Approach />
        <Candidates />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
