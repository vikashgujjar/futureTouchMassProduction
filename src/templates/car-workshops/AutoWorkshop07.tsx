import { CircleDot, Clock, MapPin, Phone, Ruler, ShieldCheck, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { getPhotos } from "@/lib/images";
import { TyreFinder } from "@/templates/widgets";
import { Accordion } from "@/components/ui/Disclosure";

/* Highway Tyres & Alignment — "Utility Grid": blue & yellow retail grid, tyre-size finder, branches. */

const p = getPhotos("auto-workshop-07");
const links = [
  { label: "Tyre finder", href: "#finder" },
  { label: "Services", href: "#services" },
  { label: "Branches", href: "#branches" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="sticky top-0 z-40 font-rubik">
      <div className="bg-[#ffc727] text-sm font-medium text-[#0b3d91]">
        <div className="mx-auto flex max-w-7xl justify-between px-5 py-1.5">
          <span>Free nitrogen top-up at all 6 branches</span>
          <a href="tel:18004199900" className="hidden md:inline">Toll-free 1800 419 9900</a>
        </div>
      </div>
      <div className="bg-[#0b3d91]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-2 font-oswald text-2xl font-bold text-white uppercase">
            <CircleDot className="size-7 text-[#ffc727]" aria-hidden /> Highway<span className="text-[#ffc727]">Tyres</span>
          </a>
          <nav aria-label="Primary" className="hidden gap-1 md:flex">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="px-4 py-2 font-oswald tracking-wide text-white uppercase hover:bg-[#ffc727] hover:text-[#0b3d91]">
                {l.label}
              </a>
            ))}
          </nav>
          <MobileMenu links={links} variant="dropdown" buttonClassName="text-white" panelClassName="bg-[#0b3d91] text-white" linkClassName="font-oswald text-2xl uppercase" />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-white font-rubik">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
        <div className="flex flex-col justify-center bg-[#0b3d91] px-5 py-16 text-white lg:col-span-5 lg:px-10">
          <Reveal variant="up">
            <h1 className="font-oswald text-[clamp(3rem,6vw,5.4rem)] leading-[0.95] font-bold uppercase">
              Right tyre.
              <br />
              <span className="text-[#ffc727]">Right price.</span>
              <br />
              Right now.
            </h1>
            <p className="mt-6 text-lg text-white/75">40+ brands in stock, 3D wheel alignment and balancing in 45 minutes across Tamil Nadu&apos;s highways.</p>
            <a href="#finder" className="mt-8 inline-flex items-center gap-2 bg-[#ffc727] px-7 py-4 font-oswald text-xl text-[#0b3d91] uppercase hover:bg-white">
              <Ruler className="size-5" aria-hidden /> Find my tyre size
            </a>
          </Reveal>
        </div>
        <Photo photo={p.hero} priority sizes="(min-width:1024px) 58vw, 100vw" frameClassName="min-h-[380px] lg:col-span-7" />
      </div>
      <div className="mx-auto grid max-w-7xl grid-cols-2 border-b-4 border-[#0b3d91] md:grid-cols-4">
        {[
          [Truck, "Free fitting on 4 tyres"],
          [ShieldCheck, "Road-hazard warranty"],
          [Clock, "45-min alignment"],
          [MapPin, "6 highway branches"],
        ].map(([Icon, t], i) => {
          const I = Icon as typeof Truck;
          return (
            <div key={i} className="flex items-center gap-3 border-r border-[#0b3d91]/10 px-5 py-5 font-oswald text-lg text-[#0b3d91] uppercase last:border-r-0">
              <I className="size-6 shrink-0 text-[#ffc727]" aria-hidden /> {t as string}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Finder() {
  return (
    <section id="finder" className="bg-[#eef2f9] px-5 py-20 font-rubik">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 font-oswald text-5xl font-bold text-[#0b3d91] uppercase">Tyre finder</h2>
        <TyreFinder />
      </div>
    </section>
  );
}

function Services() {
  const s = [
    { t: "3D wheel alignment", pr: "₹699", photo: p.s.tyres },
    { t: "Computerised balancing", pr: "₹399", photo: p.s.repair },
    { t: "Nitrogen filling", pr: "Free", photo: p.gallery[0] },
    { t: "Puncture & sidewall check", pr: "₹149", photo: p.s.diagnostics },
    { t: "Alloy wheel repair", pr: "₹1,800", photo: p.gallery[1] },
    { t: "Suspension check", pr: "₹299", photo: p.s.oil },
  ];
  return (
    <section id="services" className="bg-white px-5 py-20 font-rubik">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-oswald text-5xl font-bold text-[#0b3d91] uppercase">Workshop services</h2>
        <Stagger className="mt-10 grid grid-cols-2 gap-px bg-[#0b3d91]/15 md:grid-cols-3">
          {s.map((x) => (
            <StaggerItem key={x.t} className="group bg-white">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 50vw" frameClassName="aspect-[16/10]" />
              <div className="flex items-center justify-between gap-3 p-5">
                <h3 className="font-oswald text-xl text-[#0b3d91] uppercase">{x.t}</h3>
                <span className="shrink-0 bg-[#ffc727] px-2 py-1 font-oswald text-[#0b3d91]">{x.pr}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Branches() {
  const b = [
    ["Chennai — GST Road", "Tambaram, near Toll Plaza", "044 2226 1100"],
    ["Chennai — OMR", "Thoraipakkam, 200 ft Road", "044 2496 7700"],
    ["Chengalpattu", "NH-32, Paranur", "044 2742 3300"],
    ["Villupuram", "Trichy Highway bypass", "04146 22 4400"],
    ["Tiruchirappalli", "Madurai Road, Mannarpuram", "0431 241 8800"],
    ["Madurai", "Ring Road, Mattuthavani", "0452 258 5500"],
  ];
  return (
    <section id="branches" className="bg-[#0b3d91] px-5 py-20 font-rubik text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-oswald text-5xl font-bold uppercase">Branches</h2>
          <p className="text-white/70">Open 7am – 10pm, 365 days · NH-32 &amp; NH-38</p>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {b.map(([n, a, ph], i) => (
            <Reveal key={n} delay={(i % 3) * 0.08} className="border-2 border-white/15 p-6 hover:border-[#ffc727]">
              <p className="font-oswald text-sm text-[#ffc727]">BRANCH {String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-oswald text-2xl uppercase">{n}</h3>
              <p className="mt-1 text-white/70">{a}</p>
              <a href={`tel:${ph.replace(/\s/g, "")}`} className="mt-4 inline-flex items-center gap-2 text-[#ffc727] hover:underline">
                <Phone className="size-4" aria-hidden /> {ph}
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#ffc727] px-5 py-20 font-rubik">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-oswald text-5xl font-bold text-[#0b3d91] uppercase">Book a fitting</h2>
          <p className="mt-3 text-lg text-[#0b3d91]/80">Reserve tyres in stock and a bay at your nearest branch.</p>
          <Photo photo={p.about} sizes="(min-width:1024px) 50vw, 100vw" frameClassName="mt-8 aspect-[16/9] border-4 border-[#0b3d91]" />
        </div>
        <ContactForm
          className="bg-white p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "size", label: "Tyre size (e.g. 185/65 R15)", type: "text", required: true, half: true },
            { name: "qty", label: "Quantity", type: "select", options: ["1", "2", "4", "5 (incl. spare)"], required: true, half: true },
            { name: "branch", label: "Branch", type: "select", options: ["Chennai — GST Road", "Chennai — OMR", "Chengalpattu", "Villupuram", "Tiruchirappalli", "Madurai"], required: true },
          ]}
          labelClassName="font-oswald tracking-wide text-[#0b3d91] uppercase"
          inputClassName="border-2 border-[#0b3d91]/20 px-4 py-3 text-[#0b3d91] focus:border-[#0b3d91]"
          buttonClassName="w-full bg-[#0b3d91] py-4 font-oswald text-xl text-white uppercase hover:bg-[#082c6a]"
          submitLabel="Reserve fitting"
          successTitle="Reserved!"
          successMessage="Your tyres are held for 48 hours. The branch will call to confirm a bay."
        />
      </div>
    </section>
  );
}

function Offers() {
  const o = [
    ["Buy 3, get 1 free", "On selected 15\" and 16\" tyres this month.", "TYRE4"],
    ["Alignment + balancing", "₹999 instead of ₹1,400 with any tyre purchase.", "ALIGN999"],
    ["Free nitrogen for life", "On every tyre fitted at our branches.", "AUTO"],
  ];
  return (
    <section id="offers" className="bg-[#eef2f9] px-5 py-20 font-rubik">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-8 font-oswald text-5xl font-bold text-[#0b3d91] uppercase">This month&apos;s offers</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {o.map(([t, d, c], i) => (
            <Reveal key={t} delay={i * 0.08} className="flex flex-col border-l-8 border-[#ffc727] bg-white p-6 shadow-sm">
              <h3 className="font-oswald text-2xl font-bold text-[#0b3d91] uppercase">{t}</h3>
              <p className="mt-2 flex-1 text-[#082c6a]/70">{d}</p>
              <p className="mt-5 inline-flex w-fit items-center gap-2 rounded bg-[#0b3d91] px-3 py-1.5 text-sm font-bold text-white">
                Code: <span className="text-[#ffc727]">{c}</span>
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-20 font-rubik">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 font-oswald text-5xl font-bold text-[#0b3d91] uppercase">Tyre FAQ</h2>
        <Reveal>
          <Accordion
            items={[
              { title: "How often should I get wheel alignment?", content: "Every 5,000 km, after fitting new tyres, or sooner if your steering pulls or the tyres wear unevenly." },
              { title: "When do tyres need replacing?", content: "At 1.6 mm tread depth (the legal minimum) or around 5–6 years of age, whichever comes first. We check both for free." },
              { title: "Do you fit tyres bought online?", content: "Yes. Fitting, balancing and valve replacement for tyres bought elsewhere is ₹250 per tyre." },
            ]}
            itemClassName="border-b-2 border-[#0b3d91]/15"
            buttonClassName="py-5 font-oswald text-xl font-bold text-[#0b3d91] uppercase"
            panelClassName="pb-5 text-[#082c6a]/75"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#082c6a] px-5 py-12 font-rubik text-sm text-white/60">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-4">
        <p className="font-oswald text-2xl text-white uppercase">
          Highway<span className="text-[#ffc727]">Tyres</span>
        </p>
        <p>Head office: 88 Anna Salai, Guindy, Chennai 600032</p>
        <p>
          <a href="tel:18004199900" className="hover:text-white">1800 419 9900</a>
          <br />
          <a href="mailto:care@highwaytyres.in" className="hover:text-white">care@highwaytyres.in</a>
        </p>
        <p>© 2026 Highway Tyres &amp; Alignment Pvt. Ltd.</p>
      </div>
    </footer>
  );
}

export default function AutoWorkshop07() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Finder />
        <Services />
        <Branches />
        <Offers />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
