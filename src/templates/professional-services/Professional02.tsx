import { Photo } from "@/components/ui/Photo";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ContactForm } from "@/components/ui/ContactForm";
import { Reveal } from "@/components/animations/Reveal";
import { ScrollZoom } from "@/components/animations/Motion";
import { ProjectIndex } from "@/templates/widgets";
import type { IndexProject } from "./ProjectIndex";
import { getPhotos } from "@/lib/images";

/* Form Studio Architects — "Architect Minimal": gallery white, black hairlines, grey captions, project index. Syne + Inter Tight. */

const p = getPhotos("professional-02");
const links = [
  { label: "Index", href: "#index" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const projects: IndexProject[] = [
  { no: "024", name: "Courtyard House", type: "Residential", city: "Ahmedabad", year: "2025", area: "6,400 sq ft", photo: p.gallery[3] },
  { no: "023", name: "Basalt Office", type: "Workplace", city: "Pune", year: "2025", area: "42,000 sq ft", photo: p.gallery[0] },
  { no: "021", name: "Twin Towers, Gift City", type: "Workplace", city: "Gandhinagar", year: "2024", area: "3,10,000 sq ft", photo: p.gallery[1] },
  { no: "019", name: "Colonnade Library", type: "Cultural", city: "Jaipur", year: "2024", area: "18,500 sq ft", photo: p.gallery[4] },
  { no: "017", name: "Long Table Kitchen", type: "Hospitality", city: "Mumbai", year: "2023", area: "3,200 sq ft", photo: p.about },
  { no: "014", name: "Concrete Residence", type: "Residential", city: "Alibaug", year: "2022", area: "8,900 sq ft", photo: p.hero },
];

function Header() {
  return (
    <header className="sticky top-0 z-30 bg-[#fafafa]/95 font-inter-tight backdrop-blur">
      <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto] items-center px-5 py-5 md:grid-cols-4 md:px-10">
        <a href="#top" className="font-syne text-lg font-bold text-[#111111]">Form Studio</a>
        <p className="hidden text-sm text-[#8a8a8a] md:block">Architecture & Interiors</p>
        <p className="hidden text-sm text-[#8a8a8a] md:block">Ahmedabad / Mumbai</p>
        <nav aria-label="Primary" className="flex justify-end gap-6 text-sm text-[#111111]">
          <span className="hidden gap-6 md:flex">{links.map((l) => <a key={l.href} href={l.href} className="hover:text-[#8a8a8a]">{l.label}</a>)}</span>
          <MobileMenu links={links} variant="fullscreen" buttonClassName="text-[#111111]" panelClassName="bg-[#fafafa] text-[#111111]" linkClassName="font-syne text-5xl font-bold" />
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-[#fafafa] px-5 pt-10 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <h1 className="font-syne text-[clamp(3rem,10vw,9.5rem)] leading-[0.88] font-bold tracking-tight text-[#111111]">Quiet buildings,<br /><span className="text-[#8a8a8a]">built to last.</span></h1>
        </Reveal>
        <div className="mt-10 grid gap-6 border-t border-[#111111] pt-6 font-inter-tight text-sm md:grid-cols-4">
          <p className="text-[#8a8a8a]">(01)</p>
          <p className="text-[#111111] md:col-span-2">Form Studio is a 22-person practice designing homes, workplaces and cultural buildings across western India, with a preference for local stone, deep shade and very few materials.</p>
          <p className="text-[#8a8a8a] md:text-right">Est. 2009<br />64 built works</p>
        </div>
        <div className="relative mt-10 aspect-[16/8] overflow-hidden">
          <ScrollZoom from={1.15} to={1} className="absolute inset-0"><Photo photo={p.gallery[3]} priority sizes="100vw" className="object-cover" frameClassName="absolute inset-0" /></ScrollZoom>
        </div>
        <p className="mt-3 flex justify-between font-inter-tight text-xs text-[#8a8a8a]"><span>Courtyard House, Ahmedabad</span><span>2025</span></p>
      </div>
    </section>
  );
}

function Index() {
  return (
    <section id="index" className="bg-[#fafafa] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <Reveal className="mb-10 flex items-baseline justify-between">
          <h2 className="font-syne text-4xl font-bold text-[#111111] md:text-6xl">Project index</h2>
          <p className="font-inter-tight text-sm text-[#8a8a8a]">(02)</p>
        </Reveal>
        <ProjectIndex projects={projects} />
      </div>
    </section>
  );
}

function Studio() {
  return (
    <section id="studio" className="bg-white px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-4">
        <p className="font-inter-tight text-sm text-[#8a8a8a]">(03) Studio</p>
        <div className="md:col-span-2">
          <Reveal><p className="font-syne text-3xl leading-snug font-semibold text-[#111111] md:text-4xl">We draw by hand first. Every project begins with a week on site, studying light, wind and how people already use the land.</p></Reveal>
          <div className="mt-12 grid grid-cols-3 gap-4">
            {([[p.team[0], "Ishaan Shah", "Principal"], [p.team[1], "Meera Joshi", "Partner, Interiors"], [p.team[2], "Tara Kulkarni", "Associate"]] as const).map(([ph, n, r]) => (
              <Reveal key={n} className="font-inter-tight text-sm">
                <div className="relative aspect-[3/4] overflow-hidden"><Photo photo={ph} sizes="(min-width:768px) 16vw, 33vw" className="object-cover grayscale" frameClassName="absolute inset-0" /></div>
                <p className="mt-2 text-[#111111]">{n}</p>
                <p className="text-[#8a8a8a]">{r}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal className="relative aspect-[3/4] overflow-hidden"><Photo photo={p.gallery[2]} sizes="(min-width:768px) 24vw, 100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
      </div>
    </section>
  );
}

function Process() {
  const s = [["Site", "Survey, climate study, brief"], ["Sketch", "Hand drawings and massing models"], ["Detail", "Construction drawings, BOQ, approvals"], ["Build", "Site supervision to handover"]];
  return (
    <section id="process" className="bg-[#fafafa] px-5 py-24 md:px-10">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-inter-tight text-sm text-[#8a8a8a]">(04) Process</p>
        <ol className="mt-8 grid border-t border-[#111111] md:grid-cols-4">
          {s.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 0.08} className="border-b border-[#111111]/15 py-6 md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0">
              <p className="font-inter-tight text-xs text-[#8a8a8a]">0{i + 1}</p>
              <h3 className="mt-6 font-syne text-3xl font-bold text-[#111111]">{t}</h3>
              <p className="mt-2 font-inter-tight text-sm text-[#8a8a8a]">{d}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="relative mt-16 aspect-[21/9] overflow-hidden"><Photo photo={p.s.architecture} sizes="100vw" className="object-cover" frameClassName="absolute inset-0" /></Reveal>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-[#111111] px-5 py-24 md:px-10">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-4">
        <p className="font-inter-tight text-sm text-[#8a8a8a]">(05) Contact</p>
        <div className="md:col-span-2">
          <Reveal><h2 className="font-syne text-5xl font-bold text-[#fafafa] md:text-7xl">Start a project.</h2></Reveal>
          <ContactForm
            className="mt-10 font-inter-tight"
            fields={[
              { name: "name", label: "Name", type: "text", required: true, half: true },
              { name: "email", label: "Email", type: "email", required: true, half: true },
              { name: "type", label: "Project type", type: "select", options: ["Residential", "Workplace", "Hospitality", "Cultural", "Interiors only"], required: true, half: true },
              { name: "site", label: "Site location", type: "text", half: true },
              { name: "brief", label: "Tell us about the site and brief", type: "textarea", rows: 4 },
            ]}
            labelClassName="text-xs text-[#8a8a8a]"
            inputClassName="border-b border-[#fafafa]/25 bg-transparent px-0 py-2.5 text-[#fafafa] focus:border-[#fafafa]"
            buttonClassName="border border-[#fafafa] px-8 py-3 text-sm text-[#fafafa] hover:bg-[#fafafa] hover:text-[#111111]"
            submitLabel="Send →"
            successClassName="text-[#fafafa]"
            successTitle="Thank you."
            successMessage="We read every brief personally and reply within a week."
          />
        </div>
        <p className="font-inter-tight text-sm leading-7 text-[#8a8a8a]">studio@formstudio.in<br />+91 79 4890 2210<br /><br />12 Law Garden Road<br />Ahmedabad 380006</p>
      </div>
    </section>
  );
}

function Principles() {
  const p = [
    ["Light first", "Every plan starts with the sun path. Rooms are placed where light falls best."],
    ["Honest materials", "Exposed concrete, lime plaster and local stone, left to age gracefully."],
    ["Climate as client", "Courtyards, jaalis and cross-ventilation before any air-conditioning."],
    ["Less, better", "Fewer, more generous rooms rather than more square footage."],
  ];
  return (
    <section id="principles" className="bg-white px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-syne text-4xl font-bold text-[#111111] md:text-6xl">Principles</h2>
        <div className="mt-14 grid border-t border-[#111111] md:grid-cols-4">
          {p.map(([t, d], i) => (
            <Reveal key={t} variant="fade" delay={i * 0.08} className="border-b border-[#111111] py-8 md:border-r md:border-b-0 md:px-6 md:first:pl-0 md:last:border-r-0">
              <p className="text-xs text-[#8a8a8a]">P.0{i + 1}</p>
              <h3 className="mt-4 font-syne text-2xl font-bold text-[#111111]">{t}</h3>
              <p className="mt-3 text-sm text-[#111111]/65">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Recognition() {
  const r = [
    ["2025", "Courtyard House, Ahmedabad", "Residential project of the year, regional architecture awards"],
    ["2024", "Stepwell Library, Jodhpur", "Shortlisted, public building category"],
    ["2023", "Brick Pavilion, Pune", "Commendation for sustainable design"],
  ];
  return (
    <section id="recognition" className="bg-[#fafafa] px-5 py-24 font-inter-tight md:px-10">
      <div className="mx-auto max-w-7xl">
        <h2 className="font-syne text-4xl font-bold text-[#111111] md:text-6xl">Recognition</h2>
        <div className="mt-12 border-t border-[#111111]">
          {r.map(([y, p, a], i) => (
            <Reveal key={p} variant="left" delay={i * 0.07} className="grid gap-2 border-b border-[#111111]/20 py-5 md:grid-cols-[100px_1fr_1.5fr]">
              <span className="text-[#8a8a8a]">{y}</span>
              <span className="font-syne font-bold text-[#111111]">{p}</span>
              <span className="text-sm text-[#111111]/65">{a}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#111111] px-5 pb-8 font-inter-tight text-xs text-[#8a8a8a] md:px-10">
      <div className="mx-auto flex max-w-[1400px] justify-between border-t border-[#fafafa]/15 pt-6">
        <p>© 2026 Form Studio Architects</p>
        <p>COA Reg. CA/2009/44817</p>
      </div>
    </footer>
  );
}

export default function Professional02() {
  return (
    <div className="bg-[#fafafa]">
      <Header />
      <main>
        <Hero />
        <Index />
        <Studio />
        <Process />
        <Principles />
        <Recognition />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
