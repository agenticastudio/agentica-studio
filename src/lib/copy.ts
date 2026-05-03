import type { Locale } from "./locale";

type CtaLink = { testo: string; link: string };

type Hero = {
  kicker: string;
  headline: string;
  sottotitolo: string;
  cta_principale: CtaLink;
  cta_secondario: CtaLink;
};

type StatusBar = {
  live_label: string;
  location: string;
  version: string;
};

type AboutSection = {
  kicker: string;
  titolo: string;
  corpo: string;
};

type MethodStep = {
  n: string;
  titolo: string;
  descrizione: string;
};

type MethodSection = {
  kicker: string;
  titolo: string;
  intro: string;
  steps: MethodStep[];
};

type NoPortfolioSection = {
  kicker: string;
  titolo: string;
  corpo: string;
};

type PricingTier = {
  label: string;
  pages: string;
  descrizione: string;
};

type PricingSection = {
  kicker: string;
  titolo: string;
  intro: string;
  tiers: PricingTier[];
  tier_note: string;
  footnote: string;
  cta_label: string;
};

type ContactSection = {
  kicker: string;
  titolo: string;
  corpo: string;
  cta_email: string;
  cta_label: string;
  alt_cta?: string;
};

type Homepage = {
  status_bar: StatusBar;
  hero: Hero;
  about: AboutSection;
  method: MethodSection;
  no_portfolio: NoPortfolioSection;
  pricing: PricingSection;
  contact: ContactSection;
};

type NavItem = { label: string; link: string };

type Footer = {
  tagline: string;
  copyright: string;
  system_info: string;
  links_label: string;
};

type NotFound = {
  headline: string;
  sottotitolo: string;
  cta: string;
};

type Meta = {
  title: string;
  description: string;
};

export type Copy = {
  homepage: Homepage;
  nav: NavItem[];
  footer: Footer;
  not_found: NotFound;
  meta: Meta;
  theme_label_to_light: string;
  theme_label_to_dark: string;
  lang_label_other: string;
};

const FOUNDER_EMAIL = "aleksander@agentica.studio";

const it: Copy = {
  homepage: {
    status_bar: {
      live_label: "LIVE",
      location: "FIRENZE 43.7696° N, 11.2558° E",
      version: "v0.1.0 — 1ST BUILD",
    },
    hero: {
      kicker: "AGENTICA / STUDIO — APRILE 2026",
      headline: "Studio appena nato.\nStai leggendo\nil primo lavoro.",
      sottotitolo:
        "Sono Aleksander Sincic. Lavoro da Firenze, da solo. Niente clienti ancora. Niente portfolio. Solo questo sito — la prova esatta della precisione con cui costruirò il tuo.",
      cta_principale: { testo: "Sii il primo", link: "#contatto" },
      cta_secondario: { testo: "Vedi come lavoro", link: "#processo" },
    },
    about: {
      kicker: "01 / CHI",
      titolo: "Una persona.\nUna città.\nUn metodo.",
      corpo:
        "Ho fondato Agentica Studio nell'aprile 2026. Una scelta consapevole: lavorare da solo, accettare meno progetti, farli meglio. Non sono un'agenzia con dieci profili su LinkedIn. Sono io che leggo il tuo brief, formo la tesi del tuo sito, lo costruisco riga per riga, e lo difendo dalla genericità che ammala il web italiano.\n\nSenza intermediari. Senza account manager. Senza slop.",
    },
    method: {
      kicker: "02 / METODO",
      titolo: "Sistema operativo.\nNon improvvisazione.",
      intro:
        "Ogni sito passa da un processo documentato. Un sistema di pensiero che ho disegnato e che funziona in pubblico — non dietro le quinte. Niente è lasciato al caso. Niente template. Ogni pixel ha una ragione tracciabile.",
      steps: [
        {
          n: "01",
          titolo: "Percezione",
          descrizione:
            "Apro il browser e guardo il tuo settore. Trovo cosa fanno tutti, cosa nessuno fa, dove c'è uno spazio bianco autentico per te.",
        },
        {
          n: "02",
          titolo: "Tesi",
          descrizione:
            "Formulo cosa il sito deve far sentire, a chi, e perché — in una proposizione specifica, difendibile, esclusiva del tuo brand. La tesi è la bussola di tutto quello che viene dopo.",
        },
        {
          n: "03",
          titolo: "Sistema",
          descrizione:
            "Palette, tipografia, layout, motion, codice. Ogni scelta deriva dalla tesi. Niente ispirazione casuale da Dribbble. Niente palette predefinite.",
        },
        {
          n: "04",
          titolo: "Critica",
          descrizione:
            "Il sito finito viene giudicato contro la tesi a occhio nudo. Se non la incarna, si itera. Si consegna solo quando la tesi è visibile in 5 secondi.",
        },
      ],
    },
    no_portfolio: {
      kicker: "03 / ASSENZA",
      titolo: "Niente portfolio.\nPer ora.",
      corpo:
        "Non vedi una pagina 'Lavori' perché non c'è. Avrei potuto riempirla con render generici, mockup finti, o l'eufemismo 'Coming soon'. Sarebbe stato falso — la prima cosa di cui un cliente si accorge.\n\nIl sito che stai leggendo è l'unico lavoro pubblico esistente di Agentica Studio. Se ti convince, sei nel posto giusto. Se no, almeno hai la certezza che con te non barerei.",
    },
    pricing: {
      kicker: "04 / SCOPE",
      titolo: "Tre formati,\nun preventivo per ognuno.",
      intro:
        "Ogni progetto ha il suo prezzo, definito dalla tesi e dallo scope reale. Niente listini fissi, niente sorprese: ti rispondo io con un preventivo trasparente e dettagliato dopo la prima call.",
      tiers: [
        {
          label: "Essenziale",
          pages: "3–4 pagine",
          descrizione:
            "Sito di presenza, ben fatto. Per chi vuole un punto fermo online che non assomigli a nessun altro.",
        },
        {
          label: "Professionale",
          pages: "5–7 pagine",
          descrizione:
            "Più sezioni, più sostanza. Per chi ha un'offerta articolata e vuole che si veda con precisione.",
        },
        {
          label: "Completo",
          pages: "contenuti inclusi",
          descrizione:
            "Sito + scrittura + asset. Per chi vuole che mi occupi anche dei testi e delle immagini coerenti con la tesi.",
        },
      ],
      tier_note: "preventivo dopo la call",
      footnote: "Mi scrivi, parliamo del progetto, ti rispondo con il preventivo entro 48 ore.",
      cta_label: "Richiedi un preventivo",
    },
    contact: {
      kicker: "05 / CONTATTO",
      titolo: "Sii il primo.",
      corpo:
        "Una email. Mi scrivi cosa stai costruendo. Ti rispondo io, non un form automatico. Se vedo che il progetto ha senso per entrambi, entro 48 ore ricevi una proposta dettagliata con tesi iniziale, prezzo e tempi.",
      cta_email: FOUNDER_EMAIL,
      cta_label: "Scrivimi",
    },
  },
  nav: [
    { label: "Metodo", link: "#processo" },
    { label: "Prezzi", link: "#prezzi" },
    { label: "Contatto", link: "#contatto" },
  ],
  footer: {
    tagline: "Agentica Studio — studio web boutique. Firenze, Italia.",
    copyright: "© 2026 Aleksander Sincic. Tutti i diritti riservati.",
    system_info: "v0.1.0 / 1st public build / 2026-04-29",
    links_label: "Sistema",
  },
  not_found: {
    headline: "404",
    sottotitolo:
      "Questa pagina non c'è.\nForse non c'è mai stata.\nIl resto del sistema è qui sotto.",
    cta: "Torna alla home →",
  },
  meta: {
    title: "Agentica Studio — Web boutique a Firenze",
    description:
      "Studio web boutique nato a Firenze nel 2026. Una persona, un metodo, una tesi per ogni sito. Niente template. Niente slop.",
  },
  theme_label_to_light: "Modalità chiara",
  theme_label_to_dark: "Modalità scura",
  lang_label_other: "EN",
};

const en: Copy = {
  homepage: {
    status_bar: {
      live_label: "LIVE",
      location: "FLORENCE 43.7696° N, 11.2558° E",
      version: "v0.1.0 — 1ST BUILD",
    },
    hero: {
      kicker: "AGENTICA / STUDIO — APRIL 2026",
      headline:
        "Studio just opened.\nYou're reading\nthe first work.",
      sottotitolo:
        "I'm Aleksander Sincic. Working out of Florence, alone. No clients yet. No portfolio. Just this site — proof of the precision I'll bring to yours.",
      cta_principale: { testo: "Be the first", link: "#contact" },
      cta_secondario: { testo: "See how I work", link: "#process" },
    },
    about: {
      kicker: "01 / WHO",
      titolo: "One person.\nOne city.\nOne method.",
      corpo:
        "I founded Agentica Studio in April 2026. A deliberate choice: work alone, take on fewer projects, do them better. I'm not an agency with ten LinkedIn profiles. I'm the one reading your brief, forming your site's thesis, building it line by line, and defending it from the genericness that infects most of the Italian web.\n\nNo middle layer. No account managers. No slop.",
    },
    method: {
      kicker: "02 / METHOD",
      titolo: "Operating system.\nNot improvisation.",
      intro:
        "Every site goes through a documented process. A thinking system I designed, working in the open. Nothing is left to chance. No templates. Every pixel is traceable to a reason.",
      steps: [
        {
          n: "01",
          titolo: "Perception",
          descrizione:
            "I open the browser and study your sector. What everyone does. What nobody does. Where there's an authentic white space for you.",
        },
        {
          n: "02",
          titolo: "Thesis",
          descrizione:
            "I form a specific, defendable proposition: what the site must make people feel, who they are, and why. The thesis is the compass for everything that follows.",
        },
        {
          n: "03",
          titolo: "System",
          descrizione:
            "Palette, type, layout, motion, code. Every choice derives from the thesis. No random Dribbble inspiration. No preset palettes.",
        },
        {
          n: "04",
          titolo: "Critique",
          descrizione:
            "The finished site is judged against the thesis with the naked eye. If it doesn't embody it, we iterate. I only ship when the thesis is visible in 5 seconds.",
        },
      ],
    },
    no_portfolio: {
      kicker: "03 / ABSENCE",
      titolo: "No portfolio.\nNot yet.",
      corpo:
        "You don't see a 'Work' page because there isn't one. I could have filled it with stock renders, fake mockups, or the euphemism 'Coming soon'. That would have been a lie — the first thing a client notices.\n\nThe site you're reading is the only public work Agentica Studio has produced. If it convinces you, you're in the right place. If not, at least you know I won't fake it on yours either.",
    },
    pricing: {
      kicker: "04 / SCOPE",
      titolo: "Three formats,\none quote for each.",
      intro:
        "Every project has its own price, defined by the thesis and the actual scope. No fixed price lists, no surprises: I send you a transparent, detailed quote after our first call.",
      tiers: [
        {
          label: "Essential",
          pages: "3–4 pages",
          descrizione:
            "A presence site, done well. For those who want a sharp online anchor that resembles nothing else.",
        },
        {
          label: "Professional",
          pages: "5–7 pages",
          descrizione:
            "More sections, more substance. For an articulated offer that needs to land with precision.",
        },
        {
          label: "Full",
          pages: "content included",
          descrizione:
            "Site + writing + assets. For those who want me to handle copy and imagery coherent with the thesis.",
        },
      ],
      tier_note: "quote after the call",
      footnote: "Write to me, we talk through the project, I reply with the quote within 48 hours.",
      cta_label: "Request a quote",
    },
    contact: {
      kicker: "05 / CONTACT",
      titolo: "Be the first.",
      corpo:
        "One email. You tell me what you're building. I reply directly — no auto-form. If the project makes sense for both of us, you get a detailed proposal within 48 hours: initial thesis, pricing, timeline.",
      cta_email: FOUNDER_EMAIL,
      cta_label: "Write to me",
    },
  },
  nav: [
    { label: "Method", link: "#process" },
    { label: "Pricing", link: "#pricing" },
    { label: "Contact", link: "#contact" },
  ],
  footer: {
    tagline: "Agentica Studio — boutique web studio. Florence, Italy.",
    copyright: "© 2026 Aleksander Sincic. All rights reserved.",
    system_info: "v0.1.0 / 1st public build / 2026-04-29",
    links_label: "System",
  },
  not_found: {
    headline: "404",
    sottotitolo:
      "This page doesn't exist.\nMaybe it never did.\nThe rest of the system is below.",
    cta: "Back home →",
  },
  meta: {
    title: "Agentica Studio — Web boutique in Florence",
    description:
      "Boutique web studio born in Florence in 2026. One person, one method, one thesis per site. No templates. No slop.",
  },
  theme_label_to_light: "Light mode",
  theme_label_to_dark: "Dark mode",
  lang_label_other: "IT",
};

const COPY: Record<Locale, Copy> = { it, en };

export function getCopy(locale: Locale): Copy {
  return COPY[locale];
}

export const SECTION_IDS = {
  it: { hero: "inizio", about: "chi", process: "processo", absence: "assenza", pricing: "prezzi", contact: "contatto" },
  en: { hero: "start", about: "who", process: "process", absence: "absence", pricing: "pricing", contact: "contact" },
} as const;
