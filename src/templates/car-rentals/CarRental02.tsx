import { Compass, Fuel, MapPin, Mountain, Tent } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Parallax, Tilt } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* RoadTrip Rentals — "Adventure Road": sunset orange + deep teal, postcard itineraries, Bebas Neue + Outfit. */

const p = getPhotos("car-rental-02");
const links = [
  { label: "Itineraries", href: "#trips" },
  { label: "Cars", href: "#cars" },
  { label: "Kit", href: "#kit" },
  { label: "Plan a trip", href: "#plan" },
];

const trips = [
  { n: "Konkan Coast", route: "Mumbai → Alibaug → Ganpatipule → Goa", km: "620 km", days: "5 days", ph: p.gallery[2], stamp: "SEA" },
  { n: "Spiti Circuit", route: "Shimla → Kaza → Chandratal → Manali", km: "780 km", days: "9 days", ph: p.hero, stamp: "HIGH" },
  { n: "Rann & Rajasthan", route: "Ahmedabad → Bhuj → Jaisalmer → Jodhpur", km: "1,050 km", days: "7 days", ph: p.s.chauffeur, stamp: "DESERT" },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#0f4c5c] font-outfit">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-10">
        <a href="#top" className="flex items-center gap-2 font-bebas text-3xl tracking-wider text-[#fff1e6]">
          <Compass className="size-7 text-[#ff6b35]" aria-hidden /> RoadTrip<span className="text-[#ff6b35]">Rentals</span>
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-[#fff1e6]/85 md:flex">
          {links.slice(0, 3).map((l) => <a key={l.href} href={l.href} className="hover:text-[#ff6b35]">{l.label}</a>)}
          <a href="#plan" className="rounded-full bg-[#ff6b35] px-5 py-2.5 font-semibold text-white hover:bg-[#fff1e6] hover:text-[#0f4c5c]">Plan a trip</a>
        </nav>
        <MobileMenu links={links} variant="drawer" buttonClassName="text-[#fff1e6]" panelClassName="bg-[#0f4c5c] text-[#fff1e6]" linkClassName="font-bebas text-5xl tracking-wider" />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[88svh] overflow-hidden bg-[#0f4c5c]">
      <Parallax offset={100} className="absolute inset-0 -z-10">
        <Photo photo={p.hero} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0" />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#ff6b35]/70 via-[#ff6b35]/10 to-[#0f4c5c]/40" aria-hidden />
      <div className="mx-auto flex min-h-[88svh] max-w-7xl flex-col justify-end px-5 pb-16 md:px-10">
        <Reveal>
          <h1 className="font-bebas text-[clamp(4.5rem,14vw,12rem)] leading-[0.85] text-[#fff1e6] drop-shadow-[0_4px_30px_rgba(0,0,0,0.35)]">
            The road<br />is calling.
          </h1>
        </Reveal>
        <Reveal delay={0.15} className="mt-8 flex flex-col gap-4 rounded-2xl bg-[#fff1e6] p-4 font-outfit shadow-xl sm:flex-row sm:items-center md:max-w-3xl">
          <div className="flex flex-1 items-center gap-3 px-2"><MapPin className="size-5 text-[#ff6b35]" aria-hidden /><div><p className="text-xs text-[#0f4c5c]/60">Pickup</p><p className="font-semibold text-[#0f4c5c]">Mumbai, Pune, Delhi or Bengaluru</p></div></div>
          <div className="flex flex-1 items-center gap-3 px-2"><Fuel className="size-5 text-[#ff6b35]" aria-hidden /><div><p className="text-xs text-[#0f4c5c]/60">Self-drive from</p><p className="font-semibold text-[#0f4c5c]">₹2,400 / day, unlimited km</p></div></div>
          <a href="#plan" className="rounded-xl bg-[#ff6b35] px-6 py-4 text-center font-semibold text-white hover:bg-[#0f4c5c]">Start planning</a>
        </Reveal>
      </div>
    </section>
  );
}

function Trips() {
  return (
    <section id="trips" className="bg-[#fff1e6] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="font-outfit font-semibold text-[#ff6b35]">Ready-made itineraries</p>
          <h2 className="font-bebas text-6xl text-[#0f4c5c] md:text-7xl">Pick a road. We&apos;ll do the rest.</h2>
        </Reveal>
        <Stagger className="mt-12 grid gap-8 md:grid-cols-3">
          {trips.map((t, i) => (
            <StaggerItem key={t.n}>
              <Tilt className={i === 1 ? "rotate-1" : "-rotate-1"}>
                <article className="relative bg-white p-3 shadow-[0_20px_50px_rgba(15,76,92,0.15)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Photo photo={t.ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
                  </div>
                  <span className="absolute top-6 right-6 grid size-20 rotate-12 place-items-center rounded-full border-2 border-dashed border-[#ff6b35] bg-[#fff1e6]/90 font-bebas text-xl tracking-wider text-[#ff6b35]">{t.stamp}</span>
                  <div className="p-4 font-outfit">
                    <h3 className="font-bebas text-4xl text-[#0f4c5c]">{t.n}</h3>
                    <p className="text-sm text-[#0f4c5c]/70">{t.route}</p>
                    <div className="mt-4 flex gap-3 text-sm font-semibold">
                      <span className="rounded-full bg-[#0f4c5c] px-3 py-1 text-[#fff1e6]">{t.km}</span>
                      <span className="rounded-full bg-[#ff6b35]/15 px-3 py-1 text-[#ff6b35]">{t.days}</span>
                    </div>
                  </div>
                </article>
              </Tilt>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Cars() {
  const cars = [
    ["Toyota Fortuner 4×4", "Family of 7, hills & long hauls", "₹5,200/day", p.s.sedan],
    ["Chevrolet Camaro", "Sunset coastal drives", "₹9,500/day", p.s.suv],
    ["Mercedes C-Class coupé", "Highway cruising for two", "₹7,900/day", p.s.luxury],
  ] as const;
  return (
    <section id="cars" className="bg-[#0f4c5c] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-7xl">
        <Reveal><h2 className="font-bebas text-6xl text-[#fff1e6] md:text-7xl">Cars built for the long way round</h2></Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {cars.map(([n, use, pr, ph], i) => (
            <Reveal key={n} delay={i * 0.1} className="overflow-hidden rounded-3xl bg-[#0b3a46]">
              <div className="relative aspect-[16/11]">
                <Photo photo={ph} sizes="(min-width:768px) 30vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
              </div>
              <div className="flex items-end justify-between p-6 font-outfit">
                <div>
                  <h3 className="text-xl font-bold text-[#fff1e6]">{n}</h3>
                  <p className="text-sm text-[#fff1e6]/60">{use}</p>
                </div>
                <p className="font-bebas text-3xl text-[#ff6b35]">{pr}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Kit() {
  const kit = [
    [Tent, "Rooftop tent", "Sleeps two, sets up in 3 minutes", "₹1,200/day"],
    [Mountain, "Spiti permit help", "We handle inner-line permits", "Free"],
    [Compass, "Offline route pack", "GPX routes + fuel stops + dhabas", "Free"],
  ] as const;
  return (
    <section id="kit" className="bg-[#fff1e6] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
          <Photo photo={p.gallery[4]} sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <div>
          <Reveal><h2 className="font-bebas text-6xl text-[#0f4c5c]">Add-ons for the wild bits</h2></Reveal>
          <ul className="mt-8 space-y-4">
            {kit.map(([Icon, t, d, pr], i) => (
              <Reveal as="li" key={t} delay={i * 0.08} className="flex items-center gap-5 rounded-2xl bg-white p-5 font-outfit">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#ff6b35] text-white"><Icon className="size-6" aria-hidden /></span>
                <div className="flex-1">
                  <p className="font-bold text-[#0f4c5c]">{t}</p>
                  <p className="text-sm text-[#0f4c5c]/60">{d}</p>
                </div>
                <span className="font-semibold text-[#ff6b35]">{pr}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Plan() {
  return (
    <section id="plan" className="bg-[#ff6b35] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="font-bebas text-7xl leading-none text-white">Tell us where you&apos;re headed</h2>
          <p className="mt-5 font-outfit text-lg text-white/90">A trip planner replies within 2 hours with a car, a route and a price.</p>
          <div className="relative mt-10 hidden aspect-[16/10] overflow-hidden rounded-3xl lg:block">
            <Photo photo={p.gallery[3]} sizes="45vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <ContactForm
          className="rounded-3xl bg-[#fff1e6] p-6 font-outfit md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "trip", label: "Itinerary", type: "select", options: ["Konkan Coast", "Spiti Circuit", "Rann & Rajasthan", "My own route"], required: true },
            { name: "start", label: "Start date", type: "date", required: true, half: true },
            { name: "travellers", label: "Travellers", type: "number", required: true, half: true },
            { name: "notes", label: "Anything else? (pets, tent, one-way drop)", type: "textarea", rows: 3 },
          ]}
          labelClassName="text-sm font-semibold text-[#0f4c5c]"
          inputClassName="rounded-xl border-2 border-[#0f4c5c]/15 bg-white px-4 py-3 text-[#0f4c5c] focus:border-[#ff6b35]"
          buttonClassName="w-full rounded-xl bg-[#0f4c5c] py-4 font-semibold text-white hover:bg-[#0b3a46]"
          submitLabel="Plan my road trip"
          successClassName="text-[#0f4c5c]"
          successTitle="Bags packed?"
          successMessage="A trip planner will WhatsApp you within 2 hours."
        />
      </div>
    </section>
  );
}

function Rules() {
  const r = [
    ["Fuel", "Full to full. Return it topped up, or we refill at pump price."],
    ["Kilometres", "300 km a day included; ₹9 per km after that."],
    ["Mountains", "Hill-ready cars only for Ladakh and Spiti, with a 4x4 check."],
    ["Deposit", "₹10,000, refunded to your UPI within 24 hours of return."],
  ];
  return (
    <section id="road-rules" className="bg-[#0f4c5c] px-5 py-24 font-outfit text-[#fff1e6] md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-bebas text-6xl text-[#ff6b35] md:text-7xl">The fine print, made simple</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {r.map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.08} className="rounded-2xl border-2 border-dashed border-[#fff1e6]/30 p-6">
              <h3 className="font-bebas text-3xl tracking-wide">{t}</h3>
              <p className="mt-2 text-sm text-[#fff1e6]/75">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Postcards() {
  const q = [
    ["Manali to Leh in a Thar with two friends. The car never missed a beat on Khardung La.", "Aakash", "Ladakh, 9 days", "-rotate-2"],
    ["The coastal itinerary was perfect, and the car came with a cooler box. Small things!", "Shruti", "Konkan coast, 5 days", "rotate-1"],
    ["Booked at midnight, picked up at 7 a.m., in Coorg by lunch.", "Manoj", "Coorg, 3 days", "-rotate-1"],
  ];
  return (
    <section id="postcards" className="bg-[#fff1e6] px-5 py-24 font-outfit md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-bebas text-6xl text-[#0f4c5c] md:text-7xl">Postcards from the road</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {q.map(([t, n, trip, rot], i) => (
            <Reveal key={n} variant="scale" delay={i * 0.1} className={rot}>
              <div className="border-8 border-white bg-white p-6 shadow-xl">
                <p className="font-bebas text-xl tracking-wider text-[#ff6b35]">{trip}</p>
                <p className="mt-3 text-[#0b3a46]">&ldquo;{t}&rdquo;</p>
                <p className="mt-4 text-sm font-semibold text-[#0f4c5c]">— {n}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0f4c5c] px-5 py-10 font-outfit text-sm text-[#fff1e6]/60 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 md:flex-row">
        <p className="font-bebas text-3xl tracking-wider text-[#fff1e6]">RoadTrip<span className="text-[#ff6b35]">Rentals</span></p>
        <a href="mailto:hello@roadtriprentals.in" className="hover:text-[#ff6b35]">hello@roadtriprentals.in</a>
        <p>© 2026 · Go further</p>
      </div>
    </footer>
  );
}

export default function CarRental02() {
  return (
    <div className="bg-[#fff1e6]">
      <Header />
      <main>
        <Hero />
        <Trips />
        <Cars />
        <Kit />
        <Rules />
        <Postcards />
        <Plan />
      </main>
      <Footer />
    </div>
  );
}
