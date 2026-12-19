import { Heart, Wheat } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Trattoria Nonna — "Rustic Italian": parchment, terracotta, chalk-written specials, Young Serif + Work Sans. */

const p = getPhotos("restaurant-03");
const links = [
  { label: "Nonna", href: "#nonna" },
  { label: "Pasta", href: "#pasta" },
  { label: "Specials", href: "#specials" },
  { label: "Prenota", href: "#prenota" },
];

const dishes = [
  { ph: p.gallery[0], n: "Lasagne della domenica", d: "Seven layers, slow ragù, béchamel", pr: "₹720" },
  { ph: p.gallery[5], n: "Trofie al pesto", d: "Basil from our terrace, pine nuts, pecorino", pr: "₹590" },
  { ph: p.gallery[3], n: "Tagliatelle al ragù", d: "Hand-cut egg pasta, beef & pork, 6 hours", pr: "₹650" },
  { ph: p.gallery[2], n: "Pizza Margherita", d: "48-hour dough, fior di latte, basil", pr: "₹540" },
];

function Header() {
  return (
    <header className="bg-[#f6ead9] font-work-sans">
      <div className="bg-[#c0522b] py-2 text-center text-xs tracking-wider text-[#f6ead9]">Fresh pasta rolled every morning at 9 — come watch through the window</div>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
        <a href="#top" className="font-young-serif text-3xl text-[#2b1d14]">Trattoria <span className="text-[#c0522b]">Nonna</span></a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm font-medium text-[#2b1d14] md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="underline-offset-8 hover:text-[#c0522b] hover:underline">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#2b1d14]" panelClassName="bg-[#f6ead9] text-[#2b1d14] border-t border-[#2b1d14]/10" linkClassName="font-young-serif text-2xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f6ead9] px-5 pb-20 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <p className="flex items-center gap-2 font-work-sans text-sm text-[#c0522b]"><Heart className="size-4 fill-current" aria-hidden /> Cucina di casa · Indiranagar, Bengaluru</p>
          <h1 className="mt-5 font-young-serif text-[clamp(2.8rem,6vw,5.5rem)] leading-[1.02] text-[#2b1d14]">Like Sunday lunch at Nonna&apos;s, every day.</h1>
          <p className="mt-6 max-w-md font-work-sans text-lg leading-relaxed text-[#2b1d14]/70">Nonna Lucia came from Bologna in 1994 with a rolling pin and a notebook. Her grandchildren still cook from it.</p>
          <a href="#prenota" className="mt-8 inline-block rounded-full bg-[#c0522b] px-8 py-4 font-work-sans font-semibold text-[#f6ead9] hover:bg-[#2b1d14]">Prenota un tavolo</a>
        </Reveal>
        <Reveal variant="rotate" className="relative">
          <div className="relative aspect-[4/5] rotate-2 overflow-hidden rounded-sm border-[10px] border-white shadow-xl">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <div className="absolute -bottom-6 -left-4 -rotate-6 bg-white px-5 py-3 font-young-serif text-[#c0522b] shadow-md">“Mangia, mangia!”</div>
        </Reveal>
      </div>
    </section>
  );
}

function Nonna() {
  return (
    <section id="nonna" className="border-y-2 border-dashed border-[#c0522b]/30 bg-[#efe0c9] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.2fr]">
        <Reveal variant="clip" className="relative aspect-square overflow-hidden rounded-full">
          <Photo photo={p.tall} sizes="(min-width:768px) 40vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal>
          <h2 className="font-young-serif text-4xl text-[#2b1d14] md:text-5xl">Three rules from Nonna&apos;s notebook</h2>
          <ol className="mt-8 space-y-6 font-work-sans text-[#2b1d14]/80">
            {[
              ["Uno", "The pasta is made today, or it isn't served."],
              ["Due", "The ragù never takes less than six hours."],
              ["Tre", "Nobody leaves hungry. Ask for seconds — it's free."],
            ].map(([n, t]) => (
              <li key={n} className="flex gap-5">
                <span className="font-young-serif text-2xl text-[#c0522b]">{n}.</span>
                <span className="pt-1 text-lg">{t}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

function Pasta() {
  return (
    <section id="pasta" className="bg-[#f6ead9] px-5 py-24 md:px-8">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-young-serif text-5xl text-[#2b1d14]">Dalla cucina</h2>
          <p className="flex items-center gap-2 font-work-sans text-sm text-[#2b1d14]/60"><Wheat className="size-4" aria-hidden /> Bronze-die pasta, Italian 00 flour, local eggs</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((d, i) => (
            <StaggerItem key={d.n}>
              <Tilt className={i % 2 ? "rotate-1" : "-rotate-1"}>
                <article className="bg-white p-3 pb-5 shadow-md">
                  <div className="relative aspect-square overflow-hidden">
                    <Photo photo={d.ph} sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
                  </div>
                  <h3 className="mt-4 font-young-serif text-xl text-[#2b1d14]">{d.n}</h3>
                  <p className="mt-1 font-work-sans text-sm text-[#2b1d14]/60">{d.d}</p>
                  <p className="mt-3 font-work-sans font-semibold text-[#c0522b]">{d.pr}</p>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Specials() {
  return (
    <section id="specials" className="bg-[#f6ead9] px-5 pb-24 md:px-8">
      <Reveal className="mx-auto max-w-4xl rounded-md border-[14px] border-[#7a4a2a] bg-[#2a2a28] p-8 shadow-2xl md:p-12">
        <p className="text-center font-caveat text-5xl text-[#f6ead9]">Oggi — today&apos;s specials</p>
        <ul className="mt-8 space-y-5 font-caveat text-3xl text-[#f6ead9]/90">
          {[
            ["Osso buco alla milanese, saffron risotto", "₹1,250"],
            ["Ravioli di zucca, sage brown butter", "₹680"],
            ["Tiramisù della Nonna (only 20!)", "₹380"],
          ].map(([n, pr]) => (
            <li key={n} className="flex flex-wrap justify-between gap-x-6 border-b border-dashed border-[#f6ead9]/20 pb-3">
              <span>{n}</span>
              <span className="text-[#f0a37f]">{pr}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center font-work-sans text-xs tracking-widest text-[#f6ead9]/50 uppercase">Written fresh every morning by Marco</p>
      </Reveal>
    </section>
  );
}

function Prenota() {
  return (
    <section id="prenota" className="bg-[#c0522b] px-5 py-24 md:px-8">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal>
          <h2 className="font-young-serif text-5xl text-[#f6ead9]">Prenota un tavolo</h2>
          <p className="mt-5 font-work-sans text-lg text-[#f6ead9]/80">12th Main, HAL 2nd Stage, Indiranagar, Bengaluru<br />Every day · 12 – 3pm &amp; 7 – 11pm</p>
          <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-sm border-8 border-[#f6ead9]">
            <Photo photo={p.cta} sizes="(min-width:768px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-sm bg-[#f6ead9] p-6 font-work-sans md:p-8"
          fields={[
            { name: "name", label: "Nome", type: "text", required: true },
            { name: "phone", label: "Telefono", type: "tel", required: true, half: true },
            { name: "guests", label: "Ospiti", type: "number", required: true, half: true },
            { name: "date", label: "Data", type: "date", required: true, half: true },
            { name: "time", label: "Ora", type: "time", required: true, half: true },
            { name: "notes", label: "Birthday? High chair? Tell us", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-medium text-[#2b1d14]"
          inputClassName="rounded-md border border-[#2b1d14]/20 bg-white px-4 py-3 text-[#2b1d14] focus:border-[#c0522b]"
          buttonClassName="w-full rounded-full bg-[#2b1d14] py-4 font-semibold text-[#f6ead9] hover:bg-[#c0522b]"
          submitLabel="Prenota"
          successClassName="text-[#2b1d14]"
          successTitle="Grazie mille!"
          successMessage="Nonna is expecting you. We'll text a confirmation shortly."
        />
      </div>
    </section>
  );
}

function Sunday() {
  const c = [
    ["Antipasti", "Bruschetta, burrata and marinated vegetables for the table"],
    ["Primi", "Nonna's lasagne, baked in the big copper tray"],
    ["Secondi", "Slow-roast chicken with rosemary potatoes"],
    ["Dolci", "Tiramisù and a pot of moka coffee"],
  ];
  return (
    <section id="sunday" className="bg-[#efe0c9] px-5 py-24 font-work-sans md:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <div>
          <p className="font-caveat text-3xl text-[#c0522b]">ogni domenica</p>
          <h2 className="font-young-serif text-4xl text-[#2b1d14] md:text-5xl">Sunday family lunch</h2>
          <p className="mt-4 text-[#2b1d14]/75">Long tables, sharing platters and no menus. Four courses, served the way Nonna did. ₹1,450 per person, children under 10 eat free.</p>
        </div>
        <Reveal variant="right" className="rounded-sm border-2 border-dashed border-[#c0522b]/40 bg-[#f6ead9] p-8">
          {c.map(([t, d]) => (
            <div key={t} className="border-b border-[#2b1d14]/10 py-4 last:border-0">
              <h3 className="font-young-serif text-xl text-[#c0522b]">{t}</h3>
              <p className="text-[#2b1d14]/75">{d}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Hours() {
  const h = [
    ["Pranzo", "Tue – Sun", "12:00 – 15:30"],
    ["Cena", "Tue – Sun", "19:00 – 23:00"],
    ["Chiuso", "Monday", "Nonna rests"],
  ];
  return (
    <section id="hours" className="bg-[#f6ead9] px-5 py-24 font-work-sans md:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="font-young-serif text-4xl text-[#2b1d14] md:text-5xl">When we&apos;re open</h2>
        <p className="mt-2 font-caveat text-2xl text-[#7a4a2a]">12 Hauz Khas Village, New Delhi</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {h.map(([t, d, tm], i) => (
            <Reveal key={t} variant="up" delay={i * 0.08} className="rounded-2xl bg-[#efe0c9] p-6">
              <p className="font-caveat text-3xl text-[#c0522b]">{t}</p>
              <p className="mt-1 font-young-serif text-lg text-[#2b1d14]">{d}</p>
              <p className="text-sm text-[#2b1d14]/70">{tm}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#2b1d14] px-5 py-10 font-work-sans text-sm text-[#f6ead9]/60 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-young-serif text-2xl text-[#f6ead9]">Trattoria Nonna</p>
        <p>Fatto con amore in Bengaluru · <a href="tel:+918041237788" className="hover:text-[#f0a37f]">+91 80 4123 7788</a></p>
        <p>© 2026</p>
      </div>
    </footer>
  );
}

export default function Restaurant03() {
  return (
    <div className="bg-[#f6ead9]">
      <Header />
      <main>
        <Hero />
        <Nonna />
        <Pasta />
        <Specials />
        <Sunday />
        <Hours />
        <Prenota />
      </main>
      <Footer />
    </div>
  );
}
