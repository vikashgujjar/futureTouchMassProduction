import { Moon, Cake, Gift } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Tabs, Accordion } from "@/components/ui/Disclosure";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/Reveal";
import { Float } from "@/components/animations/Motion";
import { getPhotos } from "@/lib/images";

/* Patisserie Lune — "Pastel Patisserie": blush pink, pistachio, crescent motifs, Italiana + Josefin Sans. */

const p = getPhotos("restaurant-10");
const links = [
  { label: "Vitrine", href: "#vitrine" },
  { label: "Cakes", href: "#cakes" },
  { label: "Salon", href: "#salon" },
  { label: "Pre-order", href: "#preorder" },
];

const cakeMenu: Record<string, [string, string, string][]> = {
  Celebration: [
    ["Lune Signature", "Pistachio sponge, rose crémeux, raspberry", "1 kg · ₹2,400"],
    ["Chocolat Noir", "70% Belgian chocolate, hazelnut praline", "1 kg · ₹2,200"],
    ["Fraisier", "Fresh Mahabaleshwar strawberries, vanilla mousseline", "1 kg · ₹2,600"],
  ],
  Entremets: [
    ["Mangue Passion", "Alphonso mango, passionfruit, coconut dacquoise", "6\" · ₹1,650"],
    ["Earl Grey Pear", "Bergamot mousse, poached pear, almond sablé", "6\" · ₹1,750"],
  ],
  "Boxes & gifts": [
    ["Macaron box (12)", "Rose, pistachio, salted caramel, yuzu & more", "₹1,080"],
    ["Viennoiserie box (6)", "Croissants, pain au chocolat, almond croissant", "₹720"],
    ["Wedding favours", "Mini macaron boxes with ribbon & name tag", "from ₹180 / box"],
  ],
};

function Header() {
  return (
    <header className="bg-[#fdf1f3] font-josefin">
      <div className="mx-auto max-w-6xl px-5 py-6 text-center md:px-10">
        <div className="flex items-center justify-between md:justify-center">
          <a href="#top" className="flex items-center gap-2 font-italiana text-4xl tracking-[0.15em] text-[#4a2f35]">
            <Moon className="size-6 text-[#8cbf9f]" aria-hidden /> LUNE
          </a>
          <MobileMenu links={links} variant="sheet" buttonClassName="text-[#4a2f35]" panelClassName="bg-[#fdf1f3] text-[#4a2f35]" linkClassName="font-italiana text-4xl" />
        </div>
        <p className="mt-1 text-[10px] tracking-[0.5em] text-[#4a2f35]/60 uppercase">Pâtisserie · Salon de thé</p>
        <nav aria-label="Primary" className="mt-6 hidden justify-center gap-12 text-xs tracking-[0.3em] text-[#4a2f35] uppercase md:flex">
          {links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#8cbf9f]">{l.label}</a>)}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fdf1f3] px-5 pb-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal className="order-2 md:order-1">
          <h1 className="font-italiana text-[clamp(3rem,7vw,6rem)] leading-[1] text-[#4a2f35]">Small cakes, made with <span className="text-[#8cbf9f]">moonlight</span> patience.</h1>
          <p className="mt-6 max-w-md font-josefin text-lg text-[#4a2f35]/70">Our pastry chef Anaïs Rao trained at Le Cordon Bleu Paris and laminates every croissant by hand, three days ahead.</p>
          <div className="mt-8 flex flex-wrap gap-4 font-josefin text-sm tracking-[0.2em] uppercase">
            <a href="#preorder" className="rounded-full bg-[#4a2f35] px-8 py-4 text-[#fdf1f3] hover:bg-[#8cbf9f]">Pre-order a cake</a>
            <a href="#vitrine" className="rounded-full border border-[#4a2f35] px-8 py-4 text-[#4a2f35] hover:bg-white">Today&apos;s vitrine</a>
          </div>
        </Reveal>
        <Reveal variant="scale" className="relative order-1 md:order-2">
          <div className="absolute -inset-6 rounded-full bg-[#8cbf9f]/25" aria-hidden />
          <div className="relative aspect-square overflow-hidden rounded-full border-[10px] border-white shadow-xl">
            <Photo photo={p.hero} priority sizes="(min-width:768px) 45vw, 90vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
          <Float className="absolute -bottom-2 left-4 rounded-full bg-white px-6 py-3 font-josefin text-sm text-[#4a2f35] shadow-lg">
            Croissants out at <strong>8:00am</strong>
          </Float>
        </Reveal>
      </div>
    </section>
  );
}

function Vitrine() {
  const items = [
    [p.gallery[0], "Macarons", "₹90 each"],
    [p.gallery[1], "Cinnamon rolls", "₹220"],
    [p.gallery[4], "Breads & viennoiserie", "from ₹160"],
    [p.gallery[5], "Gâteau slices", "₹340"],
  ] as const;
  return (
    <section id="vitrine" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="font-josefin text-xs tracking-[0.4em] text-[#8cbf9f] uppercase">In the glass case today</p>
          <h2 className="mt-3 font-italiana text-5xl text-[#4a2f35] md:text-6xl">La vitrine</h2>
        </Reveal>
        <Stagger className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {items.map(([ph, n, pr]) => (
            <StaggerItem key={n} className="text-center">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-[#fdf1f3]">
                <Photo photo={ph} sizes="(min-width:1024px) 24vw, 48vw" className="object-cover transition duration-700 hover:scale-105" frameClassName="absolute inset-0" />
              </div>
              <h3 className="mt-5 font-italiana text-2xl text-[#4a2f35]">{n}</h3>
              <p className="font-josefin text-sm text-[#4a2f35]/60">{pr}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Cakes() {
  return (
    <section id="cakes" className="bg-[#eef6f0] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <Cake className="size-8 text-[#8cbf9f]" aria-hidden />
          <h2 className="mt-4 font-italiana text-5xl text-[#4a2f35]">The cake menu</h2>
          <p className="mt-4 font-josefin text-[#4a2f35]/70">All celebration cakes need 48 hours&apos; notice. Eggless versions of every cake are available.</p>
          <div className="relative mt-10 aspect-square overflow-hidden rounded-[2rem]">
            <Photo photo={p.gallery[2]} sizes="(min-width:768px) 40vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
          </div>
        </Reveal>
        <Tabs
          listClassName="flex flex-wrap gap-2 font-josefin"
          tabClassName="rounded-full px-5 py-2.5 text-xs tracking-[0.2em] uppercase text-[#4a2f35]"
          activeClassName="text-white!"
          indicatorClassName="rounded-full bg-[#4a2f35]"
          panelClassName="mt-8"
          tabs={Object.entries(cakeMenu).map(([label, items]) => ({
            label,
            content: (
              <ul className="space-y-4">
                {items.map(([n, d, pr]) => (
                  <li key={n} className="rounded-3xl bg-white p-6">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-italiana text-2xl text-[#4a2f35]">{n}</p>
                      <p className="font-josefin text-sm font-semibold text-[#8cbf9f]">{pr}</p>
                    </div>
                    <p className="mt-1 font-josefin text-sm text-[#4a2f35]/60">{d}</p>
                  </li>
                ))}
              </ul>
            ),
          }))}
        />
      </div>
    </section>
  );
}

function Salon() {
  return (
    <section id="salon" className="bg-[#fdf1f3] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        <Reveal variant="clip" className="relative aspect-[4/5] overflow-hidden rounded-t-full">
          <Photo photo={p.about} sizes="(min-width:768px) 45vw, 100vw" className="object-cover" frameClassName="absolute inset-0" />
        </Reveal>
        <Reveal>
          <h2 className="font-italiana text-5xl text-[#4a2f35]">Le salon de thé</h2>
          <p className="mt-5 font-josefin leading-relaxed text-[#4a2f35]/70">Sit with a pot of Darjeeling first flush and a slice of fraisier under the arched windows. Afternoon tea for two is served 3 – 6pm on weekends.</p>
          <div className="mt-8 rounded-3xl bg-white p-6 font-josefin">
            <p className="flex items-center gap-2 text-sm tracking-[0.2em] text-[#8cbf9f] uppercase"><Gift className="size-4" aria-hidden /> Afternoon tea for two</p>
            <p className="mt-2 font-italiana text-4xl text-[#4a2f35]">₹1,950</p>
            <p className="mt-1 text-sm text-[#4a2f35]/60">Six pastries, two scones, finger sandwiches and a pot of tea each.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Preorder() {
  return (
    <section id="preorder" className="bg-[#4a2f35] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <Moon className="mx-auto size-8 text-[#8cbf9f]" aria-hidden />
          <h2 className="mt-3 font-italiana text-5xl text-[#fdf1f3] md:text-6xl">Pre-order your cake</h2>
          <p className="mt-3 font-josefin text-[#fdf1f3]/70">Collect from Lane 5, Koregaon Park, or get it delivered across Pune for ₹150.</p>
        </Reveal>
        <ContactForm
          className="mt-12 rounded-[2rem] bg-[#fdf1f3] p-6 font-josefin md:p-10"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Phone", type: "tel", required: true, half: true },
            { name: "cake", label: "Cake", type: "select", options: ["Lune Signature", "Chocolat Noir", "Fraisier", "Mangue Passion", "Earl Grey Pear", "Macaron box (12)"], required: true, half: true },
            { name: "size", label: "Size", type: "select", options: ["6 inch (serves 6)", "1 kg (serves 10)", "2 kg (serves 20)"], required: true, half: true },
            { name: "date", label: "Pickup / delivery date", type: "date", required: true, half: true },
            { name: "eggless", label: "Eggless?", type: "select", options: ["No", "Yes, eggless"], half: true },
            { name: "message", label: "Message on cake (max 30 characters)", type: "textarea", rows: 2 },
          ]}
          labelClassName="text-xs tracking-[0.2em] text-[#4a2f35]/70 uppercase"
          inputClassName="rounded-2xl border border-[#4a2f35]/15 bg-white px-4 py-3 text-[#4a2f35] focus:border-[#8cbf9f]"
          buttonClassName="w-full rounded-full bg-[#8cbf9f] py-4 text-sm font-semibold tracking-[0.3em] text-[#4a2f35] uppercase hover:bg-[#4a2f35] hover:text-white"
          submitLabel="Place pre-order"
          successClassName="text-center text-[#4a2f35]"
          successTitle="Merci beaucoup!"
          successMessage="We'll call to confirm details and share a payment link."
        />
      </div>
    </section>
  );
}

function Classes() {
  const c = [
    ["Macarons", "Sat 11:00 · 3 hrs", "₹3,800", "Shells, feet and three fillings. Take home a box of 12."],
    ["Croissants", "Sun 9:00 · 4 hrs", "₹4,500", "Lamination by hand, from détrempe to golden bake."],
    ["Kids' cupcakes", "Sat 15:00 · 2 hrs", "₹1,800", "Piping, sprinkles and lots of sugar for ages 6–12."],
  ];
  return (
    <section id="classes" className="bg-[#eef6f0] px-5 py-24 font-josefin md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-center text-xs tracking-[0.35em] text-[#8cbf9f] uppercase">L&apos;école</p>
        <h2 className="mt-3 text-center font-italiana text-5xl text-[#4a2f35] md:text-6xl">Baking classes</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {c.map(([t, d, p, s], i) => (
            <Reveal key={t} variant="up" delay={i * 0.1} className="rounded-t-full bg-white px-8 pt-16 pb-8 text-center">
              <h3 className="font-italiana text-3xl text-[#4a2f35]">{t}</h3>
              <p className="mt-2 text-xs tracking-widest text-[#8cbf9f] uppercase">{d}</p>
              <p className="mt-4 text-sm text-[#4a2f35]/70">{s}</p>
              <p className="mt-5 font-italiana text-2xl text-[#4a2f35]">{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section id="faq" className="bg-[#fdf1f3] px-5 py-24 font-josefin md:px-10">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-italiana text-5xl text-[#4a2f35] md:text-6xl">Petites questions</h2>
        <Reveal className="mt-10">
          <Accordion
            items={[
              { title: "How early should I order a celebration cake?", content: "Three days for our menu cakes, and two weeks for custom tiered or sculpted cakes." },
              { title: "Do you make eggless cakes?", content: "Every cake on the menu has an eggless version at no extra cost. Just tick the box when you order." },
              { title: "Do you deliver?", content: "Yes, in a chilled van across the city for ₹250. Tiered cakes are delivered and set up by our team." },
            ]}
            itemClassName="mb-3 rounded-3xl bg-white px-2"
            buttonClassName="px-6 py-4 text-[#4a2f35]"
            panelClassName="px-6 pb-5 text-[#4a2f35]/70"
          />
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#fdf1f3] px-5 py-12 text-center font-josefin text-xs tracking-[0.3em] text-[#4a2f35]/60 uppercase md:px-10">
      <p className="font-italiana text-3xl tracking-[0.15em] text-[#4a2f35]">LUNE</p>
      <p className="mt-4">Lane 5, Koregaon Park, Pune · Tue – Sun, 8am – 8pm</p>
      <p className="mt-2"><a href="mailto:bonjour@patisserielune.in" className="hover:text-[#8cbf9f]">bonjour@patisserielune.in</a></p>
    </footer>
  );
}

export default function Restaurant10() {
  return (
    <div className="bg-[#fdf1f3]">
      <Header />
      <main>
        <Hero />
        <Vitrine />
        <Cakes />
        <Salon />
        <Classes />
        <Faq />
        <Preorder />
      </main>
      <Footer />
    </div>
  );
}
