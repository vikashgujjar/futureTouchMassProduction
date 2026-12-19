import { ArrowUpRight, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { Float, Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Pixel & Pine — "Creative Agency": off-black, neon lime, stickers, playful tilted case cards. Bricolage Grotesque + Space Grotesk. */

const p = getPhotos("professional-08");
const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Team", href: "#team" },
  { label: "Say hi", href: "#hi" },
];

const cases = [
  [p.gallery[0], "Kulfi Collective", "Brand identity", "Hand-lettered logotype and packaging for 24 flavours.", "+180% shelf pick-up", "-rotate-2"],
  [p.gallery[4], "Leafline Studio", "Website", "A plant-care subscription site that sells while you sleep.", "3.1% conversion", "rotate-1"],
  [p.gallery[5], "Tint Paints", "Campaign", "A colour-naming contest that drew 40,000 entries.", "12M impressions", "rotate-2"],
  [p.gallery[3], "Moodboard Mag", "Editorial design", "A quarterly print magazine and its digital twin.", "Sold out issue #1", "-rotate-1"],
] as const;

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#101010]/90 font-space-grotesk backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <a href="#top" className="font-bricolage text-2xl font-extrabold text-[#f7f7f2]">pixel<span className="text-[#c6ff00]">&amp;</span>pine</a>
        <nav aria-label="Primary" className="hidden items-center gap-2 text-sm md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[#f7f7f2]/75 hover:bg-[#f7f7f2]/10 hover:text-[#f7f7f2]">{l.label}</a>)}
          <a href="#hi" className="rounded-full bg-[#c6ff00] px-5 py-2.5 font-bold text-[#101010] hover:rotate-[-3deg]">Say hi 👋</a>
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#c6ff00]" panelClassName="bg-[#c6ff00] text-[#101010]" linkClassName="font-bricolage text-6xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#101010] px-5 pt-14 pb-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h1 className="font-bricolage text-[clamp(3.4rem,11vw,10rem)] leading-[0.88] font-extrabold tracking-tight text-[#f7f7f2]">
            We make <span className="relative inline-block -rotate-2 bg-[#c6ff00] px-3 text-[#101010]">brands</span><br />people <em className="font-space-grotesk font-normal text-[#c6ff00]">actually</em> remember.
          </h1>
        </Reveal>
        <div className="mt-12 grid items-end gap-10 md:grid-cols-[1fr_1.4fr]">
          <Reveal delay={0.2}>
            <p className="font-space-grotesk text-lg text-[#f7f7f2]/70">A 14-person design studio in Bengaluru. Identity, websites and campaigns for brave consumer brands.</p>
            <a href="#work" className="mt-6 inline-flex items-center gap-2 font-space-grotesk font-bold text-[#c6ff00] hover:underline">See the work <ArrowUpRight className="size-5" aria-hidden /></a>
          </Reveal>
          <Reveal variant="scale" delay={0.1} className="relative">
            <div className="relative aspect-[16/10] rotate-1 overflow-hidden rounded-[2rem] border-4 border-[#c6ff00]"><Photo photo={p.hero} priority sizes="(min-width:768px) 55vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></div>
            <Float className="absolute -top-6 -left-4 grid size-24 rotate-12 place-items-center rounded-full bg-[#c6ff00] text-center font-bricolage text-sm leading-tight font-extrabold text-[#101010]">10 yrs of<br />good taste</Float>
            <Float duration={5} className="absolute -right-3 -bottom-5 rounded-xl bg-[#f7f7f2] px-4 py-2 font-space-grotesk text-sm font-bold text-[#101010] -rotate-3"><Sparkles className="mr-1 inline size-4" aria-hidden />Now booking Q3</Float>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="-rotate-1 bg-[#c6ff00] py-4">
      <Marquee speed={35}>
        {["Brand identity", "Websites", "Packaging", "Campaigns", "Motion", "Type design", "Social"].map((t) => (
          <span key={t} className="mx-6 font-bricolage text-4xl font-extrabold text-[#101010]">{t} ✺</span>
        ))}
      </Marquee>
    </div>
  );
}

function Work() {
  return (
    <section id="work" className="bg-[#101010] px-5 py-28 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-bricolage text-6xl font-extrabold text-[#f7f7f2] md:text-8xl">Recent work</h2>
          <p className="font-space-grotesk text-[#f7f7f2]/50">4 of 120+ projects</p>
        </Reveal>
        <Stagger className="mt-14 grid gap-10 md:grid-cols-2">
          {cases.map(([ph, n, type, d, res, rot]) => (
            <StaggerItem key={n}>
              <Tilt className={rot}>
                <article className="group rounded-[2rem] bg-[#f7f7f2] p-4 font-space-grotesk">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem]"><Photo photo={ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" /></div>
                  <div className="flex items-start justify-between gap-4 p-3 pt-5">
                    <div>
                      <span className="rounded-full bg-[#101010] px-3 py-1 text-xs font-bold text-[#c6ff00]">{type}</span>
                      <h3 className="mt-3 font-bricolage text-3xl font-extrabold text-[#101010]">{n}</h3>
                      <p className="mt-1 text-sm text-[#101010]/65">{d}</p>
                    </div>
                    <span className="shrink-0 rotate-3 rounded-xl bg-[#c6ff00] px-3 py-2 text-center text-xs font-bold text-[#101010]">{res}</span>
                  </div>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Services() {
  const s = [["Brand", "Strategy, naming, identity systems, guidelines."], ["Digital", "Websites, Shopify stores, product UI, design systems."], ["Campaigns", "Concepts, art direction, social and OOH."], ["Motion", "Logo animation, explainers and social video."]];
  return (
    <section id="services" className="bg-[#f7f7f2] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-bricolage text-6xl font-extrabold text-[#101010]">What we do</h2></Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06} className={`rounded-[2rem] p-7 font-space-grotesk ${i % 2 ? "bg-[#101010] text-[#f7f7f2]" : "bg-[#c6ff00] text-[#101010]"}`}>
              <p className="font-bricolage text-5xl font-extrabold">{t}</p>
              <p className="mt-6 text-sm opacity-75">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Team() {
  return (
    <section id="team" className="bg-[#f7f7f2] px-5 pb-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-bricolage text-5xl font-extrabold text-[#101010]">The humans</h2></Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {([[p.team[0], "Nisha", "Founder & CD"], [p.team[1], "Leela", "Design lead"], [p.team[2], "Dev", "Tech lead"], [p.gallery[2], "Our studio", "Indiranagar"]] as const).map(([ph, n, r], i) => (
            <Reveal key={n} delay={i * 0.06} className="group font-space-grotesk">
              <div className={`relative aspect-square overflow-hidden rounded-[2rem] transition group-hover:rotate-2 ${i === 3 ? "rounded-full" : ""}`}><Photo photo={ph} sizes="(min-width:768px) 24vw, 48vw" className="object-cover" frameClassName="absolute inset-0" /></div>
              <p className="mt-3 font-bricolage text-2xl font-extrabold text-[#101010]">{n}</p>
              <p className="text-sm text-[#101010]/60">{r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Hi() {
  return (
    <section id="hi" className="bg-[#c6ff00] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-bricolage text-[clamp(3.5rem,8vw,7rem)] leading-[0.9] font-extrabold text-[#101010]">Got a brave idea?</h2>
          <p className="mt-6 font-space-grotesk text-lg text-[#101010]/75">Projects start at ₹4 lakh. We reply to every message within two working days, even if it&apos;s a no.</p>
          <p className="mt-6 font-space-grotesk font-bold text-[#101010]">hello@pixelandpine.studio</p>
        </Reveal>
        <ContactForm
          className="rounded-[2rem] bg-[#101010] p-6 font-space-grotesk md:p-8"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "need", label: "We need", type: "select", options: ["A brand", "A website", "A campaign", "All of it"], required: true, half: true },
            { name: "budget", label: "Budget", type: "select", options: ["₹4 – 8 lakh", "₹8 – 20 lakh", "₹20 lakh +"], required: true, half: true },
            { name: "idea", label: "Tell us the idea", type: "textarea", rows: 4 },
          ]}
          labelClassName="text-sm text-[#f7f7f2]/70"
          inputClassName="rounded-xl border-2 border-[#f7f7f2]/15 bg-[#1b1b1b] px-4 py-3 text-[#f7f7f2] focus:border-[#c6ff00]"
          buttonClassName="w-full rounded-full bg-[#c6ff00] py-4 font-bold text-[#101010] hover:rotate-[-1deg]"
          submitLabel="Send it ✺"
          successClassName="text-[#f7f7f2]"
          successTitle="Yay, got it!"
          successMessage="Nisha will reply personally within two working days."
        />
      </div>
    </section>
  );
}

function Process() {
  const s = [
    ["Sprint 0", "Discover", "Workshops, audits and a one-page brief we both sign."],
    ["Sprints 1–2", "Make", "Design and build in weekly demos. No big reveal."],
    ["Sprint 3", "Launch", "QA, launch day and a party, obviously."],
    ["After", "Grow", "Monthly reports, tests and tweaks."],
  ];
  return (
    <section id="process" className="bg-[#101010] px-5 py-28 font-space-grotesk text-[#f7f7f2] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-bricolage text-6xl font-extrabold text-[#f7f7f2] md:text-8xl">
          How we <span className="bg-[#c6ff00] px-2 text-[#101010]">roll</span>
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-4">
          {s.map(([w, t, d], i) => (
            <Reveal key={t} variant="rotate" delay={i * 0.08} className={i % 2 ? "rotate-1" : "-rotate-1"}>
              <div className="rounded-3xl border-2 border-[#f7f7f2] bg-[#1b1b1b] p-6">
                <span className="inline-block rounded-full bg-[#c6ff00] px-3 py-1 text-xs font-bold text-[#101010]">{w}</span>
                <h3 className="mt-4 font-bricolage text-3xl font-extrabold">{t}</h3>
                <p className="mt-2 text-sm text-[#f7f7f2]/70">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7f7f2] px-5 py-24 font-space-grotesk md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-bricolage text-6xl font-extrabold text-[#101010] md:text-8xl">FAQ</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "What's your minimum budget?", content: "Projects start at ₹6 lakh for a brand identity and ₹12 lakh for a website. Retainers from ₹2.5 lakh a month." },
              { title: "How long does a website take?", content: "Usually 8 to 12 weeks from kickoff to launch, depending on content and integrations." },
              { title: "Do you work with startups?", content: "Love to. We keep two slots each quarter for early-stage founders, with flexible payment terms." },
            ]}
            itemClassName="mb-3 rounded-2xl border-2 border-[#101010] bg-white"
            buttonClassName="px-6 py-5 font-bricolage text-xl font-bold text-[#101010]"
            panelClassName="px-6 pb-5 text-[#101010]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#101010] px-5 py-10 font-space-grotesk text-sm text-[#f7f7f2]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-bricolage text-2xl font-extrabold text-[#f7f7f2]">pixel<span className="text-[#c6ff00]">&amp;</span>pine</p>
        <p>Indiranagar, Bengaluru</p>
        <p>© 2026 · made with too much chai</p>
      </div>
    </footer>
  );
}

export default function Professional08() {
  return (
    <div className="bg-[#101010]">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Work />
        <Services />
        <Team />
        <Process />
        <Faq />
        <Hi />
      </main>
      <Footer />
    </div>
  );
}
