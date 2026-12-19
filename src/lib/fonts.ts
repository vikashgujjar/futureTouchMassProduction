import {
  Inter_Tight,
  Instrument_Serif,
  Instrument_Sans,
  Playfair_Display,
  Cormorant_Garamond,
  DM_Serif_Display,
  Fraunces,
  Bodoni_Moda,
  Syne,
  Space_Grotesk,
  Manrope,
  Archivo,
  Archivo_Black,
  Bebas_Neue,
  Oswald,
  Anton,
  Unbounded,
  Outfit,
  Sora,
  Plus_Jakarta_Sans,
  Libre_Baskerville,
  Italiana,
  Marcellus,
  Josefin_Sans,
  Montserrat,
  Lora,
  EB_Garamond,
  Barlow_Condensed,
  Chakra_Petch,
  IBM_Plex_Sans,
  IBM_Plex_Mono,
  JetBrains_Mono,
  Poppins,
  Figtree,
  Bricolage_Grotesque,
  Gloock,
  Young_Serif,
  Red_Hat_Display,
  Rubik,
  Epilogue,
  Work_Sans,
  DM_Sans,
  Urbanist,
  Tenor_Sans,
  Cinzel,
  Hanken_Grotesk,
  Newsreader,
  Caveat,
  Teko,
  Rajdhani,
  Nunito,
  Fredoka,
  Zilla_Slab,
  Prata,
  Abril_Fatface,
  Kanit,
  Mulish,
  Syncopate,
  Six_Caps,
  Michroma,
} from "next/font/google";

/*
 * Every font is declared once with a CSS variable. Browsers only download a
 * face when a template actually renders text with it, and only the gallery
 * fonts are preloaded.
 */
const interTight = Inter_Tight({ subsets: ["latin"], display: "swap", variable: "--f-inter-tight" });
const instrumentSerif = Instrument_Serif({ subsets: ["latin"], display: "swap", weight: "400", style: ["normal", "italic"], variable: "--f-instrument-serif" });
const instrumentSans = Instrument_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-instrument-sans" });
const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-playfair" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--f-cormorant" });
const dmSerif = DM_Serif_Display({ subsets: ["latin"], display: "swap", preload: false, weight: "400", style: ["normal", "italic"], variable: "--f-dm-serif" });
const fraunces = Fraunces({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-fraunces" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-bodoni" });
const syne = Syne({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-syne" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-space-grotesk" });
const manrope = Manrope({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-manrope" });
const archivo = Archivo({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-archivo" });
const archivoBlack = Archivo_Black({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-archivo-black" });
const bebas = Bebas_Neue({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-bebas" });
const oswald = Oswald({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-oswald" });
const anton = Anton({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-anton" });
const unbounded = Unbounded({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-unbounded" });
const outfit = Outfit({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-outfit" });
const sora = Sora({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-sora" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jakarta" });
const baskerville = Libre_Baskerville({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-baskerville" });
const italiana = Italiana({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-italiana" });
const marcellus = Marcellus({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-marcellus" });
const josefin = Josefin_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-josefin" });
const montserrat = Montserrat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-montserrat" });
const lora = Lora({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-lora" });
const garamond = EB_Garamond({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-garamond" });
const barlowCondensed = Barlow_Condensed({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700", "800"], variable: "--f-barlow-condensed" });
const chakra = Chakra_Petch({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-chakra" });
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-plex-sans" });
const plexMono = IBM_Plex_Mono({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600"], variable: "--f-plex-mono" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-jetbrains" });
const poppins = Poppins({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700", "800"], variable: "--f-poppins" });
const figtree = Figtree({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-figtree" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-bricolage" });
const gloock = Gloock({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-gloock" });
const youngSerif = Young_Serif({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-young-serif" });
const redHat = Red_Hat_Display({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-red-hat" });
const rubik = Rubik({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-rubik" });
const epilogue = Epilogue({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-epilogue" });
const workSans = Work_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-work-sans" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-dm-sans" });
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-urbanist" });
const tenor = Tenor_Sans({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-tenor" });
const cinzel = Cinzel({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-cinzel" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-hanken" });
const newsreader = Newsreader({ subsets: ["latin"], display: "swap", preload: false, style: ["normal", "italic"], variable: "--f-newsreader" });
const caveat = Caveat({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-caveat" });
const teko = Teko({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-teko" });
const rajdhani = Rajdhani({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-rajdhani" });
const nunito = Nunito({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-nunito" });
const fredoka = Fredoka({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-fredoka" });
const zilla = Zilla_Slab({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "500", "600", "700"], variable: "--f-zilla" });
const prata = Prata({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-prata" });
const abril = Abril_Fatface({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-abril" });
const kanit = Kanit({ subsets: ["latin"], display: "swap", preload: false, weight: ["300", "400", "500", "600", "700", "800"], variable: "--f-kanit" });
const mulish = Mulish({ subsets: ["latin"], display: "swap", preload: false, variable: "--f-mulish" });
const syncopate = Syncopate({ subsets: ["latin"], display: "swap", preload: false, weight: ["400", "700"], variable: "--f-syncopate" });
const sixCaps = Six_Caps({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-six-caps" });
const michroma = Michroma({ subsets: ["latin"], display: "swap", preload: false, weight: "400", variable: "--f-michroma" });

export const fontVariables = [
  interTight, instrumentSerif, instrumentSans, playfair, cormorant, dmSerif, fraunces, bodoni,
  syne, spaceGrotesk, manrope, archivo, archivoBlack, bebas, oswald, anton, unbounded, outfit,
  sora, jakarta, baskerville, italiana, marcellus, josefin, montserrat, lora, garamond,
  barlowCondensed, chakra, plexSans, plexMono, jetbrains, poppins, figtree, bricolage, gloock,
  youngSerif, redHat, rubik, epilogue, workSans, dmSans, urbanist, tenor, cinzel, hanken,
  newsreader, caveat, teko, rajdhani, nunito, fredoka, zilla, prata, abril, kanit, mulish,
  syncopate, sixCaps, michroma,
]
  .map((f) => f.variable)
  .join(" ");
