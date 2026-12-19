import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Heritage Restorations — "Vintage Restoration": cream, racing green, Playfair + Lora editorial. */

const p = getPhotos("auto-workshop-05");
const links = [
  { label: "Restorations", href: "#restorations" },
  { label: "Our method", href: "#method" },
  { label: "The garage", href: "#garage" },
  { label: "Enquire", href: "#enquire" },
];

function Header() {
  return (
    <header className="bg-[#f4eedf] font-lora">
      <div className="mx-auto max-w-6xl px-5 pt-8 pb-4 text-center">
        <a href="#top" className="inline-block">
          <span className="block font-playfair text-xs tracking-[0.5em] text-[#1f4d3a] uppercase">— Est. 1988 —</span>
          <span className="mt-1 block font-playfair text-4xl font-bold text-[#1d1b16] italic md:text-5xl">Heritage Restorations</span>
          <span className="mt-1 block text-xs tracking-[0.35em] text-[#1d1b16]/60 uppercase">Classic & vintage motorcars · Kolkata</span>
        </a>
      </div>
      <div className="border-y-4 border-double border-[#1d1b16]/40">
        <div className="mx-auto flex max-w-6xl items-center justify-center px-5 py-3">
          <nav aria-label="Primary" className="hidden gap-12 text-sm tracking-[0.2em] text-[#1d1b16] uppercase md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-[#1f4d3a] hover:italic">
                {l.label}
              </a>
            ))}
          </nav>
          <MobileMenu
            links={links}
            variant="sheet"
            label="Contents"
            buttonClassName="text-[#1d1b16]"
            panelClassName="bg-[#f4eedf] text-[#1d1b16]"
            linkClassName="font-playfair text-3xl italic"
          />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f4eedf] px-5 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal variant="clip">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 58vw, 100vw" frameClassName="aspect-[4/3]" className="sepia-[0.15]" />
          </Reveal>
          <p className="mt-3 font-lora text-sm text-[#1d1b16]/60 italic">Plate I — A 1962 restoration leaving the shop after 2,300 hours of work.</p>
        </div>
        <Reveal variant="up" delay={0.15} className="flex flex-col justify-center md:col-span-5">
          <h1 className="font-playfair text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.05] text-[#1d1b16]">
            Bringing the <em className="text-[#1f4d3a]">great machines</em> home again.
          </h1>
          <p className="mt-6 font-lora text-lg leading-relaxed text-[#1d1b16]/75 first-letter:float-left first-letter:mr-2 first-letter:font-playfair first-letter:text-6xl first-letter:leading-none first-letter:text-[#1f4d3a]">
            For thirty-six years our family has restored Ambassadors, Fiats, Jaguars, Mercedes and Rolls-Royces to concours standard — matching numbers, period-correct, and driven, not merely displayed.
          </p>
          <a href="#enquire" className="mt-8 self-start border-b-2 border-[#1f4d3a] pb-1 font-playfair text-xl text-[#1f4d3a] italic hover:text-[#1d1b16]">
            Begin a restoration →
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function Restorations() {
  const r = [
    { y: "1966", m: "Chevrolet Chevy II Nova", h: "2,300 hours", photo: p.gallery[0] },
    { y: "1956", m: "Two-tone Buick Special", h: "1,100 hours", photo: p.gallery[4] },
    { y: "1958", m: "Chrome-era saloon, interior", h: "3,050 hours", photo: p.s.oil },
  ];
  return (
    <section id="restorations" className="border-t border-[#1d1b16]/20 bg-[#f4eedf] px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-playfair text-5xl text-[#1d1b16] italic">Recent restorations</h2>
        <div className="mx-auto mt-3 h-px w-24 bg-[#1f4d3a]" />
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {r.map((x, i) => (
            <Reveal key={x.m} as="article" delay={i * 0.12}>
              <div className="border border-[#1d1b16]/20 bg-white p-3 shadow-[0_2px_0_#1d1b16]">
                <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-[4/5]" className="sepia-[0.2]" />
              </div>
              <p className="mt-5 font-playfair text-5xl text-[#1f4d3a]">{x.y}</p>
              <h3 className="mt-1 font-playfair text-2xl text-[#1d1b16]">{x.m}</h3>
              <p className="font-lora text-sm text-[#1d1b16]/60 italic">Body-off restoration · {x.h}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Method() {
  return (
    <section id="method" className="bg-[#1f4d3a] px-5 py-24 text-[#f4eedf]">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <div>
          <h2 className="font-playfair text-5xl italic">Our method</h2>
          <p className="mt-6 font-lora text-lg text-[#f4eedf]/75">Every car is documented in a bound ledger — photographs, part numbers and hours — handed to you with the keys.</p>
          <Reveal variant="clip" className="mt-10">
            <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/3]" className="sepia-[0.2]" />
          </Reveal>
        </div>
        <Accordion
          defaultOpen={0}
          items={[
            { title: "I. Assessment & research", meta: "4–6 weeks", content: "We source factory records, period photographs and owner history to establish exactly how your car left the factory." },
            { title: "II. Dismantling & cataloguing", meta: "6–8 weeks", content: "Every nut is bagged, labelled and photographed. Nothing is discarded without your approval." },
            { title: "III. Metalwork & body", meta: "4–8 months", content: "Hand-formed panels on an English wheel, lead loading where original, and media blasting to bare metal." },
            { title: "IV. Mechanical rebuild", meta: "3–5 months", content: "Engines, gearboxes and axles rebuilt to factory tolerances with NOS or remanufactured parts." },
            { title: "V. Paint, trim & sign-off", meta: "2–3 months", content: "Period-correct paint codes, Connolly-grade leather and 500 km of shakedown driving before delivery." },
          ]}
          itemClassName="border-b border-[#f4eedf]/20"
          buttonClassName="py-6 text-left font-playfair text-2xl"
          panelClassName="pb-6 font-lora text-[#f4eedf]/75"
        />
      </div>
    </section>
  );
}

function Garage() {
  return (
    <section id="garage" className="relative overflow-hidden bg-[#1d1b16] px-5 py-32 text-[#f4eedf]">
      <Parallax offset={70} className="absolute inset-0 opacity-40">
        <Photo photo={p.cta} sizes="100vw" frameClassName="absolute inset-0" className="sepia-[0.3]" />
      </Parallax>
      <Reveal variant="up" className="relative mx-auto max-w-3xl text-center">
        <p className="font-playfair text-[clamp(1.8rem,4vw,3.2rem)] leading-snug italic">
          &ldquo;My grandfather&apos;s Fiat came back better than the day he bought it in 1966. My father wept. So did I.&rdquo;
        </p>
        <p className="mt-6 font-lora text-sm tracking-[0.3em] uppercase">— Rohan Mukherjee, Alipore</p>
      </Reveal>
    </section>
  );
}

function Enquire() {
  return (
    <section id="enquire" className="bg-[#f4eedf] px-5 py-24">
      <div className="mx-auto max-w-3xl border-4 border-double border-[#1d1b16]/40 bg-white/60 p-8 md:p-14">
        <h2 className="text-center font-playfair text-4xl text-[#1d1b16] italic">Tell us about your motorcar</h2>
        <ContactForm
          className="mt-10 font-lora"
          fields={[
            { name: "name", label: "Your name", type: "text", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "make", label: "Make & model", type: "text", required: true, half: true },
            { name: "year", label: "Year", type: "number", required: true, half: true },
            { name: "story", label: "Its story & current condition", type: "textarea", rows: 5, required: true },
          ]}
          labelClassName="font-playfair italic text-[#1d1b16]"
          inputClassName="border-0 border-b border-[#1d1b16]/30 bg-transparent px-0 py-2 text-[#1d1b16] focus:border-[#1f4d3a]"
          buttonClassName="mx-auto block bg-[#1f4d3a] px-12 py-4 font-playfair text-lg text-[#f4eedf] italic hover:bg-[#1d1b16]"
          submitLabel="Send enquiry"
          successTitle="Thank you."
          successMessage="Mr. Basu will write to you personally within the week."
        />
      </div>
    </section>
  );
}

function Records() {
  const r = [
    ["The photographic log", "Every stage of strip-down and rebuild, a thousand images or more, bound and digital."],
    ["The ledger", "Parts, sources, hours and costs, line by line, in the order they happened."],
    ["The provenance file", "Registration history, original documents and a written account of the car's life."],
  ];
  return (
    <section id="records" className="border-t border-[#1d1b16]/20 bg-[#f4eedf] px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-playfair text-5xl text-[#1d1b16] italic">What you take home</h2>
        <p className="mx-auto mt-4 max-w-2xl text-center font-lora text-[#1d1b16]/70">A restoration is only as valuable as its records. Every car leaves us with three volumes.</p>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {r.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.1} className="border-t-2 border-[#1f4d3a] pt-6 text-center">
              <p className="font-playfair text-6xl text-[#1f4d3a] italic">{["i", "ii", "iii"][i]}</p>
              <h3 className="mt-4 font-playfair text-2xl text-[#1d1b16]">{t}</h3>
              <p className="mt-3 font-lora text-sm leading-relaxed text-[#1d1b16]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Words() {
  return (
    <section id="words" className="bg-[#1f4d3a] px-5 py-24 text-[#f4eedf]">
      <Reveal as="figure" className="mx-auto max-w-3xl text-center">
        <blockquote className="font-playfair text-3xl leading-snug italic md:text-4xl">
          “It came to them as a barn find with a seized engine. Two years later it won its class at a concours, and it still starts on the first turn.”
        </blockquote>
        <figcaption className="mt-8 font-lora text-sm tracking-[0.3em] text-[#f4eedf]/70 uppercase">Owner of a 1967 roadster</figcaption>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-4 border-double border-[#1d1b16]/40 bg-[#f4eedf] px-5 py-12 text-center font-lora text-sm text-[#1d1b16]/70">
      <p className="font-playfair text-3xl text-[#1d1b16] italic">Heritage Restorations</p>
      <p className="mt-3">17/2 Topsia Road South, Kolkata 700046 · By appointment</p>
      <p className="mt-1">
        <a href="tel:+913340061988" className="hover:text-[#1f4d3a]">033 4006 1988</a> · <a href="mailto:workshop@heritagerestorations.in" className="hover:text-[#1f4d3a]">workshop@heritagerestorations.in</a>
      </p>
      <p className="mt-6 text-xs tracking-[0.3em] uppercase">© MMXXVI · Basu & Sons</p>
    </footer>
  );
}

export default function AutoWorkshop05() {
  return (
    <div className="bg-[#f4eedf]">
      <Header />
      <main>
        <Hero />
        <Restorations />
        <Method />
        <Garage />
        <Records />
        <Words />
        <Enquire />
      </main>
      <Footer />
    </div>
  );
}
