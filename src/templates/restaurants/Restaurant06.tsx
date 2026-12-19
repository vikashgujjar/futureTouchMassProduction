import { Leaf, Sprout, Bike, Recycle } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float, CountUp } from "@/components/animations/Motion";
import { BowlBuilder } from "@/templates/widgets";
import { getPhotos } from "@/lib/images";
import { Accordion } from "@/components/ui/Disclosure";

/* Green Bowl Kitchen — "Fresh Healthy": mint white, leaf green, rounded blobs, Bricolage Grotesque + Figtree. */

const p = getPhotos("restaurant-06");
const links = [
  { label: "Build a bowl", href: "#build" },
  { label: "Favourites", href: "#favourites" },
  { label: "Why us", href: "#why" },
  { label: "Order", href: "#order" },
];

const favs = [
  { n: "Poke Power", kcal: 540, tag: "High protein", ph: p.gallery[1], pr: "₹449" },
  { n: "Garden Glow", kcal: 380, tag: "Vegan", ph: p.gallery[0], pr: "₹369" },
  { n: "Harvest Grain", kcal: 610, tag: "Post-workout", ph: p.gallery[4], pr: "₹429" },
  { n: "Berry Recovery", kcal: 290, tag: "Smoothie", ph: p.gallery[5], pr: "₹249" },
];

function Header() {
  return (
    <header className="sticky top-3 z-30 px-3 font-figtree">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full bg-white/90 px-5 py-3 shadow-[0_8px_30px_rgba(20,48,28,0.08)] backdrop-blur">
        <a href="#top" className="flex items-center gap-2 font-bricolage text-xl font-extrabold text-[#14301c]">
          <span className="grid size-9 place-items-center rounded-full bg-[#2e9e49] text-white"><Leaf className="size-5" aria-hidden /></span>
          green bowl
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-6 text-sm font-semibold text-[#14301c]/80 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#2e9e49]">{l.label}</a>)}
          <a href="#order" className="rounded-full bg-[#2e9e49] px-5 py-2.5 text-white hover:bg-[#14301c]">Order now</a>
        </nav>
        <MobileMenu links={links} variant="dropdown" buttonClassName="text-[#14301c]" panelClassName="mt-2 rounded-3xl bg-white text-[#14301c] shadow-xl" linkClassName="font-bricolage text-2xl font-bold" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#f7fbf2] px-5 pt-14 pb-24 md:px-10">
      <div className="absolute -top-32 -right-32 size-[520px] rounded-full bg-[#d9f5d0]" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#d9f5d0] px-4 py-1.5 font-figtree text-sm font-semibold text-[#14301c]"><Sprout className="size-4" aria-hidden /> Farm to bowl in 24 hours</span>
          <h1 className="mt-6 font-bricolage text-[clamp(3rem,7vw,6rem)] leading-[0.95] font-extrabold text-[#14301c]">
            Eat the <span className="text-[#2e9e49]">rainbow</span>, your way.
          </h1>
          <p className="mt-6 max-w-md font-figtree text-lg text-[#14301c]/70">Build-your-own bowls with greens from our partner farms in Nashik. Every bowl comes with live calories and macros.</p>
          <div className="mt-8 flex flex-wrap gap-3 font-figtree font-bold">
            <a href="#build" className="rounded-full bg-[#2e9e49] px-7 py-4 text-white hover:bg-[#14301c]">Build my bowl</a>
            <a href="#favourites" className="rounded-full border-2 border-[#14301c] px-7 py-4 text-[#14301c] hover:bg-[#14301c] hover:text-white">See favourites</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative">
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[42%_58%_63%_37%/40%_45%_55%_60%]">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute top-6 -left-2 rounded-2xl bg-white p-4 font-figtree shadow-lg md:left-0">
            <p className="text-xs text-[#14301c]/60">Protein</p>
            <p className="font-bricolage text-2xl font-bold text-[#2e9e49]">32g</p>
          </Float>
          <Float duration={5} className="absolute -right-2 bottom-8 rounded-2xl bg-[#14301c] p-4 font-figtree text-white shadow-lg md:right-0">
            <p className="text-xs text-white/60">Calories</p>
            <p className="font-bricolage text-2xl font-bold">485</p>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Build() {
  return (
    <section id="build" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="font-bricolage text-5xl font-extrabold text-[#14301c]">Build your bowl</h2>
          <p className="mt-3 font-figtree text-[#14301c]/70">Tap to choose. Your calories, protein and price update as you go. Every bowl starts at ₹249.</p>
        </Reveal>
        <BowlBuilder />
      </div>
    </section>
  );
}

function Favourites() {
  return (
    <section id="favourites" className="bg-[#f7fbf2] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal><h2 className="font-bricolage text-5xl font-extrabold text-[#14301c]">Crowd favourites</h2></Reveal>
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {favs.map((f) => (
            <StaggerItem key={f.n} as="article" className="group rounded-[2rem] bg-white p-4 shadow-[0_10px_40px_rgba(20,48,28,0.06)] transition hover:-translate-y-1">
              <div className="relative aspect-square overflow-hidden rounded-[1.5rem]">
                <Photo photo={f.ph} sizes="(min-width:1024px) 23vw, (min-width:640px) 45vw, 90vw" className="object-cover transition duration-500 group-hover:scale-105" frameClassName="absolute inset-0" />
                <span className="absolute top-3 left-3 rounded-full bg-white px-3 py-1 font-figtree text-xs font-bold text-[#2e9e49]">{f.tag}</span>
              </div>
              <div className="mt-4 flex items-end justify-between px-1 font-figtree">
                <div>
                  <h3 className="font-bricolage text-xl font-bold text-[#14301c]">{f.n}</h3>
                  <p className="text-sm text-[#14301c]/60">{f.kcal} kcal</p>
                </div>
                <span className="font-bricolage text-xl font-bold text-[#2e9e49]">{f.pr}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Why() {
  const items = [
    [Sprout, 12, "", "partner farms within 200 km"],
    [Recycle, 100, "%", "compostable packaging"],
    [Bike, 25, " min", "average delivery in Pune West"],
  ] as const;
  return (
    <section id="why" className="bg-[#14301c] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Photo photo={p.about} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-bricolage text-5xl font-extrabold text-white">Good for you. Good for the planet.</h2></Reveal>
          <div className="mt-10 space-y-6">
            {items.map(([Icon, n, suf, t]) => (
              <Reveal key={t} className="flex items-center gap-5">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-[#2e9e49] text-white"><Icon className="size-6" aria-hidden /></span>
                <p className="font-figtree text-white/70"><CountUp to={n} suffix={suf} className="mr-2 font-bricolage text-3xl font-bold text-white" />{t}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Order() {
  return (
    <section id="order" className="bg-[#d9f5d0] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-3xl rounded-[2.5rem] bg-white p-8 shadow-xl md:p-12">
        <Reveal className="text-center">
          <h2 className="font-bricolage text-4xl font-extrabold text-[#14301c] md:text-5xl">Order for pickup or delivery</h2>
          <p className="mt-3 font-figtree text-[#14301c]/60">Baner · Aundh · Hinjewadi — 11am to 10pm</p>
        </Reveal>
        <ContactForm
          className="mt-10 font-figtree"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "mode", label: "Pickup or delivery", type: "select", options: ["Pickup — Baner", "Pickup — Aundh", "Delivery"], required: true, half: true },
            { name: "time", label: "When", type: "time", required: true, half: true },
            { name: "order", label: "Your order (or paste your custom bowl)", type: "textarea", rows: 3, required: true },
          ]}
          labelClassName="text-sm font-semibold text-[#14301c]"
          inputClassName="rounded-2xl border-2 border-[#14301c]/10 bg-[#f7fbf2] px-4 py-3 text-[#14301c] focus:border-[#2e9e49]"
          buttonClassName="w-full rounded-full bg-[#2e9e49] py-4 font-bold text-white hover:bg-[#14301c]"
          submitLabel="Place order"
          successClassName="text-center text-[#14301c]"
          successTitle="Order received 🌱"
          successMessage="We'll text you when it's being packed."
        />
      </div>
    </section>
  );
}

function Plans() {
  const p = [
    ["5 bowls / week", "₹1,995", "Weekday lunches, delivered by noon"],
    ["10 bowls / week", "₹3,690", "Lunch and dinner, Monday to Friday"],
    ["Office pack", "₹169 / bowl", "15+ bowls for your team, one invoice"],
  ];
  return (
    <section id="plans" className="bg-white px-5 py-24 font-figtree md:px-10">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-bricolage text-5xl font-extrabold text-[#14301c]">Weekly meal plans</h2>
        <p className="mt-3 text-[#14301c]/70">Pause or skip any week. Swap bowls up to 9 p.m. the night before.</p>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {p.map(([t, pr, d], i) => (
            <StaggerItem key={t} className={`rounded-[2rem] p-8 ${i === 1 ? "bg-[#2e9e49] text-white" : "bg-[#f7fbf2] text-[#14301c]"}`}>
              <h3 className="font-bricolage text-xl font-bold">{t}</h3>
              <p className="mt-4 font-bricolage text-4xl font-extrabold">{pr}</p>
              <p className="mt-3 text-sm opacity-80">{d}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#f7fbf2] px-5 py-24 font-figtree md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-bricolage text-5xl font-extrabold text-[#14301c]">Good questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "Are your bowls gluten-free?", content: "Most are. Every bowl lists allergens, and our builder flags gluten, dairy and nuts as you pick." },
              { title: "Where do you deliver?", content: "Within 6 km of our Koramangala and Indiranagar kitchens, in compostable bowls." },
              { title: "Can I see the nutrition info?", content: "Yes. Calories, protein, carbs and fat update live as you build your bowl." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white"
            buttonClassName="px-6 py-5 font-bricolage text-lg font-bold text-[#14301c]"
            panelClassName="px-6 pb-5 text-[#14301c]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#f7fbf2] px-5 py-10 font-figtree text-sm text-[#14301c]/60 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-bricolage text-xl font-extrabold text-[#14301c]">green bowl kitchen</p>
        <a href="mailto:hello@greenbowl.in" className="hover:text-[#2e9e49]">hello@greenbowl.in</a>
        <p>© 2026 · Made fresh in Pune</p>
      </div>
    </footer>
  );
}

export default function Restaurant06() {
  return (
    <div className="bg-[#f7fbf2]">
      <Header />
      <main>
        <Hero />
        <Build />
        <Favourites />
        <Why />
        <Plans />
        <Faq />
        <Order />
      </main>
      <Footer />
    </div>
  );
}
