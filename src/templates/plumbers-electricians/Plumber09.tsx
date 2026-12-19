import { AlertTriangle, CheckCircle2, Clock, Phone, Siren, Truck } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { Marquee } from "@/components/animations/Marquee";
import { getPhotos } from "@/lib/images";

/* DrainPro Rapid Response — "Service Ticket": white, alarm red, ticket stubs and dispatch-board UI. */

const p = getPhotos("plumber-09");
const links = [
  { label: "Emergencies", href: "#emergencies" },
  { label: "Pricing", href: "#pricing" },
  { label: "Live board", href: "#board" },
  { label: "Raise ticket", href: "#ticket" },
];

function Perf() {
  return <div aria-hidden className="h-0 border-t-2 border-dashed border-[#141414]/20" />;
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#141414] bg-white font-rajdhani">
      <div className="mx-auto flex max-w-7xl items-stretch justify-between">
        <a href="#top" className="flex items-center gap-2 bg-[#e11d2e] px-5 py-3 text-2xl font-bold text-white uppercase">
          <Siren className="size-6" aria-hidden /> DrainPro
        </a>
        <nav aria-label="Primary" className="hidden flex-1 items-stretch md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="flex items-center border-l-2 border-[#141414] px-6 text-lg font-semibold text-[#141414] uppercase hover:bg-[#141414] hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="tel:+918888112112" className="hidden items-center gap-2 border-l-2 border-[#141414] bg-[#141414] px-6 text-xl font-bold text-white md:flex">
          <Phone className="size-5 text-[#e11d2e]" aria-hidden /> 88881 12112
        </a>
        <MobileMenu
          links={links}
          variant="drawer"
          buttonClassName="mr-4 text-[#141414]"
          panelClassName="bg-white text-[#141414] border-l-4 border-[#e11d2e]"
          linkClassName="font-rajdhani text-3xl font-bold uppercase"
          footer={<a href="tel:+918888112112" className="block bg-[#e11d2e] py-4 text-center font-rajdhani text-xl font-bold text-white">CALL 88881 12112</a>}
        />
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-white px-5 py-14 font-rubik md:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        <Reveal variant="up" className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 border-2 border-[#e11d2e] px-3 py-1 font-rajdhani font-bold text-[#e11d2e] uppercase">
            <span className="size-2 animate-pulse rounded-full bg-[#e11d2e]" /> 9 crews on call · Kolkata
          </p>
          <h1 className="mt-6 font-rajdhani text-[clamp(3rem,7vw,6.4rem)] leading-[0.9] font-bold text-[#141414] uppercase">
            Blocked drain?
            <br />
            <span className="text-[#e11d2e]">Ticket raised.</span>
            <br />
            Crew dispatched.
          </h1>
          <p className="mt-6 max-w-lg text-lg text-[#141414]/70">
            Drain unblocking, sewer jetting and CCTV pipe inspection — 24 hours a day, 365 days a year. Live tracking
            from dispatch to done.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 font-rajdhani text-xl font-bold uppercase">
            <a href="#ticket" className="bg-[#e11d2e] px-8 py-4 text-white hover:bg-[#141414]">
              Raise a ticket
            </a>
            <a href="tel:+918888112112" className="border-2 border-[#141414] px-8 py-4 text-[#141414] hover:bg-[#141414] hover:text-white">
              Call dispatch
            </a>
          </div>
        </Reveal>
        <Reveal variant="rotate" delay={0.15} className="lg:col-span-5">
          <div className="relative rotate-2 border-2 border-[#141414] bg-white shadow-[10px_10px_0_#141414]">
            <div className="flex items-center justify-between bg-[#141414] px-5 py-3 font-rajdhani text-white uppercase">
              <span className="font-bold">Service ticket</span>
              <span>#DP-48211</span>
            </div>
            <Photo photo={p.hero} priority sizes="(min-width:1024px) 40vw, 100vw" frameClassName="aspect-[16/10]" />
            <div className="space-y-2 p-5 font-rubik text-sm">
              <p className="flex justify-between"><span className="text-[#141414]/50">Issue</span><strong>Kitchen main line blocked</strong></p>
              <p className="flex justify-between"><span className="text-[#141414]/50">Location</span><strong>Salt Lake, Sector V</strong></p>
              <p className="flex justify-between"><span className="text-[#141414]/50">Crew ETA</span><strong className="text-[#e11d2e]">24 min</strong></p>
            </div>
            <Perf />
            <p className="flex items-center gap-2 p-5 font-rajdhani text-lg font-bold text-green-700 uppercase">
              <CheckCircle2 className="size-5" aria-hidden /> Resolved in 41 min
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Strip() {
  return (
    <Marquee className="border-y-2 border-[#141414] bg-[#e11d2e] py-3 font-rajdhani text-2xl font-bold text-white uppercase" speed={28}>
      {["Blocked sinks", "Sewer jetting", "CCTV inspection", "Overflowing chambers", "Root removal", "Grease traps", "Septic tanks"].map((t) => (
        <span key={t} className="mx-6 flex items-center gap-6">
          {t} <AlertTriangle className="size-5" aria-hidden />
        </span>
      ))}
    </Marquee>
  );
}

function Emergencies() {
  const e = [
    { code: "P1", t: "Sewage backflow", eta: "30 min", photo: p.s.pipes },
    { code: "P1", t: "Overflowing chamber", eta: "30 min", photo: p.s.fixtures },
    { code: "P2", t: "Blocked toilet / WC", eta: "60 min", photo: p.s.bath },
    { code: "P2", t: "Kitchen sink clogged", eta: "60 min", photo: p.gallery[0] },
    { code: "P3", t: "Slow drains", eta: "Same day", photo: p.gallery[1] },
    { code: "P3", t: "CCTV drain survey", eta: "Next day", photo: p.gallery[2] },
  ];
  return (
    <section id="emergencies" className="bg-[#f5f5f5] px-5 py-24 font-rubik">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-rajdhani text-5xl font-bold text-[#141414] uppercase">Priority levels</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {e.map((x, i) => (
            <Reveal key={x.t} delay={(i % 3) * 0.08} className="border-2 border-[#141414] bg-white">
              <div className="flex items-center justify-between px-4 py-2 font-rajdhani font-bold uppercase">
                <span className={`px-2 ${x.code === "P1" ? "bg-[#e11d2e] text-white" : x.code === "P2" ? "bg-[#141414] text-white" : "bg-[#141414]/10"}`}>{x.code}</span>
                <span className="flex items-center gap-1 text-[#141414]/60">
                  <Clock className="size-4" aria-hidden /> {x.eta}
                </span>
              </div>
              <Photo photo={x.photo} sizes="(min-width:1024px) 33vw, 50vw" frameClassName="aspect-[16/9]" />
              <Perf />
              <h3 className="p-4 font-rajdhani text-2xl font-bold text-[#141414] uppercase">{x.t}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const rows = [
    ["Call-out & diagnosis", "₹299", "Waived if job booked"],
    ["Sink / basin unblock", "₹699", "Manual & spring rod"],
    ["WC unblock", "₹899", "Incl. pan re-seal if needed"],
    ["Main line jetting", "₹2,499", "Up to 30 m, 3,000 PSI"],
    ["CCTV inspection + report", "₹3,499", "Video & PDF report"],
    ["Night surcharge (11pm–6am)", "+₹400", "Flat, no hourly rates"],
  ];
  return (
    <section id="pricing" className="bg-white px-5 py-24 font-rubik">
      <div className="mx-auto max-w-4xl border-2 border-[#141414]">
        <div className="bg-[#141414] px-6 py-4 font-rajdhani text-3xl font-bold text-white uppercase">Fixed price list</div>
        <table className="w-full text-left">
          <caption className="sr-only">DrainPro fixed prices</caption>
          <tbody>
            {rows.map(([s, pr, n]) => (
              <tr key={s} className="border-b-2 border-dashed border-[#141414]/15 last:border-0">
                <th scope="row" className="p-5 font-medium text-[#141414]">
                  {s}
                  <span className="block text-sm font-normal text-[#141414]/50">{n}</span>
                </th>
                <td className="p-5 text-right font-rajdhani text-3xl font-bold text-[#e11d2e]">{pr}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Board() {
  const jobs = [
    ["#DP-48207", "Ballygunge", "WC blocked", "Resolved", "38 min"],
    ["#DP-48209", "New Town", "Chamber overflow", "On site", "—"],
    ["#DP-48210", "Behala", "Sink clogged", "En route", "ETA 12 min"],
    ["#DP-48211", "Salt Lake", "Main line", "Resolved", "41 min"],
    ["#DP-48212", "Park Street", "CCTV survey", "Scheduled", "Tomorrow 10am"],
  ];
  const tone: Record<string, string> = { Resolved: "text-green-400", "On site": "text-yellow-300", "En route": "text-[#ff5a66]", Scheduled: "text-white/60" };
  return (
    <section id="board" className="bg-[#141414] px-5 py-24 font-rubik text-white">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Truck className="size-10 text-[#e11d2e]" aria-hidden />
          <h2 className="mt-5 font-rajdhani text-5xl font-bold uppercase">Live dispatch board</h2>
          <p className="mt-4 text-white/60">Every ticket is tracked from call to completion. You get an SMS at each stage and photos of the finished job.</p>
          <Reveal variant="clip" className="mt-8">
            <Photo photo={p.about} sizes="(min-width:1024px) 33vw, 100vw" frameClassName="aspect-[4/3]" />
          </Reveal>
        </div>
        <div className="overflow-x-auto lg:col-span-8">
          <table className="w-full min-w-[560px] font-rajdhani text-lg">
            <thead className="border-b border-white/20 text-left text-sm tracking-widest text-white/40 uppercase">
              <tr>
                {["Ticket", "Area", "Issue", "Status", "Time"].map((h) => (
                  <th key={h} scope="col" className="py-3 pr-4 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {jobs.map((j) => (
                <tr key={j[0]} className="border-b border-white/10">
                  <td className="py-4 pr-4 font-bold">{j[0]}</td>
                  <td className="py-4 pr-4 text-white/70">{j[1]}</td>
                  <td className="py-4 pr-4 text-white/70">{j[2]}</td>
                  <td className={`py-4 pr-4 font-bold uppercase ${tone[j[3]]}`}>● {j[3]}</td>
                  <td className="py-4 text-white/70">{j[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function Ticket() {
  return (
    <section id="ticket" className="bg-[#f5f5f5] px-5 py-24 font-rubik">
      <div className="mx-auto max-w-3xl border-2 border-[#141414] bg-white shadow-[12px_12px_0_#e11d2e]">
        <div className="flex items-center justify-between bg-[#e11d2e] px-6 py-4 font-rajdhani text-white uppercase">
          <span className="text-3xl font-bold">Raise a ticket</span>
          <span>Avg. response 4 min</span>
        </div>
        <ContactForm
          className="p-6 md:p-8"
          fields={[
            { name: "name", label: "Name", type: "text", required: true, half: true },
            { name: "phone", label: "Mobile", type: "tel", required: true, half: true },
            { name: "priority", label: "Priority", type: "select", options: ["P1 — Sewage backflow / overflow", "P2 — Toilet or sink blocked", "P3 — Slow drain / inspection"], required: true },
            { name: "address", label: "Address & landmark", type: "textarea", rows: 2, required: true },
          ]}
          inputClassName="border-2 border-[#141414] bg-white px-4 py-3 text-[#141414] focus:border-[#e11d2e]"
          labelClassName="font-rajdhani text-sm font-bold tracking-widest text-[#141414] uppercase"
          buttonClassName="w-full bg-[#141414] py-4 font-rajdhani text-xl font-bold text-white uppercase hover:bg-[#e11d2e]"
          submitLabel="Dispatch a crew"
          successTitle="Ticket raised ✓"
          successMessage="Dispatch will call you in under 5 minutes with your crew's ETA."
        />
      </div>
    </section>
  );
}

function Zones() {
  const z = [
    ["Z1", "Andheri · Jogeshwari · Goregaon", "35 min", "8 vans"],
    ["Z2", "Bandra · Khar · Santacruz", "40 min", "6 vans"],
    ["Z3", "Powai · Vikhroli · Ghatkopar", "45 min", "5 vans"],
    ["Z4", "Malad · Kandivali · Borivali", "50 min", "5 vans"],
  ];
  return (
    <section id="zones" className="bg-white px-5 py-24 font-rubik">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-rajdhani text-5xl font-bold text-[#141414] uppercase">Response zones</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {z.map(([id, area, eta, vans], i) => (
            <Reveal key={id} delay={i * 0.06} className="flex items-center gap-5 border-2 border-[#141414] p-5">
              <span className="grid size-16 shrink-0 place-items-center bg-[#e11d2e] font-rajdhani text-3xl font-bold text-white">{id}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[#141414]">{area}</p>
                <p className="text-sm text-[#141414]/60">{vans} on shift</p>
              </div>
              <div className="text-right">
                <p className="font-rajdhani text-3xl font-bold text-[#141414]">{eta}</p>
                <p className="text-xs text-[#141414]/50 uppercase">avg ETA</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Closed() {
  const t = [
    ["#DP-48213", "Kitchen sink blocked, water backing up", "Cleared in 38 min. Lovely chap, explained everything.", "Ananya, Khar"],
    ["#DP-48177", "Bathroom floor trap overflowing", "Came at 2 am, sorted by 3. Saved our flat below.", "Rohit, Powai"],
    ["#DP-48102", "Society main line choked", "CCTV survey showed the root ingress. Fixed same day.", "Sec., Shanti CHS"],
  ];
  return (
    <section id="closed" className="bg-[#f5f5f5] px-5 py-24 font-rubik">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-rajdhani text-5xl font-bold text-[#141414] uppercase">Recently closed tickets</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.map(([no, issue, q, n], i) => (
            <Reveal key={no} delay={i * 0.08} className="relative bg-white p-6 shadow-sm [mask-image:radial-gradient(circle_at_0_50%,transparent_10px,#000_11px),radial-gradient(circle_at_100%_50%,transparent_10px,#000_11px)] [mask-composite:intersect]">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#141414]/50">{no}</span>
                <span className="rounded bg-[#141414] px-2 py-1 font-bold text-white">CLOSED</span>
              </div>
              <p className="mt-4 text-sm text-[#141414]/60">{issue}</p>
              <p className="mt-4 border-t border-dashed border-[#141414]/20 pt-4 font-semibold text-[#141414]">“{q}”</p>
              <p className="mt-2 text-sm text-[#e11d2e]">★★★★★ · {n}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t-2 border-[#141414] bg-white font-rajdhani">
      <div className="mx-auto grid max-w-7xl md:grid-cols-4">
        {[
          ["Dispatch 24/7", <a key="t" href="tel:+918888112112" className="hover:text-[#e11d2e]">88881 12112</a>],
          ["Email", <a key="e" href="mailto:dispatch@drainpro.in" className="hover:text-[#e11d2e]">dispatch@drainpro.in</a>],
          ["Depot", "14/2 EM Bypass, Kolkata 700107"],
          ["Licence", "KMC Reg. DR/2017/0442"],
        ].map(([k, v], i) => (
          <div key={i} className="border-b-2 border-[#141414] p-6 md:border-r-2 md:border-b-0 md:last:border-r-0">
            <p className="text-sm tracking-widest text-[#141414]/50 uppercase">{k}</p>
            <div className="mt-1 text-xl font-bold text-[#141414]">{v}</div>
          </div>
        ))}
      </div>
      <p className="bg-[#141414] px-5 py-3 text-center text-sm tracking-widest text-white/60 uppercase">© 2026 DrainPro Rapid Response Pvt. Ltd.</p>
    </footer>
  );
}

export default function Plumber09() {
  return (
    <div className="bg-white">
      <Header />
      <main>
        <Hero />
        <Strip />
        <Emergencies />
        <Pricing />
        <Board />
        <Zones />
        <Closed />
        <Ticket />
      </main>
      <Footer />
    </div>
  );
}
