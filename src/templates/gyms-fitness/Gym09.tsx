import { ArrowUpRight, Quote } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";

/* Coach Arjun Rao — "Coach Personal Brand": off-white editorial, Instrument Serif accents, transformation stories. */

const p = getPhotos("gym-09");
const links = [
  { label: "About", href: "#about" },
  { label: "Stories", href: "#stories" },
  { label: "Coaching", href: "#coaching" },
  { label: "Apply", href: "#apply" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#111]/10 bg-[#f5f3ee]/90 font-archivo backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="text-lg font-bold tracking-tight text-[#111]">Arjun Rao<span className="font-display font-normal text-[#d4502b] italic"> coaching</span></a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#111]/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#d4502b]">{l.label}</a>
          ))}
        </nav>
        <a href="#apply" className="hidden rounded-full bg-[#111] px-5 py-2 text-sm text-white hover:bg-[#d4502b] md:inline-block">Apply</a>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#111]" panelClassName="bg-[#f5f3ee] text-[#111]" linkClassName="font-display text-4xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f5f3ee] px-5 pt-12 pb-20 font-archivo">
      <div className="mx-auto grid max-w-6xl items-end gap-10 md:grid-cols-12">
        <Reveal variant="up" className="md:col-span-7">
          <p className="text-sm text-[#111]/60">Online & in-person coaching · Chennai</p>
          <h1 className="mt-4 text-[clamp(2.8rem,6.5vw,5.8rem)] leading-[0.95] font-bold tracking-tight text-[#111]">
            Build a body that <span className="font-display font-normal text-[#d4502b] italic">keeps up</span> with your life.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-[#111]/65">I help busy professionals lose fat, build strength and stop restarting every January — with training and nutrition built around real schedules.</p>
          <div className="mt-8 flex items-center gap-6">
            <a href="#apply" className="inline-flex items-center gap-2 rounded-full bg-[#d4502b] px-7 py-4 text-white hover:bg-[#111]">Apply for coaching <ArrowUpRight className="size-4" aria-hidden /></a>
            <p className="text-sm text-[#111]/60"><strong className="text-[#111]">640+</strong> clients coached</p>
          </div>
        </Reveal>
        <Reveal variant="clip" delay={0.1} className="md:col-span-5">
          <Photo photo={p.tall} priority sizes="(min-width:768px) 40vw, 100vw" frameClassName="aspect-[4/5]" />
        </Reveal>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-white px-5 py-24 font-archivo">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-12">
        <p className="font-display text-7xl leading-none text-[#d4502b] italic md:col-span-3">Hi, I&apos;m Arjun.</p>
        <div className="space-y-5 text-lg leading-relaxed text-[#111]/75 md:col-span-6">
          <p>Twelve years ago I was a 96 kg software engineer who got winded climbing to the third floor. I tried every crash diet going.</p>
          <p>What finally worked wasn&apos;t a programme. It was a coach who made the plan fit my life. Today I&apos;m an NSCA-certified strength coach and Precision Nutrition L2 — and I do the same for others.</p>
          <p className="font-display text-3xl text-[#111] italic">No shakes to sell. No six-week miracles.</p>
        </div>
        <dl className="grid grid-cols-2 gap-6 self-start md:col-span-3 md:grid-cols-1">
          {[["12 yrs", "coaching"], ["640+", "clients"], ["4.9★", "Google rating"]].map(([v, l]) => (
            <div key={l} className="border-t-2 border-[#111] pt-2">
              <dd className="text-3xl font-bold text-[#111]">{v}</dd>
              <dt className="text-sm text-[#111]/55">{l}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Stories() {
  const s = [
    { n: "Kavya, 34", r: "−14 kg in 7 months", q: "I stopped thinking of it as a diet. Arjun made it a lifestyle I actually like.", photo: p.s.strength },
    { n: "Rohan, 41", r: "First pull-up at 41", q: "I travel three weeks a month. The hotel-gym plans were a game changer.", photo: p.s.coaching },
    { n: "Meghna, 28", r: "Deadlift 0 → 110 kg", q: "I came in scared of the weights room. Now it's my favourite place.", photo: p.s.hiit },
  ];
  return (
    <section id="stories" className="bg-[#f5f3ee] px-5 py-24 font-archivo">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-5xl font-bold tracking-tight text-[#111]">Client <span className="font-display font-normal text-[#d4502b] italic">stories</span></h2>
        <div className="mt-12 space-y-16">
          {s.map((x, i) => (
            <Reveal key={x.n} variant="up" className="grid items-center gap-8 md:grid-cols-12">
              <Photo photo={x.photo} sizes="(min-width:768px) 40vw, 100vw" frameClassName={`aspect-[4/3] md:col-span-5 ${i % 2 ? "md:order-last" : ""}`} />
              <div className="md:col-span-7">
                <Quote className="size-8 text-[#d4502b]" aria-hidden />
                <p className="mt-3 font-display text-4xl leading-tight text-[#111]">{x.q}</p>
                <p className="mt-5 text-sm text-[#111]/60"><strong className="text-[#111]">{x.n}</strong> · {x.r}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coaching() {
  return (
    <section id="coaching" className="bg-[#111] px-5 py-24 font-archivo text-[#f5f3ee]">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-5xl font-bold tracking-tight">How <span className="font-display font-normal text-[#d4502b] italic">coaching</span> works</h2>
          <p className="mt-4 text-[#f5f3ee]/65">Minimum 3 months. I take on 6 new clients a month.</p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="rounded-2xl border border-white/15 p-6">
              <p className="text-sm text-white/60">Online</p>
              <p className="mt-2 text-3xl font-bold">₹9,000<span className="text-sm font-normal">/mo</span></p>
            </div>
            <div className="rounded-2xl bg-[#d4502b] p-6">
              <p className="text-sm text-white/80">Hybrid (2× in person)</p>
              <p className="mt-2 text-3xl font-bold">₹18,000<span className="text-sm font-normal">/mo</span></p>
            </div>
          </div>
        </div>
        <Accordion
          defaultOpen={0}
          items={[
            { title: "01 — Discovery call", content: "30 minutes to understand your goals, history, schedule and food preferences." },
            { title: "02 — Your plan", content: "Training built for your equipment and time, plus a flexible nutrition framework — not a meal plan." },
            { title: "03 — Weekly check-ins", content: "Video form reviews, progress photos, and adjustments every Sunday via the app." },
            { title: "04 — Independence", content: "The goal is that one day you won't need me. We build the habits to get you there." },
          ]}
          itemClassName="border-b border-white/15"
          buttonClassName="py-5 text-left text-xl font-semibold"
          panelClassName="pb-5 text-white/65"
        />
      </div>
    </section>
  );
}

function Apply() {
  return (
    <section id="apply" className="bg-[#f5f3ee] px-5 py-24 font-archivo">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-5xl font-bold tracking-tight text-[#111]">Apply for <span className="font-display font-normal text-[#d4502b] italic">coaching</span></h2>
        <ContactForm
          className="mt-10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "goal", label: "Main goal", type: "select", options: ["Fat loss", "Build muscle", "Get stronger", "Improve health markers", "Sport performance"], required: true, half: true },
            { name: "format", label: "Format", type: "select", options: ["Online", "Hybrid (Chennai)"], required: true, half: true },
            { name: "why", label: "Why now?", type: "textarea", rows: 4, required: true },
          ]}
          labelClassName="text-sm font-semibold text-[#111]"
          inputClassName="rounded-xl border border-[#111]/15 bg-white px-4 py-3 text-[#111] focus:border-[#d4502b]"
          buttonClassName="rounded-full bg-[#111] px-10 py-4 text-white hover:bg-[#d4502b]"
          submitLabel="Send application"
          successTitle="Application received"
          successMessage="I personally read every one. Expect a reply within 48 hours — Arjun."
        />
      </div>
    </section>
  );
}

function Week() {
  const d = [
    ["Mon", "Training plan lands in your app, built around your calendar."],
    ["Wed", "Form-check videos reviewed with voice notes within 24 hours."],
    ["Fri", "Nutrition check-in: photos, hunger and energy, not just calories."],
    ["Sun", "Weekly call: what worked, what didn't, next week's plan."],
  ];
  return (
    <section id="week" className="bg-white px-5 py-24 font-archivo">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-semibold tracking-widest text-[#d4502b] uppercase">Inside the coaching</p>
        <h2 className="mt-3 text-5xl font-bold tracking-tight text-[#111]">
          A week <span className="font-display font-normal italic">with me</span>
        </h2>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-[#111]/10 md:grid-cols-4">
          {d.map(([day, t], i) => (
            <Reveal key={day} delay={i * 0.08} className="bg-[#f5f3ee] p-8">
              <p className="font-display text-4xl text-[#d4502b] italic">{day}</p>
              <p className="mt-4 text-[#111]/75">{t}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5f3ee] px-5 py-24 font-archivo">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.5fr]">
        <h2 className="text-5xl font-bold tracking-tight text-[#111]">
          Honest <span className="font-display font-normal italic">answers</span>
        </h2>
        <Reveal>
          <Accordion
            items={[
              { title: "Do I need a gym membership?", content: "No. Plans work with a full gym, a home setup or just bodyweight and a pair of dumbbells." },
              { title: "How fast will I see results?", content: "Most clients notice energy and strength changes in 3–4 weeks and visible body changes by week 8. I won't promise numbers I can't see yet." },
              { title: "Is there a minimum commitment?", content: "Three months. Real change takes that long, and it lets us build habits rather than a crash diet." },
              { title: "Do you coach in person?", content: "Limited in-person slots in Bandra on weekday mornings. Everything else is online." },
            ]}
            itemClassName="border-b border-[#111]/15"
            buttonClassName="py-5 text-lg font-semibold text-[#111]"
            panelClassName="pb-5 text-[#111]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#111]/10 bg-[#f5f3ee] px-5 py-12 font-archivo text-sm text-[#111]/60">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 md:flex-row md:items-end">
        <p className="font-display text-5xl text-[#111] italic">Arjun Rao</p>
        <p>NSCA-CSCS · Precision Nutrition L2</p>
        <a href="mailto:coach@arjunrao.fit" className="hover:text-[#d4502b]">coach@arjunrao.fit</a>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Gym09() {
  return (
    <div className="bg-[#f5f3ee]">
      <Header />
      <main>
        <Hero />
        <About />
        <Stories />
        <Coaching />
        <Week />
        <Faq />
        <Apply />
      </main>
      <Footer />
    </div>
  );
}
