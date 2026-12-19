import { Bug, Shield, ShieldCheck, Rat, Home, Baby, Leaf } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs, Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { ScrollZoom, CountUp } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* PestShield — "Protection Bold": near-black, shield green, heavy type, treatment plans per pest. Archivo Black + Inter Tight. */

const p = getPhotos("home-service-02");
const links = [
  { label: "Pests", href: "#pests" },
  { label: "Process", href: "#process" },
  { label: "Plans", href: "#plans" },
  { label: "Inspection", href: "#inspect" },
];

const pests = [
  { label: "Ants", ph: p.gallery[5], t: "Ant gel baiting", d: "Colony-targeting gel placed in entry points. Workers carry it back and the nest collapses within 7–10 days.", warranty: "90-day warranty", price: "₹1,299" },
  { label: "Flies & mosquitoes", ph: p.gallery[3], t: "Fly & mosquito control", d: "Larvicide in drains and stagnant water, residual spray on resting surfaces and UV traps for kitchens.", warranty: "30-day warranty", price: "₹1,599" },
  { label: "Cockroaches", ph: p.about, t: "Odourless cockroach gel", d: "No need to empty cupboards. Gel spots in hinges and appliance backs, plus a follow-up visit at day 15.", warranty: "90-day warranty", price: "₹1,199" },
  { label: "Termites", ph: p.s.pest, t: "Drill-fill-seal termite barrier", d: "Chemical barrier injected along walls and woodwork. Ideal before monsoon or during renovation.", warranty: "5-year warranty", price: "from ₹6,500" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#5dd62c]/20 bg-[#0f1a12] font-inter-tight">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-archivo-black text-xl text-[#f4f7f2] uppercase">
          <Shield className="size-7 fill-[#5dd62c] text-[#5dd62c]" aria-hidden /> PestShield
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold text-[#f4f7f2]/75 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#5dd62c]">{l.label}</a>)}
          <a href="#inspect" className="bg-[#5dd62c] px-5 py-2.5 font-bold text-[#0f1a12] hover:bg-white">Free inspection</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#5dd62c]" panelClassName="bg-[#0f1a12] text-[#f4f7f2]" linkClassName="font-archivo-black text-3xl uppercase" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-[#0f1a12] px-5 py-20 md:px-10 md:py-28">
      <ScrollZoom from={1.15} to={1} className="absolute inset-y-0 right-0 -z-10 w-full md:w-1/2">
        <Photo photo={p.gallery[2]} priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover opacity-50 md:opacity-90" frameClassName="absolute inset-0" />
      </ScrollZoom>
      <div className="absolute inset-y-0 right-0 -z-10 w-full bg-gradient-to-r from-[#0f1a12] via-[#0f1a12]/70 to-transparent md:w-1/2" aria-hidden />
      <div className="mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="inline-flex items-center gap-2 border border-[#5dd62c]/50 px-3 py-1 font-inter-tight text-xs font-bold tracking-widest text-[#5dd62c] uppercase"><ShieldCheck className="size-4" aria-hidden /> Govt. licensed · CIB&amp;RC approved chemicals</p>
          <h1 className="mt-6 font-archivo-black text-[clamp(2.8rem,7vw,6rem)] leading-[0.95] text-[#f4f7f2] uppercase">Pests out.<br /><span className="text-[#5dd62c]">Peace in.</span></h1>
          <p className="mt-6 max-w-lg font-inter-tight text-lg text-[#f4f7f2]/70">Odourless, child- and pet-safe treatments for homes, restaurants and offices across Chennai. Backed by written warranties.</p>
          <div className="mt-10 flex flex-wrap gap-3 font-inter-tight font-bold">
            <a href="#inspect" className="bg-[#5dd62c] px-7 py-4 text-[#0f1a12] hover:bg-white">Book free inspection</a>
            <a href="#pests" className="border-2 border-[#f4f7f2]/30 px-7 py-4 text-[#f4f7f2] hover:border-[#5dd62c]">Find your pest</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Pests() {
  return (
    <section id="pests" className="bg-[#f4f7f2] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-archivo-black text-4xl text-[#0f1a12] uppercase md:text-6xl">Pick your pest</h2></Reveal>
        <Tabs
          listClassName="mt-10 flex flex-wrap gap-2 font-inter-tight"
          tabClassName="border-2 border-[#0f1a12] px-5 py-2.5 text-sm font-bold text-[#0f1a12] uppercase"
          activeClassName="text-[#0f1a12]!"
          indicatorClassName="bg-[#5dd62c]"
          panelClassName="mt-10"
          tabs={pests.map((x) => ({
            label: x.label,
            content: (
              <div className="grid items-stretch gap-0 border-2 border-[#0f1a12] bg-white md:grid-cols-2">
                <div className="relative min-h-[280px]">
                  <Photo photo={x.ph} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                </div>
                <div className="p-8 font-inter-tight">
                  <Bug className="size-8 text-[#3fa11a]" aria-hidden />
                  <h3 className="mt-4 font-archivo-black text-3xl text-[#0f1a12] uppercase">{x.t}</h3>
                  <p className="mt-3 text-[#0f1a12]/70">{x.d}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <span className="bg-[#0f1a12] px-4 py-2 font-bold text-[#5dd62c]">{x.price}</span>
                    <span className="border-2 border-[#0f1a12] px-4 py-2 font-bold text-[#0f1a12]">{x.warranty}</span>
                  </div>
                </div>
              </div>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    [Home, "Inspect", "A certified technician finds entry points and nests — free, 30 minutes."],
    [Shield, "Treat", "Targeted gel, spray or barrier treatment with odourless chemicals."],
    [Baby, "Safe in 2 hrs", "Kids and pets back in the room two hours after treatment."],
    [Leaf, "Follow up", "A free check visit, plus a warranty you can call on anytime."],
  ] as const;
  return (
    <section id="process" className="bg-[#0f1a12] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-archivo-black text-4xl text-[#f4f7f2] uppercase md:text-6xl">How it works</h2></Reveal>
        <Stagger className="mt-12 grid gap-px bg-[#5dd62c]/20 md:grid-cols-4">
          {steps.map(([Icon, t, d], i) => (
            <StaggerItem key={t} className="bg-[#0f1a12] p-7">
              <span className="font-archivo-black text-6xl text-[#5dd62c]/20">0{i + 1}</span>
              <Icon className="mt-2 size-8 text-[#5dd62c]" aria-hidden />
              <h3 className="mt-4 font-archivo-black text-xl text-[#f4f7f2] uppercase">{t}</h3>
              <p className="mt-2 font-inter-tight text-sm text-[#f4f7f2]/60">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-14 grid grid-cols-2 gap-6 border-t border-[#5dd62c]/20 pt-10 md:grid-cols-4">
          {[[41000, "+", "homes protected"], [12, "", "years in Chennai"], [98, "%", "no re-infestation"], [1200, "+", "restaurants on AMC"]].map(([n, s, l]) => (
            <div key={l as string}>
              <CountUp to={n as number} suffix={s as string} className="font-archivo-black text-4xl text-[#5dd62c]" />
              <p className="mt-1 font-inter-tight text-sm text-[#f4f7f2]/60">{l as string}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Plans() {
  const plans = [
    ["Home Guard", "₹3,999/yr", ["4 general pest visits", "Cockroach & ant gel", "Mosquito drain treatment"]],
    ["Home Guard+", "₹7,499/yr", ["Everything in Home Guard", "Rodent control", "Termite inspection", "Unlimited emergency callouts"]],
    ["Commercial", "from ₹2,500/mo", ["Monthly visits for kitchens", "FSSAI audit documentation", "Fly-catcher units installed"]],
  ] as const;
  return (
    <section id="plans" className="bg-[#f4f7f2] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-archivo-black text-4xl text-[#0f1a12] uppercase md:text-6xl">Annual protection plans</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plans.map(([n, pr, f], i) => (
            <Reveal key={n} delay={i * 0.08} className={`border-2 border-[#0f1a12] p-7 font-inter-tight ${i === 1 ? "bg-[#0f1a12] text-[#f4f7f2]" : "bg-white text-[#0f1a12]"}`}>
              {i === 2 ? <Rat className="size-8 text-[#3fa11a]" aria-hidden /> : <Shield className="size-8 text-[#5dd62c]" aria-hidden />}
              <h3 className="mt-4 font-archivo-black text-2xl uppercase">{n}</h3>
              <p className={`mt-1 text-2xl font-bold ${i === 1 ? "text-[#5dd62c]" : "text-[#3fa11a]"}`}>{pr}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {f.map((x) => <li key={x} className="flex gap-2"><ShieldCheck className="size-4 shrink-0 text-[#5dd62c]" aria-hidden />{x}</li>)}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Inspect() {
  return (
    <section id="inspect" className="bg-[#5dd62c] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-archivo-black text-5xl leading-none text-[#0f1a12] uppercase md:text-6xl">Free inspection, same week.</h2>
          <p className="mt-5 font-inter-tight text-lg text-[#0f1a12]/80">A technician visits, identifies the pest and gives a fixed written quote. No obligation, no pressure.</p>
          <div className="mt-8 flex items-center gap-4">
            <span className="relative size-16 overflow-hidden rounded-full border-4 border-[#0f1a12]">
              <Photo photo={p.team[1]} sizes="64px" className="object-cover" frameClassName="absolute inset-0" />
            </span>
            <p className="font-inter-tight text-sm text-[#0f1a12]"><b className="block">Senthil Kumar, lead technician</b>14 years · certified by NPMA</p>
          </div>
        </Reveal>
        <ContactForm
          className="border-2 border-[#0f1a12] bg-white p-6 font-inter-tight md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "pest", label: "Problem", type: "select", options: ["Cockroaches", "Ants", "Termites", "Rodents", "Mosquitoes / flies", "Bed bugs", "Not sure"], required: true, half: true },
            { name: "property", label: "Property", type: "select", options: ["Apartment", "Independent house", "Restaurant", "Office", "Warehouse"], required: true, half: true },
            { name: "area", label: "Area in Chennai", type: "text", required: true },
          ]}
          labelClassName="text-xs font-bold tracking-wider text-[#0f1a12] uppercase"
          inputClassName="border-2 border-[#0f1a12]/20 bg-[#f4f7f2] px-4 py-3 text-[#0f1a12] focus:border-[#0f1a12]"
          buttonClassName="w-full bg-[#0f1a12] py-4 font-archivo-black text-lg text-[#5dd62c] uppercase hover:bg-[#1d2e21]"
          submitLabel="Book inspection"
          successClassName="text-[#0f1a12]"
          successTitle="Inspection booked"
          successMessage="Our technician will call to fix a time within 2 hours."
        />
      </div>
    </section>
  );
}

function Safety() {
  const s = [
    ["Licensed chemicals", "Only government-approved, low-odour formulations."],
    ["Child & pet safe", "Gel baits and targeted sprays; re-enter rooms in two hours."],
    ["Trained technicians", "Certified in safe handling, in full protective gear."],
    ["Free re-service", "Pests back within the warranty? We return at no cost."],
  ];
  return (
    <section id="safety" className="bg-[#0f1a12] px-5 py-24 font-inter-tight text-[#f4f7f2] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-archivo-black text-4xl text-[#f4f7f2] uppercase md:text-6xl">
          Safe for <span className="text-[#5dd62c]">your family</span>
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {s.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="border-t-4 border-[#5dd62c] bg-[#1d2e21] p-6">
              <h3 className="font-archivo-black text-xl uppercase">{t}</h3>
              <p className="mt-2 text-sm text-[#f4f7f2]/70">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f4f7f2] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-archivo-black text-4xl text-[#0f1a12] uppercase md:text-6xl">Straight answers</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Do I need to leave the house?", content: "For cockroach gel and ant treatments, no. For general spray and termite drilling, leave the treated rooms for 2 to 4 hours." },
              { title: "How soon will I see results?", content: "Cockroach activity drops within 3 to 5 days. Termite treatment protects your home for up to five years." },
              { title: "Do you treat societies and offices?", content: "Yes, with monthly contracts, logbooks and compliance certificates for audits." },
            ]}
            itemClassName="mb-3 border-2 border-[#0f1a12] bg-white"
            buttonClassName="px-5 py-4 font-archivo-black text-left uppercase"
            panelClassName="px-5 pb-5 text-[#0f1a12]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f1a12] px-5 py-10 font-inter-tight text-sm text-[#f4f7f2]/55 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="flex items-center gap-2 font-archivo-black text-[#f4f7f2] uppercase"><Shield className="size-5 fill-[#5dd62c] text-[#5dd62c]" aria-hidden /> PestShield</p>
        <p>Licence No. TN/PC/2014/0381 · <a href="tel:+914442110099" className="hover:text-[#5dd62c]">044 4211 0099</a></p>
        <p>© 2026 · Chennai</p>
      </div>
    </footer>
  );
}

export default function HomeService02() {
  return (
    <div className="bg-[#0f1a12]">
      <Header />
      <main>
        <Hero />
        <Pests />
        <Process />
        <Plans />
        <Safety />
        <Faq />
        <Inspect />
      </main>
      <Footer />
    </div>
  );
}
