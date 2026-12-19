import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";

/* Knockout Boxing Club — "Fight Poster": cream paper, red & black, Bebas + Oswald poster type. */

const p = getPhotos("gym-05");
const links = [
  { label: "Fight card", href: "#card" },
  { label: "Classes", href: "#classes" },
  { label: "Coaches", href: "#coaches" },
  { label: "Sign up", href: "#signup" },
];

function Header() {
  return (
    <header className="border-b-8 border-double border-[#121212] bg-[#efe5d2] font-oswald">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#top" className="font-bebas text-3xl tracking-wider text-[#121212]">Knockout <span className="text-[#c8102e]">B.C.</span></a>
        <nav aria-label="Primary" className="hidden gap-8 tracking-widest text-[#121212] uppercase md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c8102e]">{l.label}</a>
          ))}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#121212]" panelClassName="bg-[#c8102e] text-[#efe5d2]" linkClassName="font-bebas text-7xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#efe5d2] px-5 py-12">
      <div className="mx-auto max-w-5xl border-8 border-[#121212] p-4 md:p-8">
        <p className="text-center font-oswald text-sm tracking-[0.5em] text-[#121212] uppercase">★ Bandra&apos;s oldest boxing gym presents ★</p>
        <h1 className="mt-3 text-center font-bebas text-[clamp(4.5rem,15vw,13rem)] leading-[0.82] text-[#c8102e]">
          Step into
          <br />
          <span className="text-[#121212]">the ring</span>
        </h1>
        <div className="mt-6 grid items-center gap-6 md:grid-cols-12">
          <p className="text-center font-bebas text-4xl text-[#121212] md:col-span-3 md:text-left">Est.<br />1994</p>
          <Reveal variant="scale" className="md:col-span-6">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3] border-4 border-[#121212]" className="contrast-125 grayscale sepia-[0.35]" />
          </Reveal>
          <p className="text-center font-bebas text-4xl text-[#121212] md:col-span-3 md:text-right">Six<br />Days a week</p>
        </div>
        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t-4 border-[#121212] pt-4 md:flex-row">
          <p className="font-oswald text-lg tracking-widest text-[#121212] uppercase">Beginners · Amateurs · Pros</p>
          <a href="#signup" className="bg-[#c8102e] px-8 py-3 font-bebas text-3xl tracking-wider text-[#efe5d2] hover:bg-[#121212]">First round free</a>
        </div>
      </div>
    </section>
  );
}

function Card() {
  const bouts = [
    ["6:00 AM", "Fundamentals", "vs.", "Your bad habits"],
    ["7:30 AM", "Bag & pads", "vs.", "Your excuses"],
    ["6:30 PM", "Technical sparring", "vs.", "Your comfort zone"],
    ["8:00 PM", "Fight conditioning", "vs.", "Your limits"],
  ];
  return (
    <section id="card" className="bg-[#121212] px-5 py-24 text-[#efe5d2]">
      <div className="mx-auto max-w-5xl text-center">
        <p className="font-oswald tracking-[0.5em] text-[#c8102e] uppercase">Tonight&apos;s</p>
        <h2 className="font-bebas text-8xl leading-none">Fight card</h2>
        <ul className="mt-12 divide-y divide-[#efe5d2]/15 border-y border-[#efe5d2]/15">
          {bouts.map(([time, a, v, b], i) => (
            <Reveal as="li" key={time} delay={i * 0.08} className="grid items-center gap-2 py-6 md:grid-cols-12">
              <span className="font-oswald text-sm tracking-widest text-[#c8102e] md:col-span-2 md:text-left">{time}</span>
              <span className="font-bebas text-4xl md:col-span-4 md:text-right">{a}</span>
              <span className="font-bebas text-2xl text-[#c8102e] md:col-span-2">{v}</span>
              <span className="font-bebas text-4xl text-[#efe5d2]/60 md:col-span-4 md:text-left">{b}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Classes() {
  const c = [
    { t: "Boxing 101", d: "Stance, guard, jab-cross. 6-week course for absolute beginners.", pr: "₹6,000", photo: p.s.boxing },
    { t: "Fight Fit", d: "Rounds of bag, skipping and conditioning. No contact.", pr: "₹4,500/mo", photo: p.s.hiit },
    { t: "Amateur Squad", d: "Sparring and bout prep for state-level competition.", pr: "₹7,500/mo", photo: p.s.coaching },
  ];
  return (
    <section id="classes" className="bg-[#efe5d2] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-bebas text-8xl leading-none text-[#121212]">Classes</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {c.map((x, i) => (
            <Reveal key={x.t} variant="up" delay={i * 0.1} className="border-4 border-[#121212] bg-[#f7f0e2]">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/3] border-b-4 border-[#121212]" className="contrast-125 grayscale sepia-[0.3]" />
              <div className="p-5 text-center">
                <h3 className="font-bebas text-5xl text-[#c8102e]">{x.t}</h3>
                <p className="mt-2 font-oswald text-[#121212]/75">{x.d}</p>
                <p className="mt-4 font-bebas text-3xl text-[#121212]">{x.pr}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Coaches() {
  const c = [
    { n: "\"Iron\" Rahul Shetty", r: "Head coach · 2× national champion" },
    { n: "Fatima \"Flash\" Khan", r: "Women's programme · AIBA 2-star" },
    { n: "Joseph D'Souza", r: "Founder · coaching since 1994" },
  ];
  return (
    <section id="coaches" className="bg-[#c8102e] px-5 py-24 text-[#efe5d2]">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-bebas text-8xl leading-none">In your corner</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {c.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1}>
              <Photo photo={p.team[i]} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[3/4] border-4 border-[#121212]" className="contrast-125 grayscale" />
              <h3 className="mt-4 font-bebas text-4xl">{x.n}</h3>
              <p className="font-oswald tracking-wider uppercase opacity-80">{x.r}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Signup() {
  return (
    <section id="signup" className="bg-[#efe5d2] px-5 py-24">
      <div className="mx-auto max-w-3xl border-8 border-double border-[#121212] p-8 md:p-12">
        <h2 className="text-center font-bebas text-7xl leading-none text-[#121212]">Sign the <span className="text-[#c8102e]">contract</span></h2>
        <p className="mt-2 text-center font-oswald tracking-widest text-[#121212]/60 uppercase">Your first round is free. Gloves &amp; wraps provided.</p>
        <ContactForm
          className="mt-10 font-oswald"
          fields={[
            { name: "name", label: "Fighter name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "class", label: "Class", type: "select", options: ["Boxing 101", "Fight Fit", "Amateur Squad"], required: true, half: true },
            { name: "weight", label: "Weight (kg)", type: "number", half: true },
          ]}
          labelClassName="tracking-widest text-[#121212] uppercase"
          inputClassName="border-b-4 border-[#121212] bg-transparent px-1 py-2 text-lg text-[#121212] focus:border-[#c8102e]"
          buttonClassName="w-full bg-[#121212] py-4 font-bebas text-3xl tracking-wider text-[#efe5d2] hover:bg-[#c8102e]"
          submitLabel="Ding ding!"
          successTitle="Welcome to the club."
          successMessage="Coach Rahul will call you before your first round."
        />
      </div>
    </section>
  );
}

function Rules() {
  const r = [
    "Respect the coach, respect your partner",
    "Wraps on before you touch a bag",
    "No ego in sparring, ever",
    "Mouthguard in the ring, no exceptions",
    "Wipe the gloves, wipe the mat",
    "Leave it all in the gym",
  ];
  return (
    <section id="rules" className="bg-[#121212] px-5 py-24 text-[#efe5d2]">
      <div className="mx-auto max-w-6xl">
        <p className="font-oswald text-sm tracking-[0.4em] text-[#c8102e] uppercase">House rules</p>
        <h2 className="font-bebas text-8xl leading-none">Rules of the club</h2>
        <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
          {r.map((x, i) => (
            <Reveal as="li" key={x} variant="left" delay={i * 0.06} className="flex items-baseline gap-6 border-b border-[#efe5d2]/20 py-5">
              <span className="font-bebas text-5xl text-[#c8102e]">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-oswald text-xl uppercase">{x}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Fees() {
  const f = [
    ["Day pass", "₹500", "One session, gloves provided"],
    ["Monthly", "₹3,500", "Unlimited classes and open gym"],
    ["Fight team", "₹6,000", "Sparring, pad work and corner on fight night"],
  ];
  return (
    <section id="fees" className="bg-[#efe5d2] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-bebas text-8xl leading-none text-[#121212]">
          Ticket <span className="text-[#c8102e]">prices</span>
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {f.map(([n, p, d], i) => (
            <Reveal key={n} variant="up" delay={i * 0.1} className="border-4 border-[#121212] bg-[#f7f0e2] p-8 text-center shadow-[8px_8px_0_#121212]">
              <p className="font-oswald text-sm tracking-[0.3em] text-[#c8102e] uppercase">{n}</p>
              <p className="mt-3 font-bebas text-7xl leading-none text-[#121212]">{p}</p>
              <p className="mt-3 font-oswald text-[#121212]/70 uppercase">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#121212] px-5 py-10 text-center font-oswald text-sm tracking-widest text-[#efe5d2]/60 uppercase">
      <p className="font-bebas text-5xl tracking-wider text-[#efe5d2]">Knockout <span className="text-[#c8102e]">Boxing Club</span></p>
      <p className="mt-3">Behind St. Andrew&apos;s Church, Hill Road, Bandra West, Mumbai · <a href="tel:+912226401994" className="hover:text-[#c8102e]">022 2640 1994</a></p>
      <p className="mt-4 text-xs">© 2026 · Protect yourself at all times</p>
    </footer>
  );
}

export default function Gym05() {
  return (
    <div className="bg-[#efe5d2]">
      <Header />
      <main>
        <Hero />
        <Card />
        <Classes />
        <Coaches />
        <Rules />
        <Fees />
        <Signup />
      </main>
      <Footer />
    </div>
  );
}
