import { Flame, Clock, MapPin } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Parallax, ScrollZoom } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Ember & Oak — "Wood-fire Dark": charcoal, ember orange glow, DM Serif Display + Inter Tight, smoky parallax. */

const p = getPhotos("restaurant-01");
const links = [
  { label: "The Fire", href: "#fire" },
  { label: "Menu", href: "#menu" },
  { label: "Room", href: "#room" },
  { label: "Reserve", href: "#reserve" },
];

const menu = [
  { sec: "From the embers", items: [["Coal-roasted beetroot, whipped feta, burnt honey", "₹540"], ["Oak-smoked burrata, charred peach, basil oil", "₹690"], ["Ember-baked sourdough, cultured butter", "₹260"]] },
  { sec: "Over the oak", items: [["Dry-aged ribeye 350g, bone-marrow jus", "₹2,450"], ["Whole grilled seabass, salsa verde", "₹1,680"], ["Smoked lamb shoulder, pomegranate, flatbread", "₹1,890"]] },
  { sec: "To finish", items: [["Fire-toasted marshmallow tart", "₹480"], ["Smoked chocolate, sea salt, crème fraîche", "₹520"]] },
];

function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-30 font-inter-tight">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-dm-serif text-2xl text-[#f3ebe1]">
          <Flame className="size-6 text-[#e8743b]" aria-hidden /> Ember <span className="text-[#e8743b]">&amp;</span> Oak
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-9 text-sm text-[#f3ebe1]/80 md:flex">
          {links.slice(0, 3).map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#e8743b]">{l.label}</a>
          ))}
          <a href="#reserve" className="rounded-full bg-[#e8743b] px-6 py-2.5 font-semibold text-[#141110] shadow-[0_0_30px_rgba(232,116,59,0.45)] hover:bg-[#f3ebe1]">Book a table</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#f3ebe1]" panelClassName="bg-[#141110] text-[#f3ebe1]" linkClassName="font-dm-serif text-3xl hover:text-[#e8743b]" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-[#141110]">
      <Parallax offset={120} className="absolute inset-0 -z-10">
        <Photo photo={p.hero} priority sizes="100vw" className="object-cover opacity-60" frameClassName="absolute inset-0" />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgba(232,116,59,0.35),transparent_60%),linear-gradient(to_top,#141110,transparent_70%)]" />
      <div className="mx-auto w-full max-w-7xl px-5 pb-20 md:px-10 md:pb-28">
        <Reveal variant="blur">
          <p className="font-inter-tight text-xs tracking-[0.4em] text-[#e8743b] uppercase">Live fire · Bandra West, Mumbai</p>
          <h1 className="mt-5 max-w-4xl font-dm-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.95] text-[#f3ebe1]">
            Cooked slow over <em className="text-[#e8743b]">seasoned oak</em>.
          </h1>
        </Reveal>
        <Reveal delay={0.2} className="mt-10 flex flex-wrap items-center gap-6 font-inter-tight text-sm text-[#f3ebe1]/70">
          <a href="#menu" className="rounded-full border border-[#f3ebe1]/30 px-7 py-3.5 text-[#f3ebe1] hover:border-[#e8743b] hover:text-[#e8743b]">See tonight&apos;s menu</a>
          <span className="flex items-center gap-2"><Clock className="size-4" aria-hidden /> Dinner 7pm – 12:30am, closed Mon</span>
        </Reveal>
      </div>
    </section>
  );
}

function Fire() {
  const facts = [
    ["14 hrs", "our lamb shoulder spends over smouldering oak"],
    ["800°C", "the heart of the hearth at full service"],
    ["0 gas", "everything is cooked on wood and charcoal"],
  ];
  return (
    <section id="fire" className="bg-[#141110] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden rounded-sm">
          <ScrollZoom className="absolute inset-0">
            <Photo photo={p.s.chef} sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </ScrollZoom>
        </Reveal>
        <div>
          <Reveal>
            <h2 className="font-dm-serif text-5xl leading-tight text-[#f3ebe1] md:text-6xl">The hearth is the whole kitchen.</h2>
            <p className="mt-6 max-w-lg font-inter-tight leading-relaxed text-[#f3ebe1]/65">
              Chef Kabir Mehta built a six-metre hearth from reclaimed brick and fed it oak, mango wood and coconut husk. Every plate here meets the fire — some for seconds, some overnight.
            </p>
          </Reveal>
          <Stagger className="mt-12 divide-y divide-[#f3ebe1]/10 border-y border-[#f3ebe1]/10">
            {facts.map(([n, t]) => (
              <StaggerItem key={n} className="flex items-baseline gap-6 py-5">
                <span className="w-28 shrink-0 font-dm-serif text-4xl text-[#e8743b]">{n}</span>
                <span className="font-inter-tight text-[#f3ebe1]/70">{t}</span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section id="menu" className="relative bg-[#1c1714] px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal className="text-center">
          <p className="font-inter-tight text-xs tracking-[0.4em] text-[#e8743b] uppercase">Tonight</p>
          <h2 className="mt-3 font-dm-serif text-5xl text-[#f3ebe1] md:text-7xl">The menu</h2>
        </Reveal>
        <div className="mt-16 grid gap-14 md:grid-cols-[1fr_1px_1fr]">
          <div className="space-y-14">
            {menu.slice(0, 2).map((m) => <Course key={m.sec} {...m} />)}
          </div>
          <div className="hidden bg-[#f3ebe1]/10 md:block" />
          <div className="space-y-10">
            <Course {...menu[2]} />
            <Reveal variant="scale" className="relative aspect-square overflow-hidden rounded-full border-4 border-[#e8743b]/40 shadow-[0_0_80px_rgba(232,116,59,0.25)]">
              <Photo photo={p.gallery[1]} sizes="(min-width:768px) 40vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Course({ sec, items }: { sec: string; items: string[][] }) {
  return (
    <Reveal>
      <h3 className="font-inter-tight text-xs tracking-[0.35em] text-[#e8743b] uppercase">{sec}</h3>
      <ul className="mt-5 space-y-5">
        {items.map(([d, pr]) => (
          <li key={d} className="flex items-baseline gap-3 font-inter-tight text-[#f3ebe1]">
            <span>{d}</span>
            <span className="flex-1 border-b border-dotted border-[#f3ebe1]/25" aria-hidden />
            <span className="font-dm-serif text-lg text-[#e8743b]">{pr}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function Room() {
  return (
    <section id="room" className="bg-[#141110] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3 md:grid-rows-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden md:col-span-2 md:row-span-2 md:aspect-auto">
          <Photo photo={p.s.interior} sizes="(min-width:768px) 66vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141110] p-8">
            <p className="font-dm-serif text-3xl text-[#f3ebe1]">48 seats. One fire.</p>
          </div>
        </Reveal>
        <Reveal variant="clip" delay={0.1} className="relative aspect-[4/3] overflow-hidden">
          <Photo photo={p.s.drinks} sizes="(min-width:768px) 33vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <p className="absolute bottom-4 left-4 rounded-full bg-[#141110]/80 px-4 py-1.5 font-inter-tight text-xs text-[#f3ebe1]">Smoked old fashioned</p>
        </Reveal>
        <Reveal variant="clip" delay={0.2} className="relative aspect-[4/3] overflow-hidden">
          <Photo photo={p.s.mains} sizes="(min-width:768px) 33vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          <p className="absolute bottom-4 left-4 rounded-full bg-[#141110]/80 px-4 py-1.5 font-inter-tight text-xs text-[#f3ebe1]">Jus, finished at the pass</p>
        </Reveal>
      </div>
    </section>
  );
}

function Reserve() {
  return (
    <section id="reserve" className="relative isolate overflow-hidden bg-[#141110] px-5 py-24 md:px-10 md:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_80%,rgba(232,116,59,0.25),transparent_50%)]" />
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-dm-serif text-5xl text-[#f3ebe1] md:text-6xl">Pull up a chair by the fire.</h2>
          <ul className="mt-8 space-y-4 font-inter-tight text-[#f3ebe1]/70">
            <li className="flex gap-3"><MapPin className="size-5 shrink-0 text-[#e8743b]" aria-hidden /> 22 Chapel Road, Bandra West, Mumbai 400050</li>
            <li className="flex gap-3"><Clock className="size-5 shrink-0 text-[#e8743b]" aria-hidden /> Tue – Sun · 7pm – 12:30am · Last order 11:30pm</li>
            <li className="flex gap-3"><Flame className="size-5 shrink-0 text-[#e8743b]" aria-hidden /> Hearth-side counter seats are released at 4pm daily</li>
          </ul>
        </Reveal>
        <ContactForm
          className="rounded-sm border border-[#f3ebe1]/10 bg-[#1c1714] p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "date", label: "Date", type: "date", required: true, half: true },
            { name: "time", label: "Time", type: "time", required: true, half: true },
            { name: "guests", label: "Guests", type: "select", options: ["2", "3", "4", "5", "6", "7–10 (call us)"], required: true },
            { name: "notes", label: "Allergies or occasion", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-xs text-[#f3ebe1]/60"
          inputClassName="rounded-sm border border-[#f3ebe1]/15 bg-[#141110] px-4 py-3 text-[#f3ebe1] focus:border-[#e8743b]"
          buttonClassName="w-full rounded-full bg-[#e8743b] py-4 font-semibold text-[#141110] hover:bg-[#f3ebe1]"
          submitLabel="Request table"
          successClassName="text-[#f3ebe1]"
          successTitle="Table requested"
          successMessage="We'll confirm by SMS within the hour."
        />
      </div>
    </section>
  );
}

function Woods() {
  const w = [
    ["Oak", "Long, steady heat for the 14-hour brisket and lamb shoulder."],
    ["Mango wood", "Sweet, mellow smoke that suits fish and vegetables."],
    ["Coconut husk", "Fierce, fast flame for flatbreads and charred greens."],
  ];
  return (
    <section id="woods" className="bg-[#1c1714] px-5 py-24 font-inter-tight md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs tracking-[0.35em] text-[#e8743b] uppercase">What we burn</p>
        <h2 className="mt-4 font-dm-serif text-5xl leading-tight text-[#f3ebe1] md:text-6xl">Three woods, one fire</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {w.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="rounded-2xl border border-[#e8743b]/25 bg-[#141110] p-8 shadow-[0_0_60px_-30px_#e8743b]">
              <h3 className="font-dm-serif text-3xl text-[#f3ebe1]">{t}</h3>
              <p className="mt-3 text-[#f3ebe1]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const q = [
    ["The smoked pork belly with burnt honey is the best thing I've eaten this year.", "Ritika · Google review"],
    ["Sit at the counter and watch the fire. It's dinner and theatre.", "Dev · Google review"],
    ["Proper wood-fire cooking, no shortcuts. The bread alone is worth the trip.", "Ankur · Google review"],
  ];
  return (
    <section id="reviews" className="bg-[#141110] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-dm-serif text-5xl leading-tight text-[#f3ebe1] md:text-6xl">From the counter</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {q.map(([t, n], i) => (
            <Reveal key={n} variant="fade" delay={i * 0.1} className="border-l-2 border-[#e8743b] pl-6">
              <p className="font-dm-serif text-xl text-[#f3ebe1]">&ldquo;{t}&rdquo;</p>
              <p className="mt-4 text-sm text-[#f3ebe1]/50">{n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#f3ebe1]/10 bg-[#0c0a09] px-5 py-10 font-inter-tight text-sm text-[#f3ebe1]/50 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 md:flex-row">
        <p className="font-dm-serif text-xl text-[#f3ebe1]">Ember &amp; Oak</p>
        <a href="tel:+912226401122" className="hover:text-[#e8743b]">+91 22 2640 1122</a>
        <p>© 2026 Ember &amp; Oak Hospitality</p>
      </div>
    </footer>
  );
}

export default function Restaurant01() {
  return (
    <div className="bg-[#141110]">
      <Header />
      <main>
        <Hero />
        <Fire />
        <Menu />
        <Room />
        <Woods />
        <Reviews />
        <Reserve />
      </main>
      <Footer />
    </div>
  );
}
