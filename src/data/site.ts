import type { ImageMetadata } from "astro";
import tiskDesktop from "../assets/hero-portfolio/3dtiskdesign-hero-desktop.png";
import tiskMobile from "../assets/hero-portfolio/3dtiskdesign-hero-mobile.png";
import voskDesktop from "../assets/hero-portfolio/jsemzvosku-hero-desktop.png";
import voskMobile from "../assets/hero-portfolio/jsemzvosku-hero-mobile.png";
import sikDesktop from "../assets/hero-portfolio/kadernictvi-sik-hero-desktop.png";
import sikMobile from "../assets/hero-portfolio/kadernictvi-sik-hero-mobile.png";
import profiDesktop from "../assets/hero-portfolio/profimyti-hero-desktop.png";
import profiMobile from "../assets/hero-portfolio/profimyti-hero-mobile.png";

export const social = [
  { label: "Instagram", href: "https://www.instagram.com/tomasgregus1/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tomas-gregus/" },
  { label: "GitHub", href: "https://github.com/gregustomas" },
];

export const nav = [
  { label: "Úvod", href: "/" },
  { label: "Služby", href: "/sluzby" },
  { label: "Reference", href: "/reference" },
  { label: "Ceník", href: "/cenik" },
  { label: "Kontakt", href: "/kontakt" },
];

/** public contact details (both were already published on the previous version of the site) */
export const contact = {
  email: "tomas@tomasgregus.cz",
  phone: "+420 737 863 412",
  phoneHref: "tel:+420737863412",
  ico: "24541508",
  /** registered seat (sídlo), required on the site next to the IČO */
  seat: { street: "Mrlínek 23", town: "Mrlínek", zip: "768 61" },
};

export type Service = {
  id: string;
  n: string;
  title: string;
  short: string;
  lead: string;
  points: string[];
  video: string;
  /** a real project that proves it */
  proof: { label: string; href: string };
  /** its own page, /sluzby/<id> */
  page: {
    seoTitle: string;
    description: string;
    /** id of its group in `pricing` */
    pricing: string;
    /** project slugs shown as examples */
    projects: string[];
    /** questions from `faq` / `priceFaq` */
    faq: string[];
    /** "Co dostanete": what each point means for the client, first one is the lead */
    get: { title: string; text: string }[];
  };
};

export const services: Service[] = [
  {
    id: "tvorba-webu",
    n: "01",
    title: "Tvorba webů",
    short: "Web, díky kterému vás najdou a ozvou se.",
    lead: "Web na klíč od domény po první poptávku. Navrhnu design, napíšu texty, postavím rychlý web a nastavím SEO, profil na Googlu i firemní e-maily. O nic technického se nestaráte.",
    points: [
      "Design a tvorba webu",
      "Obsah a texty",
      "SEO",
      "Výkon a rychlost",
      "Profil firmy na Googlu",
      "Hosting a doména",
      "Firemní e-maily",
    ],
    video: "web-typing",
    proof: { label: "3DTiskDesign: přes 300 nových konverzí", href: "/reference/3dtiskdesign" },
    page: {
      seoTitle: "Tvorba webových stránek na míru od 7 000 Kč",
      description:
        "Prezentační web na klíč: design, texty, SEO, profil na Googlu a hosting natrvalo v ceně. Od 7 000 Kč, nejsem plátce DPH. Zlínský kraj i celá ČR.",
      pricing: "weby",
      projects: ["3dtiskdesign", "kadernictvi-sik", "profimyti"],
      faq: [
        "Jak dlouho tvorba webu trvá?",
        "Musím mít připravené texty a fotky?",
        "Kdo bude web upravovat?",
        "Pomůžete s profilem firmy na Googlu?",
        "Předěláte i můj stávající web?",
      ],
      get: [
        { title: "Design a tvorba webu", text: "Návrh na míru vaší firmě, žádná šablona. Uvidíte ho dřív, než napíšu první řádek kódu." },
        { title: "Obsah a texty", text: "Texty napíšu tak, aby jim rozuměli zákazníci i Google. Nemusíte nic připravovat." },
        { title: "SEO", text: "Struktura, nadpisy a rychlost pro Google od první řádky, ne až po spuštění." },
        { title: "Výkon a rychlost", text: "Web se rychle načte i na mobilu, takže lidé neodejdou ke konkurenci." },
        { title: "Profil firmy na Googlu", text: "Založím nebo vyladím profil, aby vás lidé našli v Mapách a v místním hledání." },
        { title: "Hosting a doména", text: "Doménu nastavím, hosting máte v ceně natrvalo. O techniku se nestaráte." },
        { title: "Firemní e-maily", text: "Adresy na vaší doméně, například info@vasefirma.cz." },
      ],
    },
  },
  {
    id: "e-shop",
    n: "02",
    title: "Tvorba e-shopu",
    short: "E-shop na míru, který prodává i ve tři ráno.",
    lead: "Platby kartou, Apple Pay i Google Pay, doprava na výdejní místa, zákaznické účty, kategorie a varianty produktů. A administrace, ve které objednávky, produkty i sklad zvládnete sami. Bez omezení šablon.",
    points: [
      "Platby",
      "Doprava a výdejní místa",
      "Uživatelské účty",
      "Vlastní administrace",
      "Kategorie a varianty",
      "Zabezpečení",
      "SEO",
    ],
    video: "seo-scroll",
    proof: { label: "jsemzvosku.cz: PageSpeed 92 na mobilu", href: "/reference/jsemzvosku" },
    page: {
      seoTitle: "E-shop na míru bez šablon od 60 000 Kč",
      description:
        "E-shop na míru: platby kartou, Apple Pay i Google Pay, doprava na výdejní místa, faktury a vlastní administrace. Od 60 000 Kč, nejsem plátce DPH.",
      pricing: "e-shopy",
      projects: ["jsemzvosku"],
      faq: [
        "Proč e-shop na míru a ne hotová platforma?",
        "Na čem weby a e-shopy stavíte?",
        "Proč je u e-shopů a systémů správa povinná?",
        "Kdo bude web upravovat?",
      ],
      get: [
        { title: "Platby", text: "Kartou, Apple Pay i Google Pay přes platební bránu. Peníze chodí rovnou vám." },
        { title: "Doprava a výdejní místa", text: "Výběr výdejního místa přímo v košíku i osobní odběr." },
        { title: "Uživatelské účty", text: "Zákazníci vidí své objednávky. Nakoupit jde i bez registrace." },
        { title: "Vlastní administrace", text: "Objednávky, produkty i sklad spravujete sami." },
        { title: "Kategorie a varianty", text: "Velikosti, provedení i dárkové sady, přehledně v kategoriích." },
        { title: "Zabezpečení", text: "Platby přes ověřenou bránu, šifrované spojení a pravidelné zálohy." },
        { title: "SEO", text: "Produkty a kategorie připravené pro Google, aby vás lidé našli i bez reklamy." },
      ],
    },
  },
  {
    id: "systemy",
    n: "03",
    title: "Tvorba systémů",
    short: "Software na míru, který za vás udělá rutinu.",
    lead: "Rezervace, které se plní samy. Sklad, který se odečte s každou objednávkou. Klienti a jejich historie na jednom místě. Blog, který upravíte bez programátora. Systém postavím podle toho, jak opravdu pracujete.",
    points: ["Rezervační systémy", "Správa klientů", "Správa skladu", "Blogové systémy"],
    video: "systems-inventory",
    proof: { label: "jsemzvosku.cz: sklad a administrace na míru", href: "/reference/jsemzvosku" },
    page: {
      seoTitle: "Systémy na míru: rezervace, klienti a sklad od 40 000 Kč",
      description:
        "Rezervační systém, evidence klientů nebo správa skladu na míru vaší firmě, samostatně nebo jako součást webu. Od 40 000 Kč, nejsem plátce DPH.",
      pricing: "systemy",
      projects: ["jsemzvosku"],
      faq: [
        "Na čem weby a e-shopy stavíte?",
        "Proč je u e-shopů a systémů správa povinná?",
        "Kdo bude web upravovat?",
        "Jak dlouho tvorba webu trvá?",
      ],
      get: [
        { title: "Rezervační systémy", text: "Zákazník si vybere termín sám, kdykoli a bez telefonování. Vy máte všechny rezervace na jednom místě." },
        { title: "Správa klientů", text: "Klienti, jejich historie a poznámky pohromadě." },
        { title: "Správa skladu", text: "Sklad se odečte s každou objednávkou, takže neprodáte, co nemáte." },
        { title: "Blogové systémy", text: "Články píšete a upravujete sami, bez programátora." },
      ],
    },
  },
];

export type PriceGroup = {
  id: string;
  title: string;
  text: string;
  includes: string[];
  /** `from`: the lowest price in CZK (for the calculator and structured data); none = priced individually */
  plans: { name: string; price: string; from?: number; scope: string; monthly?: string }[];
  care: { label: string; items: { price: string; text: string }[]; note?: string };
};

/** indicative prices, all final: not a VAT payer */
export const pricing: PriceGroup[] = [
  {
    id: "weby",
    title: "Prezentační weby",
    text: "Rychlý web na klíč. Hosting máte v ceně natrvalo.",
    includes: [
      "Design a tvorba webu",
      "Texty a SEO",
      "Kontaktní formulář",
      "Firemní e-maily",
      "Profil firmy na Googlu",
      "Nastavení domény",
      "Hosting natrvalo v ceně",
    ],
    plans: [
      { name: "Jednostránkový web", price: "od 7 000 Kč", from: 7_000, scope: "Vše na jedné stránce" },
      { name: "Menší web", price: "od 15 000 Kč", from: 15_000, scope: "Do 10 stránek" },
      { name: "Firemní web", price: "od 25 000 Kč", from: 25_000, scope: "10 až 30 stránek" },
      { name: "Web bez omezení", price: "od 50 000 Kč", from: 50_000, scope: "Libovolný počet stránek" },
    ],
    care: {
      label: "Správa, volitelně",
      items: [
        { price: "490 Kč/měs", text: "Hlídání, zálohy a aktualizace webu." },
        {
          price: "990 Kč/měs",
          text: "K tomu neomezené úpravy textů, fotek i ceníku. Změnu mi pošlete, já ji udělám. Kromě předělání celého webu.",
        },
      ],
    },
  },
  {
    id: "e-shopy",
    title: "E-shopy na míru",
    text: "Bez Shoptetu a šablon. E-shop postavený přesně pro vaše zboží.",
    includes: [
      "Design a tvorba na míru",
      "Varianty produktů",
      "Administrace produktů a objednávek",
      "Napojení plateb a dopravy",
      "SEO",
    ],
    plans: [
      { name: "Menší e-shop", price: "od 60 000 Kč", from: 60_000, scope: "Do 20 produktů s variantami", monthly: "+ správa 1 490 Kč/měs" },
      { name: "Větší e-shop", price: "od 80 000 Kč", from: 80_000, scope: "Do 50 produktů s variantami", monthly: "+ správa 2 490 Kč/měs" },
      { name: "E-shop bez omezení", price: "Cena na míru", scope: "Libovolný počet produktů", monthly: "+ správa podle rozsahu" },
    ],
    care: {
      label: "Správa, součást e-shopu",
      items: [
        {
          price: "od 1 490 Kč/měs",
          text: "Hosting a databáze, zálohy, bezpečnost a neomezené úpravy. Kromě předělání celého e-shopu.",
        },
      ],
      note: "Poplatky platební brány a dopravců platíte přímo jim, smlouvy máte na své jméno.",
    },
  },
  {
    id: "systemy",
    title: "Systémy na míru",
    text: "Rezervace, evidence klientů nebo sklad. Samostatně, nebo jako součást webu.",
    includes: ["Návrh podle toho, jak pracujete", "Vlastní administrace", "Napojení na váš web"],
    plans: [
      {
        name: "Systém na míru",
        price: "od 40 000 Kč",
        from: 40_000,
        scope: "Rezervační systém, CRM, správa skladu",
        monthly: "+ správa od 1 490 Kč/měs",
      },
    ],
    care: {
      label: "Správa, součást systému",
      items: [
        {
          price: "od 1 490 Kč/měs",
          text: "Hosting a databáze, zálohy, bezpečnost a neomezené úpravy. Kromě předělání celého systému.",
        },
      ],
    },
  },
];

export type Project = {
  slug: string;
  name: string;
  url: string;
  domain: string;
  /** hero screenshot of the live site */
  desktop: ImageMetadata;
  mobile: ImageMetadata;
  services: string[];
  tagline: string;
  /** <title> of the case study page */
  seoTitle: string;
  summary: string;
  about: string;
  did: string[];
  highlight: { value: string; label: string };
  stats: { value: string; label: string }[];
};

// Facts only from src/content/websites/*.json and the live sites' own hero sections — nothing invented.
export const projects: Project[] = [
  {
    slug: "3dtiskdesign",
    name: "3DTiskDesign",
    url: "https://3dtiskdesign.cz/",
    domain: "3dtiskdesign.cz",
    desktop: tiskDesktop,
    mobile: tiskMobile,
    services: ["Tvorba webu", "Značka", "SEO", "Google Ads"],
    tagline: "3D tisk na zakázku",
    seoTitle: "3DTiskDesign: web, SEO a Google Ads pro 3D tisk",
    summary: "Web, značka a kampaně pro 3D tisk na zakázku. Výsledek: přes 300 nových konverzí.",
    about:
      "3DTiskDesign z Bystřice pod Hostýnem tiskne na zakázku od prototypů po sériovou výrobu a doručuje po celé republice. Dostal jsem celé zadání: navrhl jsem web ve Figmě, postavil ho na WordPressu, sjednotil vizuál značky a nastavil SEO. Pak jsem rozjel kampaně v Google Ads s CTR 6,6 % a dál se starám o hosting, doménu i správu webu. Web je ve vyhledávání v první desítce a přinesl přes 300 nových konverzí.",
    did: [
      "Návrh ve Figmě a web na WordPressu",
      "Jednotný vizuál značky",
      "SEO a optimalizace pro vyhledávače",
      "Kampaně v Google Ads",
      "Hosting, doména a průběžná správa",
    ],
    highlight: { value: "300+", label: "nových konverzí" },
    stats: [
      { value: "300+", label: "nových konverzí" },
      { value: "6,6 %", label: "CTR v Google Ads" },
      { value: "Top 10", label: "ve vyhledávání" },
    ],
  },
  {
    slug: "jsemzvosku",
    name: "jsemzvosku.cz",
    url: "https://jsemzvosku.cz/",
    domain: "jsemzvosku.cz",
    desktop: voskDesktop,
    mobile: voskMobile,
    services: ["E-shop na míru", "Vlastní administrace", "Správa skladu", "SEO"],
    tagline: "Ručně dělané sójové svíčky",
    seoTitle: "jsemzvosku.cz: e-shop na míru s vlastní administrací",
    summary: "E-shop na míru bez krabicové platformy. Platby, doprava, faktury i sklad běží samy.",
    about:
      "Značka ručně dělaných sójových svíček potřebovala e-shop, který nebude svázaný šablonou. Postavil jsem ho od nuly na Next.js, Supabase a Cloudflare. Katalog s variantami velikostí a dárkovými sadami, skládání vlastního dárkového boxu, nákup bez registrace, platby kartou, Apple Pay i Google Pay, doprava přes Zásilkovnu nebo osobní odběr a automatické faktury. Sklad se odečítá tak, že se jeden kus nikdy neprodá dvakrát, a celý obchod hlídá přes 3 300 automatických testů.",
    did: [
      "E-shop na míru (Next.js, Supabase, Cloudflare)",
      "Platby přes Comgate, Apple Pay a Google Pay",
      "Doprava přes Zásilkovnu a osobní odběr",
      "Automatická fakturace přes Fakturoid",
      "Vlastní administrace a hlídání skladu",
      "Skládání dárkových boxů",
      "Transakční e-maily a design značky",
      "Optimalizace rychlosti a SEO",
    ],
    highlight: { value: "92", label: "PageSpeed na mobilu" },
    stats: [
      { value: "92", label: "PageSpeed na mobilu" },
      { value: "100", label: "SEO, přístupnost a osvědčené postupy v Lighthouse" },
      { value: "3 300+", label: "automatických testů" },
    ],
  },
  {
    slug: "kadernictvi-sik",
    name: "Kadeřnictví Šik",
    url: "https://kadernictvi-sik.cz/",
    domain: "kadernictvi-sik.cz",
    desktop: sikDesktop,
    mobile: sikMobile,
    services: ["Tvorba webu", "Místní SEO", "Firemní e-maily"],
    tagline: "Pánské kadeřnictví, Bystřice pod Hostýnem",
    seoTitle: "Kadeřnictví Šik: web a místní SEO pro pánské kadeřnictví",
    summary: "Web pro pánské kadeřnictví, díky kterému je salon v místním hledání v Top 5.",
    about:
      "Pánské kadeřnictví v centru Bystřice pod Hostýnem potřebovalo, aby ho lidé z okolí našli a snadno se objednali. Navrhl jsem web ve Figmě a postavil ho na WordPressu tak, aby telefon i e-mail na salon byly vždy po ruce. K tomu firemní e-maily a místní SEO. Salon je dnes v místním hledání v Top 5 a z Googlu má přes 430 prokliků ročně.",
    did: ["Návrh ve Figmě a web na WordPressu", "Místní SEO", "Firemní e-maily"],
    highlight: { value: "Top 5", label: "v místním hledání" },
    stats: [
      { value: "Top 5", label: "v místním hledání" },
      { value: "6,8 %", label: "průměrné CTR z Googlu" },
      { value: "430+", label: "prokliků z hledání ročně" },
    ],
  },
  {
    slug: "profimyti",
    name: "Profimytí",
    url: "https://profimyti.cz/",
    domain: "profimyti.cz",
    desktop: profiDesktop,
    mobile: profiMobile,
    services: ["Úprava webu", "Texty", "Místní SEO"],
    tagline: "Čištění fasád, střech a dlažeb",
    seoTitle: "Profimytí: web, texty a místní SEO pro čištění fasád",
    summary: "Z hotové šablony web, který firmu dostal do první desítky místního hledání.",
    about:
      "Profimytí z Bystřice pod Hostýnem čistí fasády, střechy a dlažby. Web stál na hotové šabloně, ze které jsem udělal nástroj pro získávání zakázek: napsal jsem nové texty, upravil šablonu na míru a nastavil místní SEO, hosting i firemní e-maily. Web je teď v místních výsledcích v první desítce a organická návštěvnost roste. Na SEO dál pracuji, aby byl web připravený na hlavní sezónu.",
    did: ["Úprava šablony na míru", "Nové texty webu", "Místní SEO", "Hosting a firemní e-maily", "Průběžná optimalizace"],
    highlight: { value: "Top 10", label: "v místních výsledcích" },
    stats: [
      { value: "Top 10", label: "v místních výsledcích" },
      { value: "↗", label: "rostoucí organická návštěvnost" },
    ],
  },
];

export const steps = [
  {
    n: "01",
    title: "Konzultace zdarma",
    text: "Krátký nezávazný hovor. Zjistím, co prodáváte, kdo jsou vaši zákazníci a co má nový web, e-shop nebo systém přinést.",
  },
  {
    n: "02",
    title: "Návrh a nabídka",
    text: "Navrhnu strukturu, obsah a design a pošlu konkrétní cenu. Než napíšu první řádek kódu, víte, co dostanete a kolik to stojí.",
  },
  {
    n: "03",
    title: "Vývoj a testování",
    text: "Postavím řešení, napíšu texty a nastavím SEO i měření. Všechno otestuji na mobilu i na počítači.",
  },
  {
    n: "04",
    title: "Spuštění a péče",
    text: "Spustíme, pošlu web do Googlu a dál se starám o hosting, zabezpečení i další vylepšení.",
  },
];

export const faq = [
  {
    q: "Pracujete jen ve Zlínském kraji?",
    a: "Ne. Sídlím v Bystřici pod Hostýnem a za firmami ze Zlína, Kroměříže, Holešova, Valašského Meziříčí, Vsetína, Přerova nebo Hranic rád přijedu osobně. Po celé ČR spolupracuji online, návrh i hotový web uvidíte v prohlížeči.",
  },
  {
    q: "Kolik stojí tvorba webu nebo e-shopu?",
    a: "Prezentační web stojí od 7 000 Kč, systém na míru od 40 000 Kč a e-shop na míru od 60 000 Kč. U e-shopů a systémů k tomu patří měsíční správa od 1 490 Kč. Ceny jsou konečné, nejsem plátce DPH. Přesná částka záleží na rozsahu a pošlu ji po krátké konzultaci zdarma, bez překvapení na konci.",
  },
  {
    q: "Jak dlouho tvorba webu trvá?",
    a: "Záleží na rozsahu a na tom, jak rychle se domluvíme na obsahu. Prezentační web je hotový dřív než e-shop nebo systém na míru. Konkrétní termín spuštění dostanete v nabídce.",
  },
  {
    q: "Na čem weby a e-shopy stavíte?",
    a: "Podle toho, co web potřebuje. Prezentační weby stavím v Astru: jsou rychlé, bezpečné a jejich hosting je proto v ceně natrvalo. E-shopy a weby se systémem (rezervace, evidence klientů, sklad) programuji v Next.js s databází Supabase a provozem na Cloudflare, stejně jako jsemzvosku.cz. Hotové e-shopové platformy nepoužívám.",
  },
  {
    q: "Proč e-shop na míru a ne hotová platforma?",
    a: "Hotová platforma je dobrý start. E-shop na míru dává smysl, když potřebujete vlastní procesy, napojení na platební bránu, dopravce a fakturaci nebo maximální rychlost. Na jsemzvosku.cz běží platby přes Comgate, doprava přes Zásilkovnu a faktury přes Fakturoid automaticky.",
  },
  {
    q: "Předěláte i můj stávající web?",
    a: "Ano. Profimytí jsem z hotové šablony předělal na web s novými texty a místním SEO, který je teď v první desítce místního hledání. Podíváme se, jestli se vyplatí stávající web vylepšit, nebo postavit nový.",
  },
  {
    q: "Musím mít připravené texty a fotky?",
    a: "Nemusíte. Texty napíšu tak, aby dávaly smysl lidem i Googlu. Fotky použijeme vaše, nebo vybereme vhodné.",
  },
  {
    q: "Postaráte se o doménu, hosting a e-maily?",
    a: "Ano. Nastavím doménu i firemní e-maily, abyste se o techniku nemuseli starat. Hosting prezentačního webu máte v ceně natrvalo, u e-shopů a systémů je součástí měsíční správy.",
  },
  {
    q: "Pomůžete s profilem firmy na Googlu?",
    a: "Ano. Založím nebo vyladím profil firmy na Googlu, aby vás lidé našli v Mapách a v místním hledání. Kadeřnictví Šik je díky místnímu SEO v Top 5.",
  },
  {
    q: "Kdo bude web upravovat?",
    a: "E-shopy a systémy mají vlastní administraci, ve které produkty, objednávky, sklad i rezervace spravujete sami. Prezentační weby administraci nemají, aby zůstaly rychlé a bezpečné. Změny textů, fotek nebo ceníku mi pošlete a já je udělám: se správou za 990 Kč měsíčně bez omezení, jinak jednorázově.",
  },
  {
    q: "Jak rychle uvidím výsledky z Googlu?",
    a: "SEO je běh na delší trať a výsledky obvykle přicházejí postupně v řádu měsíců. Proto ho stavím do webu od začátku a hned nastavím měření, takže vidíte každý posun.",
  },
];

/** /cenik: the price questions, two of their own plus the shared ones */
const faqByQ = (q: string) => faq.find((f) => f.q === q)!;
export const priceFaq = [
  faqByQ("Kolik stojí tvorba webu nebo e-shopu?"),
  {
    q: "Co když potřebuji něco mezi balíčky?",
    a: "Ceny jsou orientační a uvádím je „od“. Přesnou částku spočítám podle vašeho zadání po konzultaci zdarma a v nabídce uvidíte, co přesně za ni dostanete.",
  },
  {
    q: "Proč je u e-shopů a systémů správa povinná?",
    a: "E-shop nebo systém má databázi, platby a zákaznická data. Aby běžel bezpečně, potřebuje hosting, zálohy, bezpečnostní aktualizace a hlídání, že platby i doprava fungují. To všechno správa pokrývá, a navíc v ní máte neomezené úpravy.",
  },
  faqByQ("Postaráte se o doménu, hosting a e-maily?"),
  faqByQ("Kdo bude web upravovat?"),
  faqByQ("Proč e-shop na míru a ne hotová platforma?"),
];

/** every question by its text, for the service pages */
export const faqLookup = (q: string) => [...faq, ...priceFaq].find((f) => f.q === q)!;

/** the three beats after the camera flies through the hero window: one fact each, backed by a live project */
export const benefits = [
  {
    title: "Vysoký výkon.",
    stat: { value: "92", label: "PageSpeed na mobilu", source: "jsemzvosku.cz" },
    text: "Weby a e-shopy, které se načtou dřív, než zákazník ztratí trpělivost. A v Lighthouse plných 100 za SEO.",
    video: "hero-city",
  },
  {
    title: "Vidět na Googlu.",
    stat: { value: "Top 5", label: "v místním hledání", source: "Kadeřnictví Šik" },
    text: "SEO stavím do webu od první řádky, ne až po spuštění. Výsledek: přes 430 prokliků z Googlu ročně.",
    video: "cta-city",
  },
  {
    title: "Noví zákazníci.",
    stat: { value: "300+", label: "nových konverzí", source: "3DTiskDesign" },
    text: "Každá stránka vede k telefonu, formuláři nebo košíku. Web, který prodává, ne jen existuje.",
    video: "ads-traffic",
  },
];
