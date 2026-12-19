import { Check, Sparkles } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Core Pilates Studio — "Soft Sculpt": blush & cream, soft curves, Fraunces + Figtree, reformer packs. */

const p = getPhotos("gym-06");
const links = [
  { label: "Method", href: "#method" },
  { label: "Class packs", href: "#packs" },
  { label: "FAQ", href: "#faq" },
  { label: "Book", href: "#book" },
];

function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-[#f8ece6]/85 px-6 py-3 font-figtree shadow-sm backdrop-blur">
        <a href="#top" className="font-fraunces text-2xl text-[#3d2b26] italic">core<span className="text-[#c97c68]">.</span></a>
        <nav aria-label="Primary" className="hidden gap-8 text-sm text-[#3d2b26]/70 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-[#c97c68]">{l.label}</a>
          ))}
        </nav>
        <a href="#book" className="hidden rounded-full bg-[#c97c68] px-5 py-2 text-sm text-white hover:bg-[#3d2b26] md:inline-block">Book intro</a>
        <MobileMenu links={links} variant="sheet" buttonClassName="text-[#3d2b26]" panelClassName="bg-[#f8ece6] text-[#3d2b26] rounded-t-[2rem]" linkClassName="font-fraunces text-3xl italic" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f8ece6] px-5 pt-32 pb-20 font-figtree">
      <div aria-hidden className="absolute -top-32 -right-32 size-[520px] rounded-full bg-[#efd3c7]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="up">
          <h1 className="font-fraunces text-[clamp(2.8rem,6vw,5.2rem)] leading-[1] font-light text-[#3d2b26]">
            Strength that feels <em className="text-[#c97c68]">soft.</em>
          </h1>
          <p className="mt-6 max-w-md text-lg text-[#3d2b26]/70">Reformer, mat and tower Pilates in a sunlit Khar studio. Classes of six, so every spring gets a correction.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#book" className="rounded-full bg-[#3d2b26] px-7 py-4 text-sm text-[#f8ece6] hover:bg-[#c97c68]">Intro trio · ₹2,999</a>
            <a href="#packs" className="rounded-full border border-[#3d2b26]/20 px-7 py-4 text-sm text-[#3d2b26] hover:border-[#c97c68]">See class packs</a>
          </div>
        </Reveal>
        <div className="relative">
          <Reveal variant="scale">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5] rounded-[200px_200px_2rem_2rem]" />
          </Reveal>
          <Float className="absolute -left-6 bottom-16">
            <div className="rounded-3xl bg-white px-5 py-4 shadow-xl">
              <p className="flex items-center gap-2 font-fraunces text-lg text-[#3d2b26]"><Sparkles className="size-4 text-[#c97c68]" aria-hidden /> 6 per class</p>
              <p className="text-xs text-[#3d2b26]/60">Balanced Body reformers</p>
            </div>
          </Float>
        </div>
      </div>
    </section>
  );
}

function Method() {
  const m = [
    { t: "Reformer", d: "Spring-loaded resistance for long, lean strength.", photo: p.gallery[0] },
    { t: "Mat", d: "Classical sequence. Just you, gravity and breath.", photo: p.s.yoga },
    { t: "Tower & barre", d: "Precision work for posture and the deep core.", photo: p.s.coaching },
  ];
  return (
    <section id="method" className="bg-white px-5 py-24 font-figtree">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fraunces text-5xl font-light text-[#3d2b26]">The <em>method</em></h2>
        <Stagger className="mt-14 grid gap-8 md:grid-cols-3">
          {m.map((x) => (
            <StaggerItem key={x.t} className="rounded-[2rem] bg-[#f8ece6] p-4 text-center">
              <Photo photo={x.photo} sizes="(min-width:768px) 33vw, 100vw" frameClassName="aspect-square rounded-[1.5rem]" />
              <h3 className="mt-5 font-fraunces text-2xl text-[#3d2b26]">{x.t}</h3>
              <p className="mt-1 mb-3 text-sm text-[#3d2b26]/65">{x.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Packs() {
  const k = [
    { n: "Intro trio", pr: "₹2,999", d: "3 reformer classes · 21 days", f: ["Posture assessment", "Grip socks included"] },
    { n: "Ten pack", pr: "₹11,500", d: "10 classes · 60 days", f: ["Any class type", "Bring-a-friend pass"], hot: true },
    { n: "Unlimited", pr: "₹14,900", d: "Every class · 30 days", f: ["Priority booking", "Monthly 1:1 check-in"] },
  ];
  return (
    <section id="packs" className="bg-[#f8ece6] px-5 py-24 font-figtree">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-fraunces text-5xl font-light text-[#3d2b26]">Class <em>packs</em></h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {k.map((x, i) => (
            <Reveal key={x.n} delay={i * 0.1} className={`rounded-[2rem] p-8 ${x.hot ? "bg-[#c97c68] text-white" : "bg-white text-[#3d2b26]"}`}>
              <h3 className="font-fraunces text-3xl">{x.n}</h3>
              <p className="mt-1 text-sm opacity-70">{x.d}</p>
              <p className="mt-6 font-fraunces text-5xl font-light">{x.pr}</p>
              <ul className="mt-6 space-y-2 text-sm">
                {x.f.map((f) => (
                  <li key={f} className="flex items-center gap-2"><Check className="size-4" aria-hidden /> {f}</li>
                ))}
              </ul>
              <a href="#book" className={`mt-8 block rounded-full py-3 text-center text-sm ${x.hot ? "bg-white text-[#c97c68]" : "bg-[#3d2b26] text-white"}`}>Choose</a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-white px-5 py-24 font-figtree">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <Reveal variant="clip">
          <Photo photo={p.about} sizes="(min-width:768px) 50vw, 100vw" frameClassName="aspect-[4/5] rounded-t-full" />
        </Reveal>
        <div>
          <h2 className="font-fraunces text-5xl font-light text-[#3d2b26]">Good <em>questions</em></h2>
          <Accordion
            defaultOpen={0}
            className="mt-8"
            items={[
              { title: "I've never done Pilates. Where do I start?", content: "The Intro Trio — three reformer classes where we teach set-up, springs and breath before you join regular classes." },
              { title: "Is it safe during pregnancy?", content: "Yes, with clearance from your doctor. Meher runs dedicated pre- and post-natal reformer sessions on Tuesdays and Fridays." },
              { title: "What should I wear?", content: "Fitted clothing and grip socks (we sell them at the desk for ₹450)." },
              { title: "What's your cancellation policy?", content: "Cancel up to 12 hours before class for a full credit back to your pack." },
            ]}
            itemClassName="border-b border-[#3d2b26]/10"
            buttonClassName="py-5 text-left font-fraunces text-xl text-[#3d2b26]"
            panelClassName="pb-5 text-[#3d2b26]/70"
          />
        </div>
      </div>
    </section>
  );
}

function Book() {
  return (
    <section id="book" className="bg-[#f8ece6] px-5 py-24 font-figtree">
      <div className="mx-auto max-w-2xl rounded-[2.5rem] bg-white p-8 shadow-xl shadow-[#c97c68]/10 md:p-12">
        <h2 className="text-center font-fraunces text-4xl font-light text-[#3d2b26]">Book your <em>intro</em></h2>
        <ContactForm
          className="mt-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true },
            { name: "email", label: "Email", type: "email", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "time", label: "Preferred time", type: "select", options: ["Early morning (6–8am)", "Mid-morning (9–11am)", "Evening (5–8pm)", "Weekends"], required: true },
          ]}
          labelClassName="text-sm text-[#3d2b26]/70"
          inputClassName="rounded-2xl border border-[#3d2b26]/10 bg-[#f8ece6]/50 px-4 py-3 text-[#3d2b26] focus:border-[#c97c68]"
          buttonClassName="w-full rounded-full bg-[#c97c68] py-4 text-white hover:bg-[#3d2b26]"
          submitLabel="Reserve intro trio"
          successTitle="So happy you're here ✨"
          successMessage="We'll send class times and what to bring by WhatsApp."
        />
      </div>
    </section>
  );
}

function Benefits() {
  const b = [
    ["Posture", "Longer through the spine and softer through the shoulders, usually within six weeks."],
    ["Core strength", "Deep abdominal and pelvic-floor work that supports everything else you do."],
    ["Mobility", "Hips and hamstrings that move freely, without forcing a stretch."],
    ["Recovery", "Low-impact strength that's kind to joints, backs and post-natal bodies."],
  ];
  return (
    <section id="benefits" className="bg-white px-5 py-24 font-figtree">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center font-fraunces text-5xl font-light text-[#3d2b26]">What changes</h2>
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {b.map(([t, d], i) => (
            <StaggerItem key={t} className="rounded-[2rem] bg-[#f8ece6] p-8 text-center">
              <div className="mx-auto grid size-14 place-items-center rounded-full bg-[#efd3c7] font-fraunces text-2xl text-[#c97c68] italic">{i + 1}</div>
              <h3 className="mt-5 font-fraunces text-2xl text-[#3d2b26]">{t}</h3>
              <p className="mt-3 text-sm text-[#3d2b26]/70">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Kind() {
  const q = [
    ["After two kids my back finally stopped aching. The six-person classes mean someone is always checking my form.", "Meghna, member for 1 year"],
    ["I came for rehab after a knee surgery and stayed because it's the calmest hour of my week.", "Rohan, member for 8 months"],
  ];
  return (
    <section id="kind-words" className="bg-[#efd3c7] px-5 py-24 font-figtree">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
        {q.map(([t, n], i) => (
          <Reveal key={n} variant="fade" delay={i * 0.12} className="rounded-[2.5rem] bg-[#f8ece6] p-10">
            <p className="font-fraunces text-2xl leading-snug font-light text-[#3d2b26]">&ldquo;{t}&rdquo;</p>
            <p className="mt-6 text-sm font-semibold text-[#c97c68]">{n}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#3d2b26] px-5 py-14 text-center font-figtree text-sm text-[#f8ece6]/70">
      <p className="font-fraunces text-5xl text-[#f8ece6] italic">core<span className="text-[#c97c68]">.</span></p>
      <p className="mt-4">14th Road, Khar West, Mumbai 400052 · <a href="tel:+919820998877" className="hover:text-white">98209 98877</a></p>
      <p className="mt-6 text-xs">© 2026 Core Pilates Studio</p>
    </footer>
  );
}

export default function Gym06() {
  return (
    <div className="bg-[#f8ece6]">
      <Header />
      <main>
        <Hero />
        <Method />
        <Packs />
        <Benefits />
        <Kind />
        <Faq />
        <Book />
      </main>
      <Footer />
    </div>
  );
}
