import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Parallax } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Derma Studio — "Derm Minimal": warm beige, dusty rose, generous whitespace, numbered concerns. Tenor Sans + Manrope. */

const p = getPhotos("clinic-07");
const links = [
  { label: "Concerns", href: "#concerns" },
  { label: "Treatments", href: "#treatments" },
  { label: "Doctors", href: "#doctors" },
  { label: "Consult", href: "#consult" },
];

const concerns = ["Acne & scars", "Pigmentation", "Hair fall", "Fine lines", "Rosacea", "Eczema"];

function Header() {
  return (
    <header className="bg-[#f5eee8] font-manrope">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-7 md:px-10">
        <a href="#top" className="font-tenor text-xl tracking-[0.35em] text-[#3a2b2b] uppercase">Derma Studio</a>
        <nav aria-label="Primary" className="hidden gap-9 text-xs tracking-[0.2em] text-[#3a2b2b]/70 uppercase md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#b97c7c]">{l.label}</a>)}
        </nav>
        <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#3a2b2b]" panelClassName="bg-[#f5eee8] text-[#3a2b2b]" linkClassName="font-tenor text-4xl" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#f5eee8] px-5 pt-6 pb-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-12">
        <Reveal className="md:col-span-5 md:pt-16">
          <p className="font-manrope text-xs tracking-[0.3em] text-[#b97c7c] uppercase">Clinical dermatology · Hyderabad</p>
          <h1 className="mt-6 font-tenor text-[clamp(2.6rem,5vw,4.4rem)] leading-[1.1] text-[#3a2b2b]">Skin science, quietly done well.</h1>
          <p className="mt-6 font-manrope leading-relaxed text-[#3a2b2b]/65">Board-certified dermatologists, evidence-based treatments and no upselling. We&apos;ll tell you when a sunscreen is all you need.</p>
          <a href="#consult" className="mt-10 inline-block border-b border-[#3a2b2b] pb-1 font-manrope text-sm tracking-[0.2em] text-[#3a2b2b] uppercase hover:border-[#b97c7c] hover:text-[#b97c7c]">Book a skin consultation</a>
        </Reveal>
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden md:col-span-7">
          <Parallax offset={50} className="absolute -inset-y-12 inset-x-0">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 58vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}

function Concerns() {
  return (
    <section id="concerns" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <h2 className="font-tenor text-4xl text-[#3a2b2b]">What brings you in?</h2>
          <p className="mt-4 font-manrope text-[#3a2b2b]/60">Every plan starts with a 30-minute consultation and a dermoscopy skin scan.</p>
          <div className="relative mt-10 aspect-square w-48 overflow-hidden rounded-full">
            <Photo photo={p.tall} sizes="192px" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ol className="border-t border-[#3a2b2b]/15">
          {concerns.map((c, i) => (
            <Reveal as="li" key={c} delay={i * 0.05} className="group flex items-baseline gap-6 border-b border-[#3a2b2b]/15 py-6">
              <span className="font-manrope text-xs text-[#b97c7c]">0{i + 1}</span>
              <span className="font-tenor text-3xl text-[#3a2b2b] transition group-hover:translate-x-2 group-hover:text-[#b97c7c] md:text-4xl">{c}</span>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Treatments() {
  const t = [
    [p.gallery[1], "Injectables", "Botulinum toxin and fillers, conservatively dosed.", "from ₹12,000"],
    [p.gallery[3], "Medical facials & peels", "Salicylic, mandelic and TCA peels for acne and pigment.", "from ₹3,500"],
    [p.gallery[4], "Laser & pigment care", "Fractional CO₂, Nd:YAG and IPL for scars, freckles and spots.", "from ₹6,000"],
  ] as const;
  return (
    <section id="treatments" className="bg-[#f5eee8] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-tenor text-4xl text-[#3a2b2b]">Treatments</h2>
          <p className="font-manrope text-sm text-[#3a2b2b]/60">Prices are per session; most plans need 3 – 6.</p>
        </Reveal>
        <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
          {t.map(([ph, n, d, pr]) => (
            <StaggerItem key={n} as="article">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-6 font-tenor text-2xl text-[#3a2b2b]">{n}</h3>
              <p className="mt-2 font-manrope text-sm text-[#3a2b2b]/60">{d}</p>
              <p className="mt-3 font-manrope text-sm tracking-wider text-[#b97c7c]">{pr}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Doctors() {
  return (
    <section id="doctors" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-tenor text-4xl text-[#3a2b2b]">Your dermatologists</h2></Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {[
            [p.team[1], "Dr. Ananya Reddy", "MD Dermatology (Osmania) · 14 yrs", "Acne, pigmentation and skin of colour."],
            [p.team[0], "Dr. Vikram Desai", "MD, DNB Dermatology · 11 yrs", "Lasers, scars and hair restoration."],
          ].map(([ph, n, q, f], i) => (
            <Reveal key={n as string} delay={i * 0.1} className="grid grid-cols-[8rem_1fr] items-center gap-6 sm:grid-cols-[10rem_1fr]">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Photo photo={ph as typeof p.hero} sizes="160px" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div>
                <h3 className="font-tenor text-2xl text-[#3a2b2b]">{n as string}</h3>
                <p className="mt-1 font-manrope text-xs tracking-wider text-[#b97c7c] uppercase">{q as string}</p>
                <p className="mt-3 font-manrope text-sm text-[#3a2b2b]/65">{f as string}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Consult() {
  return (
    <section id="consult" className="bg-[#f5eee8] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <Reveal>
            <h2 className="font-tenor text-4xl text-[#3a2b2b]">Book a consultation</h2>
            <p className="mt-4 font-manrope text-[#3a2b2b]/60">₹900 · adjusted against your first treatment. Road No. 36, Jubilee Hills.</p>
          </Reveal>
          <Accordion
            className="mt-10 font-manrope"
            itemClassName="border-b border-[#3a2b2b]/15"
            buttonClassName="py-4 text-left font-tenor text-lg text-[#3a2b2b]"
            panelClassName="pb-4 text-sm text-[#3a2b2b]/65"
            items={[
              { title: "Should I stop my skincare before visiting?", content: "No — please come with your usual routine and bring your products so we can review them." },
              { title: "Is there downtime after peels or lasers?", content: "Light peels: none. Fractional laser: 3–5 days of redness. We plan around your calendar." },
              { title: "Do you treat teenagers?", content: "Yes, with a parent present for the first visit. Teen acne is one of our most common concerns." },
            ]}
          />
        </div>
        <ContactForm
          className="bg-white p-6 font-manrope md:p-10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "concern", label: "Main concern", type: "select", options: concerns, required: true },
            { name: "date", label: "Preferred date", type: "date", required: true },
          ]}
          labelClassName="text-[11px] tracking-[0.25em] text-[#3a2b2b]/60 uppercase"
          inputClassName="border-0 border-b border-[#3a2b2b]/25 bg-transparent px-0 py-3 text-[#3a2b2b] focus:border-[#b97c7c]"
          buttonClassName="w-full bg-[#3a2b2b] py-4 text-xs tracking-[0.3em] text-[#f5eee8] uppercase hover:bg-[#b97c7c]"
          submitLabel="Request appointment"
          successClassName="text-[#3a2b2b]"
          successTitle="Thank you"
          successMessage="We'll confirm your consultation by WhatsApp today."
        />
      </div>
    </section>
  );
}

function Routine() {
  const r = [
    ["Morning", ["Gentle cleanser", "Vitamin C serum", "Moisturiser", "SPF 50 sunscreen"]],
    ["Evening", ["Cleanser", "Prescribed active", "Barrier cream"]],
    ["Weekly", ["Hydrating mask", "Pillowcase change", "Progress photo"]],
  ] as const;
  return (
    <section id="routine" className="bg-white px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-tenor text-4xl text-[#3a2b2b]">A dermatologist&apos;s basic routine</h2>
        <p className="mt-3 max-w-lg text-[#3a2b2b]/65">A starting point we personalise at your consultation, based on your skin type and concerns.</p>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {r.map(([t, steps], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.1} className="border-t border-[#b97c7c] pt-6">
              <h3 className="font-tenor text-2xl text-[#3a2b2b]">{t}</h3>
              <ol className="mt-4 space-y-2">
                {steps.map((s, n) => (
                  <li key={s} className="flex gap-3 text-[#3a2b2b]/75">
                    <span className="text-[#b97c7c]">{String(n + 1).padStart(2, "0")}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f5eee8] px-5 py-24 font-manrope md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-tenor text-4xl text-[#3a2b2b]">Questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How many sessions will I need?", content: "It depends on the treatment and your skin. Most peels and laser plans run 4 to 6 sessions, a few weeks apart." },
              { title: "Is there downtime?", content: "Most treatments have little or none. A few laser and peel treatments cause redness for one to three days." },
              { title: "Will I be prescribed products?", content: "Only what your skin needs. We don't sell an in-house product line, so advice stays unbiased." },
            ]}
            itemClassName="border-b border-[#3a2b2b]/15"
            buttonClassName="py-5 font-tenor text-lg text-[#3a2b2b]"
            panelClassName="pb-5 text-[#3a2b2b]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3a2b2b] px-5 py-12 font-manrope text-xs tracking-[0.2em] text-[#f5eee8]/55 uppercase md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <p className="font-tenor text-lg tracking-[0.35em] text-[#f5eee8]">Derma Studio</p>
        <a href="mailto:care@dermastudio.in" className="normal-case hover:text-[#f5eee8]">care@dermastudio.in</a>
        <p>© 2026 · Hyderabad</p>
      </div>
    </footer>
  );
}

export default function Clinic07() {
  return (
    <div className="bg-[#f5eee8]">
      <Header />
      <main>
        <Hero />
        <Concerns />
        <Treatments />
        <Doctors />
        <Routine />
        <Faq />
        <Consult />
      </main>
      <Footer />
    </div>
  );
}
