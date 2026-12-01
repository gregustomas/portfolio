/**
 * Towns with their own landing page (/tvorba-webu/<slug>).
 *
 * Each page must stand on its own: what local businesses there actually need, how we meet,
 * and FAQ that only makes sense for that town. If the text still reads fine after swapping
 * the town name, it is a doorway page and Google treats it as one. Keep it that way when adding towns.
 * Drive times are rounded, from Bystřice pod Hostýnem.
 */
export type Place = {
  slug: string;
  /** nominative, as people type it into Google */
  name: string;
  /** "ve Zlíně", used in the h1 */
  loc: string;
  region: "Zlínský kraj" | "Olomoucký kraj";
  wiki: string;
  /** <title> without the brand */
  title: string;
  description: string;
  /** one line for the hub card */
  short: string;
  drive: string;
  lead: string;
  meet: string;
  local: { title: string; text: string }[];
  /** project slugs (src/data/site.ts) that fit this town best */
  refs: string[];
  faq: { q: string; a: string }[];
  near: string[];
};

const wiki = (title: string) => `https://cs.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}`;

export const BASE = "Bystřice pod Hostýnem";
/** the seat, Mrlínek 23, is the village right next to Bystřice */
export const SEAT = "Mrlínek u Bystřice pod Hostýnem";

export const places: Place[] = [
  {
    slug: "bystrice-pod-hostynem",
    name: "Bystřice pod Hostýnem",
    loc: "v Bystřici pod Hostýnem",
    region: "Zlínský kraj",
    wiki: wiki("Bystřice pod Hostýnem"),
    title: "Tvorba webů a e-shopů Bystřice pod Hostýnem",
    description:
      "Tvorba webů, e-shopů a systémů přímo z Bystřice pod Hostýnem. Kadeřnictví Šik, Profimytí i 3DTiskDesign už díky webu získávají zákazníky z Googlu.",
    short: "Domovské město. Tři reference přímo tady.",
    drive: "Sídlím hned vedle, v Mrlínku",
    lead: "Bystřice je moje domovské město. Weby tu dělám pro firmy, které znám z ulice, a tři z nich dnes díky webu získávají zákazníky z Googlu.",
    meet: "Sejdeme se osobně, klidně ještě tento týden. V kavárně na náměstí, u vás ve firmě nebo v provozovně. Ukážu vám, jak si vedou weby, které jsem tu postavil, včetně čísel z Googlu.",
    local: [
      {
        title: "Lidé hledají „v Bystřici“",
        text: "V malém městě nikdo nehledá jen „kadeřnictví“, ale „kadeřnictví Bystřice pod Hostýnem“. Kdo má vyladěný profil na Googlu a web, který o městě mluví, je nahoře. Kadeřnictví Šik je díky tomu v místním hledání v Top 5.",
      },
      {
        title: "Zákazníci i z okolních obcí",
        text: "Do Bystřice se jezdí z Chvalčova, Rusavy, Loukova, Bílavska nebo Hlinska pod Hostýnem. Web má mluvit i k nim, aby vás našli, i když ve městě nebydlí.",
      },
      {
        title: "Z malého města do celé republiky",
        text: "3DTiskDesign sídlí v Bystřici a posílá zakázky po celé republice. Web s kampaněmi v Google Ads mu přinesl přes 300 konverzí. Kde sídlíte, neomezuje, komu můžete prodávat.",
      },
    ],
    refs: ["kadernictvi-sik", "profimyti", "3dtiskdesign"],
    faq: [
      {
        q: "Jste opravdu z Bystřice pod Hostýnem?",
        a: "Ano. Sídlím v Mrlínku hned vedle Bystřice a pracuji tu pro místní firmy: Kadeřnictví Šik, Profimytí i 3DTiskDesign. Na schůzku za vámi přijdu osobně.",
      },
      {
        q: "Vyplatí se malé firmě vlastní web, když má profil na Googlu?",
        a: "Profil na Googlu přivede lidi, kteří vás hledají v Mapách. Web jim dá důvod zavolat: ceník, fotky, reference a jasný kontakt. Nejlépe funguje obojí dohromady, profil odkazuje na web a web posiluje profil.",
      },
      {
        q: "Děláte weby i pro firmy z okolních obcí?",
        a: "Ano, pro Chvalčov, Rusavu, Loukov, Hlinsko pod Hostýnem i další obce kolem. Na schůzku je to pro mě kousek.",
      },
    ],
    near: ["holesov", "kromeriz", "zlin", "prerov", "hranice"],
  },
  {
    slug: "holesov",
    name: "Holešov",
    loc: "v Holešově",
    region: "Zlínský kraj",
    wiki: wiki("Holešov"),
    title: "Tvorba webů a e-shopů Holešov",
    description:
      "Tvorba webů, e-shopů a systémů pro firmy z Holešova a okolí. Sídlím čtvrt hodiny odsud v Bystřici pod Hostýnem. Osobní schůzka i místní SEO.",
    short: "Čtvrt hodiny cesty. Průmyslová zóna i místní služby.",
    drive: "Zhruba čtvrt hodiny autem",
    lead: "Z Bystřice pod Hostýnem to mám do Holešova čtvrt hodiny. Postavím vám web, e-shop nebo systém a postarám se, aby vás lidé z Holešova a okolí našli na Googlu.",
    meet: "Na první schůzku přijedu za vámi do Holešova. Nejradši k vám do firmy nebo do dílny, kde rovnou uvidím, jak pracujete a co by měl web ukázat.",
    local: [
      {
        title: "Firmy z průmyslové zóny",
        text: "Ve strategické průmyslové zóně Holešov a kolem ní působí výrobní firmy a jejich dodavatelé. Jejich web musí hlavně ukázat, co umí, a přivést poptávky i nové lidi do týmu.",
      },
      {
        title: "Řemeslníci a služby",
        text: "Truhláře, instalatéry, autoservisy nebo kosmetiku hledají lidé na mobilu stylem „instalatér Holešov“. Rozhoduje profil na Googlu, recenze a web, ze kterého se dá jedním ťuknutím zavolat.",
      },
      {
        title: "Celé okolí, ne jen město",
        text: "Hulín, Fryšták, Přílepy nebo Rymice. Web napíšu tak, aby vás našli i lidé z obcí kolem Holešova, kteří k vám mají stejně blízko jako ti z centra.",
      },
    ],
    refs: ["profimyti", "3dtiskdesign"],
    faq: [
      {
        q: "Přijedete na schůzku do Holešova?",
        a: "Ano. Z Bystřice pod Hostýnem je to čtvrt hodiny, takže se rád potkám osobně u vás.",
      },
      {
        q: "Potřebuje výrobní firma web, když má zakázky z doporučení?",
        a: "Noví odběratelé i uchazeči o práci si vás dnes nejdřív vyhledají. Web, který ukáže výrobu, technologie a reference, pomůže u poptávek i u náboru. A dá se změřit, kolik poptávek přinesl.",
      },
      {
        q: "Jak se dostanu nahoru, když někdo hledá službu v Holešově?",
        a: "Základ je profil firmy na Googlu a na Firmy.cz, samostatná stránka pro každou službu a recenze od spokojených zákazníků. Všechno nastavím a ukážu vám, jak recenze pravidelně sbírat.",
      },
    ],
    near: ["bystrice-pod-hostynem", "kromeriz", "zlin", "prerov"],
  },
  {
    slug: "kromeriz",
    name: "Kroměříž",
    loc: "v Kroměříži",
    region: "Zlínský kraj",
    wiki: wiki("Kroměříž"),
    title: "Tvorba webů a e-shopů Kroměříž",
    description:
      "Tvorba webů, e-shopů a rezervačních systémů pro firmy z Kroměříže. Ubytování, restaurace, služby i obchody. Web, který najdou místní i turisté.",
    short: "Ubytování, restaurace a rezervace pro hosty i místní.",
    drive: "Zhruba půl hodiny autem",
    lead: "Weby, e-shopy a rezervační systémy pro firmy z Kroměříže a okolí. Sídlím v Bystřici pod Hostýnem, na schůzku do Kroměříže to mám zhruba půl hodiny.",
    meet: "Sejdeme se u vás v Kroměříži, nebo online, jak vám to vyhovuje víc. Další kroky už většinou zvládneme na dálku a návrh webu si proklikáte v prohlížeči.",
    local: [
      {
        title: "Hosté hledají na mobilu",
        text: "Za zahradami a zámkem zapsanými na seznamu UNESCO jezdí do Kroměříže turisté. Ubytování, restauraci nebo kavárnu hledají na telefonu, často až na místě. Web se musí načíst hned a hned ukázat, kde jste a jestli máte volno.",
      },
      {
        title: "Rezervace bez telefonování",
        text: "Pokoje, stoly, prohlídky nebo termíny u kadeřníka. Rezervační systém na míru zapíše objednávku sám, pošle potvrzení a vy ráno jen otevřete přehled na daný den.",
      },
      {
        title: "Místní zákazníci",
        text: "Kromě turistů žije v Kroměříži, Hulíně, Chropyni nebo Kvasicích spousta lidí, kteří hledají řemeslníka nebo službu blízko domova. Pro ně nastavím místní SEO a profil firmy na Googlu.",
      },
    ],
    refs: ["kadernictvi-sik", "jsemzvosku"],
    faq: [
      {
        q: "Umíte rezervační systém pro penzion nebo restauraci?",
        a: "Ano. Rezervace postavím na míru podle toho, jak pracujete: pokoje, stoly, termíny nebo skupinové prohlídky. Napojím potvrzovací e-maily a přehled, který zvládnete i z mobilu.",
      },
      {
        q: "Má web pro Kroměříž mít i anglickou verzi?",
        a: "Pokud k vám jezdí zahraniční hosté, vyplatí se. Často stačí jen klíčové stránky: služby, ceník, kontakt a rezervace. Domluvíme se podle toho, kdo jsou vaši zákazníci.",
      },
      {
        q: "Přijedete do Kroměříže osobně?",
        a: "Ano, z Bystřice pod Hostýnem je to zhruba půl hodiny. První schůzku rád udělám u vás.",
      },
    ],
    near: ["holesov", "zlin", "bystrice-pod-hostynem", "prerov"],
  },
  {
    slug: "zlin",
    name: "Zlín",
    loc: "ve Zlíně",
    region: "Zlínský kraj",
    wiki: wiki("Zlín"),
    title: "Tvorba webů a e-shopů Zlín",
    description:
      "Tvorba webů, e-shopů a systémů na míru pro firmy ze Zlína. Bez agentury a prostředníků: design, texty, SEO i vývoj od jednoho člověka. Reálné výsledky.",
    short: "Krajské město a nejtěžší boj o první místa na Googlu.",
    drive: "Zhruba 35 minut autem",
    lead: "Web, e-shop nebo systém na míru pro firmy ze Zlína. Mluvíte přímo s tím, kdo ho navrhne, napíše, naprogramuje a dostane na Google. Sídlím v Bystřici pod Hostýnem, do Zlína to mám zhruba 35 minut.",
    meet: "Na první schůzku přijedu do Zlína. Další konzultace pak většinou zvládneme online, ať nikdo z nás neztrácí čas cestou.",
    local: [
      {
        title: "Ve Zlíně je o Google boj",
        text: "V krajském městě se o první místa přetahuje víc firem z jednoho oboru. Obecný web nestačí. Každá služba potřebuje vlastní stránku, web se musí načíst okamžitě a profil firmy na Googlu potřebuje recenze.",
      },
      {
        title: "Bez agentury",
        text: "Ve Zlíně najdete agentury s obchodníkem, grafikem i programátorem. U mě jste s jedním člověkem od prvního hovoru po spuštění. Zadání se cestou neztratí a neplatíte režii celé agentury.",
      },
      {
        title: "E-shopy a systémy na míru",
        text: "Ze Zlína se dá prodávat po celé republice. Když vám hotová platforma nestačí, postavím e-shop nebo interní systém na míru, jako jsem postavil jsemzvosku.cz: platby, doprava, faktury i sklad běží samy.",
      },
    ],
    refs: ["jsemzvosku", "3dtiskdesign"],
    faq: [
      {
        q: "Proč freelancer a ne agentura ze Zlína?",
        a: "Agentura dává smysl pro velké týmy a rozsáhlé kampaně. U webu, e-shopu nebo systému pro malou a střední firmu je výhoda, že mluvíte přímo s tím, kdo ho dělá. Rychlejší domluva, žádné předávání zadání a jasná zodpovědnost.",
      },
      {
        q: "Jak dlouho trvá dostat se ve Zlíně na první stranu Googlu?",
        a: "U konkurenčních oborů jde obvykle o měsíce, ne týdny. Hodně pomůže rychlý web, stránka pro každou službu a pravidelné recenze na Googlu. Od začátku nastavím měření, takže vidíte každý posun.",
      },
      {
        q: "Pracujete i pro firmy z Otrokovic a okolí Zlína?",
        a: "Ano. Otrokovice, Fryšták, Vizovice nebo Slušovice jsou pro mě stejně dostupné jako Zlín.",
      },
    ],
    near: ["holesov", "kromeriz", "vsetin", "bystrice-pod-hostynem"],
  },
  {
    slug: "hranice",
    name: "Hranice",
    loc: "v Hranicích na Moravě",
    region: "Olomoucký kraj",
    wiki: wiki("Hranice (okres Přerov)"),
    title: "Tvorba webů a e-shopů Hranice na Moravě",
    description:
      "Tvorba webů, e-shopů a systémů pro firmy z Hranic na Moravě a okolí. Sídlím kousek od vás v Bystřici pod Hostýnem. Web, který najdou místní i návštěvníci.",
    short: "Hranice na Moravě: propast, lázně a křižovatka dálnic.",
    drive: "Zhruba půl hodiny autem",
    lead: "Weby, e-shopy a systémy pro firmy z Hranic na Moravě, Teplic nad Bečvou a okolí. Sídlím v Bystřici pod Hostýnem, do Hranic to mám zhruba půl hodiny.",
    meet: "Hranice patří do Olomouckého kraje, ale z Bystřice pod Hostýnem jsou kousek. Sejdeme se u vás, nebo online, jak vám to vyhovuje.",
    local: [
      {
        title: "Hranice, ale které?",
        text: "Hranice jsou v Česku víc než jedny. Proto do textů, nadpisů i profilu na Googlu patří „Hranice na Moravě“ nebo okres Přerov, aby Google i lidé z jiných koutů republiky přesně věděli, kde vás hledat.",
      },
      {
        title: "Propast, jeskyně a lázně",
        text: "Hranická propast, Zbrašovské aragonitové jeskyně a lázně Teplice nad Bečvou přivádějí do okolí návštěvníky. Penzion, restaurace nebo půjčovna kol z toho vytěží nejvíc s webem, který se rychle načte na mobilu a nabídne rezervaci.",
      },
      {
        title: "Na křižovatce dálnic",
        text: "U Hranic se potkává D1 s D48, takže k vám míří zákazníci z Přerova, Nového Jičína i z Valašska. Web s mapou, otevírací dobou a kontaktem na jednom místě je dovede přímo k vám.",
      },
    ],
    refs: ["profimyti", "kadernictvi-sik"],
    faq: [
      {
        q: "Pracujete i pro firmy z Olomouckého kraje?",
        a: "Ano. Hranice, Přerov, Lipník nad Bečvou i Olomouc. Sídlím v Bystřici pod Hostýnem kousek od hranice krajů a po celé ČR spolupracuji i online.",
      },
      {
        q: "Jak dát Googlu najevo, že jde o Hranice na Moravě?",
        a: "Do titulků, textů a profilu na Googlu patří „Hranice na Moravě“, do strukturovaných dat přesná adresa a okres. Google pak ví, komu vás má ukázat.",
      },
      {
        q: "Uděláte web pro penzion nebo atrakci v okolí propasti?",
        a: "Ano. Rychlý web s fotkami, cenami a rezervací, propojený s profilem na Googlu a v Mapách. Kdo vás hledá cestou na mobilu, najde vás hned.",
      },
    ],
    near: ["prerov", "valasske-mezirici", "bystrice-pod-hostynem", "vsetin"],
  },
  {
    slug: "valasske-mezirici",
    name: "Valašské Meziříčí",
    loc: "ve Valašském Meziříčí",
    region: "Zlínský kraj",
    wiki: wiki("Valašské Meziříčí"),
    title: "Tvorba webů a e-shopů Valašské Meziříčí",
    description:
      "Tvorba webů, e-shopů a systémů pro firmy z Valašského Meziříčí, Rožnova a okolí. Design, texty, SEO i hosting od jednoho člověka z Bystřice pod Hostýnem.",
    short: "Výroba, řemeslo a Beskydy za humny.",
    drive: "Zhruba 40 minut autem",
    lead: "Weby, e-shopy a systémy pro firmy z Valmezu, Rožnova pod Radhoštěm a okolí. Sídlím v Bystřici pod Hostýnem, na schůzku to mám zhruba 40 minut.",
    meet: "Na první schůzku za vámi přijedu, další kroky pak zvládneme online. Návrh webu vám pošlu k proklikání, ať ho vidíte dřív, než se začne programovat.",
    local: [
      {
        title: "Výroba a technické firmy",
        text: "Valmez má silnou průmyslovou tradici a spoustu výrobních a technických firem. Jejich web musí srozumitelně vysvětlit, co vyrábějí, ukázat reference a vést k poptávce. Technické věci přepíšu do textu, kterému rozumí i nákupčí.",
      },
      {
        title: "Řemeslo, které se prodává online",
        text: "Na Valašsku se pořád dělá spousta věcí rukama. Kdo prodává vlastní výrobky, může z regionu prodávat po celé republice. E-shop na míru, jako má jsemzvosku.cz, zvládne platby, dopravu přes Zásilkovnu i faktury sám.",
      },
      {
        title: "Beskydy za humny",
        text: "Rožnov pod Radhoštěm a Beskydy přitahují turisty po celý rok. Penziony, chalupy a restaurace získají víc hostů s rychlým webem na mobil a rezervacemi bez telefonování.",
      },
    ],
    refs: ["jsemzvosku", "3dtiskdesign"],
    faq: [
      {
        q: "Přijedete do Valašského Meziříčí osobně?",
        a: "Ano, první schůzku rád udělám u vás. Z Bystřice pod Hostýnem to mám zhruba 40 minut. Další konzultace obvykle stačí online.",
      },
      {
        q: "Umíte web pro výrobní firmu, který přinese poptávky?",
        a: "Ano. Postavím ho kolem toho, co odběratel hledá: co vyrábíte, z jakých materiálů, v jakých objemech a pro koho. Ke každé službě vlastní stránka a jasný formulář pro poptávku.",
      },
      {
        q: "Děláte weby i pro Rožnov pod Radhoštěm a Zubří?",
        a: "Ano. Rožnov, Zubří, Kelč i okolní obce, stejně jako zbytek Valašska.",
      },
    ],
    near: ["vsetin", "hranice", "bystrice-pod-hostynem", "zlin"],
  },
  {
    slug: "prerov",
    name: "Přerov",
    loc: "v Přerově",
    region: "Olomoucký kraj",
    wiki: wiki("Přerov"),
    title: "Tvorba webů a e-shopů Přerov",
    description:
      "Tvorba webů, e-shopů a systémů pro firmy z Přerova a okolí. Mluvíte přímo s tím, kdo web navrhne, napíše i naprogramuje. Sídlím půl hodiny od Přerova.",
    short: "Průmyslové firmy a spádová oblast Hané.",
    drive: "Zhruba půl hodiny autem",
    lead: "Weby, e-shopy a systémy pro firmy z Přerova a okolí. Sídlím v Bystřici pod Hostýnem, do Přerova to mám zhruba půl hodiny.",
    meet: "Sejdeme se u vás v Přerově nebo online. Ukážu vám reálné weby a statistiky z Googlu a probereme, co by fungovalo pro vás.",
    local: [
      {
        title: "Průmysl a dodavatelé",
        text: "Přerov má dlouhou průmyslovou tradici, od optiky po strojírenství. Dodavatelé potřebují web, který vzbudí důvěru u nákupčích: jasné technologie, certifikace, reference a kontakt na konkrétního člověka.",
      },
      {
        title: "Spádová oblast",
        text: "Do Přerova se jezdí za službami z Lipníku nad Bečvou, Kojetína, Tovačova i z vesnic na Hané. Web napíšu tak, aby vás našli i lidé z okolí, a profil firmy na Googlu nastavím na celou oblast, kam jezdíte.",
      },
      {
        title: "Poptávky hned, SEO dlouhodobě",
        text: "Když potřebujete poptávky hned, rozjedu kampaně v Google Ads, zatímco SEO teprve roste. Pro 3DTiskDesign mají kampaně CTR 6,6 %. Jakmile web nabere pozice, můžete výdaje na reklamu stáhnout.",
      },
    ],
    refs: ["3dtiskdesign", "profimyti"],
    faq: [
      {
        q: "Pracujete pro Přerov, když je v jiném kraji?",
        a: "Ano. Z Bystřice pod Hostýnem to mám do Přerova zhruba půl hodiny, blíž než do mnoha míst ve Zlínském kraji. Kraj nehraje roli a po celé ČR pracuji i online.",
      },
      {
        q: "Vyplatí se dodavateli pro průmysl web na míru?",
        a: "Pokud vás nákupčí hledají podle technologie nebo materiálu, ano. Web postavím kolem toho, co hledají, aby vás našli dřív než konkurenci.",
      },
      {
        q: "Postaráte se i o Google Ads?",
        a: "Ano. Pro 3DTiskDesign jsem kampaně v Google Ads nastavil s CTR 6,6 %. Dávají smysl hlavně tam, kde chcete poptávky hned a SEO teprve roste.",
      },
    ],
    near: ["hranice", "kromeriz", "bystrice-pod-hostynem", "holesov"],
  },
  {
    slug: "vsetin",
    name: "Vsetín",
    loc: "ve Vsetíně",
    region: "Zlínský kraj",
    wiki: wiki("Vsetín"),
    title: "Tvorba webů a e-shopů Vsetín",
    description:
      "Tvorba webů, e-shopů a rezervačních systémů pro firmy ze Vsetína a Valašska. Design, texty, SEO i hosting od jednoho člověka. Osobně i online.",
    short: "Penziony v Beskydech a místní služby.",
    drive: "Zhruba 45 minut autem",
    lead: "Weby, e-shopy a systémy pro firmy ze Vsetína a Valašska. Sídlím v Bystřici pod Hostýnem, do Vsetína to mám zhruba 45 minut.",
    meet: "První schůzku uděláme u vás ve Vsetíně, nebo přes video, jak vám to vyhovuje.",
    local: [
      {
        title: "Ubytování bez provizí",
        text: "Na Vsetínsko se jezdí na hory, na kolo i na běžky. Ubytování dnes nejvíc stojí provize z rezervačních portálů. Vlastní web s rezervacemi vám vrátí část hostů napřímo, bez prostředníka.",
      },
      {
        title: "Služby pro celé údolí",
        text: "Lidé z Jablůnky, Ratiboře, Hovězí nebo Lidečka hledají řemeslníka či službu nejdřív v Mapách. Profil firmy na Googlu s recenzemi a web s jasným kontaktem rozhodnou, komu zavolají.",
      },
      {
        title: "Spolupráce na dálku",
        text: "Většinu práce zvládneme online: krátké hovory, návrh, který si proklikáte v prohlížeči, a texty ke schválení. Na začátek nebo na předání hotového webu rád přijedu.",
      },
    ],
    refs: ["kadernictvi-sik", "jsemzvosku"],
    faq: [
      {
        q: "Umíte rezervační systém pro penzion nebo chalupu?",
        a: "Ano. Kalendář obsazenosti, poptávka termínu, potvrzení e-mailem a přehled rezervací na jednom místě. Hosté rezervují napřímo, bez provize portálu.",
      },
      {
        q: "Jak funguje spolupráce na dálku?",
        a: "Krátký videohovor, pak návrh, který si proklikáte v prohlížeči, a texty ke schválení. Všechno vidíte dřív, než web spustíme. Na začátek nebo na předání rád přijedu osobně.",
      },
      {
        q: "Děláte i pro firmy z Karolinky nebo Valašské Polanky?",
        a: "Ano, z celého Valašska i odjinud z republiky.",
      },
    ],
    near: ["valasske-mezirici", "zlin", "hranice", "bystrice-pod-hostynem"],
  },
];

/** towns served without their own page (hub page, plain text) */
export const morePlaces = [
  "Otrokovice",
  "Rožnov pod Radhoštěm",
  "Uherské Hradiště",
  "Hulín",
  "Fryšták",
  "Chropyně",
  "Kojetín",
  "Lipník nad Bečvou",
  "Vizovice",
  "Olomouc",
];

export const placeBySlug = (slug: string) => places.find((p) => p.slug === slug)!;
