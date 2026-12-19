import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs, Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Nritya Dance Academy — "Dance Motion": black, hot magenta, motion-blur ghost type, skewed cards. Syne + Outfit. */

const p = getPhotos("academy-04");
const links = [
  { label: "Styles", href: "#styles" },
  { label: "Timetable", href: "#timetable" },
  { label: "Showcase", href: "#showcase" },
  { label: "Trial", href: "#trial" },
];

const styles = [
  [p.gallery[4], "Bharatanatyam", "Classical", "Adavus to full margam with live nattuvangam."],
  [p.gallery[3], "Contemporary", "Expressive", "Floor work, release technique and choreography labs."],
  [p.s.dance, "Hip-hop", "Street", "Grooves, popping and freestyle cyphers every Friday."],
  [p.gallery[5], "Ballet", "Foundations", "RAD-based grades for ages 5 and up."],
] as const;

const timetable: Record<string, [string, string, string][]> = {
  Weekdays: [["6:30 – 7:30 am", "Contemporary (adults)", "Studio A"], ["4:00 – 5:00 pm", "Ballet Grade 1–2", "Studio B"], ["5:30 – 7:00 pm", "Bharatanatyam (intermediate)", "Studio A"], ["7:30 – 9:00 pm", "Hip-hop open level", "Studio C"]],
  Saturday: [["9:00 – 10:30 am", "Bharatanatyam (beginners)", "Studio A"], ["11:00 am – 12:30 pm", "Kids' hip-hop (7–12)", "Studio C"], ["4:00 – 6:00 pm", "Contemporary choreography lab", "Studio B"]],
  Sunday: [["10:00 am – 1:00 pm", "Showcase rehearsals", "Main stage"], ["5:00 – 6:30 pm", "Freestyle cypher", "Studio C"]],
};

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 font-outfit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 md:px-10">
        <a href="#top" className="font-syne text-2xl font-extrabold text-[#f7f1f5]">NRITYA<span className="text-[#ff2d87]">●</span></a>
        <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full bg-[#0d0a0f]/70 p-1 text-sm backdrop-blur md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="rounded-full px-4 py-2 text-[#f7f1f5]/80 hover:bg-[#ff2d87] hover:text-white">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#f7f1f5]" panelClassName="bg-[#ff2d87] text-[#0d0a0f]" linkClassName="font-syne text-6xl font-extrabold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-end overflow-hidden bg-[#0d0a0f]">
      <ScrollZoom from={1} to={1.15} className="absolute inset-0"><Photo photo={p.gallery[2]} priority sizes="100vw" className="object-cover opacity-70" frameClassName="absolute inset-0" /></ScrollZoom>
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a0f] via-[#0d0a0f]/30 to-transparent" />
      <div className="relative w-full px-5 pb-14 md:px-10">
        <Reveal>
          <h1 className="relative font-syne text-[clamp(4rem,15vw,13rem)] leading-[0.85] font-extrabold text-[#f7f1f5] uppercase">
            <span aria-hidden className="absolute top-0 left-3 text-[#ff2d87] opacity-50 blur-[3px]">Move</span>
            <span className="relative">Move</span><br />
            <span className="relative italic"><span aria-hidden className="absolute top-0 left-4 text-[#ff2d87] opacity-50 blur-[3px]">loud.</span><span className="relative">loud.</span></span>
          </h1>
        </Reveal>
        <Reveal delay={0.2} className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <p className="max-w-md font-outfit text-lg text-[#f7f1f5]/75">Bharatanatyam, contemporary, hip-hop and ballet for ages 5 to 55, in three sprung-floor studios in Indiranagar.</p>
          <a href="#trial" className="-skew-x-6 bg-[#ff2d87] px-8 py-4 font-syne text-lg font-bold text-white hover:bg-[#f7f1f5] hover:text-[#0d0a0f]">Book a ₹0 trial class</a>
        </Reveal>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="border-y border-[#ff2d87]/40 bg-[#0d0a0f] py-5">
      <Marquee speed={30}>
        {["Bharatanatyam", "Contemporary", "Hip-hop", "Ballet", "Bollywood", "Freestyle"].map((t) => (
          <span key={t} className="mx-8 font-syne text-5xl font-extrabold text-transparent uppercase italic [-webkit-text-stroke:1px_#ff2d87]">{t}</span>
        ))}
      </Marquee>
    </div>
  );
}

function Styles() {
  return (
    <section id="styles" className="bg-[#0d0a0f] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-syne text-5xl font-extrabold text-[#f7f1f5] uppercase md:text-7xl">Pick your style</h2></Reveal>
        <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {styles.map(([ph, t, tag, d], i) => (
            <StaggerItem key={t} as="article" className={`group relative aspect-[3/4] overflow-hidden ${i % 2 ? "lg:translate-y-10" : ""}`}>
              <Photo photo={ph} sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" frameClassName="absolute inset-0" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a0f] via-[#0d0a0f]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 font-outfit">
                <span className="inline-block -skew-x-6 bg-[#ff2d87] px-2 py-0.5 text-xs font-bold text-white uppercase">{tag}</span>
                <h3 className="mt-2 font-syne text-3xl font-extrabold text-[#f7f1f5]">{t}</h3>
                <p className="mt-1 text-sm text-[#f7f1f5]/70">{d}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Timetable() {
  return (
    <section id="timetable" className="bg-[#f7f1f5] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-5xl">
        <Reveal><h2 className="font-syne text-5xl font-extrabold text-[#0d0a0f] uppercase md:text-7xl">Timetable</h2></Reveal>
        <Tabs
          listClassName="mt-8 flex gap-2 font-outfit"
          tabClassName="-skew-x-6 px-5 py-2.5 text-sm font-semibold text-[#0d0a0f]/70"
          activeClassName="text-white!"
          indicatorClassName="-skew-x-6 bg-[#ff2d87]"
          panelClassName="mt-8"
          tabs={Object.entries(timetable).map(([label, rows]) => ({
            label,
            content: (
              <ul className="divide-y divide-[#0d0a0f]/10 border-y-2 border-[#0d0a0f] font-outfit">
                {rows.map(([t, c, s]) => (
                  <li key={t + c} className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[12rem_1fr_auto] sm:items-center">
                    <span className="font-syne font-bold text-[#ff2d87]">{t}</span>
                    <span className="text-lg font-semibold text-[#0d0a0f]">{c}</span>
                    <span className="text-sm text-[#0d0a0f]/55">{s}</span>
                  </li>
                ))}
              </ul>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="showcase" className="bg-[#0d0a0f] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[1.4fr_1fr]">
        <Reveal variant="clip" className="relative aspect-[16/10] overflow-hidden"><Photo photo={p.gallery[1]} sizes="(min-width:768px) 55vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        <div className="flex flex-col justify-between gap-6">
          <Reveal>
            <p className="font-outfit text-sm font-semibold tracking-widest text-[#ff2d87] uppercase">Annual showcase · 14 Dec</p>
            <h2 className="mt-3 font-syne text-4xl font-extrabold text-[#f7f1f5] uppercase">“Pulse” — 220 dancers, one night.</h2>
            <p className="mt-4 font-outfit text-[#f7f1f5]/65">Every student who completes a term performs at Chowdiah Memorial Hall. Tickets open in November.</p>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[16/10] overflow-hidden"><Photo photo={p.gallery[0]} sizes="(min-width:768px) 35vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Trial() {
  return (
    <section id="trial" className="bg-[#ff2d87] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-syne text-[clamp(3rem,7vw,5.5rem)] leading-[0.9] font-extrabold text-[#0d0a0f] uppercase">First class free.</h2>
          <p className="mt-5 font-outfit text-lg text-[#0d0a0f]/80">Wear something you can move in. Bring water. Leave your nerves at the door.</p>
        </Reveal>
        <ContactForm
          className="bg-[#0d0a0f] p-6 font-outfit md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "style", label: "Style", type: "select", options: styles.map((s) => s[1]), required: true, half: true },
            { name: "age", label: "Age group", type: "select", options: ["5–8", "9–14", "15–18", "Adult"], required: true, half: true },
            { name: "day", label: "Preferred day", type: "select", options: ["Weekday", "Saturday", "Sunday"] },
          ]}
          labelClassName="text-sm text-[#f7f1f5]/70"
          inputClassName="border-b-2 border-[#f7f1f5]/20 bg-transparent px-1 py-2.5 text-[#f7f1f5] focus:border-[#ff2d87]"
          buttonClassName="w-full -skew-x-6 bg-[#ff2d87] py-4 font-syne text-lg font-bold text-white hover:bg-[#f7f1f5] hover:text-[#0d0a0f]"
          submitLabel="Book my trial"
          successClassName="text-[#f7f1f5]"
          successTitle="See you on the floor 💃"
          successMessage="We'll WhatsApp your trial slot within a few hours."
        />
      </div>
    </section>
  );
}

function Levels() {
  const l = [
    ["Level 1", "Groove", "Basic footwork, rhythm and counting to the beat."],
    ["Level 2", "Flow", "Combinations, turns and your first full routine."],
    ["Level 3", "Stage", "Choreography, expression and performance practice."],
    ["Level 4", "Company", "Audition-only. Competitions and the annual showcase."],
  ];
  return (
    <section id="levels" className="bg-[#f7f1f5] px-5 py-24 font-outfit md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-syne text-5xl font-extrabold text-[#0d0a0f] uppercase md:text-7xl">Level up</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {l.map(([n, t, d], i) => (
            <Reveal key={n} variant="skew" delay={i * 0.08} className="-skew-x-6 bg-[#0d0a0f] p-6 text-[#f7f1f5]">
              <div className="skew-x-6">
                <p className="text-sm font-semibold tracking-widest text-[#ff2d87] uppercase">{n}</p>
                <h3 className="mt-2 font-syne text-3xl font-extrabold uppercase">{t}</h3>
                <p className="mt-2 text-sm text-[#f7f1f5]/70">{d}</p>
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
    <section id="faq" className="bg-[#0d0a0f] px-5 py-24 font-outfit text-[#f7f1f5] md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-syne text-5xl font-extrabold uppercase md:text-7xl">FAQ</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "I've never danced. Where do I start?", content: "Book a free trial in any Level 1 class. Your instructor will suggest the right style and batch after." },
              { title: "What should I wear?", content: "Comfortable clothes you can move in. Sneakers for hip-hop, bare feet for contemporary and Kathak." },
              { title: "Can I switch styles?", content: "Yes. Your monthly pass works across styles at the same level." },
            ]}
            itemClassName="mb-3 border-l-4 border-[#ff2d87] bg-white/5"
            buttonClassName="px-5 py-4 font-syne font-bold uppercase"
            panelClassName="px-5 pb-5 text-[#f7f1f5]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0d0a0f] px-5 py-10 font-outfit text-sm text-[#f7f1f5]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-syne text-xl font-extrabold text-[#f7f1f5]">NRITYA<span className="text-[#ff2d87]">●</span> Dance Academy</p>
        <p>100 Ft Road, Indiranagar, Bengaluru</p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Academy04() {
  return (
    <div className="bg-[#0d0a0f]">
      <Header />
      <main>
        <Hero />
        <Ticker />
        <Styles />
        <Timetable />
        <Showcase />
        <Levels />
        <Faq />
        <Trial />
      </main>
      <Footer />
    </div>
  );
}
