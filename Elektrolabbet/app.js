// --- DATA FÖR ELEKTRIKERNS LATHUND ---
const glossaryData = [
    { cat: "grund", term: "U – Spänning", sub: "Enhet: Volt (V)", desc: "Elektrisk potentialskillnad. I Sverige är fasspänningen 230 V (fas–nolla) och huvudspänningen 400 V (fas–fas)." },
    { cat: "grund", term: "I – Ström", sub: "Enhet: Ampere (A)", desc: "Mängden elektrisk laddning som passerar per sekund. Styr hur grov kabel som krävs och vilken säkring som ska väljas." },
    { cat: "grund", term: "R – Resistans", sub: "Enhet: Ohm (Ω)", desc: "Elektriskt motstånd i en ledare eller belastning. Beräknas med Ohms lag: R = U / I." },
    { cat: "grund", term: "P – Aktiv effekt", sub: "Enhet: Watt (W)", desc: "Den nyttiga effekt som omvandlas till värme, ljus eller rörelse. Enfas: P = U · I · cos φ. Trefas: P = √3 · U · I · cos φ." },
    { cat: "grund", term: "AC / DC", sub: "Växel- & Likström", desc: "AC (Alternating Current) växlar riktning 50 gånger/sekund (50 Hz) i elnätet. DC (Direct Current) har konstant polaritet (+ och -), t.ex. batterier och 24 V styrspänning." },
    { cat: "grund", term: "cos φ (Effektfaktor)", sub: "Värde: 0 – 1", desc: "Förhållandet mellan aktiv effekt (W) och skenbar effekt (VA). Rent resistiva laster (element) har cos φ = 1; elmotorer har ofta ca 0,80–0,85." },
    { cat: "farg", term: "Skyddsledare (PE)", sub: "Färg: Gul/Grön", desc: "Får ALDRIG användas som strömförande ledare eller kopplas över strömbrytare. Skyddar mot elchock vid isolationsfel." },
    { cat: "farg", term: "Neutralledare (N)", sub: "Färg: Blå", desc: "Återledare i enfas- och trefassystem. Får endast användas som fasledare i speciella undantagsfall (t.ex. mellantråd utan nolla i gruppen)." },
    { cat: "farg", term: "Fasledare (L1, L2, L3)", sub: "Färg: Brun, Svart, Grå", desc: "Spänningsförande ledare. Standardföljd i trefaskablar: L1 = Brun, L2 = Svart, L3 = Grå." },
    { cat: "farg", term: "PEN-ledare", sub: "TN-C system", desc: "Kombinerad skydds- och neutralledare (Gul/grön med blå märkning i ändarna). Minsta tillåtna area är 10 mm² Cu." },
    { cat: "farg", term: "TN-C / TN-S / TN-C-S", sub: "Jordningssystem", desc: "TN-C: Gemensam PEN. TN-S: Separata PE och N (5-ledarsystem). TN-C-S: PEN delas upp till PE och N i huvudcentralen (standard i Sverige)." },
    { cat: "komponent", term: "Jordfelsbrytare (JFB)", sub: "Personskydd: ≤ 30 mA", desc: "Mäter strömbalansen mellan fas och nolla. Bryter kretsen på < 40 ms vid felström på 30 mA eller högre. Skyddar mot elchock och elbrand." },
    { cat: "komponent", term: "Dvärgbrytare (MCB)", sub: "Karakteristik B / C / D", desc: "Skyddar kabeln mot överlast (termiskt) och kortslutning (magnetiskt). B-karakteristik för bostäder/resistiv last; C för induktiv last/motorer." },
    { cat: "komponent", term: "Motorskydd", sub: "Termiskt + Magnetiskt", desc: "Ställs in exakt efter motorns märkström på typskylten. Skyddar motorlindningarna mot överhettning och fasbortfall." },
    { cat: "komponent", term: "Kontaktor", sub: "A1/A2 + Huvud/Hjälp", desc: "Elektromagnetiskt styrd strömställare. Spolen (A1–A2) drar huvudkontakterna (1–2, 3–4, 5–6) samt hjälpkontakter (NO/NC)." },
    { cat: "automation", term: "NO & NC", sub: "Kontakttyper", desc: "NO (Normally Open, slutsiffra 3–4): Sluter vid påverkan (t.ex. Startknapp). NC (Normally Closed, slutsiffra 1–2): Bryter vid påverkan (t.ex. Stopp/Nödstopp)." },
    { cat: "automation", term: "PLC", sub: "Programmerbart styrsystem", desc: "Industridator som läser av ingångar (DI/AI), kör programlogik i cykler och styr utgångar (DO/AO)." },
    { cat: "automation", term: "PNP-givare", sub: "Standard i Europa", desc: "Positivt switchande givare (3-tråds: Brun = +24V, Blå = 0V, Svart = Signal +24V ut vid detektering)." },
    { cat: "lag", term: "5 Säkra Steg", sub: "SS-EN 50110-1", desc: "1. Frånskilj. 2. Lås/spärra mot tillkoppling. 3. Kontrollera spänningslöshet. 4. Skyddsjorda/kortslut (vid behov). 5. Skärma av spänningsförande delar." },
    { cat: "lag", term: "Isolationsresistans (Riso)", sub: "Gränsvärde: ≥ 1,0 MΩ", desc: "Mäts spänningslöst med 500 V DC (för 230/400 V anläggning). Minsta godkända värde enligt SS 436 40 00 är 1,0 MΩ." },
    { cat: "lag", term: "Kontinuitet i PE", sub: "Gränsvärde: < 1 Ω", desc: "Mäts spänningslöst med ca 200 mA testström mellan huvudjordskena och utsatta delar för att säkerställa obruten skyddsjord." },
    { cat: "lag", term: "Förimpedans (Zs)", sub: "Utlösningsvillkoret", desc: "Mäts spänningssatt i bortre änden av gruppen. Måste vara tillräckligt låg så att säkringen löser ut inom 0,4 s (230 V slutkrets)." },
    { cat: "lag", term: "IP-klassning", sub: "Kapslingsklass (IP XY)", desc: "X = skydd mot fasta föremål/damm (0–6). Y = skydd mot vatten (0–9). Exempel: IP20 (inomhus), IP44 (striltätt/våtrum), IP65 (dammtätt/spolsäkert)." }
];

// --- DATA FÖR MATERIEL- & VERKTYGSGUIDE ---
const gearData = [
    {
        cat: "kabel",
        tag: "Kabel • Rörförläggning",
        title: "FQ / FK (Enkelledare)",
        desc: "Enkelledare med PVC-isolering (FK) eller halogenfri isolering (FQ). Saknar ytterhölje och får ENDAST dras i infällda rör, slang eller sluten kabelkanal.",
        tip: "💡 Fält-tips: FQ är halogenfri (mindre rök vid brand) och glider ofta lättare i VP-rör än gammal FK.",
        quizOpt: "FQ / FK (Enkelledare för rörförläggning)",
        svg: `<svg viewBox="0 0 260 120">
            <rect x="20" y="35" width="150" height="50" rx="6" fill="#92400e" stroke="#f59e0b" stroke-width="2"/>
            <rect x="170" y="48" width="65" height="24" rx="3" fill="#d97706"/>
            <line x1="175" y1="54" x2="230" y2="54" stroke="#fef3c7" stroke-width="1.5"/>
            <line x1="175" y1="66" x2="230" y2="66" stroke="#fef3c7" stroke-width="1.5"/>
            <text x="95" y="64" fill="#fff" font-size="12" font-weight="bold" text-anchor="middle">Isolering (PVC/HFFR)</text>
            <text x="202" y="90" fill="#fbbf24" font-size="11" text-anchor="middle">Kopparledare</text>
        </svg>`
    },
    {
        cat: "kabel",
        tag: "Kabel • Fast förläggning",
        title: "EKLK / EXLQ (Skärmad & Biledare)",
        desc: "Installationskabel för fast förläggning inomhus och utomhus (ej direkt i mark). Har blank biledare och aluminiumskärm som ger mekaniskt skydd och EMC-skärmning.",
        tip: "💡 Fält-tips: Biledaren (blank koppartråd) ska alltid anslutas till skyddsjord (PE) i båda ändar!",
        quizOpt: "EKLK / EXLQ (Skärmad kabel med biledare)",
        svg: `<svg viewBox="0 0 260 120">
            <rect x="15" y="25" width="110" height="70" rx="8" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>
            <rect x="125" y="32" width="40" height="56" fill="#94a3b8"/>
            <line x1="165" y1="42" x2="235" y2="42" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
            <line x1="165" y1="56" x2="235" y2="56" stroke="#3b82f6" stroke-width="8" stroke-linecap="round"/>
            <line x1="165" y1="70" x2="235" y2="70" stroke="#22c55e" stroke-width="8" stroke-linecap="round"/>
            <line x1="165" y1="82" x2="230" y2="82" stroke="#f59e0b" stroke-width="3" stroke-dasharray="4,2"/>
            <text x="70" y="64" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">Yttermantel</text>
            <text x="145" y="105" fill="#cbd5e1" font-size="10" text-anchor="middle">Al-skärm</text>
            <text x="205" y="105" fill="#fbbf24" font-size="10" text-anchor="middle">Biledare</text>
        </svg>`
    },
    {
        cat: "kabel",
        tag: "Kabel • Mark & Industri",
        title: "N1XV (Markkabel 1 kV)",
        desc: "PEX-isolerad kraftkabel med svart UV-beständig mantel. Godkänd för förläggning direkt i mark (med gult markeringsnät ovanför), utomhus på stege och i rör.",
        tip: "💡 Fält-tips: PEX-isoleringen tål 90 °C ledartemperatur (jämfört med 70 °C för PVC), men kräver ofta skalkniv för manteln.",
        quizOpt: "N1XV (Svart PEX-isolerad markkabel)",
        svg: `<svg viewBox="0 0 260 120">
            <circle cx="85" cy="60" r="44" fill="#090d16" stroke="#475569" stroke-width="3"/>
            <circle cx="85" cy="60" r="35" fill="#334155"/>
            <circle cx="72" cy="48" r="10" fill="#92400e" stroke="#fbbf24" stroke-width="2"/>
            <circle cx="98" cy="48" r="10" fill="#1e293b" stroke="#fbbf24" stroke-width="2"/>
            <circle cx="72" cy="72" r="10" fill="#3b82f6" stroke="#fbbf24" stroke-width="2"/>
            <circle cx="98" cy="72" r="10" fill="#22c55e" stroke="#facc15" stroke-width="2"/>
            <text x="195" y="45" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">Tvärsnitt N1XV</text>
            <text x="195" y="65" fill="#94a3b8" font-size="11" text-anchor="middle">Svart UV-mantel</text>
            <text x="195" y="83" fill="#38bdf8" font-size="11" text-anchor="middle">PEX-isolerade parter</text>
        </svg>`
    },
    {
        cat: "kabel",
        tag: "Kabel • Anslutning",
        title: "RKK / RDOE (Mångtrådig anslutningskabel)",
        desc: "Mjuk mångtrådig gummi- eller PVC-kabel avsedd för anslutning av flyttbara apparater, maskiner eller pendelarmaturer – inte för fast klamrad vägginstallation.",
        tip: "💡 Fält-tips: Använd ändhylsor (ferrules) om mångtrådig ledare ska skruvas fast i plint, eller använd Wago 221.",
        quizOpt: "RKK / RDOE (Mångtrådig anslutningskabel)",
        svg: `<svg viewBox="0 0 260 120">
            <path d="M 20 80 Q 80 20 140 65 T 235 45" fill="none" stroke="#1e293b" stroke-width="18" stroke-linecap="round"/>
            <path d="M 20 80 Q 80 20 140 65 T 235 45" fill="none" stroke="#64748b" stroke-width="18" stroke-linecap="round" stroke-dasharray="2,6"/>
            <circle cx="235" cy="45" r="3" fill="#f59e0b"/>
            <circle cx="239" cy="41" r="3" fill="#3b82f6"/>
            <circle cx="239" cy="49" r="3" fill="#22c55e"/>
            <text x="130" y="102" fill="#cbd5e1" font-size="11" text-anchor="middle">Mjuk mångtrådig anslutningskabel</text>
        </svg>`
    },
    {
        cat: "dosa",
        tag: "Dosa • Infälld montering",
        title: "Apparatdosa (Enkel / Dubbel)",
        desc: "Monteras i vägg bakom strömställare och vägguttag. Har roterande fästring med skruvar (cc 60 mm) så att uttaget kan riktas in helt i våg.",
        tip: "💡 Fält-tips: Använd alltid dosfräs (74 mm) och montera påbyggnadsring om väggen har dubbla gipsskivor.",
        quizOpt: "Apparatdosa (med roterande fästring cc 60 mm)",
        svg: `<svg viewBox="0 0 260 120">
            <circle cx="130" cy="60" r="44" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
            <circle cx="130" cy="60" r="36" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6,3"/>
            <circle cx="94" cy="60" r="4" fill="#facc15"/>
            <circle cx="166" cy="60" r="4" fill="#facc15"/>
            <rect x="118" y="8" width="24" height="10" rx="2" fill="#475569"/>
            <text x="130" y="64" fill="#cbd5e1" font-size="11" text-anchor="middle">cc 60 mm</text>
        </svg>`
    },
    {
        cat: "dosa",
        tag: "Dosa • Utanpåliggande",
        title: "Kopplingsdosa IP65 (Membran / Stryptätning)",
        desc: "Utanpåliggande kopplingsdosa för källare, garage, industri och utomhusbruk. Kabelinföringar sker genom mjuka membran eller förskruvningar för att behålla IP-klassen.",
        tip: "💡 Fält-tips: Dra kablarna underifrån eller från sidan i utomhusmiljö – aldrig rakt uppifrån så vatten kan rinna ner längs kabeln in i dosan.",
        quizOpt: "Kopplingsdosa IP65 (Utanpåliggande med tätmembran)",
        svg: `<svg viewBox="0 0 260 120">
            <rect x="75" y="22" width="110" height="76" rx="10" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
            <circle cx="88" cy="34" r="4" fill="#0f172a"/>
            <circle cx="172" cy="34" r="4" fill="#0f172a"/>
            <circle cx="88" cy="86" r="4" fill="#0f172a"/>
            <circle cx="172" cy="86" r="4" fill="#0f172a"/>
            <rect x="112" y="98" width="12" height="12" rx="2" fill="#64748b"/>
            <rect x="136" y="98" width="12" height="12" rx="2" fill="#64748b"/>
            <text x="130" y="64" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">IP65</text>
        </svg>`
    },
    {
        cat: "dosa",
        tag: "Kopplingsmateriel • Klämma",
        title: "Wago 221 (Hävarmklämma)",
        desc: "Verktygslös kopplingsklämma med orange hävarmar. Godkänd för både entrådiga (EK/FK), fåtrådiga och mångtrådiga (RK) kopparledare från 0,14 till 4 mm².",
        tip: "💡 Fält-tips: Skala exakt 11 mm (måttet finns ingjutet på sidan av Wagon) och kontrollera via det genomskinliga huset att kopparn går hela vägen in!",
        quizOpt: "Wago 221 (Hävarmklämma för en- & mångtrådigt)",
        svg: `<svg viewBox="0 0 260 120">
            <rect x="65" y="30" width="130" height="65" rx="6" fill="rgba(148,163,184,0.25)" stroke="#94a3b8" stroke-width="2"/>
            <rect x="80" y="20" width="24" height="22" rx="3" fill="#f97316"/>
            <rect x="118" y="20" width="24" height="22" rx="3" fill="#f97316"/>
            <rect x="156" y="20" width="24" height="22" rx="3" fill="#f97316"/>
            <rect x="78" y="55" width="104" height="14" rx="2" fill="#d97706"/>
            <text x="130" y="86" fill="#f8fafc" font-size="11" font-weight="bold" text-anchor="middle">Skallängd: 11 mm</text>
        </svg>`
    },
    {
        cat: "central",
        tag: "Elcentral • Personskydd",
        title: "Jordfelsbrytare (JFB 30 mA)",
        desc: "Mäter strömbalansen mellan inkommande faser och neutralledaren. Löser ut på under 40 ms vid läckström ≥ 30 mA. Skyddar mot elchock och elbrand.",
        tip: "💡 Fält-tips: Kontrollera alltid om anläggningen kräver Typ A (standard) eller Typ B (vid likströmsläckage, t.ex. vissa elbilsladdare/solceller).",
        quizOpt: "Jordfelsbrytare (JFB 30 mA personskydd)",
        svg: `<svg viewBox="0 0 260 120">
            <rect x="85" y="15" width="90" height="90" rx="5" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
            <rect x="95" y="22" width="12" height="8" rx="1" fill="#334155"/>
            <rect x="115" y="22" width="12" height="8" rx="1" fill="#334155"/>
            <rect x="135" y="22" width="12" height="8" rx="1" fill="#334155"/>
            <rect x="155" y="22" width="12" height="8" rx="1" fill="#3b82f6"/>
            <rect x="100" y="50" width="42" height="16" rx="2" fill="#0284c7"/>
            <circle cx="156" cy="58" r="7" fill="#eab308"/>
            <text x="156" y="61" fill="#020617" font-size="9" font-weight="bold" text-anchor="middle">T</text>
            <text x="130" y="88" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">IΔn 30 mA</text>
        </svg>`
    },
    {
        cat: "central",
        tag: "Elcentral • Överlast & Kortslutning",
        title: "Dvärgbrytare (MCB – B10 / C16)",
        desc: "Skyddar gruppledningen mot överlast (termisk bimetall) och kortslutning (magnetisk spole). B-karakteristik för bostäder; C-karakteristik för motorer/induktiv last.",
        tip: "💡 Fält-tips: En dvärgbrytare skyddar KABELN – inte människor mot elchock (för det krävs JFB eller personskyddsautomat).",
        quizOpt: "Dvärgbrytare / Automatsäkring (MCB)",
        svg: `<svg viewBox="0 0 260 120">
            <rect x="108" y="15" width="44" height="90" rx="4" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
            <circle cx="130" cy="25" r="5" fill="#334155"/>
            <rect x="118" y="50" width="24" height="14" rx="2" fill="#22c55e"/>
            <text x="130" y="82" fill="#0f172a" font-size="11" font-weight="bold" text-anchor="middle">C16</text>
            <circle cx="130" cy="95" r="5" fill="#334155"/>
        </svg>`
    },
    {
        cat: "verktyg",
        tag: "Verktyg • Elcentral",
        title: "VDE Momentmejsel (1000 V)",
        desc: "Isolerad skruvmejsel med inställbart åtdragningsmoment (Nm). Lagkrav enligt SS 436 40 00 att följa tillverkarens angivna åtdragningsmoment i elcentraler.",
        tip: "💡 Fält-tips: För löst dragen skruv = varmgång och brandrisk. För hårt dragen = skadad gänga eller klämd ledare.",
        quizOpt: "VDE Momentmejsel (1000 V isolerad)",
        svg: `<svg viewBox="0 0 260 120">
            <rect x="25" y="45" width="95" height="30" rx="8" fill="#dc2626" stroke="#facc15" stroke-width="2"/>
            <rect x="55" y="50" width="35" height="20" rx="3" fill="#facc15"/>
            <text x="72" y="64" fill="#0f172a" font-size="10" font-weight="bold" text-anchor="middle">2.0 Nm</text>
            <rect x="120" y="55" width="95" height="10" fill="#dc2626"/>
            <polygon points="215,56 235,58 235,62 215,64" fill="#cbd5e1"/>
            <text x="130" y="96" fill="#94a3b8" font-size="11" text-anchor="middle">VDE-isolerad upp till 1000 V</text>
        </svg>`
    },
    {
        cat: "verktyg",
        tag: "Mätinstrument • Säkerhet",
        title: "Tvåpolig Spänningsprovare",
        desc: "Godkänt instrument för att verifiera spänningslöshet (Steg 3 i 5 säkra steg). Visar AC/DC-spänning, polaritet, fasföljd och kontinuitet.",
        tip: "💡 Fält-tips: Testa ALLTID provaren mot en känd spänningskälla före och efter mätning. Lita aldrig enbart på en beröringsfri faspenna!",
        quizOpt: "Tvåpolig Spänningsprovare (t.ex. Duspol)",
        svg: `<svg viewBox="0 0 260 120">
            <rect x="65" y="25" width="55" height="75" rx="6" fill="#1e293b" stroke="#facc15" stroke-width="2"/>
            <rect x="75" y="35" width="35" height="18" rx="2" fill="#020617"/>
            <text x="92" y="48" fill="#22c55e" font-size="11" font-weight="bold" text-anchor="middle">230 V</text>
            <rect x="155" y="35" width="22" height="60" rx="4" fill="#334155" stroke="#facc15" stroke-width="2"/>
            <line x1="92" y1="25" x2="92" y2="10" stroke="#cbd5e1" stroke-width="3"/>
            <line x1="166" y1="35" x2="166" y2="10" stroke="#cbd5e1" stroke-width="3"/>
            <path d="M 110 100 Q 135 115 160 95" fill="none" stroke="#ef4444" stroke-width="3"/>
        </svg>`
    }
];

// --- MODULDATA ---
const module11CrossingDiagram = `<svg viewBox="0 0 300 100" role="img" aria-label="Två vågräta ledare korsar två lodräta ledare, utan fyllda punkter vid korsningarna"><g fill="none" stroke="#0f172a" stroke-width="3"><path d="M 25 35 H 275 M 25 75 H 275 M 95 10 V 90 M 205 10 V 90"/></g></svg>`;
const module11CircuitDiagram = `<svg viewBox="0 0 400 110" role="img" aria-label="Fas L1 går genom en öppen brytarkontakt S1 och en lampa H1 till neutralledaren N"><g fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round"><path d="M 28 60 H 75 M 75 60 L 118 39 M 125 60 H 220 M 260 60 H 365"/><circle cx="75" cy="60" r="3" fill="#0f172a"/><circle cx="125" cy="60" r="3" fill="#0f172a"/><circle cx="240" cy="60" r="20"/><path d="M 226 46 L 254 74 M 254 46 L 226 74"/></g><g fill="#0f172a" font-size="15" font-family="sans-serif"><text x="8" y="65">L1</text><text x="367" y="65">N</text><text x="90" y="95">S1</text><text x="230" y="105">H1</text></g></svg>`;
const module11AnslutningDiagram = `<svg viewBox="0 0 400 225" role="img" aria-label="Anslutningsschema med plintarna K1 till K4 och deras förbindelser"><g fill="none" stroke="#0f172a" stroke-width="2"><path d="M 75 40 H 350 M 75 95 H 220 M 75 150 H 350 M 75 205 H 350"/></g><g fill="#0f172a" font-size="12" font-family="sans-serif" text-anchor="middle"><text x="30" y="44">K1</text><text x="100" y="27">Central L1</text><text x="220" y="27">S1 L</text><text x="340" y="27">Uttag L</text><text x="30" y="99">K2</text><text x="100" y="82">S1 T</text><text x="220" y="82">Lamputtag L</text><text x="30" y="154">K3</text><text x="100" y="137">Central N</text><text x="220" y="137">Lamputtag N</text><text x="340" y="137">Uttag N</text><text x="30" y="209">K4</text><text x="100" y="192">Central PE</text><text x="220" y="192">Lamputtag PE</text><text x="340" y="192">Uttag PE</text></g><g fill="#0f172a"><circle cx="100" cy="40" r="3.5"/><circle cx="220" cy="40" r="3.5"/><circle cx="340" cy="40" r="3.5"/><circle cx="100" cy="95" r="3.5"/><circle cx="220" cy="95" r="3.5"/><circle cx="100" cy="150" r="3.5"/><circle cx="220" cy="150" r="3.5"/><circle cx="340" cy="150" r="3.5"/><circle cx="100" cy="205" r="3.5"/><circle cx="220" cy="205" r="3.5"/><circle cx="340" cy="205" r="3.5"/></g></svg>`;
const module11PlanDiagram = `<svg viewBox="0 0 400 210" role="img" aria-label="Planritning med dosa D, brytare S1, lamputtag och vägguttag U1"><g fill="none" stroke="#0f172a" stroke-width="2"><rect x="15" y="15" width="370" height="180"/><path d="M 95 60 V 150 M 95 60 H 210 M 95 60 H 305 V 145" stroke="#64748b" stroke-dasharray="5 5"/><circle cx="95" cy="60" r="13" fill="#fff"/><circle cx="95" cy="150" r="6" fill="#fff"/><path d="M 99 146 L 110 135 L 114 139"/><rect x="198" y="48" width="24" height="24" fill="#fff" stroke="none"/><path d="M 192 60 H 201 M 202 52 L 218 68 M 218 52 L 202 68"/><path d="M 297 151 A 8 8 0 0 1 313 151 M 297 151 V 155 H 293 M 313 151 V 155 H 317 M 305 143 V 135 M 293 143 H 317" fill="#fff"/></g><g fill="#0f172a" font-size="13" font-family="sans-serif"><text x="90" y="65">D</text><text x="61" y="40">Dosa D</text><text x="58" y="178">Brytare S1</text><text x="177" y="40">Lamputtag</text><text x="270" y="178">Vägguttag U1</text></g></svg>`;
const modules = {
    mod1: {
        shortTag: "Modul 1 • Grund & Lag",
        label: "Modul 1: Yrkesrollen, Elsäkerhetslagen och regelverk",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 1: Yrkesrollen, Elsäkerhetslagen och regelverk</h2>
            <p class="intro">Allt elarbete i Sverige styrs av lagar, myndighetsföreskrifter och svensk standard. Här lär du dig vem som bär ansvaret och vilka regler som gäller.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>⚖️ Elsäkerhetslagen (2016:732)</h3>
                    <p>Den övergripande lagen som reglerar elsäkerhet i Sverige:</p>
                    <ul>
                        <li><strong>Anläggningsinnehavaren</strong> (oftast fastighetsägaren) ansvarar för att elanläggningen är säker och underhålls fortlöpande.</li>
                        <li><strong>Elinstallationsföretaget</strong> ansvarar för att arbetet utförs fackmässigt, av personal med rätt kompetens och enligt företagets egenkontrollprogram.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>📋 Egenkontrollprogram &amp; Auktorisation</h3>
                    <ul>
                        <li>Ett företag som utför elinstallationsarbete på annans anläggning måste vara registrerat hos <strong>Elsäkerhetsverket</strong> och ha ett dokumenterat <strong>egenkontrollprogram</strong>.</li>
                        <li>Företaget ska som huvudregel ha minst en <strong>auktoriserad elinstallatör</strong> utsedd som elinstallatör för regelefterlevnad; det finns undantag för vissa verksamhetstyper.</li>
                        <li>Yrkesmän och lärlingar arbetar under företagets egenkontrollprogram.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>👷 Elektriker och auktoriserad elinstallatör</h3>
                    <p>En <strong>elektriker</strong> är en yrkesroll. En elektriker behöver inte ha personlig auktorisation för att utföra elinstallationsarbete inom ett företags egenkontrollprogram, men ska ha den kompetens som arbetet kräver.</p>
                    <p>En <strong>auktoriserad elinstallatör</strong> har en personlig auktorisation från Elsäkerhetsverket. Den söks separat och kräver utbildning och praktisk erfarenhet. Auktorisationstyperna A, AL och B omfattar olika arbeten. Ett ECY-certifikat eller en ESA-utbildning är inte samma sak som myndighetens auktorisation.</p>
                    <p>Även en auktoriserad elinstallatör arbetar inom företagets egenkontrollprogram vid yrkesmässigt arbete. En auktoriserad person får också utföra icke yrkesmässigt elinstallationsarbete privat inom sin auktorisations omfattning.</p>
                    <p><a href="https://elsakerhetsverket.se/yrkespersoner/auktorisation/vad-ar-auktorisation" target="_blank" rel="noopener noreferrer">Läs om auktorisation hos Elsäkerhetsverket</a>.</p>
                </div>
                <div class="card">
                    <h3>🎓 Yrkesvägar, lärling och branschutbildning</h3>
                    <ul>
                        <li><strong>Utbildningsvägar:</strong> gymnasium, vuxenutbildning och företagslärling är exempel. Arbetsplatsförlagt lärande (APL) är en del av utbildningen; lärlingsanställning är en annan form av färdigträning.</li>
                        <li><strong>Lärlingstid och ECY:</strong> för flera utbildningsvägar inom Installationsavtalet är lärlingstiden normalt 1 600 timmar. Kraven beror på utbildningsvägen; exempelvis kan ett ECY-certifikat från ETG College innebära en annan väg. ECY-certifikatet är ett kompetensbevis från branschen, inte en personlig auktorisation.</li>
                        <li><strong>ESA:</strong> EBR:s elsäkerhetsanvisningar beskriver säkert arbete på, med eller nära elektriska anläggningar. EBR ESA-utbildningar och certifiering är anpassade till olika arbetsuppgifter; kontrollera arbetsgivarens och uppdragsgivarens aktuella krav.</li>
                        <li><strong>EBR:</strong> ElnätsBranschens Riktlinjer är ett bredare system för bland annat planering, byggande, underhåll och säkerhet i elnät. ESA är en del av EBR; EBR omfattar även andra metoder och utbildningar.</li>
                    </ul>
                    <p>Kontrollera aktuella villkor hos <a href="https://ecy.com/bli-elektriker/elektrikerutbildning/" target="_blank" rel="noopener noreferrer">ECY om utbildningsvägar</a>, <a href="https://ecy.com/anstalla-larling/" target="_blank" rel="noopener noreferrer">ECY om lärlingstid</a> och <a href="https://www.energiforetagen.se/din-kompetensutveckling/utbildning/e/ebr-esa/" target="_blank" rel="noopener noreferrer">Energiföretagen om EBR ESA</a>.</p>
                </div>
                <div class="card">
                    <h3>📘 Föreskrifter vs Standard</h3>
                    <ul>
                        <li><strong>ELSÄK-FS (Tvingande lagkrav):</strong> Utfärdas av Elsäkerhetsverket (t.ex. ELSÄK-FS 2008:1 om hur anläggningar ska vara utförda och 2017:2 om elinstallationsarbete).</li>
                        <li><strong>SS 436 40 00 (Elinstallationsreglerna):</strong> Svensk standard. Följer man standarden uppfyller man automatiskt föreskrifternas krav på god elsäkerhetsteknisk praxis.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🔌 Vad får man göra utan registrerat företag?</h3>
                    <p>Enligt <strong>ELSÄK-FS 2017:2</strong> finns vissa undantag (om man har tillräcklig kunskap):</p>
                    <ul>
                        <li>Byta trasig proppsäkring och återställa utlöst automatsäkring.</li>
                        <li>Byta ljuskälla (glödlampa/LED) och glimtändare.</li>
                        <li>Montera skarvsladdar, sladdströmbrytare och stickproppar.</li>
                        <li>Byta befintlig strömställare eller vägguttag (högst 16 A) som sitter i egen kapsling/dosa – <em>dock aldrig i våtrum eller utomhus</em>.</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vem ansvarar för att en befintlig elanläggning i en fastighet är säker?", a: "Anläggningsinnehavaren (fastighetsägaren)" },
            { q: "Vilken myndighet utfärdar tvingande föreskrifter (ELSÄK-FS) inom elområdet?", a: "Elsäkerhetsverket" },
            { q: "Vad heter den svenska standarden som kallas Elinstallationsreglerna?", a: "SS 436 40 00" },
            { q: "Vad krävs för att ett företag ska få utföra elinstallationsarbete åt kunder?", a: "Registrering hos Elsäkerhetsverket, dokumenterat egenkontrollprogram och en auktoriserad elinstallatör" },
            { q: "Får en privatperson byta ett trasigt vägguttag i ett badrum?", a: "Nej! Undantaget gäller inte i våtrum, utomhus eller för fast anslutning." },
            { q: "Hur lång är lärlingstiden normalt för flera utbildningsvägar inom Installationsavtalet?", a: "Normalt 1 600 timmar. Kraven varierar med utbildningsvägen; exempelvis kan ETG College ge en annan väg till ECY-certifikat." },
            { q: "Måste en elektriker ha personlig auktorisation för att arbeta i ett företags egenkontrollprogram?", a: "Nej. Elektrikern ska ha kompetens för arbetet och omfattas av företagets egenkontrollprogram." },
            { q: "Vad skiljer ECY-certifikat från auktorisation som elinstallatör?", a: "ECY-certifikat är ett kompetensbevis från branschen. Auktorisation är personlig och söks hos Elsäkerhetsverket." },
            { q: "Vad är ESA?", a: "EBR:s elsäkerhetsanvisningar för säkert arbete på, med eller nära elektriska anläggningar." },
            { q: "Hur förhåller sig ESA och EBR till varandra?", a: "ESA är en del av EBR, som även omfattar andra riktlinjer och metoder för elnät." }
        ],
        quiz: [
            {
                q: "Vem bär det juridiska ansvaret för att en fastighets elanläggning fortlöpande kontrolleras och är säker?",
                options: ["Elektrikern som byggde huset", "Anläggningsinnehavaren", "Elnätsbolaget", "Elsäkerhetsverket"],
                correct: 1,
                exp: "Enligt Elsäkerhetslagen (2016:732) är det alltid anläggningsinnehavaren som ansvarar för att anläggningen är säker."
            },
            {
                q: "Vad är skillnaden mellan ELSÄK-FS och standarden SS 436 40 00?",
                options: [
                    "Båda är myndighetsföreskrifter med samma rättsliga status",
                    "SS 436 40 00 är föreskrift och ELSÄK-FS är en standard",
                    "ELSÄK-FS är myndighetsföreskrifter; SS 436 40 00 är en standard som kan användas för att uppfylla föreskrifterna",
                    "Båda är branschavtal mellan arbetsgivare och arbetstagare"
                ],
                correct: 2,
                exp: "ELSÄK-FS är tvingande myndighetsföreskrifter. Att följa SS 436 40 00 räknas som god elsäkerhetsteknisk praxis."
            },
            {
                q: "Vad måste ett elinstallationsföretag ha upprättat för att säkerställa att arbetet utförs korrekt och av rätt person?",
                options: ["Ett egenkontrollprogram", "Ett kollektivavtal", "Ett ISO 9001-certifikat", "Enbart muntliga instruktioner"],
                correct: 0,
                exp: "Ett dokumenterat egenkontrollprogram är ett lagkrav för alla registrerade elinstallationsföretag."
            },
            {
                q: "Vilket av följande arbeten får ENDAST utföras av ett registrerat elinstallationsföretag?",
                options: [
                    "Byta en trasig stickpropp på en golvlampa",
                    "Återställa en utlöst dvärgbrytare i elcentralen",
                    "Installera ett nytt fast anslutet vägguttag i ett garage",
                    "Byta ljuskälla i en takarmatur"
                ],
                correct: 2,
                exp: "Nyinstallation och utökning av fasta elanläggningar omfattas aldrig av undantagen och kräver registrerat företag."
            },
            {
                q: "Vilket nummer har Elsäkerhetslagen?",
                options: ["2016:732", "2008:1", "50110-1", "436 40 00"],
                correct: 0,
                exp: "Elsäkerhetslagen heter SFS 2016:732 och trädde i kraft den 1 juli 2017."
            },
            {
                q: "Vilket påstående om en elektriker i ett elinstallationsföretag stämmer?",
                options: ["Varje elektriker måste ha egen auktorisation oavsett arbetsuppgift", "Elektrikern kan arbeta inom företagets egenkontrollprogram med rätt kompetens", "Yrkeserfarenhet ersätter alltid företagets egenkontrollprogram", "Företagets egenkontrollprogram gäller endast den som är elinstallatör för regelefterlevnad"],
                correct: 1,
                exp: "En elektriker behöver inte personlig auktorisation för att arbeta inom företagets egenkontrollprogram, men ska ha rätt kompetens."
            },
            {
                q: "Hur får man personlig auktorisation som elinstallatör?",
                options: ["Genom att registreras som lärling hos arbetsgivaren", "Genom att ansöka hos Elsäkerhetsverket och uppfylla kraven", "Genom att få sin kompetens bedömd enbart av arbetsgivaren", "Genom att visa yrkeserfarenhet utan att ansöka"],
                correct: 1,
                exp: "Elsäkerhetsverket prövar ansökan mot krav på utbildning och praktisk erfarenhet. Kraven beror på auktorisationstyp."
            },
            {
                q: "Vad beskriver ESA och hur förhåller sig ESA till EBR?",
                options: ["ESA reglerar enbart lärlingsanställningar och EBR beskriver provkrav", "ESA är elsäkerhetsanvisningar och en del av det bredare EBR-systemet", "ESA är elnätsföretagens kalkylsystem och EBR gäller endast lågspänningsprovning", "ESA och EBR är två namn på samma myndighetsföreskrift"],
                correct: 1,
                exp: "ESA handlar om säkert arbete på, med eller nära elektriska anläggningar. EBR omfattar även andra riktlinjer för elnät."
            },
            {
                q: "Vilket påstående om lärlingstid och ECY-certifikat är korrekt?",
                options: ["APL ersätter alltid all efterföljande färdigträning", "Lärlingstiden är normalt 1 600 timmar för flera vägar inom Installationsavtalet, men kraven varierar", "Lärlingstiden är alltid 1 600 timmar oavsett utbildningsväg", "Lärlingstiden gäller enbart utbildningar inom eldistribution"],
                correct: 1,
                exp: "Kontrollera den aktuella utbildningsvägen hos ECY. Exempelvis kan ETG College ge en annan väg till ECY-certifikat."
            }
        ]
    },

    mod2: {
        shortTag: "Modul 2 • Elsäkerhet & IP",
        label: "Modul 2: Arbete utan spänning (5 steg), första hjälpen och IP",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 2: Arbete utan spänning (5 steg), första hjälpen och IP</h2>
            <p class="intro">El syns inte och luktar inte förrän något går fel. Arbete utan spänning är alltid huvudregeln inom elyrket.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>🛑 De 5 stegen vid arbete utan spänning</h3>
                    <p>Enligt <strong>SS-EN 50110-1</strong> ska dessa 5 steg utföras i exakt rätt ordning:</p>
                    <ol style="padding-left: 1.2rem; color: var(--text-muted); font-size: 0.92rem; line-height: 1.7;">
                        <li><strong>Frånskilj:</strong> Bryt alla poler som matar arbetsstället.</li>
                        <li><strong>Säkra mot tillkoppling:</strong> Lås brytaren med personligt hänglås och sätt upp varningsskylt.</li>
                        <li><strong>Kontrollera spänningslöshet:</strong> Mät med godkänd spänningsprovare (testa provaren före och efter mot känd spänningskälla!).</li>
                        <li><strong>Skyddsjorda och kortslut:</strong> Krävs alltid vid högspänning och vid risk för spänningssättning i lågspänning.</li>
                        <li><strong>Skärma av närliggande delar:</strong> Sätt upp isolerande skydd om spänningsförande delar finns intill.</li>
                    </ol>
                </div>
                <div class="card">
                    <h3>🚑 Elolyckor &amp; Första hjälpen</h3>
                    <ul>
                        <li><strong>Strömgenomgång:</strong> Växelström (50 Hz) kan orsaka kramp i musklerna (man fastnar) och kammarflimmer i hjärtat redan vid ca 30–50 mA.</li>
                        <li><strong>Ljusbåge:</strong> Kortslutning med hög energi ger extrem värme (flera tusen grader), bländning och tryckvåg. Använd ljusbågsskydd och visir!</li>
                        <li><strong>Vid olycka:</strong> 1. Bryt strömmen omedelbart. 2. Larma 112. 3. Kontrollera andning – starta HLR vid hjärtstopp. Alla som utsatts för strömgenomgång genom bålen eller ljusbåge ska uppsöka sjukhus!</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🛡️ IP-klassning (Kapslingsklass)</h3>
                    <p>Anger hur väl kapslingen skyddar mot beröring/damm (första siffran) och vatten (andra siffran):</p>
                    <ul>
                        <li><strong>IP20:</strong> Petskyddad (≥ 12,5 mm), inget vattenskydd. Standard i torra rum.</li>
                        <li><strong>IP21:</strong> Droppskyddad (t.ex. tvättstuga utan direkt vattenstråle).</li>
                        <li><strong>IP44:</strong> Skyddad mot föremål ≥ 1 mm och strilande vatten. Standard utomhus och i badrum.</li>
                        <li><strong>IP54 / IP55:</strong> Dammskyddad och spolskyddad (industri/verkstad).</li>
                        <li><strong>IP65 / IP67:</strong> Helt dammtät och spolsäker / kortvarigt nedsänkbar i vatten.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🚿 Våtrum (Badrum / Dusch)</h3>
                    <p>Badrum delas in i områden enligt SS 436 40 00 (del 701):</p>
                    <ul>
                        <li><strong>Område 0:</strong> Inuti badkar/duschkar. Endast SELV max 12 V och minst IPX7.</li>
                        <li><strong>Område 1:</strong> Ovanför badkar/dusch upp till 2,25 m. Minst IPX4 (IPX5 om vattenstrålar förekommer).</li>
                        <li><strong>Område 2:</strong> 0,6 m utanför område 1. Minst IPX4.</li>
                        <li><strong>Krav:</strong> Alla kretsar i badrum ska skyddas av 30 mA jordfelsbrytare!</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vad är steg 3 i 'Arbete utan spänning' enligt SS-EN 50110-1?", a: "Kontrollera spänningslöshet (med spänningsprovare som testas före och efter)" },
            { q: "Varför ska en spänningsprovare testas mot en känd spänningskälla BÅDE före och efter kontroll?", a: "För att säkerställa att provaren inte har gått sönder eller fått urladdade batterier under mätningen" },
            { q: "Vad betyder kapslingsklass IP44?", a: "Första 4: Skydd mot föremål ≥ 1 mm. Andra 4: Skydd mot strilande vatten från alla vinklar." },
            { q: "Vilken kapslingsklass krävs minst för elmateriel i Område 1 i ett badrum?", a: "IPX4 (eller IPX5 om den utsätts för vattenstrålar vid rengöring)" },
            { q: "Vad ska du ALLTID göra först om en kollega sitter fast i en strömförande ledare?", a: "Bryta spänningen (slå ifrån huvudbrytaren/säkringen) innan du rör personen!" },
            { q: "Vad står förkortningen SELV för?", a: "Safety Extra Low Voltage (klenspänning, t.ex. 12 V, säkert skild från elnätet)" }
        ],
        quiz: [
            {
                q: "Du ska byta en kontaktor i ett apparatskåp. Vilken är den korrekta ordningen på de tre första stegen vid arbete utan spänning?",
                options: [
                    "1. Kontrollera spänningslöshet, 2. Frånskilj, 3. Lås brytaren",
                    "1. Frånskilj, 2. Lås/spärra mot tillkoppling, 3. Kontrollera spänningslöshet",
                    "1. Skyddsjorda, 2. Frånskilj, 3. Skärma av",
                    "1. Lås brytaren, 2. Mät resistans, 3. Frånskilj"
                ],
                correct: 1,
                exp: "Enligt SS-EN 50110-1 är ordningen alltid: 1. Frånskilj, 2. Säkra mot tillkoppling, 3. Kontrollera spänningslöshet."
            },
            {
                q: "Vilket mätinstrument ska användas för att verifiera spänningslöshet före arbete?",
                options: [
                    "En kontaktlös spänningspenna (faspenna)",
                    "En godkänd tvåpolig spänningsprovare (t.ex. Duspol)",
                    "En tångamperemeter",
                    "En megger (isolationsprovare)"
                ],
                correct: 1,
                exp: "En beröringsfri penna är aldrig tillräcklig som säkerhetskontroll. En tvåpolig spänningsprovare som testas före och efter krävs."
            },
            {
                q: "Vad innebär den första siffran i IP65?",
                options: [
                    "Skyddad mot vattenstrålar",
                    "Helt dammtät (siffra 6)",
                    "Skyddad mot damm i begränsad mängd",
                    "Skyddad mot föremål större än 1 mm"
                ],
                correct: 1,
                exp: "Första siffran (0–6) anger skydd mot beröring och inträngande fasta föremål/damm. 6 är högsta klassen (dammtät)."
            },
            {
                q: "En arbetskamrat får en kraftig elstöt (230 V mellan hand och hand) men mår bra efteråt. Vad gäller?",
                options: [
                    "Ingen åtgärd behövs om personen känner sig pigg",
                    "Personen kan återgå till arbetet efter observation på arbetsplatsen",
                    "Personen ska alltid uppsöka sjukhus för EKG-kontroll eftersom hjärtrytmrubbningar kan uppstå fördröjt",
                    "Personen behöver bara kontakta vården om brännskador syns"
                ],
                correct: 2,
                exp: "Strömgenomgång genom bålen kan ge fördröjda hjärtrytmrubbningar och inre brännskador – läkarkontroll krävs alltid."
            },
            {
                q: "Vilken kapslingsklass krävs normalt för ett vägguttag monterat utomhus på en husfasad?",
                options: ["IP20", "IP21", "Minst IP44", "IP00"],
                correct: 2,
                exp: "Utomhus krävs minst striltätt utförande, vilket motsvarar IP44."
            }
        ]
    },

    mod3: {
        shortTag: "Modul 3 • Ellära & Mätning",
        label: "Modul 3: Praktisk ellära, Ohms lag, effekt och mätning",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 3: Praktisk ellära, Ohms lag, effekt och mätning</h2>
            <p class="intro">För att felsöka och dimensionera anläggningar måste du behärska sambandet mellan spänning, ström, resistans och effekt – samt hur man mäter dem säkert.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>📐 Ohms lag &amp; Effektformeln</h3>
                    <ul>
                        <li><strong>Beteckningar:</strong> <code>U</code> står för spänning (volt, V), <code>I</code> för ström (ampere, A), <code>R</code> för resistans (ohm, Ω) och <code>P</code> för elektrisk effekt (watt, W).</li>
                        <li><strong>Ohms lag:</strong> <code>U = R · I</code> &nbsp;|&nbsp; <code>I = U / R</code> &nbsp;|&nbsp; <code>R = U / I</code></li>
                        <li><strong>Effekt (Enfas resistiv):</strong> <code>P = U · I</code> &nbsp;|&nbsp; <code>I = P / U</code></li>
                        <li><strong>Räkneexempel 1:</strong> En värmefläkt på 2300 W ansluts till 230 V. Hur stor blir strömmen?<br><code>I = 2300 / 230 = 10 A</code>.</li>
                        <li><strong>Räkneexempel 2:</strong> Ett element har resistansen 46 Ω vid 230 V.<br><code>I = 230 / 46 = 5 A</code> och <code>P = 230 · 5 = 1150 W</code>.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🔗 Serie- och Parallellkoppling</h3>
                    <ul>
                        <li>
                            <strong>Seriekoppling: en enda slinga</strong><br>
                            All ström måste gå genom varje komponent efter varandra. Om en komponent går sönder bryts hela kretsen. Eftersom det bara finns en väg för strömmen är strömmen <code>I</code> lika stor genom alla delar, medan spänningen <code>U</code> delas upp mellan dem.
                        </li>
                        <li>
                            <strong>Total resistans i serie:</strong> Addera motstånden för att få hela kretsens motstånd.<br>
                            <code>R_tot = R1 + R2 + ...</code><br>
                            <strong>Exempel:</strong> Två motstånd på 4 Ω och 6 Ω i serie ger <code>R_tot = 4 + 6 = 10 Ω</code>. Med en spänning på 12 V blir strömmen <code>I = 12 / 10 = 1,2 A</code>. Spänningsfallet blir 4,8 V över 4 Ω-motståndet och 7,2 V över 6 Ω-motståndet.
                        </li>
                        <li>
                            <strong>Parallellkoppling: flera egna vägar</strong><br>
                            Varje lampa eller uttag får en egen gren från spänningskällan. Släcker du en lampa lyser de andra ändå med full styrka. Det är så vanliga uttag och lampor kopplas i hemmet, och varje gren får samma spänning, till exempel 230 V i ett vanligt svenskt uttag.
                        </li>
                        <li>
                            <strong>Total ström i parallellkoppling:</strong> Varje förbrukare drar sin egen ström, och den totala strömmen i matningen är summan av delströmmarna.<br>
                            <code>I_tot = I1 + I2 + ...</code><br>
                            <strong>Exempel:</strong> En lampa som drar 0,5 A och en annan som drar 1,5 A parallellt ger <code>I_tot = 0,5 + 1,5 = 2,0 A</code>. Lägger du till en tredje förbrukare ökar strömmen i matningen med den enhetens ström.
                        </li>
                    </ul>
                </div>
                <div class="card">
                    <h3>📟 Mätning med Multimeter (CAT-klass)</h3>
                    <ul>
                        <li><strong>Spänningsmätning (V AC/DC):</strong> Kopplas <strong>parallellt</strong> över komponenten. Hög inre resistans.</li>
                        <li><strong>Strömmätning (A):</strong> Mäts enklast och säkrast med <strong>tångamperemeter</strong> runt EN enskild ledare (inte runt hela kabeln – då tar fas och nolla ut varandra till 0 A!).</li>
                        <li><strong>Resistans / Kontinuitet (Ω):</strong> Mäts ALLTID <strong>spänningslöst</strong>!</li>
                        <li><strong>Säkerhetskategori:</strong> Använd minst <strong>CAT III 600 V</strong> i fasta elinstallationer och elcentraler.</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Hur beräknas strömmen (I) när du känner till effekten (P) och spänningen (U)?", a: "I = P / U (Ström = Effekt delat med Spänning)" },
            { q: "Hur stor ström drar en vattenkokare på 2 070 W vid 230 V?", a: "9 A (2070 / 230 = 9 A)" },
            { q: "Hur kopplas alla vägguttag och belysningsarmaturer i en bostad (serie eller parallellt)?", a: "Parallellt – så att varje uttag/lampa får full spänning (230 V) oberoende av varandra." },
            { q: "Varför visar en tångamperemeter 0 A om du klämmer den runt en hel 3-ledarkabel (fas, nolla, jord)?", a: "Strömmen i fasen och strömmen tillbaka i nollan är lika stora men motriktade – magnetfälten tar ut varandra." },
            { q: "Vilken mätkategori (CAT) krävs minst på en multimeter för mätning i en fast elcentral?", a: "CAT III (helst CAT III 600 V eller CAT IV)" }
        ],
        quiz: [
            {
                q: "En elradiator är märkt 1 380 W / 230 V. Hur stor ström drar den vid normal drift?",
                options: ["4 A", "6 A", "10 A", "16 A"],
                correct: 1,
                exp: "I = P / U = 1380 W / 230 V = 6 A."
            },
            {
                q: "Du mäter resistansen över ett värmeelement (spänningslöst) och får 23 Ω. Vilken effekt utvecklar det vid 230 V?",
                options: ["10 W", "230 W", "2 300 W", "5 290 W"],
                correct: 2,
                exp: "Först I = U / R = 230 / 23 = 10 A. Sedan P = U · I = 230 · 10 = 2 300 W (2,3 kW)."
            },
            {
                q: "Två identiska 230 V-lampor kopplas av misstag i SERIE till 230 V. Vad händer?",
                options: [
                    "Båda lyser med full styrka",
                    "Säkringen löser ut direkt",
                    "Varje lampa får bara 115 V och lyser svagt",
                    "Bara lampan närmast fasen lyser"
                ],
                correct: 2,
                exp: "Vid seriekoppling av två lika motstånd delas spänningen lika (115 V var), vilket ger mycket svagt sken."
            },
            {
                q: "Hur ska du placera tångamperemetern för att mäta belastningsströmmen på en enfasgrupp i centralen?",
                options: [
                    "Runt både fas- och neutralledaren samtidigt",
                    "Runt enbart fasledaren (eller enbart neutralledaren)",
                    "Runt skyddsjordledaren (PE)",
                    "Man måste först skruva loss fasledaren"
                ],
                correct: 1,
                exp: "Tången måste omsluta en enskild strömförande ledare för att magnetfältet inte ska släckas ut av returströmmen."
            },
            {
                q: "Vad händer om du råkar mäta 230 V nätspänning när multimetern är inställd på strömmätning (10 A-uttaget)?",
                options: [
                    "Multimetern visar 230 V ändå",
                    "Det blir en direkt kortslutning genom instrumentets säkring (stor ljusbågsrisk!)",
                    "Ingenting händer",
                    "Jordfelsbrytaren löser ut"
                ],
                correct: 1,
                exp: "Strömuttaget har nästan 0 Ω resistans. Kopplas det över spänning uppstår en kortslutning – kontrollera alltid mätläget!"
            }
        ]
    },

    mod4: {
        shortTag: "Modul 4 • Nät & JFB",
        label: "Modul 4: Nätuppbyggnad (TN-C/TN-S), ledarfärger och JFB",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 4: Nätuppbyggnad (TN-C/TN-S), ledarfärger och JFB</h2>
            <p class="intro">Att förstå hur elnätet är jordat från transformatorn till vägguttaget är avgörande för personsäkerheten och för att koppla centraler rätt.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>🌐 TN-C, TN-S och TN-C-S</h3>
                    <ul>
                        <li><strong>TN-C (4-ledarsystem):</strong> Neutralledare och skyddsledare är sammanslagna i en gemensam <strong>PEN-ledare</strong>. Används som matande servisledning in till fastigheten.</li>
                        <li><strong>TN-S (5-ledarsystem):</strong> Separata ledare för <strong>N</strong> (blå) och <strong>PE</strong> (gul/grön). Används i alla moderna undercentraler och gruppledningar.</li>
                        <li><strong>TN-C-S:</strong> Kombinationen som används i Sverige. PEN-ledaren delas upp i N och PE i huvudcentralen (PEN kopplas först till PE-skenan, sedan bygling till N-skenan). <em>Efter uppdelningen får PE och N ALDRIG kopplas ihop igen!</em></li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🎨 Standardiserade Ledarfärger</h3>
                    <ul>
                        <li><span class="badge-pe">PE (Skyddsjord)</span> – <strong>Gul/grön</strong> (Får aldrig byta funktion!)</li>
                        <li><span class="badge-n">N (Neutralledare)</span> – <strong>Blå</strong></li>
                        <li><span class="badge-l">L1 (Fas 1)</span> – <strong>Brun</strong></li>
                        <li><span class="badge-l">L2 (Fas 2)</span> – <strong>Svart</strong></li>
                        <li><span class="badge-l">L3 (Fas 3)</span> – <strong>Grå</strong></li>
                    </ul>
                </div>
                <div class="card">
                    <h3>⚡ Jordfelsbrytare (JFB) – Så fungerar den</h3>
                    <p>Inuti JFB finns en <strong>summaströmtransformator</strong> som känner av all ström som går in via faserna och all ström som kommer tillbaka via nollan (N).</p>
                    <ul>
                        <li><strong>Jordfel:</strong> En del ström tar vägen via skyddsjord eller genom kroppen till jord. JFB känner av skillnaden (≥ 30 mA) och bryter på under 40 ms!</li>
                        <li><strong>Viktigt:</strong> Skyddsjord (PE) går ALDRIG genom jordfelsbrytaren, och utgående grupp-nolla ska till N-skenan EFTER JFB!</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vad står bokstäverna i TN-C-S för?", a: "T = Direktjordad transformator, N = Utsatta delar anslutna till nätets jordpunkt, C = Combined (PEN), S = Separate (PE och N åtskilda)." },
            { q: "Vilken ledare ska en inkommande PEN-ledare anslutas till först i en huvudcentral?", a: "PE-skenan (skyddsjordskenan), med en fast bygling vidare till N-skenan." },
            { q: "Varför får N och PE aldrig kopplas ihop igen efter en jordfelsbrytare?", a: "Då smiter returströmmen förbi JFB via skyddsjorden, vilket gör att JFB löser ut direkt så fort något belastas." },
            { q: "Vilken märkutlösningsström krävs för personskydd på en jordfelsbrytare?", a: "Högst 30 mA (0,03 A)" },
            { q: "Vilka färger har L1, L2 och L3 i en modern svensk 5-ledarkabel?", a: "L1 = Brun, L2 = Svart, L3 = Grå (samt Blå = N och Gul/Grön = PE)" }
        ],
        lab: {
            title: "Praktisk Övning: Koppla TN-C-S Central med PEN-uppdelning & JFB",
            desc: "Dela upp inkommande PEN till PE-skenan och vidare till JFB:ns N-ingång, mata JFB med fas L1 och koppla in en jordad 230 V-grupp efter JFB.",
            svgHTML: `
                <!-- Inkommande Servis TN-C -->
                <rect x="20" y="30" width="160" height="150" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
                <text x="100" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">SERVIS (TN-C)</text>

                <circle class="terminal" data-id="inc-L1" data-color="#b45309" cx="155" cy="95" r="8" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="140" y="99" fill="#fbbf24" font-size="12" text-anchor="end">L1 (Fas)</text>

                <circle class="terminal" data-id="inc-PEN" data-color="#22c55e" cx="155" cy="145" r="8" fill="#22c55e" stroke="#3b82f6" stroke-width="3"/>
                <text x="140" y="149" fill="#86efac" font-size="12" text-anchor="end">PEN (Gul/Grön+Blå)</text>

                <!-- PE-Skena -->
                <rect x="230" y="250" width="220" height="80" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
                <text x="340" y="275" fill="#4ade80" font-size="13" font-weight="bold" text-anchor="middle">PE-SKENA (SKYDDSJORD)</text>
                <circle class="terminal" data-id="pe-bar-1" data-color="#22c55e" cx="270" cy="305" r="8" fill="#22c55e" stroke="#facc15" stroke-width="2"/>
                <circle class="terminal" data-id="pe-bar-2" data-color="#3b82f6" cx="340" cy="305" r="8" fill="#22c55e" stroke="#facc15" stroke-width="2"/>
                <circle class="terminal" data-id="pe-bar-3" data-color="#22c55e" cx="410" cy="305" r="8" fill="#22c55e" stroke="#facc15" stroke-width="2"/>

                <!-- Jordfelsbrytare -->
                <rect x="250" y="30" width="180" height="170" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="340" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">JORDFELSBRYTARE</text>
                <circle id="jfb-led" cx="340" cy="115" r="14" fill="#334155" stroke="#94a3b8" stroke-width="2"/>

                <circle class="terminal" data-id="jfb-in-L" data-color="#b45309" cx="275" cy="90" r="8" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="290" y="94" fill="#fbbf24" font-size="11">1 (L in)</text>

                <circle class="terminal" data-id="jfb-in-N" data-color="#3b82f6" cx="275" cy="150" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="290" y="154" fill="#60a5fa" font-size="11">N (in)</text>

                <circle class="terminal" data-id="jfb-out-L" data-color="#b45309" cx="405" cy="90" r="8" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="390" y="94" fill="#fbbf24" font-size="11" text-anchor="end">2 (L ut)</text>

                <circle class="terminal" data-id="jfb-out-N" data-color="#3b82f6" cx="405" cy="150" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="390" y="154" fill="#60a5fa" font-size="11" text-anchor="end">N (ut)</text>

                <!-- Utgående Grupp -->
                <rect x="520" y="30" width="190" height="170" rx="8" fill="#1e293b" stroke="#eab308" stroke-width="2"/>
                <text x="615" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">GRUPP 1 (230V)</text>

                <circle class="terminal" data-id="grp-L" data-color="#b45309" cx="545" cy="90" r="8" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="560" y="94" fill="#fbbf24" font-size="12">L (Säkring B10)</text>

                <circle class="terminal" data-id="grp-N" data-color="#3b82f6" cx="545" cy="135" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="560" y="139" fill="#60a5fa" font-size="12">N (N-skena ut)</text>

                <circle class="terminal" data-id="grp-PE" data-color="#22c55e" cx="545" cy="175" r="8" fill="#22c55e" stroke="#facc15" stroke-width="2"/>
                <text x="560" y="179" fill="#4ade80" font-size="12">PE (Skyddsjord)</text>
            `,
            validate: () => {
                if (areNodesConnected(['inc-L1'], ['inc-PEN', 'pe-bar-1', 'pe-bar-2', 'pe-bar-3', 'jfb-in-N', 'jfb-out-N', 'grp-N', 'grp-PE'])) {
                    return { ok: false, msg: "💥 KORTSLUTNING! Fas (L1) är kopplad mot PEN, N eller PE." };
                }
                if (!hasDirectWire('inc-PEN', 'pe-bar-1') && !hasDirectWire('inc-PEN', 'pe-bar-2') && !hasDirectWire('inc-PEN', 'pe-bar-3')) {
                    return { ok: false, msg: "❌ Enligt TN-C-S måste inkommande PEN-ledare anslutas direkt till PE-skenan först!" };
                }
                if (!areNodesConnected(['pe-bar-1', 'pe-bar-2', 'pe-bar-3'], ['jfb-in-N'])) {
                    return { ok: false, msg: "❌ Gör en PEN-uppdelning genom att bygla från PE-skenan upp till JFB:ns ingång N (in)." };
                }
                if (areNodesConnected(['pe-bar-1', 'pe-bar-2', 'pe-bar-3'], ['jfb-out-N', 'grp-N'])) {
                    return { ok: false, msg: "❌ FEL! N och PE får ALDRIG kopplas ihop efter jordfelsbrytaren – då löser JFB ut direkt!" };
                }
                if (!areNodesConnected(['inc-L1'], ['jfb-in-L'])) {
                    return { ok: false, msg: "❌ Anslut inkommande L1 till JFB:ns ingång 1 (L in)." };
                }
                if (!areNodesConnected(['jfb-out-L'], ['grp-L']) || !areNodesConnected(['jfb-out-N'], ['grp-N'])) {
                    return { ok: false, msg: "❌ Gruppens L och N måste matas från JFB:ns utgångar (2 och N ut)." };
                }
                if (!areNodesConnected(['pe-bar-1', 'pe-bar-2', 'pe-bar-3'], ['grp-PE'])) {
                    return { ok: false, msg: "❌ Gruppens skyddsjord (PE) saknas – anslut den direkt till PE-skenan (aldrig genom JFB)." };
                }

                document.getElementById('jfb-led').setAttribute('fill', '#22c55e');
                return { ok: true, msg: "✅ Helt rätt TN-C-S-koppling! PEN delas upp på PE-skenan, JFB skyddar gruppen och PE går förbi JFB." };
            }
        }
    },

    mod5: {
        shortTag: "Modul 8 • Brytare & Uttag",
        label: "Modul 8: Elinstallation, brytare, uttag och belysning",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 8: Elinstallation, brytare, uttag och belysning</h2>
            <p class="intro">Här jämför du vanliga uttag och apparater för att styra belysning från en eller flera platser. Exemplen är förenklade; kontrollera alltid den aktuella apparatens märkning och tillverkarens anvisningar.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>🔀 Så fungerar en trappströmställare (6-omkopplare)</h3>
                    <ul>
                        <li><strong>P-plinten (L / pil in):</strong> Gemensam kontakt som växlar mellan de två utgångarna.</li>
                        <li><strong>Strömställare 1:</strong> Inkommande <strong>fas (L)</strong> ansluts till <strong>P</strong>. Två <strong>mellantrådar</strong> dras mellan utgångarna (1–1 och 2–2) till Strömställare 2.</li>
                        <li><strong>Strömställare 2:</strong> Från dess <strong>P-plint</strong> går <strong>tändtråden</strong> upp till lampans fasplint (L).</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🔌 Vägguttag + Trappkoppling i samma dosa</h3>
                    <ul>
                        <li>Vägguttaget ska ha <strong>konstant spänning</strong> (oberoende av strömbrytaren!).</li>
                        <li>Därför tas fasen vidare från strömställarens <strong>P-plint</strong> (eller direkt från kopplingsdosans L) till uttagets fasplint (L).</li>
                        <li><strong>Nolla (N, blå)</strong> och <strong>Skyddsjord (PE, gul/grön)</strong> dras direkt till uttaget samt till lampan (aldrig genom enpolig brytare!).</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>💡 DCL-lamputtag</h3>
                    <p>DCL är ett anslutningssystem för belysningsarmaturer med ett DCL-lamputtag och en passande DCL-stickpropp. Skilj på själva uttaget och armaturen som ansluts till det.</p>
                    <ul>
                        <li>Följ uttagets märkningar för fas (L), neutralledare (N) och skyddsjord (PE) och kontrollera skyddsjordens funktion. Fasmatningen kan vara styrd av en strömställare.</li>
                        <li>Kontrollera uttagets och armaturens skyddsklass, jordkrav och kompatibilitet. En dubbelisolerad armatur, klass II, är inte samma sak som en skyddsjordad armatur, klass I.</li>
                        <li>Använd produktens anvisningar och kontrollera den faktiska installationen. Utseende och märkning kan skilja sig mellan produkter.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🔀 Dubbeltrapp och korskoppling</h3>
                    <p><strong>Dubbeltrapp</strong> innehåller två separata trappomkopplare i samma apparat. De kan exempelvis ingå i var sin krets för två belysningsgrupper. Håll isär respektive gemensamma kontakt och mellantrådar enligt apparatens märkning.</p>
                    <p><strong>Korskoppling</strong> används för att styra samma belysning från tre eller fler platser. En korsomkopplare placeras mellan två trappomkopplare; fler korsomkopplare kan ge fler styrplatser.</p>
                    <figure class="schematic-example">
                        <svg viewBox="0 0 400 130" role="img" aria-label="Korsomkopplarens två lägen: till vänster går två förbindelser rakt genom, till höger växlas de korsvis. Korsningen i bilden är inte en elektrisk knutpunkt.">
                            <g fill="none" stroke="#0f172a" stroke-width="2.5">
                                <rect x="45" y="20" width="100" height="75" rx="4"/><path d="M 15 43 H 175 M 15 72 H 175"/>
                                <rect x="255" y="20" width="100" height="75" rx="4"/><path d="M 225 43 H 255 L 355 72 H 385 M 225 72 H 255 L 355 43 H 385"/>
                            </g>
                            <g fill="#0f172a" font-size="14" font-family="sans-serif" text-anchor="middle"><text x="95" y="120">Rakt läge</text><text x="305" y="120">Korsat läge</text></g>
                        </svg>
                        <figcaption>Principbild av korsomkopplarens två lägen. De korsande linjerna är inte förbundna i mitten.</figcaption>
                    </figure>
                </div>
                <div class="card">
                    <h3>🎛️ Dimmer och rörelsevakt</h3>
                    <ul>
                        <li><strong>Dimmer:</strong> reglerar ljusstyrkan för kompatibel belysning. Kontrollera ljuskälla eller drivdon, dimmerteknik och tillåtet belastningsområde; alla LED-lampor är inte dimbara.</li>
                        <li><strong>Rörelsevakt:</strong> styr belysningen när sensorn registrerar rörelse. Räckvidd, tidsfördröjning, ljusnivå och lämplig kapsling beror på modell och placering.</li>
                        <li>Olika dimrar och rörelsevakter har olika anslutnings- och matningskrav; vissa behöver neutralledare och andra inte. Följ alltid det aktuella kopplingsschemat.</li>
                    </ul>
                    <p>Kontrollera spänningslöshet enligt gällande säkerhetsrutiner. Arbete på en fast installation ska utföras av personer och företag som har rätt förutsättningar enligt gällande regler.</p>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vad heter de två ledarna som går mellan två trappströmställare?", a: "Mellantrådar" },
            { q: "Vilken plint på trappströmställare 1 ansluts inkommande fas (L) till?", a: "P-plinten (ibland märkt L eller med röd pil in)" },
            { q: "Vilken ledare går från P-plinten på trappströmställare 2 till taklampan?", a: "Tändtråden" },
            { q: "Får neutralledaren (N) brytas i en vanlig enpolig strömställare?", a: "Nej, i enpoliga kretsar bryts alltid fasledaren så att lampan inte är spänningsförande när den är släckt." },
            { q: "Varifrån tar man fas till ett vägguttag som sitter under en strömbrytare?", a: "Från den fasta fasen (P-plinten på första brytaren eller direkt från kopplingsdosan) – aldrig från tändtråden!" },
            { q: "Vad används ett DCL-lamputtag till?", a: "Att ansluta en belysningsarmatur med en passande DCL-stickpropp. Kontrollera skyddsklass och jordkrav." },
            { q: "Vad innehåller en dubbeltrapp?", a: "Två separata trappomkopplare i samma apparat, som kan användas i var sin styrkrets." },
            { q: "När används en korsomkopplare?", a: "Mellan två trappomkopplare för att styra samma belysning från tre eller fler platser." },
            { q: "Vad växlar en korsomkopplare mellan?", a: "Ett rakt och ett korsat läge för två separata förbindelser." },
            { q: "Vad ska kontrolleras innan en LED-lampa används med en dimmer?", a: "Att ljuskällan eller drivdonet är dimbart och kompatibelt med dimmern samt ligger inom dess belastningsområde." },
            { q: "Behöver alla rörelsevakter och dimrar neutralledare?", a: "Nej. Matnings- och anslutningskrav varierar mellan modeller; kontrollera produktens kopplingsschema." }
        ],
        quiz: [
            {
                q: "Vad används ett DCL-lamputtag främst till?",
                options: ["Att ansluta en armatur med passande DCL-stickpropp", "Att ansluta en spis med Perilex-stickpropp", "Att ansluta en styrkabel till en dimmer", "Att ansluta en vanlig skyddsjordad stickpropp utan adapter"],
                correct: 0,
                exp: "DCL är ett anslutningssystem för belysningsarmaturer. Kontrollera även skyddsklass och jordkrav."
            },
            {
                q: "Hur många separata trappomkopplare finns i en dubbeltrapp?",
                options: ["En trappomkopplare och en korsomkopplare", "En trappomkopplare", "Två trappomkopplare", "Fyra trappomkopplare"],
                correct: 2,
                exp: "Dubbeltrappen innehåller två separata trappomkopplare i samma apparat."
            },
            {
                q: "Vilken kombination kan styra samma belysning från tre platser?",
                options: ["Två trappomkopplare och en korsomkopplare", "Två enpoliga brytare i serie och en korsomkopplare", "En trappomkopplare och två enpoliga brytare i serie", "Två korsomkopplare utan trappomkopplare"],
                correct: 0,
                exp: "En korsomkopplare mellan två trappomkopplare ger ytterligare en styrplats."
            },
            {
                q: "Vad gör korsomkopplaren med de två förbindelserna?",
                options: ["Förbinder båda ledarna permanent med varandra", "Växlar mellan rakt och korsat läge", "Bryter en av ledarna men lämnar alltid den andra obruten", "Växlar en gemensam anslutning mellan två utgångar"],
                correct: 1,
                exp: "De två förbindelserna växlas antingen rakt igenom eller korsvis utan att förenas med varandra."
            },
            {
                q: "Vad behöver du kontrollera när en LED-ljuskälla ska användas med en dimmer?",
                options: ["Endast att ljuskällans sockel passar", "Att ljuskällan eller drivdonet är dimbart och kompatibelt med dimmern", "Endast att dimmerns märkström överstiger säkringens", "Att ljuskällans märkeffekt överstiger dimmerns högsta angivna last"],
                correct: 1,
                exp: "Dimbara ljuskällor och drivdon måste passa dimmerns teknik och tillåtna belastningsområde."
            },
            {
                q: "Vad avgör om en viss rörelsevakt behöver en neutralledare för sin funktion?",
                options: ["Att alla rörelsevakter kräver neutralledare", "Den aktuella produktens kopplingsschema och matningskrav", "Att alla rörelsevakter matas enbart via skyddsledaren", "Att antalet anslutna lampor ensamt avgör neutralledarbehovet"],
                correct: 1,
                exp: "Anslutnings- och matningskrav skiljer sig mellan modeller. Följ tillverkarens anvisningar."
            },
            {
                q: "Vad ska du kontrollera när du väljer en rörelsevakt för en viss plats?",
                options: ["Räckvidd, funktion, anslutningskrav och lämplig kapsling", "Enbart detekteringsvinkeln, oavsett placering", "Enbart märkspänningen, oavsett belastning och miljö", "Enbart kapslingsklassen, oavsett räckvidd och anslutningar"],
                correct: 0,
                exp: "Placering, detektering, inställningar, matning och miljökrav behöver passa den aktuella produkten."
            }
        ],
        lab: {
            title: "Praktisk Övning: Koppla Trappkoppling + Vägguttag",
            desc: "Koppla ihop kretsen så att lampan kan tändas/släckas från båda trappströmställarna och vägguttaget har konstant 230 V och skyddsjord.",
            svgHTML: `
                <rect x="20" y="30" width="140" height="160" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
                <text x="90" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">MATNING 230V</text>
                <circle class="terminal" data-id="src-L" data-color="#b45309" cx="135" cy="90" r="8" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="115" y="94" fill="#fbbf24" font-size="12" text-anchor="end">L (Fas)</text>
                <circle class="terminal" data-id="src-N" data-color="#3b82f6" cx="135" cy="130" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="115" y="134" fill="#60a5fa" font-size="12" text-anchor="end">N (Nolla)</text>
                <circle class="terminal" data-id="src-PE" data-color="#22c55e" cx="135" cy="170" r="8" fill="#22c55e" stroke="#facc15" stroke-width="2"/>
                <text x="115" y="174" fill="#4ade80" font-size="12" text-anchor="end">PE (Jord)</text>

                <rect x="240" y="30" width="150" height="170" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="315" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">TRAPP 1</text>
                <circle class="terminal" data-id="sw1-P" data-color="#b45309" cx="265" cy="115" r="8" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="280" y="119" fill="#f8fafc" font-size="12">P</text>
                <circle class="terminal" data-id="sw1-1" data-color="#f8fafc" cx="365" cy="90" r="8" fill="#94a3b8" stroke="#fff" stroke-width="2"/>
                <text x="350" y="94" fill="#f8fafc" font-size="12" text-anchor="end">1</text>
                <circle class="terminal" data-id="sw1-2" data-color="#f8fafc" cx="365" cy="150" r="8" fill="#94a3b8" stroke="#fff" stroke-width="2"/>
                <text x="350" y="154" fill="#f8fafc" font-size="12" text-anchor="end">2</text>

                <rect x="460" y="30" width="150" height="170" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="535" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">TRAPP 2</text>
                <circle class="terminal" data-id="sw2-1" data-color="#f8fafc" cx="485" cy="90" r="8" fill="#94a3b8" stroke="#fff" stroke-width="2"/>
                <text x="500" y="94" fill="#f8fafc" font-size="12">1</text>
                <circle class="terminal" data-id="sw2-2" data-color="#f8fafc" cx="485" cy="150" r="8" fill="#94a3b8" stroke="#fff" stroke-width="2"/>
                <text x="500" y="154" fill="#f8fafc" font-size="12">2</text>
                <circle class="terminal" data-id="sw2-P" data-color="#f97316" cx="585" cy="115" r="8" fill="#f97316" stroke="#fff" stroke-width="2"/>
                <text x="570" y="119" fill="#f8fafc" font-size="12" text-anchor="end">P</text>

                <rect x="690" y="30" width="160" height="170" rx="8" fill="#1e293b" stroke="#eab308" stroke-width="2"/>
                <text x="770" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">TAKLAMPA</text>
                <circle id="lamp-bulb" cx="795" cy="120" r="24" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
                <circle class="terminal" data-id="lamp-L" data-color="#f97316" cx="715" cy="95" r="8" fill="#f97316" stroke="#fff" stroke-width="2"/>
                <text x="730" y="99" fill="#f8fafc" font-size="12">L</text>
                <circle class="terminal" data-id="lamp-N" data-color="#3b82f6" cx="715" cy="135" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="730" y="139" fill="#60a5fa" font-size="12">N</text>
                <circle class="terminal" data-id="lamp-PE" data-color="#22c55e" cx="715" cy="175" r="8" fill="#22c55e" stroke="#facc15" stroke-width="2"/>
                <text x="730" y="179" fill="#4ade80" font-size="12">PE</text>

                <rect x="240" y="260" width="220" height="160" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="2"/>
                <text x="350" y="285" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">JORDAT VÄGGUTTAG</text>
                <circle id="socket-indicator" cx="415" cy="345" r="18" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
                <circle class="terminal" data-id="sock-L" data-color="#b45309" cx="275" cy="315" r="8" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="290" y="319" fill="#fbbf24" font-size="12">L</text>
                <circle class="terminal" data-id="sock-N" data-color="#3b82f6" cx="275" cy="355" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="290" y="359" fill="#60a5fa" font-size="12">N</text>
                <circle class="terminal" data-id="sock-PE" data-color="#22c55e" cx="275" cy="395" r="8" fill="#22c55e" stroke="#facc15" stroke-width="2"/>
                <text x="290" y="399" fill="#4ade80" font-size="12">PE</text>
            `,
            validate: () => {
                if (areNodesConnected(['src-L'], ['src-N', 'src-PE']) || areNodesConnected(['src-N'], ['src-PE'])) {
                    return { ok: false, msg: "💥 KORTSLUTNING! Du har kopplat ihop fas, nolla eller skyddsjord direkt med varandra." };
                }
                if (!areNodesConnected(['src-L'], ['sw1-P'])) {
                    return { ok: false, msg: "❌ Inkommande fas (L) måste anslutas till P-plinten på Trapp 1." };
                }
                const straight = hasDirectWire('sw1-1', 'sw2-1') && hasDirectWire('sw1-2', 'sw2-2');
                const crossed = hasDirectWire('sw1-1', 'sw2-2') && hasDirectWire('sw1-2', 'sw2-1');
                if (!straight && !crossed) {
                    return { ok: false, msg: "❌ Mellantrådarna mellan Trapp 1 (plint 1 & 2) och Trapp 2 (plint 1 & 2) saknas eller är felkopplade." };
                }
                if (!areNodesConnected(['sw2-P'], ['lamp-L'])) {
                    return { ok: false, msg: "❌ Tändtråden från P-plinten på Trapp 2 till lampans L-plint saknas." };
                }
                if (!areNodesConnected(['src-N'], ['lamp-N']) || !areNodesConnected(['src-PE'], ['lamp-PE'])) {
                    return { ok: false, msg: "❌ Lampan saknar neutralledare (N) eller skyddsjord (PE)." };
                }
                if (!areNodesConnected(['src-L'], ['sock-L'])) {
                    return { ok: false, msg: "❌ Vägguttaget saknar fast fas (L). Koppla från Matning L eller Trapp 1 (P)." };
                }
                if (!areNodesConnected(['src-N'], ['sock-N']) || !areNodesConnected(['src-PE'], ['sock-PE'])) {
                    return { ok: false, msg: "❌ Vägguttaget saknar neutralledare (N) eller skyddsjord (PE)." };
                }

                document.getElementById('lamp-bulb').setAttribute('fill', '#facc15');
                document.getElementById('socket-indicator').setAttribute('fill', '#22c55e');
                return { ok: true, msg: "✅ Perfekt installation! Trappkopplingen fungerar och vägguttaget har konstant 230 V samt skyddsjord." };
            }
        }
    },

    mod6: {
        shortTag: "Modul 6 • Kabel & Säkring",
        label: "Modul 6: Kabeldimensionering, säkringar och utlösningsvillkor",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 6: Kabeldimensionering, säkringar och utlösningsvillkor</h2>
            <p class="intro">En kabel får aldrig bli så varm att isoleringen skadas, och vid kortslutning måste säkringen lösa ut blixtsnabbt.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>🔌 Standardareor &amp; Säkringar (Tumregler)</h3>
                    <p>Vid normal förläggning (t.ex. i rör eller klamrad på vägg, max ca 30 °C omgivning):</p>
                    <ul>
                        <li><strong>1,5 mm² Cu:</strong> Avsäkras med max <strong>10 A</strong> (ibland 13 A vid gynnsam förläggning).</li>
                        <li><strong>2,5 mm² Cu:</strong> Avsäkras med max <strong>16 A</strong>.</li>
                        <li><strong>4 mm² Cu:</strong> Avsäkras med max <strong>20 A</strong>.</li>
                        <li><strong>6 mm² Cu:</strong> Avsäkras med max <strong>25 A</strong>.</li>
                        <li><strong>10 mm² Cu:</strong> Avsäkras med max <strong>35 A – 50 A</strong> (beroende på förläggningssätt).</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🌡️ Reduktionsfaktorer (När måste du gå upp i area?)</h3>
                    <p>En kabels strömvärde minskar (måste reduceras) om värmen inte leds bort:</p>
                    <ul>
                        <li><strong>Förläggning i värmeisolering:</strong> Kyler dåligt (förläggningssätt A1/A2) – kan kräva grövre area.</li>
                        <li><strong>Anhopning:</strong> Flera belastade kablar ligger tätt tillsammans i samma rör eller på samma kabelstege.</li>
                        <li><strong>Hög omgivningstemperatur:</strong> T.ex. i pannrum eller ovanför undertak (> 30 °C).</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>⚡ Utlösningsvillkoret &amp; Spänningsfall</h3>
                    <ul>
                        <li><strong>Utlösningsvillkoret (0,4 s):</strong> Vid stum kortslutning mellan fas och PE längst ut på kabeln måste säkringen lösa ut inom <strong>0,4 sekunder</strong> för 230 V slutkretsar.</li>
                        <li><strong>Spänningsfall (ΔU):</strong> Bör normalt inte överstiga <strong>4 %</strong> från anslutningspunkt till förbrukare (ca 9 V vid 230 V).</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🔌 Ledarval för belysningsstyrning</h3>
                    <ul>
                        <li>Utgå från apparaternas kopplingsscheman och räkna de ledarfunktioner som behövs i varje del av installationen, exempelvis fast fas, tändtråd, mellantrådar, neutralledare och skyddsledare.</li>
                        <li>Dubbeltrapp och korskoppling kan kräva fler styrledare än en enkel brytning. Antalet beror på kretsens utformning och förläggning – välj inte kabel enbart utifrån apparatens namn.</li>
                        <li>Kontrollera om dimmern eller rörelsevakten behöver neutralledare och om dimmer, drivdon och ljuskälla är kompatibla. Följ produktens krav på belastning.</li>
                        <li>Kontrollera area, skydd, spänningsfall, förläggningssätt och miljö för hela kretsen. Skyddsledaren får inte användas som styrledare.</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vilken ledararea krävs normalt för en 16 A grupp av koppar?", a: "2,5 mm² Cu" },
            { q: "Vilken ledararea används normalt för en 10 A belysnings-/uttagsgrupp?", a: "1,5 mm² Cu" },
            { q: "Inom vilken tid måste säkringen lösa ut vid kortslutning på en 230 V slutkrets (utlösningsvillkoret)?", a: "Högst 0,4 sekunder" },
            { q: "Vad händer med en kabels tillåtna belastningsström om den förläggs inbäddad i mineralull (värmeisolering)?", a: "Den sjunker kraftigt eftersom värmen inte leds bort – ofta måste man gå upp en ledararea." },
            { q: "Varför kan en mycket lång kabel kräva grövre area än 1,5 mm² trots att lasten bara är 6 A?", a: "För att klara utlösningsvillkoret (tillräckligt hög kortslutningsström) och undvika för stort spänningsfall." },
            { q: "Vad avgör hur många ledare som behövs i en del av en belysningsinstallation?", a: "Kretsens uppbyggnad och apparaternas anslutningskrav, inklusive eventuella styrledare, N och PE." },
            { q: "Får skyddsledaren användas som en extra mellantråd?", a: "Nej. Skyddsledaren ska inte användas som styrledare." }
        ],
        quiz: [
            {
                q: "Du ska installera ett 16 A trefasuttag med en 20 meter lång EKLK/EXLQ-kabel klamrad på betongvägg. Vilken minsta ledararea krävs?",
                options: ["5G1,5 mm²", "5G2,5 mm²", "5G4 mm²", "5G6 mm²"],
                correct: 1,
                exp: "En 16 A-grupp kräver normalt 2,5 mm² kopparledare."
            },
            {
                q: "Varför måste man ta hänsyn till 'anhopning' när man lägger 8 stycken EKK-kablar tätt buntade på en kabelstege?",
                options: [
                    "Kablarnas magnetfält gör att deras märkspänning måste räknas ned",
                    "Kablarna värmer upp varandra så kylningen försämras, vilket sänker deras tillåtna strömvärde",
                    "Samförläggningen förbättrar värmeavledningen och höjer strömvärdet",
                    "Anhopning påverkar enbart spänningsfallet och inte kabeltemperaturen"
                ],
                correct: 1,
                exp: "Anhopning försämrar värmeavledningen och kräver reduktionsfaktor vid dimensioneringen."
            },
            {
                q: "Vilken dvärgbrytarkarakteristik väljer du normalt för en motor eller transformator med hög startström?",
                options: ["B-karakteristik", "C- eller D-karakteristik", "Z-karakteristik", "Enbart jordfelsbrytare"],
                correct: 1,
                exp: "C- (5–10×In) eller D-karakteristik (10–20×In) tål kortvariga startströmmar utan att lösa ut."
            },
            {
                q: "Vad kontrollerar du med utlösningsvillkoret?",
                options: [
                    "Att jordfelsbrytaren löser ut på 30 mA",
                    "Att kortslutningsströmmen längst bort i gruppen är tillräckligt hög för att säkringen ska lösa ut inom 0,4 s",
                    "Att isoleringen tål 500 V",
                    "Att fasföljden är rätt"
                ],
                correct: 1,
                exp: "Om kabeln är för lång eller klen blir kortslutningsströmmen för låg, och säkringen hinner inte bryta inom 0,4 sekunder."
            },
            {
                q: "Hur väljer du antalet ledare för en belysningsstyrning med exempelvis dubbeltrapp?",
                options: ["Utifrån antalet apparatdosor utan hänsyn till kretsens funktion", "Utifrån kretsens funktioner och apparaternas kopplingsscheman", "Utifrån enbart säkringens märkström", "Utifrån enbart antalet ljuskällor"],
                correct: 1,
                exp: "Räkna de ledarfunktioner som behövs i varje del av kretsen och kontrollera apparaternas anslutningskrav."
            },
            {
                q: "Kan en gulgrön skyddsledare användas som extra styrledare till en rörelsevakt?",
                options: ["Ja, om den är kort", "Ja, om ljuskällan är en LED", "Nej, skyddsledaren ska inte användas som styrledare", "Ja, om rörelsevakten sitter inomhus"],
                correct: 2,
                exp: "Skyddsledaren är avsedd för skyddsfunktionen och får inte användas som styrledare."
            }
        ]
    },

    mod7: {
        shortTag: "Modul 9 • Kontroll Del 6",
        label: "Modul 9: Kontroll före drifttagning (SS 436 40 00 del 6)",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 9: Kontroll före drifttagning (SS 436 40 00 del 6)</h2>
            <p class="intro">Innan en ny eller ändrad elinstallation får spänningssättas och lämnas över till kund MÅSTE den kontrolleras och dokumenteras.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>👀 1. Inspektion (Visuell kontroll – Spänningslöst)</h3>
                    <p>Utförs ALLTID före provning och spänningssättning:</p>
                    <ul>
                        <li>Rätt IP-klass för miljön?</li>
                        <li>Korrekt valda kablar och ledarareor?</li>
                        <li>Inga skadade isoleringar och bra dragavlastning i dosor/centraler?</li>
                        <li>Korrekt uppmärkning i centralen (gruppförteckning)?</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🔋 2. Provning – Spänningslöst</h3>
                    <ul>
                        <li><strong>Kontinuitet i skyddsledare (PE) och potentialutjämning:</strong> Mäts med ca 200 mA testström mellan huvudjordskena och alla skyddsjordade uttag/kapslingar. Ska visa lågt motstånd (normalt <strong>&lt; 1 Ω</strong>).</li>
                        <li><strong>Isolationsresistans (R_iso):</strong> Mäts med <strong>500 V DC</strong> (megger) mellan spänningsförande ledare och PE. Minsta godkända värde är <strong>≥ 1,0 MΩ</strong>!</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>⚡ 3. Provning – Spänningssatt</h3>
                    <ul>
                        <li><strong>Polaritet &amp; Fasföljd:</strong> Kontrollera att fas ligger på rätt plint (inte på lamphållarens gänga!) och att trefasuttag har högerfasföljd (L1-L2-L3).</li>
                        <li><strong>Kontroll av automatisk frånkoppling (Förimpedans Zs):</strong> Mäts längst bort i gruppen för att verifiera att kortslutningsströmmen (Ik) löser säkringen inom 0,4 s.</li>
                        <li><strong>Provning av jordfelsbrytare (JFB):</strong> Mät utlösningstid (&lt; 40 ms vid 5×IΔn eller &lt; 300 ms vid 1×IΔn) samt utlösningsström (15–30 mA).</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vilket är det lägsta godkända värdet vid isolationsprovning (R_iso) på en 230/400 V-anläggning?", a: "1,0 MΩ (mätt med 500 V DC testspänning)" },
            { q: "Vilken testspänning används vid isolationsprovning av en vanlig 230/400 V elinstallation?", a: "500 V likspänning (DC)" },
            { q: "Vilken mätning görs ALLTID allra först under provningen (spänningslöst)?", a: "Kontinuitet i skyddsledare (PE) – så att man vet att jorden är hel innan man skickar ut 500 V!" },
            { q: "Varför måste man ibland koppla bort överspänningsskydd och LED-drivdon innan isolationsprovning?", a: "500 V DC kan skada känslig elektronik eller ge ett falskt lågt mätvärde (< 1 MΩ)." },
            { q: "Vad heter den del i SS 436 40 00 som styr kontroll före drifttagning?", a: "Del 6 (Verifiering / Kontroll)" }
        ],
        quiz: [
            {
                q: "I vilken ordning ska kontroll före drifttagning alltid genomföras?",
                options: [
                    "1. Spänningssätt, 2. Mät isolation, 3. Inspektion",
                    "1. Inspektion (visuellt), 2. Spänningslös provning (PE-kontinuitet & isolation), 3. Spänningssatt provning",
                    "1. Spänningslös provning, 2. Visuell inspektion, 3. Spänningssatt provning",
                    "1. Spänningssatt provning, 2. Visuell inspektion, 3. Spänningslös provning"
                ],
                correct: 1,
                exp: "Man inspekterar alltid först, mäter sedan spänningslöst (PE-kontinuitet före isolation) och spänningssätter sist."
            },
            {
                q: "Du isolationsprovar en nyinstallerad grupp med 500 V DC och instrumentet visar 0,15 MΩ. Vad innebär det?",
                options: [
                    "Godkänt, gränsen är 0,1 MΩ",
                    "Underkänt! Värdet måste vara minst 1,0 MΩ – felsök efter skadad kabel eller inkopplad elektronik",
                    "Godkänt om gruppen har jordfelsbrytare",
                    "Underkänt endast om gruppen är avsedd för utomhusbruk"
                ],
                correct: 1,
                exp: "Enligt SS 436 40 00 är minsta godkända isolationsresistans 1,0 MΩ."
            },
            {
                q: "Vilken spänning och ström använder installationstestaren när du mäter kontinuitet i skyddsledaren (PE)?",
                options: [
                    "500 V DC och 1 mA",
                    "4–24 V och minst 200 mA testström",
                    "400 V AC och 16 A",
                    "1 000 V DC"
                ],
                correct: 1,
                exp: "Kontinuitetsprovning görs med låg spänning (4–24 V) och minst 200 mA för att bränna igenom eventuella oxidskikt på skruvförband."
            },
            {
                q: "Vad kontrollerar du med en fasföljdsprovare i ett nyinstallerat 400 V CEE-uttag?",
                options: [
                    "Att spänningen är exakt 230 V",
                    "Att faserna L1, L2 och L3 ligger i rätt rotationsriktning (högerfasföljd) så trefasmotorer inte går baklänges",
                    "Att isolationsresistansen är > 1 MΩ",
                    "Att jordfelsbrytaren löser ut"
                ],
                correct: 1,
                exp: "Fel fasföljd gör att trefasmotorer roterar åt fel håll, vilket kan förstöra pumpar, fläktar och maskiner."
            }
        ]
    },

    mod8: {
        shortTag: "Modul 10 • Trefas & Motor",
        label: "Modul 10: Trefas (400 V), Y/D-koppling och motorskydd",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 10: Trefas (400 V), Y/D-koppling och motorskydd</h2>
            <p class="intro">Inom industri och fastighetsteknik drivs fläktar, pumpar och maskiner av trefas asynkronmotorer. Att kunna läsa en motortypskylt är en nyckelkunskap.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>🔺 Y-koppling (Stjärna) vs D-koppling (Triangel)</h3>
                    <p>I motorns kopplingslåda finns 6 plintar (U1, V1, W1 samt W2, U2, V2) och 3 kopplingsbleck:</p>
                    <ul>
                        <li><strong>Y-koppling (Stjärnkoppling):</strong> Blecken ligger horisontellt över W2–U2–V2 (bildar en stjärnpunkt). Varje lindning får fasspänningen <strong>230 V</strong> (400 / √3).</li>
                        <li><strong>D-koppling (Triangelkoppling):</strong> Blecken ligger vertikalt (U1–W2, V1–U2, W1–V2). Varje lindning får huvudspänningen <strong>400 V</strong>.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🏷️ Så läser du motorns typskylt!</h3>
                    <p>En motor märkt <strong>230 / 400 V  Δ / Y</strong> i vårt svenska 400 V trefasnät:</p>
                    <ul>
                        <li>Det lägre talet (230 V) är alltid lindningens märkspänning!</li>
                        <li>Eftersom vårt nät är 400 V måste motorn kopplas i <strong>Y (Stjärna)</strong> så att varje lindning får 230 V. (D-kopplas den på 400 V brinner lindningarna upp!).</li>
                        <li>Är motorn däremot märkt <strong>400 / 690 V  Δ / Y</strong> ska den i vårt 400 V-nät kopplas i <strong>D (Triangel)</strong>.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🔄 Ändra rotationsriktning &amp; Motorskydd</h3>
                    <ul>
                        <li><strong>Byta håll på en trefasmotor:</strong> Skifta plats på <strong>två valfria faser</strong> (t.ex. L1 och L2).</li>
                        <li><strong>Motorskydd:</strong> Ställs in exakt på motorns <strong>märkström (I_N)</strong> som står på typskylten för aktuell koppling (Y eller D).</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Hur ska en trefasmotor märkt '230/400 V Δ/Y' kopplas i ett svenskt 400 V trefasnät?", a: "Y-kopplas (Stjärnkopplas), så att varje motorlindning får 230 V." },
            { q: "Hur ska en större trefasmotor märkt '400/690 V Δ/Y' kopplas i ett svenskt 400 V trefasnät?", a: "D-kopplas (Triangelkopplas), så att varje motorlindning får 400 V." },
            { q: "Hur ändrar du rotationsriktningen på en trefas asynkronmotor?", a: "Skifta plats på två av faserna (t.ex. L1 och L2)." },
            { q: "Vilket värde ställer du in motorskyddet på?", a: "Exakt på motorns märkström (A) som står angiven på typskylten." },
            { q: "Vad är förhållandet mellan huvudspänning (400 V) och fasspänning (230 V)?", a: "√3 (ca 1,73). 230 V × 1,732 = 400 V." }
        ],
        lab: {
            title: "Praktisk Övning: Y-koppla 230/400 V Trefasmotor på 400 V Nät",
            desc: "Motorn är märkt 230/400 V (Δ/Y). Anslut L1, L2, L3 och PE samt placera kopplingsblecken så att motorn blir Y-kopplad (stjärnpunkt på W2–U2–V2).",
            svgHTML: `
                <!-- 400V Trefasmatning -->
                <rect x="20" y="30" width="170" height="220" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
                <text x="105" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">TREFAS 400V</text>

                <circle class="terminal" data-id="m-L1" data-color="#b45309" cx="165" cy="90" r="8" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="150" y="94" fill="#fbbf24" font-size="12" text-anchor="end">L1 (Brun)</text>

                <circle class="terminal" data-id="m-L2" data-color="#94a3b8" cx="165" cy="130" r="8" fill="#1e293b" stroke="#fff" stroke-width="2"/>
                <text x="150" y="134" fill="#cbd5e1" font-size="12" text-anchor="end">L2 (Svart)</text>

                <circle class="terminal" data-id="m-L3" data-color="#64748b" cx="165" cy="170" r="8" fill="#64748b" stroke="#fff" stroke-width="2"/>
                <text x="150" y="174" fill="#94a3b8" font-size="12" text-anchor="end">L3 (Grå)</text>

                <circle class="terminal" data-id="m-PE" data-color="#22c55e" cx="165" cy="215" r="8" fill="#22c55e" stroke="#facc15" stroke-width="2"/>
                <text x="150" y="219" fill="#4ade80" font-size="12" text-anchor="end">PE (Jord)</text>

                <!-- Motor Kopplingslåda -->
                <rect x="280" y="30" width="460" height="340" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="510" y="58" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">MOTORPLINT (TYPSKYLT: 230/400 V Δ/Y)</text>
                <rect id="motor-badge" x="425" y="72" width="170" height="24" rx="4" fill="#334155"/>
                <text id="motor-badge-text" x="510" y="88" fill="#cbd5e1" font-size="11" text-anchor="middle">EJ INKOPPLAD</text>

                <!-- Övre rad (W2, U2, V2) -->
                <circle class="terminal" data-id="W2" data-color="#facc15" cx="380" cy="150" r="10" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="380" y="130" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">W2</text>

                <circle class="terminal" data-id="U2" data-color="#facc15" cx="510" cy="150" r="10" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="510" y="130" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">U2</text>

                <circle class="terminal" data-id="V2" data-color="#facc15" cx="640" cy="150" r="10" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="640" y="130" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">V2</text>

                <!-- Nedre rad (U1, V1, W1) -->
                <circle class="terminal" data-id="U1" data-color="#b45309" cx="380" cy="270" r="10" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="380" y="302" fill="#fbbf24" font-size="13" font-weight="bold" text-anchor="middle">U1</text>

                <circle class="terminal" data-id="V1" data-color="#94a3b8" cx="510" cy="270" r="10" fill="#1e293b" stroke="#fff" stroke-width="2"/>
                <text x="510" y="302" fill="#cbd5e1" font-size="13" font-weight="bold" text-anchor="middle">V1</text>

                <circle class="terminal" data-id="W1" data-color="#64748b" cx="640" cy="270" r="10" fill="#64748b" stroke="#fff" stroke-width="2"/>
                <text x="640" y="302" fill="#94a3b8" font-size="13" font-weight="bold" text-anchor="middle">W1</text>

                <!-- Skyddsjordskruv -->
                <circle class="terminal" data-id="motor-PE" data-color="#22c55e" cx="320" cy="330" r="9" fill="#22c55e" stroke="#facc15" stroke-width="2"/>
                <text x="340" y="334" fill="#4ade80" font-size="12">PE (Chassijord)</text>
            `,
            validate: () => {
                if (areNodesConnected(['m-L1'], ['m-L2', 'm-L3', 'm-PE', 'motor-PE']) ||
                    areNodesConnected(['m-L2'], ['m-L3', 'm-PE', 'motor-PE']) ||
                    areNodesConnected(['m-L3'], ['m-PE', 'motor-PE'])) {
                    return { ok: false, msg: "💥 KORTSLUTNING! Två faser är hopkopplade eller en fas ligger mot skyddsjord." };
                }
                if (!areNodesConnected(['m-L1'], ['U1']) || !areNodesConnected(['m-L2'], ['V1']) || !areNodesConnected(['m-L3'], ['W1'])) {
                    return { ok: false, msg: "❌ Anslut matningens L1 till U1, L2 till V1 och L3 till W1." };
                }
                if (!areNodesConnected(['m-PE'], ['motor-PE'])) {
                    return { ok: false, msg: "❌ Motorns chassi saknar skyddsjord (PE)!" };
                }
                const yConnected = areNodesConnected(['W2'], ['U2']) && areNodesConnected(['U2'], ['V2']);
                if (!yConnected) {
                    return { ok: false, msg: "❌ Kopplingsblecken saknas! För Y-koppling ska W2, U2 och V2 byglas ihop till en gemensam stjärnpunkt." };
                }

                document.getElementById('motor-badge').setAttribute('fill', '#22c55e');
                document.getElementById('motor-badge-text').setAttribute('fill', '#0f172a');
                document.getElementById('motor-badge-text').textContent = 'Y-KOPPLAD (400 V OK)';
                return { ok: true, msg: "✅ Snyggt! Motorn är korrekt Y-kopplad (stjärnpunkt på W2–U2–V2) och varje lindning får 230 V." };
            }
        }
    },

    mod9: {
        shortTag: "Modul 11 • Kontaktor & Styr",
        label: "Modul 11: Styrkretsar, kontaktorer (NO/NC) och hållkrets",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 11: Styrkretsar, kontaktorer (NO/NC) och hållkrets</h2>
            <p class="intro">I industrin styr man inte stora motorer direkt med tryckknappar. Istället används en klen styrkrets (ofta 24 V DC eller 230 V AC) som manövrerar en kontaktor.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>🧲 Kontaktorns uppbyggnad</h3>
                    <ul>
                        <li><strong>Spolen (A1 &amp; A2):</strong> När spänning läggs över A1 och A2 drar magneten och sluter kontakterna.</li>
                        <li><strong>Huvudkontakter (1–2, 3–4, 5–6):</strong> Tål hög ström (trefas till motorn).</li>
                        <li><strong>Hjälpkontakter:</strong> Används i styrkretsen. <strong>13–14 (NO)</strong> är slutande; <strong>21–22 (NC)</strong> är brytande.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🔄 Start / Stopp med Hållkrets (Självhållning)</h3>
                    <p>En återfjädrande startknapp sluter bara medan du håller fingret på den. För att kontaktorn ska fortsätta dra när du släpper knappen kopplas en <strong>hållkrets</strong>:</p>
                    <ul>
                        <li><strong>Stoppknapp (NC, 1–2):</strong> Kopplas i <strong>serie</strong> med spolen A1 (bryter strömmen när du trycker på stopp).</li>
                        <li><strong>Startknapp (NO, 3–4):</strong> Kopplas i serie efter stoppknappen fram till A1.</li>
                        <li><strong>Hållkontakt (13–14 NO):</strong> Kopplas <strong>parallellt</strong> över startknappen (3–4)! När spolen drar sluts 13–14 och "håller" strömmen till A1.</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vad heter anslutningsplintarna på en kontaktors magnetspole?", a: "A1 och A2" },
            { q: "Vilken kontakttyp används alltid till en Stoppknapp eller Nödstopp (NO eller NC)?", a: "NC (Normally Closed, slutsiffra 1–2) – så att kretsen bryts vid tryck eller kabelbrott." },
            { q: "Hur kopplas kontaktorns hjälpkontakt (13–14 NO) för att skapa en hållkrets?", a: "Parallellt över Startknappen (3–4)." },
            { q: "Varför använder man 24 V DC som styrspänning i moderna industriskåp istället för 230 V AC?", a: "Förhöjd personsäkerhet (klenspänning), enklare koppling mot PLC-system och lägre ljusbågsrisk." }
        ],
        lab: {
            title: "Praktisk Övning: Koppla Start/Stopp med Hållkrets (24 V DC)",
            desc: "Koppla styrkretsen så att Stoppknappen (NC) bryter kretsen, Startknappen (NO) drar kontaktorspolen (A1–A2) och hjälpkontakten (13–14) håller kretsen dragen.",
            svgHTML: `
                <rect x="20" y="30" width="150" height="150" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
                <text x="95" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">24V DC MATNING</text>
                <circle class="terminal" data-id="psu-plus" data-color="#ef4444" cx="145" cy="95" r="8" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="130" y="99" fill="#f87171" font-size="12" text-anchor="end">+24V</text>
                <circle class="terminal" data-id="psu-minus" data-color="#3b82f6" cx="145" cy="145" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="130" y="149" fill="#60a5fa" font-size="12" text-anchor="end">0V (-)</text>

                <rect x="230" y="30" width="140" height="130" rx="8" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
                <text x="300" y="55" fill="#f87171" font-size="13" font-weight="bold" text-anchor="middle">STOPP (NC)</text>
                <circle class="terminal" data-id="stop-1" data-color="#ef4444" cx="255" cy="100" r="8" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="270" y="104" fill="#f8fafc" font-size="12">1</text>
                <circle class="terminal" data-id="stop-2" data-color="#f97316" cx="345" cy="100" r="8" fill="#f97316" stroke="#fff" stroke-width="2"/>
                <text x="330" y="104" fill="#f8fafc" font-size="12" text-anchor="end">2</text>

                <rect x="430" y="30" width="140" height="130" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
                <text x="500" y="55" fill="#4ade80" font-size="13" font-weight="bold" text-anchor="middle">START (NO)</text>
                <circle class="terminal" data-id="start-3" data-color="#f97316" cx="455" cy="100" r="8" fill="#f97316" stroke="#fff" stroke-width="2"/>
                <text x="470" y="104" fill="#f8fafc" font-size="12">3</text>
                <circle class="terminal" data-id="start-4" data-color="#eab308" cx="545" cy="100" r="8" fill="#eab308" stroke="#fff" stroke-width="2"/>
                <text x="530" y="104" fill="#f8fafc" font-size="12" text-anchor="end">4</text>

                <rect x="630" y="30" width="210" height="360" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="735" y="55" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">KONTAKTOR K1</text>
                <rect id="contactor-status" x="685" y="70" width="100" height="24" rx="4" fill="#334155"/>
                <text id="contactor-text" x="735" y="86" fill="#cbd5e1" font-size="11" text-anchor="middle">VILOLÄGE</text>

                <text x="735" y="125" fill="#94a3b8" font-size="12" text-anchor="middle">Magnetspole</text>
                <circle class="terminal" data-id="k1-A1" data-color="#eab308" cx="660" cy="150" r="8" fill="#eab308" stroke="#fff" stroke-width="2"/>
                <text x="675" y="154" fill="#f8fafc" font-size="12">A1</text>
                <circle class="terminal" data-id="k1-A2" data-color="#3b82f6" cx="810" cy="150" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="795" y="154" fill="#60a5fa" font-size="12" text-anchor="end">A2</text>

                <text x="735" y="235" fill="#94a3b8" font-size="12" text-anchor="middle">Hjälpkontakt (NO)</text>
                <circle class="terminal" data-id="k1-13" data-color="#f97316" cx="660" cy="265" r="8" fill="#f97316" stroke="#fff" stroke-width="2"/>
                <text x="675" y="269" fill="#f8fafc" font-size="12">13</text>
                <circle class="terminal" data-id="k1-14" data-color="#eab308" cx="810" cy="265" r="8" fill="#eab308" stroke="#fff" stroke-width="2"/>
                <text x="795" y="269" fill="#f8fafc" font-size="12" text-anchor="end">14</text>
            `,
            validate: () => {
                if (areNodesConnected(['psu-plus'], ['psu-minus'])) {
                    return { ok: false, msg: "💥 KORTSLUTNING! +24V och 0V är direkt sammankopplade." };
                }
                if (!areNodesConnected(['psu-plus'], ['stop-1'])) {
                    return { ok: false, msg: "❌ Anslut +24V till Stoppknappens ingång (1) först så att Stopp bryter hela styrkretsen." };
                }
                if (!areNodesConnected(['stop-2'], ['start-3'])) {
                    return { ok: false, msg: "❌ Koppla utgången på Stopp (2) vidare till ingången på Start (3)." };
                }
                if (!areNodesConnected(['start-4'], ['k1-A1'])) {
                    return { ok: false, msg: "❌ Koppla utgången på Start (4) till kontaktorspolen A1." };
                }
                if (!areNodesConnected(['k1-A2'], ['psu-minus'])) {
                    return { ok: false, msg: "❌ Kontaktorspolen A2 måste anslutas till 0V (-) för att kretsen ska slutas." };
                }
                const holdStraight = areNodesConnected(['k1-13'], ['start-3']) && areNodesConnected(['k1-14'], ['start-4']);
                const holdCrossed = areNodesConnected(['k1-13'], ['start-4']) && areNodesConnected(['k1-14'], ['start-3']);
                if (!holdStraight && !holdCrossed) {
                    return { ok: false, msg: "❌ Hållkretsen saknas eller är fel! Hjälpkontakten 13–14 ska kopplas parallellt över Startknappen (3 och 4)." };
                }

                document.getElementById('contactor-status').setAttribute('fill', '#22c55e');
                document.getElementById('contactor-text').setAttribute('fill', '#0f172a');
                document.getElementById('contactor-text').textContent = 'DRAGEN (K1)';
                return { ok: true, msg: "✅ Utmärkt! Stopp ligger i serie, Start drar spolen A1–A2 och hjälpkontakten 13–14 skapar en perfekt självhållning." };
            }
        }
    },

    mod10: {
        shortTag: "Modul 12 • PLC & Automation",
        label: "Modul 12: Automation, PLC, PNP-givare och felsökning",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 12: Automation, PLC, PNP-givare och felsökning</h2>
            <p class="intro">Moderna maskiner och fastigheter styrs med PLC (Programmable Logic Controller). Här lär du dig hur givare och ställdon kopplas in.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>📡 3-tråds PNP-givare (Standard i Europa)</h3>
                    <p>Induktiva, kapacitiva och optiska givare använder färgkodade kablar enligt IEC:</p>
                    <ul>
                        <li><strong>Brun (BN):</strong> Matning <strong>+24 V DC</strong></li>
                        <li><strong>Blå (BU):</strong> Matning <strong>0 V (GND / M)</strong></li>
                        <li><strong>Svart (BK):</strong> <strong>Signalutgång</strong> – skickar ut +24 V till PLC-ingången (DI) när givaren aktiveras!</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🖥️ PLC-ingångar (DI) &amp; Utgångar (DO)</h3>
                    <ul>
                        <li><strong>Digital Ingång (DI / I0.0):</strong> Läser av "1" (+24 V) eller "0" (0 V) från tryckknappar och givare. PLC:ns referensplint (1M / COM) måste anslutas till 0 V för PNP-logik.</li>
                        <li><strong>Digital Utgång (DO / Q0.0):</strong> Skickar ut +24 V för att styra t.ex. en kontaktor, magnetventil eller signallampa.</li>
                        <li><strong>Felsökning:</strong> Använd lysdioderna på givaren och PLC-modulen! Lyser givarens diod men inte PLC-ingångens diod? Då är det kabelbrott eller glapp på svarta signaltråden.</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vilken funktion har de tre färgerna Brun, Blå och Svart på en 3-tråds PNP-givare?", a: "Brun = +24 V DC, Blå = 0 V, Svart = Signalutgång (+24 V vid detektering)" },
            { q: "Vad skiljer en PNP-givare från en NPN-givare?", a: "PNP växlar ut +24 V på signalkabeln (positiv logik, standard i Europa). NPN växlar mot 0 V." },
            { q: "Vad innebär en analog ingång (AI) på en PLC jämfört med en digital ingång (DI)?", a: "DI är bara PÅ/AV (24 V / 0 V). AI läser av ett steglöst värde, t.ex. 4–20 mA eller 0–10 V (temperatur, tryck, nivå)." },
            { q: "Varför används ofta 4–20 mA istället för 0–20 mA på analoga givare?", a: "För att 0 mA direkt avslöjar ett kabelbrott (levande nolla vid 4 mA)." }
        ],
        lab: {
            title: "Praktisk Övning: Koppla PNP-givare och Signallampa till PLC",
            desc: "Koppla in +24 V och 0 V till givaren och PLC:n, anslut givarens signal (BK) till ingång I0.0 och styr signallampan från utgång Q0.0.",
            svgHTML: `
                <rect x="20" y="30" width="150" height="150" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
                <text x="95" y="55" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">24V DC PSU</text>
                <circle class="terminal" data-id="plc-plus" data-color="#ef4444" cx="145" cy="95" r="8" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="130" y="99" fill="#f87171" font-size="12" text-anchor="end">+24V</text>
                <circle class="terminal" data-id="plc-minus" data-color="#3b82f6" cx="145" cy="145" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="130" y="149" fill="#60a5fa" font-size="12" text-anchor="end">0V</text>

                <rect x="230" y="30" width="160" height="180" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
                <text x="310" y="55" fill="#fbbf24" font-size="13" font-weight="bold" text-anchor="middle">PNP-GIVARE</text>
                <circle class="terminal" data-id="sens-bn" data-color="#ef4444" cx="255" cy="95" r="8" fill="#b45309" stroke="#fff" stroke-width="2"/>
                <text x="270" y="99" fill="#f8fafc" font-size="12">BN (+24V)</text>
                <circle class="terminal" data-id="sens-bu" data-color="#3b82f6" cx="255" cy="135" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="270" y="139" fill="#60a5fa" font-size="12">BU (0V)</text>
                <circle class="terminal" data-id="sens-bk" data-color="#94a3b8" cx="365" cy="175" r="8" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="350" y="179" fill="#f8fafc" font-size="12" text-anchor="end">BK (Signal)</text>

                <rect x="450" y="30" width="210" height="360" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="555" y="55" fill="#f8fafc" font-size="14" font-weight="bold" text-anchor="middle">PLC STYRSYSTEM</text>
                <circle class="terminal" data-id="cpu-plus" data-color="#ef4444" cx="475" cy="95" r="8" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="490" y="99" fill="#f87171" font-size="12">L+ (+24V)</text>
                <circle class="terminal" data-id="cpu-minus" data-color="#3b82f6" cx="475" cy="135" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="490" y="139" fill="#60a5fa" font-size="12">M (0V)</text>
                <circle class="terminal" data-id="cpu-i0" data-color="#eab308" cx="475" cy="185" r="8" fill="#eab308" stroke="#fff" stroke-width="2"/>
                <text x="490" y="189" fill="#facc15" font-size="12">DI I0.0</text>
                <circle class="terminal" data-id="cpu-q0" data-color="#22c55e" cx="635" cy="275" r="8" fill="#22c55e" stroke="#fff" stroke-width="2"/>
                <text x="620" y="279" fill="#4ade80" font-size="12" text-anchor="end">DO Q0.0</text>

                <rect x="710" y="210" width="140" height="160" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
                <text x="780" y="235" fill="#f8fafc" font-size="13" font-weight="bold" text-anchor="middle">LARMLAMPA</text>
                <circle id="plc-lamp" cx="805" cy="305" r="20" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
                <circle class="terminal" data-id="ind-x1" data-color="#22c55e" cx="735" cy="275" r="8" fill="#22c55e" stroke="#fff" stroke-width="2"/>
                <text x="750" y="279" fill="#f8fafc" font-size="12">X1 (+)</text>
                <circle class="terminal" data-id="ind-x2" data-color="#3b82f6" cx="735" cy="330" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="750" y="334" fill="#60a5fa" font-size="12">X2 (0V)</text>
            `,
            validate: () => {
                if (areNodesConnected(['plc-plus'], ['plc-minus'])) {
                    return { ok: false, msg: "💥 KORTSLUTNING! +24V och 0V är hopkopplade." };
                }
                if (!areNodesConnected(['plc-plus'], ['sens-bn']) || !areNodesConnected(['plc-minus'], ['sens-bu'])) {
                    return { ok: false, msg: "❌ PNP-givaren saknar spänningsmatning (BN till +24V och BU till 0V)." };
                }
                if (!areNodesConnected(['plc-plus'], ['cpu-plus']) || !areNodesConnected(['plc-minus'], ['cpu-minus'])) {
                    return { ok: false, msg: "❌ PLC:n saknar matning på L+ (+24V) eller M (0V)." };
                }
                if (!areNodesConnected(['sens-bk'], ['cpu-i0'])) {
                    return { ok: false, msg: "❌ Givarens svarta signaltråd (BK) måste kopplas till PLC-ingången DI I0.0." };
                }
                if (!areNodesConnected(['cpu-q0'], ['ind-x1']) || !areNodesConnected(['plc-minus'], ['ind-x2'])) {
                    return { ok: false, msg: "❌ Larmlampan måste anslutas mellan utgång DO Q0.0 (X1) och 0V (X2)." };
                }

                document.getElementById('plc-lamp').setAttribute('fill', '#22c55e');
                return { ok: true, msg: "✅ Snyggt! PNP-givaren matar PLC-ingång I0.0 med +24 V och PLC-utgång Q0.0 tänder larmlampan." };
            }
        }
    },

    mod11: {
        shortTag: "Modul 5 • Schemaläsning",
        label: "Modul 5: Schemaläsning och symboler (SS-EN 60617)",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 5: Schemaläsning och symboler (SS-EN 60617)</h2>
            <p class="intro">Lär dig följa en krets och hitta apparaternas anslutningar och placering. SS-EN 60617 behandlar grafiska symboler för elscheman.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>📄 Tre ritningar – olika frågor</h3>
                    <ul>
                        <li><strong>Kretsschema:</strong> visar hur kretsen fungerar elektriskt. Komponenternas placering på papperet behöver inte motsvara verkligheten.</li>
                        <li><strong>Anslutningsschema:</strong> visar vilka märkta anslutningar, plintar eller ledare som ska kopplas ihop.</li>
                        <li><strong>Planritning:</strong> visar var exempelvis uttag, brytare, dosor och armaturer placeras i en byggnad. Ledningsvägar och gruppnummer kan också anges.</li>
                    </ul>
                    <p>Bilderna nedan är förenklade övningsexempel, inte fullständiga installationsritningar eller en återgivning av hela standarden. Symboler och beteckningar kan variera mellan ritningar; läs alltid ritningens symbolförteckning och anvisningar.</p>
                </div>
                <div class="card">
                    <h3>💡 Följ ett kretsschema</h3>
                    <figure class="schematic-example">
                        <svg viewBox="0 0 400 110" role="img" aria-label="Fas L1 går genom en öppen brytarkontakt S1 och en lampa H1 till neutralledaren N">
                            <g fill="none" stroke="#0f172a" stroke-width="2.5" stroke-linecap="round">
                                <path d="M 28 60 H 75 M 75 60 L 118 39 M 125 60 H 220 M 260 60 H 365"/>
                                <circle cx="75" cy="60" r="3" fill="#0f172a"/><circle cx="125" cy="60" r="3" fill="#0f172a"/>
                                <circle cx="240" cy="60" r="20"/><path d="M 226 46 L 254 74 M 254 46 L 226 74"/>
                            </g>
                            <g fill="#0f172a" font-size="15" font-family="sans-serif"><text x="8" y="65">L1</text><text x="367" y="65">N</text><text x="90" y="95">S1</text><text x="230" y="105">H1</text></g>
                        </svg>
                        <figcaption>Förenklat exempel: S1 är ritad öppen och lampan H1 är släckt.</figcaption>
                    </figure>
                    <p>Följ vägen från <strong>L1</strong> via kontakten S1 och lampan H1 till <strong>N</strong>. När kontakten sluts blir kretsen sluten. Symbolens läge visar det ritade läget, inte nödvändigtvis vad som är inkopplat just nu. Skyddsjord och övrigt installationsmateriel är utelämnade i principbilden.</p>
                </div>
                <div class="card">
                    <h3>🔗 Ledare, knutpunkter och märkning</h3>
                    <figure class="schematic-example">
                        <svg viewBox="0 0 400 105" role="img" aria-label="Till vänster förenas två ledare i en fylld punkt. Till höger korsar två ledare varandra utan punkt och är inte förbundna i exemplet.">
                            <g fill="none" stroke="#0f172a" stroke-width="2.5">
                                <path d="M 25 40 H 155 M 90 12 V 70 M 245 40 H 375 M 310 12 V 70"/>
                                <circle cx="90" cy="40" r="4.5" fill="#0f172a"/>
                            </g>
                            <g fill="#0f172a" font-size="13" font-family="sans-serif" text-anchor="middle">
                                <text x="90" y="95">Förbundna</text><text x="310" y="95">Inte förbundna</text>
                            </g>
                        </svg>
                        <figcaption>Förenklade exempel. Kontrollera alltid ritningens konventioner.</figcaption>
                    </figure>
                    <ul>
                        <li>En <strong>linje</strong> i ett kretsschema visar en elektrisk förbindelse. Följ linjen mellan märkta anslutningar, inte bara färgen.</li>
                        <li>En <strong>fylld punkt</strong> vid en förgrening markerar i detta exempel elektrisk förbindelse. Ledare som bara korsar varandra utan punkt är inte förbundna i exemplet. Kontrollera alltid ritningens konventioner.</li>
                        <li><strong>L1, L2 och L3</strong> anger faser; <strong>N</strong> anger neutralledare och <strong>PE</strong> skyddsledare. L och N är anslutningsmärkningar, inte bevis på att en anläggning är spänningslös eller rätt kopplad.</li>
                        <li>Märkningar som <strong>S1, H1 och X1</strong> kan identifiera objekt i ett schema. En hänvisning eller plintmärkning kan användas för att fortsätta följa en förbindelse på ett annat blad.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>📦 Läs ett anslutningsexempel</h3>
                    <p>En dosa har fyra <em>separata</em> plintar. Varje rad nedan beskriver vilka anslutningar som sitter ihop på samma plint:</p>
                    <figure class="schematic-example">
                        <svg viewBox="0 0 400 225" role="img" aria-label="Anslutningsschema med fyra separata plintar. K1 förbinder central L1, brytare L och vägguttag L. K2 förbinder brytare T och lamputtag L. K3 förbinder central N med lamputtag och vägguttag N. K4 förbinder central PE med lamputtag och vägguttag PE.">
                            <g fill="none" stroke="#0f172a" stroke-width="2">
                                <path d="M 75 40 H 350 M 75 95 H 220 M 75 150 H 350 M 75 205 H 350"/>
                            </g>
                            <g fill="#0f172a" font-size="12" font-family="sans-serif" text-anchor="middle">
                                <text x="30" y="44">K1</text><text x="100" y="27">Central L1</text><text x="220" y="27">S1 L</text><text x="340" y="27">Uttag L</text>
                                <text x="30" y="99">K2</text><text x="100" y="82">S1 T</text><text x="220" y="82">Lamputtag L</text>
                                <text x="30" y="154">K3</text><text x="100" y="137">Central N</text><text x="220" y="137">Lamputtag N</text><text x="340" y="137">Uttag N</text>
                                <text x="30" y="209">K4</text><text x="100" y="192">Central PE</text><text x="220" y="192">Lamputtag PE</text><text x="340" y="192">Uttag PE</text>
                            </g>
                            <g fill="#0f172a">
                                <circle cx="100" cy="40" r="3.5"/><circle cx="220" cy="40" r="3.5"/><circle cx="340" cy="40" r="3.5"/>
                                <circle cx="100" cy="95" r="3.5"/><circle cx="220" cy="95" r="3.5"/>
                                <circle cx="100" cy="150" r="3.5"/><circle cx="220" cy="150" r="3.5"/><circle cx="340" cy="150" r="3.5"/>
                                <circle cx="100" cy="205" r="3.5"/><circle cx="220" cy="205" r="3.5"/><circle cx="340" cy="205" r="3.5"/>
                            </g>
                        </svg>
                        <figcaption>Förenklat anslutningsschema: varje vågrät linje visar en separat plints anslutningar.</figcaption>
                    </figure>
                    <div class="schematic-table-wrap">
                        <table class="schematic-table">
                            <thead><tr><th>Plint</th><th>Anslutningar som är förbundna</th></tr></thead>
                            <tbody>
                                <tr><th>K1</th><td>Central L1, brytare S1 L, vägguttag L</td></tr>
                                <tr><th>K2</th><td>Brytare S1 T, lamputtag L</td></tr>
                                <tr><th>K3</th><td>Central N, lamputtag N, vägguttag N</td></tr>
                                <tr><th>K4</th><td>Central PE, lamputtag PE, vägguttag PE</td></tr>
                            </tbody>
                        </table>
                    </div>
                    <p>K1 matar både brytaren och vägguttaget. När S1 sluts förbinds L med T; då når fas lamputtagets L via K2. Lamputtaget är en anslutningspunkt – en ansluten ljuskälla visas inte här. Plintarna K1–K4 är inte automatiskt hopkopplade bara för att de sitter i samma dosa.</p>
                </div>
                <div class="card">
                    <h3>🏠 Läs en planritning</h3>
                    <figure class="schematic-example">
                        <svg viewBox="0 0 400 210" role="img" aria-label="Förenklad planritning med dosa D, strömställare S1, lamputtag och vägguttag U1. Streckade linjer visar exempel på förbindelser.">
                            <g fill="none" stroke="#0f172a" stroke-width="2">
                                <rect x="15" y="15" width="370" height="180"/>
                                <path d="M 95 60 V 150 M 95 60 H 210 M 95 60 H 305 V 145" stroke="#64748b" stroke-dasharray="5 5"/>
                                <circle cx="95" cy="60" r="13" fill="#fff"/>
                                <circle cx="95" cy="150" r="6" fill="#fff"/><path d="M 99 146 L 110 135 L 114 139"/>
                                <rect x="198" y="48" width="24" height="24" fill="#fff" stroke="none"/><path d="M 192 60 H 201 M 202 52 L 218 68 M 218 52 L 202 68"/>
                                <path d="M 297 151 A 8 8 0 0 1 313 151 M 297 151 V 155 H 293 M 313 151 V 155 H 317 M 305 143 V 135 M 293 143 H 317" fill="#fff"/>
                            </g>
                            <g fill="#0f172a" font-size="13" font-family="sans-serif">
                                <text x="90" y="65">D</text><text x="61" y="40">Dosa D</text>
                                <text x="58" y="178">Brytare S1</text><text x="177" y="40">Lamputtag</text><text x="270" y="178">Vägguttag U1</text>
                            </g>
                        </svg>
                        <figcaption>Exempelförteckning: D = dosa, S1 = brytare, U1 = uttag. Strecken visar endast exempel på förbindelser, inte antal ledare eller en färdig förläggning.</figcaption>
                    </figure>
                    <p>Börja med ritningens titel, skala och symbolförteckning. Lokalisera central och grupp, följ sedan eventuella ledningsvägar och jämför med anslutnings- och kretsschemat. I exemplet är D en lokal beteckning, inte en allmängiltig symbol för alla dosor.</p>
                </div>
                <div class="card">
                    <h3>🔍 Så granskar du en ritning</h3>
                    <ol>
                        <li>Kontrollera ritningsnummer, revision, datum och symbolförteckning.</li>
                        <li>Identifiera matning, skydd, apparater, plintar och deras märkningar.</li>
                        <li>Följ varje förbindelse genom knutpunkter och eventuella bladhänvisningar. Skilj på en ledare och en kabel med flera ledare.</li>
                        <li>Jämför funktion, anslutningar och placering mellan ritningarna. Kontrollera oklarheter mot aktuellt underlag och tillverkarens dokumentation.</li>
                    </ol>
                    <p>En ritning är inte ett bevis på hur en verklig anläggning är kopplad eller att den är spänningslös. Följ alltid gällande säkerhetsrutiner och verifiera på plats.</p>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vad visar ett kretsschema främst?", a: "Hur komponenter och elektriska förbindelser ger kretsen dess funktion, inte nödvändigtvis var delarna sitter." },
            { q: "Vad hjälper ett anslutningsschema dig att hitta?", a: "Vilka märkta plintar, anslutningar och ledare som ska förbindas." },
            { q: "Vad visar en planritning för elinstallation?", a: "Var apparater och exempelvis uttag, brytare, dosor och armaturer placeras i byggnaden." },
            { q: "Vad betyder en fylld punkt vid en förgrening i modulens exempel?", a: "Att ledarna är elektriskt förbundna. Kontrollera alltid ritningens symbolförteckning och konventioner." },
            { q: "Är ledare som korsar varandra utan punkt förbundna i modulens exempel?", a: "Nej. I andra ritningar ska du kontrollera den använda ritningskonventionen." },
            { q: "Vad betyder märkningarna L1, N och PE?", a: "L1 är en fas, N neutralledare och PE skyddsledare." },
            { q: "Är alla plintar i en kopplingsdosa automatiskt elektriskt förbundna?", a: "Nej. Följ den angivna anslutningen för varje separat plint." },
            { q: "Vad bör du kontrollera innan du tolkar symbolerna i en ritning?", a: "Ritningens revision, symbolförteckning, märkningar och anvisningar." }
        ],
        quiz: [
            {
                q: "Vad är huvudsyftet med ett kretsschema?",
                diagram: module11CircuitDiagram,
                options: ["Att ange apparaternas exakta mått i byggnaden", "Att visa kretsens elektriska funktion och förbindelser", "Att förteckna materialets inköpspriser", "Att dokumentera enbart kontrollmätningarnas resultat"],
                correct: 1,
                exp: "Kretsschemat visar funktion och elektriska förbindelser, inte nödvändigtvis komponenternas fysiska placering."
            },
            {
                q: "Vad visar symbolen mellan de två ledarna i den här principbilden?",
                diagram: `<svg viewBox="0 0 300 90" role="img" aria-label="Två ledare med ett uppåtlutande kontaktstreck som inte når den högra kontaktpunkten"><g fill="none" stroke="#0f172a" stroke-width="3"><path d="M 25 55 H 100 M 100 55 L 180 20 M 200 55 H 275"/><circle cx="100" cy="55" r="4" fill="#0f172a"/><circle cx="200" cy="55" r="4" fill="#0f172a"/></g></svg>`,
                options: ["En sluten brytarkontakt", "En öppen brytarkontakt", "En växlande kontakt i slutet läge", "En plint där ledarna är direkt förbundna"],
                correct: 1,
                exp: "Kontaktstrecket når inte den andra kontaktpunkten: kontakten är öppen i det ritade läget."
            },
            {
                q: "Vad betyder den fyllda punkten i det här exemplet?",
                diagram: `<svg viewBox="0 0 300 100" role="img" aria-label="En vågrät linje möter en lodrät linje i en fylld punkt"><g fill="none" stroke="#0f172a" stroke-width="3"><path d="M 25 50 H 275 M 150 50 V 90"/><circle cx="150" cy="50" r="5" fill="#0f172a"/></g></svg>`,
                options: ["Ledarna är förbundna i en knutpunkt", "Endast de vågräta ledarna är förbundna", "Ledarna är anslutna till varsin separat plint", "Punkten anger ett avbrott i den lodräta ledaren"],
                correct: 0,
                exp: "I exemplet visar punkten att ledarna möts elektriskt. Antalet ledare anger inte automatiskt antalet kablar."
            },
            {
                q: "Hur ska två korsande ledare utan punkt tolkas i modulens exempel?",
                diagram: module11CrossingDiagram,
                options: ["Som direkt förbundna vid korsningen", "Som inte förbundna", "Som ledare förenade via en dold plint", "Som ledare förenade via en sluten kontakt"],
                correct: 1,
                exp: "I exemplet är de inte förbundna. Andra ritningar kan ha andra konventioner, så kontrollera symbolförteckningen."
            },
            {
                q: "Vad bör du kontrollera på en planritning innan du bestämmer ett uttags placering?",
                diagram: module11PlanDiagram,
                options: ["Endast gruppens säkringsstorlek", "Ritningens mått, skala och anvisningar", "Enbart apparatens artikelnummer", "Enbart färgen på ledarna i gruppen"],
                correct: 1,
                exp: "Planritningens mått, skala och anvisningar hjälper dig att bestämma placeringen. Kontrollera även symbolförteckningen."
            },
            {
                q: "Vad visar anslutningsschemat framför allt?",
                diagram: module11AnslutningDiagram,
                options: ["Vilka plintar och anslutningar som ska förbindas", "Enbart komponenternas placering i rummet", "Enbart säkringarnas märkströmmar", "Vilka komponenter som ska beställas och deras antal"],
                correct: 0,
                exp: "Anslutningsschemat hjälper dig att följa enskilda märkta anslutningar och plintar."
            },
            {
                q: "I anslutningsexemplet i faktadelen: vilken plint leder brytarens T till lamputtagets L?",
                diagram: module11AnslutningDiagram,
                options: ["K1", "K2", "K3", "K4"],
                correct: 1,
                exp: "K2 förbinder brytarens T med lamputtagets L. K1 matar brytarens L."
            },
            {
                q: "I samma anslutningsexempel: vad får vägguttaget via K1?",
                diagram: module11AnslutningDiagram,
                options: ["Fas L1 från centralen", "Neutralledare N", "Skyddsledare PE", "Endast den brytarstyrda utgången T"],
                correct: 0,
                exp: "K1 förbinder centralens L1 med både vägguttagets L och brytarens L."
            },
            {
                q: "Vad betecknar PE på en anslutning?",
                diagram: module11AnslutningDiagram,
                options: ["En fasledare", "En skyddsledare", "En styrd utgång", "En neutralledare"],
                correct: 1,
                exp: "PE betecknar skyddsledare. Följ alltid hela anslutningen och verifiera den verkliga anläggningen."
            },
            {
                q: "Du möter en obekant symbol på en planritning. Vad gör du först?",
                diagram: module11PlanDiagram,
                options: ["Använder symbolens utseende utan att kontrollera ritningens förklaring", "Kontrollerar ritningens symbolförteckning och anvisningar", "Utgår från att symbolen betyder samma sak i alla projekt", "Bestämmer betydelsen enbart utifrån närmaste gruppnummer"],
                correct: 1,
                exp: "Symbolförteckningen och projektets anvisningar visar hur den aktuella ritningen ska tolkas."
            }
        ]
    },

    mod12: {
        shortTag: "Modul 7 • Belastning & miljö",
        label: "Modul 7: Belastningar och miljökrav",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 7: Belastningar och miljökrav</h2>
            <p class="intro">Lär dig bedöma vanliga apparaters matning och hur platsens miljö påverkar valet av elmateriel. Exemplen är en introduktion, inte färdiga installationsanvisningar.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>🍳 Spis, ugn och andra belastningar</h3>
                    <ul>
                        <li><strong>Spis och häll:</strong> kan ha hög effekt och olika alternativ för en- eller flerfasanslutning. Läs typskylt och tillverkarens schema; utgå inte från att alla modeller har samma koppling eller ledarbehov.</li>
                        <li><strong>Ugn, tvättmaskin och torktumlare:</strong> kontrollera märkeffekt, spänning och anslutningssätt. Flera apparater på samma grupp kan tillsammans överbelasta den; en separat grupp kan behövas beroende på förutsättningarna.</li>
                        <li><strong>Varmvattenberedare:</strong> kontrollera märkeffekt, spänning, anslutningssätt och tillverkarens krav. Även placering, fukt och möjlighet till säker frånskiljning behöver bedömas.</li>
                    </ul>
                    <p>En apparat kan vara avsedd för stickpropp eller fast anslutning. Befintligt uttag eller en kontakt visar inte ensamt att gruppen är rätt dimensionerad eller att apparaten får anslutas på valfritt sätt.</p>
                </div>
                <div class="card">
                    <h3>📋 Från typskylt till bedömning</h3>
                    <ol>
                        <li>Läs apparatens märkspänning, effekt eller ström, antal faser och anslutningsschema. Kontrollera behov av neutralledare och skyddsledare enligt produkten.</li>
                        <li>Bedöm belastningen tillsammans med andra laster på gruppen. Kontrollera att ledningens strömförmåga, förläggning och skydd passar belastningen.</li>
                        <li>Kontrollera bland annat skydd mot elchock, utlösningsvillkor, frånskiljning och de jordfelsbrytarkrav som gäller för installationen och produkten.</li>
                        <li>Välj materiel och placering för den faktiska miljön. Följ tillverkarens anvisningar och kontrollera anläggningen före drifttagning.</li>
                    </ol>
                    <p><strong>Räkneexempel:</strong> En enfasig resistiv last på 2 000 W vid 230 V drar ungefär 2 000 / 230 = <strong>8,7 A</strong>. Detta räcker inte ensamt för att välja säkring eller kabel.</p>
                </div>
                <div class="card">
                    <h3>💧 Förstå IP-beteckningen</h3>
                    <p>Första siffran anger skydd mot beröring och inträngande fasta föremål, den andra mot vatten. <strong>X</strong> betyder att någon siffra inte anges för den delen, inte att skyddet är noll.</p>
                    <ul>
                        <li><strong>IPX4:</strong> skydd mot vattenstänk från alla riktningar; skydd mot fasta föremål är inte angivet.</li>
                        <li><strong>IP44:</strong> skydd mot fasta föremål från 1 mm och vattenstänk från alla riktningar.</li>
                        <li><strong>IPX5:</strong> skydd mot vattenstrålar. <strong>IPX7:</strong> skydd vid tillfällig nedsänkning under specificerade provningsförhållanden.</li>
                    </ul>
                    <p>IP-klassen gäller under produktens angivna förutsättningar. Den visar inte ensam att en apparat får placeras i en viss badrumszon eller tål exempelvis UV-ljus och kyla.</p>
                </div>
                <div class="card">
                    <h3>🚿 Badrum och dusch: områden</h3>
                    <p>Områdena runt badkar och dusch har särskilda krav på placering och utrustning. Deras utsträckning beror på den faktiska duschen eller badkaret; kontrollera aktuell SS 436 40 00, avsnitt 701.</p>
                    <ul>
                        <li><strong>Område 0:</strong> i badkar eller duschkar gäller minst IPX7 för materiel som tillåts där. Även särskilda begränsningar för spänning och utrustning gäller.</li>
                        <li><strong>Område 1 och 2:</strong> normalt minst IPX4 för materiel som tillåts där. Om vattenstrålar kan förekomma, exempelvis vid rengöring, kan minst IPX5 krävas.</li>
                        <li>Att en produkt uppfyller IP-kravet gör den inte automatiskt tillåten: kontrollera även områdesgränser, apparattyp, skyddsåtgärder och tillverkarens anvisningar.</li>
                    </ul>
                    <p>För kretsar i badrum behöver tillämpliga krav på jordfelsbrytare och övrigt skydd kontrolleras. IP-klass ersätter inte dessa skydd.</p>
                </div>
                <div class="card">
                    <h3>🌦️ Utomhus och andra utsatta miljöer</h3>
                    <p>Bedöm regn och stänk, eventuell spolning, kondens, damm, sol/UV, temperatur, korrosion och mekanisk påverkan. Välj kapsling och materiel för den verkliga påverkan och produktens avsedda användning.</p>
                    <p>Ett IP44-märkt uttag skyddar mot stänk men är inte automatiskt lämpligt där vattenstrålar förekommer. Kontrollera även lock, tätningar, kabelinföringar och monteringsläge så att den färdiga installationen behåller avsett skydd.</p>
                </div>
                <div class="card">
                    <h3>🔎 Två exempel att resonera om</h3>
                    <ul>
                        <li><strong>Tvättmaskin och torktumlare:</strong> läs båda typskyltarna och kontrollera sammanlagd belastning och gruppens förutsättningar. Står de i ett badrum måste även placeringen och badrummets områdeskrav bedömas.</li>
                        <li><strong>Uttag på en utsatt fasad:</strong> bedöm om det utsätts för regnstänk eller vattenstrålar, samt hur lock och införingar ska monteras. Välj produkt efter hela miljön, inte enbart utifrån ett generellt IP-tal.</li>
                    </ul>
                    <p>Arbete på fasta elinstallationer ska utföras av rätt aktör enligt gällande regler. Följ säker arbetsmetod och kontrollera alltid spänningslöshet före arbete. Se även modul 2 om elsäkerhet och modul 6 om dimensionering.</p>
                </div>
            </div>
        `,
        flashcards: [
            { q: "Vad behöver du kontrollera på en spis eller häll före anslutning?", a: "Typskylt och anslutningsschema: bland annat spänning, effekt, antal faser samt behov av N och PE." },
            { q: "Varför räcker det inte att kontrollera enbart en tvättmaskins märkeffekt?", a: "Andra laster på samma grupp och ledningens och skyddets förutsättningar påverkar den sammanlagda belastningen." },
            { q: "Hur stor är strömmen ungefär för en enfasig resistiv last på 2 000 W vid 230 V?", a: "Cirka 8,7 A. Fler faktorer måste kontrolleras innan ledning och skydd väljs." },
            { q: "Vad betyder X i en IP-beteckning som IPX4?", a: "Att någon siffra inte anges för skyddet mot fasta föremål; det betyder inte nollskydd." },
            { q: "Vilket vattenskydd anger IPX4?", a: "Skydd mot vattenstänk från alla riktningar, inte nödvändigtvis vattenstrålar." },
            { q: "Vilket lägsta vattenskydd gäller normalt för tillåten materiel i badrummets område 0?", a: "IPX7. Även särskilda begränsningar för utrustning och spänning gäller." },
            { q: "Räcker IPX4 för att avgöra om en apparat får sitta i område 1?", a: "Nej. Kontrollera även områdets gränser, apparattyp, skyddsåtgärder och tillverkarens anvisningar." },
            { q: "Vad bör bedömas för ett uttag utomhus utöver IP-klassen?", a: "Bland annat vattenpåverkan, UV, temperatur, korrosion, mekanisk påverkan, montering och tätningar." }
        ],
        quiz: [
            {
                q: "Vad ska kontrolleras före anslutning av en spis eller häll?",
                options: ["Typskylt, anslutningsschema och gruppens förutsättningar", "Endast uttagets utförande och apparatens kontakt", "Endast säkringens märkström och apparatens bredd", "Endast anläggningens huvudspänning och gruppnummer"],
                correct: 0,
                exp: "Anslutningsalternativ och effekt varierar. Kontrollera produktens uppgifter och den aktuella installationen."
            },
            {
                q: "En tvättmaskin och en torktumlare är anslutna till samma grupp. Vad måste bedömas?",
                options: ["Bara den apparat som har högst märkeffekt", "Deras sammanlagda belastning och gruppens förutsättningar", "Enbart deras genomsnittliga dygnsförbrukning", "Endast gruppledningens längd"],
                correct: 1,
                exp: "Flera laster kan tillsammans överbelasta gruppen. Kontrollera apparaterna, ledningen och skyddet."
            },
            {
                q: "Ungefär vilken ström drar en enfasig resistiv last på 2 000 W vid 230 V?",
                options: ["0,87 A", "8,7 A", "20 A", "87 A"],
                correct: 1,
                exp: "I = P / U ger cirka 2 000 / 230 = 8,7 A. Detta är inte ensamt underlag för dimensionering."
            },
            {
                q: "Vad betyder X i IPX4?",
                options: ["Inget skydd mot vatten", "Skydd mot fasta föremål har inte angetts", "Produkten får placeras i alla badrumsområden", "Fullständigt dammskydd"],
                correct: 1,
                exp: "X innebär att någon siffra för den delen av IP-koden inte anges. Det är inte samma sak som siffran 0."
            },
            {
                q: "Vilket lägsta vattenskydd gäller normalt för tillåten materiel i badrummets område 0?",
                options: ["IPX0", "IPX2", "IPX4", "IPX7"],
                correct: 3,
                exp: "Minst IPX7 gäller i område 0. Även andra krav begränsar vilken utrustning som får användas där."
            },
            {
                q: "En apparat är märkt IPX4 och ska placeras i badrummets område 1. Vad måste du dessutom kontrollera?",
                options: ["Enbart att produkten har rätt märkspänning", "Att apparattyp, placering och övriga skydd uppfyller kraven", "Enbart att apparatens tillförselkabel når fram", "Att produkten har minst samma IP-klass som rummets strömställare"],
                correct: 1,
                exp: "Kapslingsklassen är bara en del av bedömningen. Kontrollera områdesgränser, produkt och tillämpliga skyddskrav."
            },
            {
                q: "Vilket vattenskydd kan behövas om materielen utsätts för vattenstrålar vid rengöring?",
                options: ["IPX0", "IPX2", "Minst IPX5", "IPX4 är alltid tillräckligt"],
                correct: 2,
                exp: "IPX5 anger skydd mot vattenstrålar. Kontrollera alltid den faktiska exponeringen och tillämpliga krav."
            },
            {
                q: "Vad är viktigt vid val och montering av ett uttag på en utsatt fasad?",
                options: ["Enbart uttagets märkström och säkringens märkström", "Exponering för vatten och väder samt lock, tätningar och kabelinföring", "Enbart kapslingens dammskydd, oavsett vattenpåverkan", "Enbart placeringens höjd över mark, oavsett väderexponering"],
                correct: 1,
                exp: "Produkt, placering och montering måste passa den faktiska miljön så att avsett skydd bibehålls."
            },
            {
                q: "Vilket påstående om en varmvattenberedare är rimligt?",
                options: ["Enbart beredarens volym avgör anslutningen", "Typskylt, anslutningssätt, placering och frånskiljning behöver kontrolleras", "Bara drifttermostatens inställning avgör ledningsvalet", "Endast apparatens effekt behöver kontrolleras före anslutning"],
                correct: 1,
                exp: "Kontrollera den aktuella produktens uppgifter, installationens förutsättningar och relevanta säkerhetskrav."
            }
        ]
    },

    mod13: {
        shortTag: "Modul 13 • Slutprov",
        label: "Modul 13: Slutprov",
        type: "exam"
    }
};

// --- APPLIKATIONENS TILLSTÅND ---
let currentModuleKey = 'home';
let currentCardIndex = 0;
let completedModules = JSON.parse(localStorage.getItem('elektrolabbet_completed') || '{}');

// Quiz-tillstånd
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let examState = null;

// Kopplingslabb-tillstånd
let selectedTerminal = null;
let connections = [];

// DOM-element
const moduleSelect = document.getElementById('module-select');
const welcomeView = document.getElementById('welcome-view');
const gearView = document.getElementById('gear-view');
const linksView = document.getElementById('links-view');
const moduleViews = document.getElementById('module-views');
const moduleTabs = document.getElementById('module-tabs');
const moduleCardsGrid = document.getElementById('module-cards-grid');

const homeBtn = document.getElementById('home-btn');
const cheatsheetBtn = document.getElementById('cheatsheet-btn');
const gearPageBtn = document.getElementById('gear-page-btn');
const linksPageBtn = document.getElementById('links-page-btn');

const faktaContainer = document.getElementById('fakta-container');
const flashcardEl = document.getElementById('flashcard');
const cardFrontEl = document.getElementById('card-front');
const cardBackEl = document.getElementById('card-back');
const cardCounterEl = document.getElementById('card-counter');
const tabBtn3 = document.getElementById('tab-btn-3');

const wiringView = document.getElementById('wiring-view');
const labTitleEl = document.getElementById('lab-title');
const labDescEl = document.getElementById('lab-desc');
const circuitSvg = document.getElementById('circuit-svg');
const feedbackBox = document.getElementById('feedback-box');

const quizView = document.getElementById('quiz-view');
const quizTitleEl = document.getElementById('quiz-title');
const quizDescEl = document.getElementById('quiz-desc');
const quizProgressEl = document.getElementById('quiz-progress');
const quizScoreBadgeEl = document.getElementById('quiz-score-badge');
const quizQuestionEl = document.getElementById('quiz-question');
const quizDiagramEl = document.getElementById('quiz-diagram');
const quizOptionsEl = document.getElementById('quiz-options');
const quizExplanationEl = document.getElementById('quiz-explanation');
const quizNextBtn = document.getElementById('quiz-next-btn');
const quizRestartBtn = document.getElementById('quiz-restart-btn');
const examView = document.getElementById('exam-view');
const examIntro = document.getElementById('exam-intro');
const examProgress = document.getElementById('exam-progress');
const examStatus = document.getElementById('exam-status');
const examModule = document.getElementById('exam-module');
const examAttempts = document.getElementById('exam-attempts');
const examResult = document.getElementById('exam-result');
const examControls = document.getElementById('exam-controls');
const examNext = document.getElementById('exam-next');
const examRestart = document.getElementById('exam-restart');
const testCircuitBtn = document.getElementById('test-circuit');
const resetWiresBtn = document.getElementById('reset-wires');

// --- KALKYLATORER I LATHUNDEN ---
function parseNum(id) {
    const raw = document.getElementById(id).value.trim().replace(',', '.');
    return raw === '' ? NaN : Number(raw);
}

document.getElementById('calc-ohm-btn').addEventListener('click', () => {
    const uVal = parseNum('calc-u');
    const iVal = parseNum('calc-i');
    const rVal = parseNum('calc-r');
    const pVal = parseNum('calc-p');
    const resBox = document.getElementById('calc-ohm-result');

    const known = [!isNaN(uVal), !isNaN(iVal), !isNaN(rVal), !isNaN(pVal)].filter(Boolean).length;
    if (known < 2) {
        resBox.className = 'calc-result warn';
        resBox.textContent = '⚠️ Fyll i minst två giltiga siffror (t.ex. U = 230 och P = 1380) för att beräkna.';
        resBox.classList.remove('hidden');
        return;
    }

    let U = uVal, I = iVal, R = rVal, P = pVal;
    if (!isNaN(U) && !isNaN(I)) {
        R = U / I;
        P = U * I;
    } else if (!isNaN(U) && !isNaN(R)) {
        I = U / R;
        P = U * I;
    } else if (!isNaN(U) && !isNaN(P)) {
        I = P / U;
        R = U / I;
    } else if (!isNaN(I) && !isNaN(R)) {
        U = I * R;
        P = U * I;
    } else if (!isNaN(I) && !isNaN(P)) {
        U = P / I;
        R = U / I;
    } else if (!isNaN(R) && !isNaN(P)) {
        I = Math.sqrt(P / R);
        U = I * R;
    }

    resBox.className = 'calc-result';
    resBox.innerHTML = `<strong>Resultat:</strong> U = <strong>${U.toFixed(1)} V</strong> &nbsp;|&nbsp; I = <strong>${I.toFixed(2)} A</strong> &nbsp;|&nbsp; R = <strong>${R.toFixed(2)} Ω</strong> &nbsp;|&nbsp; P = <strong>${P.toFixed(0)} W</strong>`;
    resBox.classList.remove('hidden');
});

document.getElementById('calc-ohm-clear').addEventListener('click', () => {
    ['calc-u', 'calc-i', 'calc-r', 'calc-p'].forEach(id => document.getElementById(id).value = '');
    document.getElementById('calc-ohm-result').classList.add('hidden');
});

document.getElementById('calc-drop-btn').addEventListener('click', () => {
    const len = parseNum('calc-len');
    const load = parseNum('calc-load');
    const area = parseFloat(document.getElementById('calc-area').value);
    const resBox = document.getElementById('calc-drop-result');

    if (isNaN(len) || isNaN(load) || len <= 0 || load <= 0) {
        resBox.className = 'calc-result warn';
        resBox.textContent = '⚠️ Ange giltig kabellängd och ström med siffror.';
        resBox.classList.remove('hidden');
        return;
    }

    // Resistivitet för koppar ca 0,0185 Ω·mm²/m vid drifttemperatur; enfas = 2 * L
    const dropV = (2 * len * load * 0.0185) / area;
    const dropPct = (dropV / 230) * 100;
    const isHigh = dropPct > 4.0;

    resBox.className = isHigh ? 'calc-result warn' : 'calc-result';
    resBox.innerHTML = `<strong>Spänningsfall (ΔU):</strong> ${dropV.toFixed(2)} V (<strong>${dropPct.toFixed(2)} %</strong> av 230 V). ${isHigh ? '⚠️ Överstiger riktvärdet 4 % – välj grövre area!' : '✅ Inom godkänt riktvärde (≤ 4 %).'}`;
    resBox.classList.remove('hidden');
});

// --- LATHUND / ORDLISTA LOGIK ---
let activeCategory = 'all';
const glossaryGrid = document.getElementById('glossary-grid');
const glossarySearch = document.getElementById('glossary-search');

function renderGlossary() {
    const query = glossarySearch.value.toLowerCase().trim();
    glossaryGrid.innerHTML = '';

    const filtered = glossaryData.filter(item => {
        const matchesCat = activeCategory === 'all' || item.cat === activeCategory;
        const matchesText = item.term.toLowerCase().includes(query) ||
                            item.sub.toLowerCase().includes(query) ||
                            item.desc.toLowerCase().includes(query);
        return matchesCat && matchesText;
    });

    if (filtered.length === 0) {
        glossaryGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">Inga begrepp matchade din sökning.</p>`;
        return;
    }

    filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'glossary-item';
        div.innerHTML = `
            <div class="glossary-item-header">
                <span class="glossary-term">${item.term}</span>
                <span class="glossary-sub">${item.sub}</span>
            </div>
            <p class="glossary-desc">${item.desc}</p>
        `;
        glossaryGrid.appendChild(div);
    });
}

glossarySearch.addEventListener('input', renderGlossary);

document.querySelectorAll('#glossary-filters .pill').forEach(pill => {
    pill.addEventListener('click', () => {
        document.querySelectorAll('#glossary-filters .pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeCategory = pill.dataset.cat;
        renderGlossary();
    });
});

// --- MATERIEL- & VERKTYGSGUIDE + BILDQUIZ ---
const gearGrid = document.getElementById('gear-grid');
const gearSearch = document.getElementById('gear-search');
let activeGearCat = 'all';

function renderGear() {
    const query = gearSearch.value.toLowerCase().trim();
    gearGrid.innerHTML = '';

    const filtered = gearData.filter(item => {
        const matchesCat = activeGearCat === 'all' || item.cat === activeGearCat;
        const matchesText = item.title.toLowerCase().includes(query) ||
                            item.tag.toLowerCase().includes(query) ||
                            item.desc.toLowerCase().includes(query) ||
                            item.tip.toLowerCase().includes(query);
        return matchesCat && matchesText;
    });

    if (filtered.length === 0) {
        gearGrid.innerHTML = `<p style="color: var(--text-muted); grid-column: 1 / -1;">Ingen materiel eller verktyg matchade din sökning.</p>`;
        return;
    }

    filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'gear-card';
        card.innerHTML = `
            <div class="gear-svg-box">${item.svg}</div>
            <div class="gear-body">
                <span class="gear-tag">${item.tag}</span>
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
                <div class="gear-tip">${item.tip}</div>
            </div>
        `;
        gearGrid.appendChild(card);
    });
}

gearSearch.addEventListener('input', renderGear);

document.querySelectorAll('#gear-filters .pill').forEach(pill => {
    pill.addEventListener('click', () => {
        document.querySelectorAll('#gear-filters .pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        activeGearCat = pill.dataset.cat;
        renderGear();
    });
});

// Bildquiz i Materielguiden
let gqList = [];
let gqIdx = 0;
let gqScore = 0;
let gqAnswered = false;

function startGearQuiz() {
    gqList = [...gearData].sort(() => Math.random() - 0.5).slice(0, 8);
    gqIdx = 0;
    gqScore = 0;
    document.getElementById('gear-quiz-panel').classList.remove('hidden');
    renderGearQuizQuestion();
}

function renderGearQuizQuestion() {
    gqAnswered = false;
    const current = gqList[gqIdx];
    document.getElementById('gq-progress').textContent = `Fråga ${gqIdx + 1} av ${gqList.length}`;
    document.getElementById('gq-score').textContent = `Poäng: ${gqScore}`;
    document.getElementById('gq-svg-box').innerHTML = current.svg;
    document.getElementById('gq-feedback').classList.add('hidden');
    document.getElementById('gq-next-btn').classList.add('hidden');

    const distractors = gearData
        .filter(g => g.title !== current.title)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
    const options = [current, ...distractors].sort(() => Math.random() - 0.5);

    const optBox = document.getElementById('gq-options');
    optBox.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.textContent = opt.quizOpt;
        btn.addEventListener('click', () => {
            if (gqAnswered) return;
            gqAnswered = true;
            const allBtns = optBox.querySelectorAll('.quiz-option-btn');
            allBtns.forEach(b => b.disabled = true);
            const fb = document.getElementById('gq-feedback');
            if (opt.title === current.title) {
                gqScore++;
                btn.classList.add('correct');
                fb.className = 'feedback success';
                fb.innerHTML = `<strong>✅ Rätt!</strong> ${current.desc}`;
            } else {
                btn.classList.add('wrong');
                allBtns.forEach(b => {
                    if (b.textContent === current.quizOpt) b.classList.add('correct');
                });
                fb.className = 'feedback error';
                fb.innerHTML = `<strong>❌ Fel.</strong> Rätt svar är <strong>${current.quizOpt}</strong>.`;
            }
            document.getElementById('gq-score').textContent = `Poäng: ${gqScore}`;
            fb.classList.remove('hidden');

            const nextBtn = document.getElementById('gq-next-btn');
            if (gqIdx < gqList.length - 1) {
                nextBtn.textContent = 'Nästa bild ➡';
                nextBtn.classList.remove('hidden');
            } else {
                fb.innerHTML += `<br><br><strong>Slutresultat: ${gqScore} av ${gqList.length} rätt!</strong>`;
            }
        });
        optBox.appendChild(btn);
    });
}

document.getElementById('start-gear-quiz-btn').addEventListener('click', startGearQuiz);
document.getElementById('gq-next-btn').addEventListener('click', () => {
    gqIdx++;
    renderGearQuizQuestion();
});
document.getElementById('gq-close-btn').addEventListener('click', () => {
    document.getElementById('gear-quiz-panel').classList.add('hidden');
});

// --- NAVIGATION: STARTSIDA, MATERIEL, SIMULATOR, LÄNKSIDA & MODULER ---
function setActiveNavButton(activeBtn) {
    const simBtn = document.getElementById('simulator-page-btn');
    [homeBtn, cheatsheetBtn, gearPageBtn, simBtn, linksPageBtn].forEach(b => {
        if (b) b.classList.remove('nav-active');
    });
    if (activeBtn) activeBtn.classList.add('nav-active');
}

function hideSimulatorView() {
    const simViewEl = document.getElementById('simulator-view');
    if (simViewEl) simViewEl.classList.add('hidden');
}

function renderHomeModuleCards() {
    moduleCardsGrid.innerHTML = '';
    Array.from(moduleSelect.options).filter(option => option.value !== 'home').forEach(option => {
        const key = option.value;
        const mod = modules[key];
        const isDone = !!completedModules[key];
        const card = document.createElement('div');
        card.className = `mod-launch-card ${isDone ? 'completed' : ''}`;
        card.innerHTML = `
            <div class="mod-launch-top">
                <span>${mod.shortTag}</span>
                <span>${isDone ? '✅ Avklarad' : 'Starta ➡'}</span>
            </div>
            <div class="mod-launch-title">${mod.label}</div>
        `;
        card.addEventListener('click', () => {
            moduleSelect.value = key;
            loadModule(key);
        });
        moduleCardsGrid.appendChild(card);
    });
}

function showHome(scrollToCheatsheet = false) {
    currentModuleKey = 'home';
    moduleSelect.value = 'home';
    hideSimulatorView();
    welcomeView.classList.remove('hidden');
    gearView.classList.add('hidden');
    linksView.classList.add('hidden');
    moduleViews.classList.add('hidden');
    moduleTabs.classList.add('hidden');
    renderHomeModuleCards();

    if (scrollToCheatsheet) {
        setActiveNavButton(cheatsheetBtn);
        const anchor = document.getElementById('cheatsheet-anchor');
        if (anchor) {
            anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    } else {
        setActiveNavButton(homeBtn);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function showGearPage() {
    currentModuleKey = 'gear';
    moduleSelect.value = 'home';
    hideSimulatorView();
    welcomeView.classList.add('hidden');
    linksView.classList.add('hidden');
    moduleViews.classList.add('hidden');
    moduleTabs.classList.add('hidden');
    gearView.classList.remove('hidden');
    setActiveNavButton(gearPageBtn);
    renderGear();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showLinksPage() {
    currentModuleKey = 'links';
    moduleSelect.value = 'home';
    hideSimulatorView();
    welcomeView.classList.add('hidden');
    gearView.classList.add('hidden');
    moduleViews.classList.add('hidden');
    moduleTabs.classList.add('hidden');
    linksView.classList.remove('hidden');
    setActiveNavButton(linksPageBtn);
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

homeBtn.addEventListener('click', () => showHome(false));
document.getElementById('logo-home').addEventListener('click', () => showHome(false));
cheatsheetBtn.addEventListener('click', () => showHome(true));
gearPageBtn.addEventListener('click', showGearPage);
document.getElementById('gear-back-btn').addEventListener('click', () => showHome(false));
linksPageBtn.addEventListener('click', showLinksPage);
document.getElementById('links-back-btn').addEventListener('click', () => showHome(false));

function updateDropdownLabels() {
    Array.from(moduleSelect.options).forEach(opt => {
        const key = opt.value;
        if (key === 'home') return;
        const baseLabel = modules[key].label;
        opt.textContent = completedModules[key] ? `✅ ${baseLabel}` : baseLabel;
    });
    renderHomeModuleCards();
}

function resetWiringLab(mod) {
    labTitleEl.textContent = mod.lab.title;
    labDescEl.textContent = mod.lab.desc;
    circuitSvg.innerHTML = mod.lab.svgHTML;
    connections = [];
    selectedTerminal = null;
    feedbackBox.classList.add('hidden');
    attachTerminalEvents();
}

function loadModule(modKey) {
    if (modKey === 'home') {
        showHome(false);
        return;
    }

    currentModuleKey = modKey;
    const mod = modules[modKey];
    examState = null;
    examView.classList.add('hidden');
    examControls.classList.add('hidden');
    testCircuitBtn.disabled = false;
    resetWiresBtn.disabled = false;

    setActiveNavButton(null);
    hideSimulatorView();
    welcomeView.classList.add('hidden');
    gearView.classList.add('hidden');
    linksView.classList.add('hidden');
    moduleViews.classList.remove('hidden');
    moduleTabs.classList.remove('hidden');

    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    if (mod.type === "exam") {
        moduleTabs.classList.add('hidden');
        document.getElementById('labb').classList.add('active');
        examView.classList.remove('hidden');
        examIntro.classList.remove('hidden');
        examProgress.classList.add('hidden');
        examResult.classList.add('hidden');
        wiringView.classList.add('hidden');
        quizView.classList.add('hidden');
        return;
    }
    document.querySelector('.tab-btn[data-tab="fakta"]').classList.add('active');
    document.getElementById('fakta').classList.add('active');

    faktaContainer.innerHTML = mod.faktaHTML;

    currentCardIndex = 0;
    renderCard();

    if (mod.type === "quiz") {
        tabBtn3.textContent = "3. Kunskapsquiz";
        wiringView.classList.add('hidden');
        quizView.classList.remove('hidden');
        startQuiz();
    } else {
        tabBtn3.textContent = mod.quiz ? "3. Övning & repetitionsquiz" : "3. Interaktiv Övning";
        quizView.classList.toggle('hidden', !mod.quiz);
        wiringView.classList.remove('hidden');

        resetWiringLab(mod);
        if (mod.quiz) startQuiz();
    }
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
    });
});

moduleSelect.addEventListener('change', (e) => loadModule(e.target.value));

// --- FLASHCARDS LOGIK ---
function renderCard() {
    const cards = modules[currentModuleKey].flashcards;
    flashcardEl.classList.remove('flipped');
    setTimeout(() => {
        cardFrontEl.textContent = cards[currentCardIndex].q;
        cardBackEl.textContent = cards[currentCardIndex].a;
        cardCounterEl.textContent = `${currentCardIndex + 1} / ${cards.length}`;
    }, 120);
}

flashcardEl.addEventListener('click', () => flashcardEl.classList.toggle('flipped'));
document.getElementById('prev-card').addEventListener('click', () => {
    const cards = modules[currentModuleKey].flashcards;
    currentCardIndex = (currentCardIndex - 1 + cards.length) % cards.length;
    renderCard();
});
document.getElementById('next-card').addEventListener('click', () => {
    const cards = modules[currentModuleKey].flashcards;
    currentCardIndex = (currentCardIndex + 1) % cards.length;
    renderCard();
});

// --- QUIZ LOGIK ---
function shuffled(items) {
    const result = items.slice();
    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
}

function renderQuizOptions(item, onAnswer) {
    const options = shuffled(item.options.map((text, index) => ({ text, index })));
    quizOptionsEl.innerHTML = '';
    options.forEach(({ text, index }) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.textContent = text;
        btn.dataset.optionIndex = index;
        btn.addEventListener('click', () => onAnswer(index, btn));
        quizOptionsEl.appendChild(btn);
    });
}

function startQuiz() {
    const mod = modules[currentModuleKey];
    quizTitleEl.textContent = `${mod.type === "wiring" ? "Repetitionsquiz" : "Kunskapsquiz"}: ${mod.label}`;
    quizDescEl.textContent = mod.type === "wiring"
        ? "Testa dina kunskaper om de nya apparaterna. Kopplingsövningen ovan bedöms separat."
        : "Svara på frågorna nedan för att testa dina kunskaper i modulen.";
    quizIndex = 0;
    quizScore = 0;
    quizRestartBtn.classList.add('hidden');
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const questions = modules[currentModuleKey].quiz;
    const item = questions[quizIndex];
    quizAnswered = false;

    quizProgressEl.textContent = `Fråga ${quizIndex + 1} av ${questions.length}`;
    quizScoreBadgeEl.textContent = `Poäng: ${quizScore}`;
    quizQuestionEl.textContent = item.q;
    quizDiagramEl.innerHTML = item.diagram || '';
    quizDiagramEl.classList.toggle('hidden', !item.diagram);
    quizExplanationEl.classList.add('hidden');
    quizNextBtn.classList.add('hidden');
    renderQuizOptions(item, handleQuizAnswer);
}

function handleQuizAnswer(selectedIdx, clickedBtn) {
    if (quizAnswered) return;
    quizAnswered = true;

    const questions = modules[currentModuleKey].quiz;
    const item = questions[quizIndex];
    const allBtns = quizOptionsEl.querySelectorAll('.quiz-option-btn');

    allBtns.forEach(b => b.disabled = true);

    if (selectedIdx === item.correct) {
        quizScore++;
        clickedBtn.classList.add('correct');
        quizExplanationEl.className = 'feedback success';
        quizExplanationEl.innerHTML = `<strong>✅ Rätt svar!</strong> ${item.exp}`;
    } else {
        clickedBtn.classList.add('wrong');
        quizOptionsEl.querySelector(`[data-option-index="${item.correct}"]`).classList.add('correct');
        quizExplanationEl.className = 'feedback error';
        quizExplanationEl.innerHTML = `<strong>❌ Fel svar.</strong> ${item.exp}`;
    }

    quizScoreBadgeEl.textContent = `Poäng: ${quizScore}`;
    quizExplanationEl.classList.remove('hidden');

    if (quizIndex < questions.length - 1) {
        quizNextBtn.textContent = "Nästa fråga ➡";
        quizNextBtn.classList.remove('hidden');
    } else {
        const passed = quizScore >= Math.ceil(questions.length * 0.7);
        const isPracticeQuiz = modules[currentModuleKey].type === "wiring";
        if (passed && !isPracticeQuiz) {
            completedModules[currentModuleKey] = true;
            localStorage.setItem('elektrolabbet_completed', JSON.stringify(completedModules));
            updateDropdownLabels();
        }
        const resultMessage = isPracticeQuiz
            ? (passed ? '🎉 Godkänt repetitionsquiz! Kopplingsövningen bedöms separat.' : 'Repetera faktadelen och försök igen (minst 70 % rätt).')
            : (passed ? '🎉 Modulen är avklarad!' : 'Repetera faktadelen och försök igen för att klara modulen (minst 70 % rätt).');
        quizExplanationEl.innerHTML += `<br><br><strong>Resultat: ${quizScore} av ${questions.length} rätt.</strong> ${resultMessage}`;
        quizRestartBtn.classList.remove('hidden');
    }
}

quizNextBtn.addEventListener('click', () => {
    quizIndex++;
    renderQuizQuestion();
});
quizRestartBtn.addEventListener('click', startQuiz);

// --- SLUTPROV ---
function startExam() {
    const sourceModules = Object.entries(modules).filter(([, mod]) => mod.type !== "exam");
    const questions = [];
    const required = [];
    const labs = [];

    sourceModules.forEach(([key, mod]) => {
        if (mod.lab) labs.push({ type: 'wiring', key });
        if (mod.quiz && mod.quiz.length) {
            const choices = shuffled(mod.quiz.map(question => ({ type: 'question', key, question })));
            required.push(choices[0]);
            questions.push(...choices.slice(1));
        }
    });

    const supportedLabs = ['mod4', 'mod5', 'mod8', 'mod9', 'mod10'];
    if (labs.length !== 5 || labs.some(lab => !supportedLabs.includes(lab.key)) ||
        required.length > 45 || required.length + questions.length < 45 ||
        sourceModules.some(([, mod]) => !mod.lab && !(mod.quiz && mod.quiz.length))) {
        examResult.textContent = 'Slutprovet kan inte startas: det saknas frågor eller kopplingsövningar i utbildningsplanen.';
        examResult.className = 'feedback error';
        return;
    }

    examState = {
        tasks: shuffled([...required, ...shuffled(questions).slice(0, 45 - required.length), ...labs]),
        index: 0,
        correct: 0,
        answered: 0,
        passedLabs: 0,
        attempts: 0,
        taskDone: false
    };
    examIntro.classList.add('hidden');
    examResult.classList.add('hidden');
    examProgress.classList.remove('hidden');
    examControls.classList.remove('hidden');
    examRestart.classList.add('hidden');
    renderExamTask();
}

function updateExamProgress() {
    const task = examState.tasks[examState.index];
    examStatus.textContent = `Uppgift ${examState.index + 1} av ${examState.tasks.length} • Frågor rätt: ${examState.correct} av ${examState.answered} besvarade • Kopplingar godkända: ${examState.passedLabs} av 5`;
    examModule.textContent = modules[task.key].label;
    examAttempts.textContent = task.type === 'wiring' ? `Kontrollförsök: ${examState.attempts} av 2` : '';
}

function renderExamTask() {
    const task = examState.tasks[examState.index];
    examState.attempts = 0;
    examState.taskDone = false;
    examNext.classList.add('hidden');
    updateExamProgress();
    wiringView.classList.toggle('hidden', task.type !== 'wiring');
    quizView.classList.toggle('hidden', task.type !== 'question');

    if (task.type === 'wiring') {
        testCircuitBtn.disabled = false;
        resetWiresBtn.disabled = false;
        resetWiringLab(modules[task.key]);
    } else {
        const item = task.question;
        quizTitleEl.textContent = 'Quizfråga';
        quizDescEl.textContent = 'Välj ett svar. Frågan kan bara besvaras en gång.';
        quizProgressEl.textContent = `Uppgift ${examState.index + 1} av ${examState.tasks.length}`;
        quizScoreBadgeEl.textContent = `Frågor rätt: ${examState.correct}`;
        quizQuestionEl.textContent = item.q;
        quizDiagramEl.innerHTML = item.diagram || '';
        quizDiagramEl.classList.toggle('hidden', !item.diagram);
        quizExplanationEl.classList.add('hidden');
        quizNextBtn.classList.add('hidden');
        quizRestartBtn.classList.add('hidden');
        renderQuizOptions(item, handleExamAnswer);
    }
}

function handleExamAnswer(index, button) {
    if (!examState || examState.taskDone) return;
    const item = examState.tasks[examState.index].question;
    examState.taskDone = true;
    examState.answered++;
    quizOptionsEl.querySelectorAll('.quiz-option-btn').forEach(btn => btn.disabled = true);
    if (index === item.correct) {
        examState.correct++;
        button.classList.add('correct');
        quizExplanationEl.className = 'feedback success';
        quizExplanationEl.innerHTML = `<strong>✅ Rätt svar!</strong> ${item.exp}`;
    } else {
        button.classList.add('wrong');
        quizOptionsEl.querySelector(`[data-option-index="${item.correct}"]`).classList.add('correct');
        quizExplanationEl.className = 'feedback error';
        quizExplanationEl.innerHTML = `<strong>❌ Fel svar.</strong> ${item.exp}`;
    }
    quizScoreBadgeEl.textContent = `Frågor rätt: ${examState.correct}`;
    updateExamProgress();
    examNext.classList.remove('hidden');
}

function examWiresStayWithinNets(key) {
    // Lab validators check required connections; also reject extra wires between separate nets.
    const straightTrapp = hasDirectWire('sw1-1', 'sw2-1');
    const straightHold = areNodesConnected(['k1-13'], ['start-3']);
    const nets = {
        mod4: [['inc-PEN', 'pe-bar-1', 'pe-bar-2', 'pe-bar-3', 'jfb-in-N', 'grp-PE'], ['inc-L1', 'jfb-in-L'], ['jfb-out-L', 'grp-L'], ['jfb-out-N', 'grp-N']],
        mod5: [['src-L', 'sw1-P', 'sock-L'], ['src-N', 'lamp-N', 'sock-N'], ['src-PE', 'lamp-PE', 'sock-PE'], ['sw2-P', 'lamp-L'], ['sw1-1', straightTrapp ? 'sw2-1' : 'sw2-2'], ['sw1-2', straightTrapp ? 'sw2-2' : 'sw2-1']],
        mod8: [['m-L1', 'U1'], ['m-L2', 'V1'], ['m-L3', 'W1'], ['m-PE', 'motor-PE'], ['W2', 'U2', 'V2']],
        mod9: [['psu-plus', 'stop-1'], ['stop-2', 'start-3', straightHold ? 'k1-13' : 'k1-14'], ['start-4', 'k1-A1', straightHold ? 'k1-14' : 'k1-13'], ['psu-minus', 'k1-A2']],
        mod10: [['plc-plus', 'sens-bn', 'cpu-plus'], ['plc-minus', 'sens-bu', 'cpu-minus', 'ind-x2'], ['sens-bk', 'cpu-i0'], ['cpu-q0', 'ind-x1']]
    };
    return nets[key] && connections.every(([a, b]) => nets[key].some(net => net.includes(a) && net.includes(b)));
}

function testExamWiring() {
    if (!examState || examState.taskDone) return;
    const task = examState.tasks[examState.index];
    examState.attempts++;
    const res = examWiresStayWithinNets(task.key)
        ? modules[task.key].lab.validate()
        : { ok: false, msg: '❌ Kopplingen innehåller en felaktig förbindelse. Kontrollera ledarna och anslutningarna.' };
    feedbackBox.textContent = res.msg;
    feedbackBox.className = `feedback ${res.ok ? 'success' : 'error'}`;
    if (res.ok) examState.passedLabs++;
    if (res.ok || examState.attempts === 2) {
        examState.taskDone = true;
        testCircuitBtn.disabled = true;
        resetWiresBtn.disabled = true;
        examNext.classList.remove('hidden');
        if (!res.ok) feedbackBox.textContent += ' Inga kontrollförsök återstår.';
    } else {
        feedbackBox.textContent += ' Du har ett kontrollförsök kvar.';
    }
    updateExamProgress();
}

function finishExam() {
    const passed = examState.correct >= Math.ceil(45 * 0.7) && examState.passedLabs === 5;
    if (passed) {
        completedModules.mod13 = true;
        localStorage.setItem('elektrolabbet_completed', JSON.stringify(completedModules));
        updateDropdownLabels();
    }
    wiringView.classList.add('hidden');
    quizView.classList.add('hidden');
    examProgress.classList.add('hidden');
    examNext.classList.add('hidden');
    examRestart.classList.remove('hidden');
    examResult.className = `feedback ${passed ? 'success' : 'error'}`;
    examResult.textContent = `${passed ? '✅ Godkänt slutprov!' : '❌ Slutprovet är inte godkänt.'} Du fick ${examState.correct} av 45 rätt och klarade ${examState.passedLabs} av 5 kopplingsövningar. Kravet är minst 32 rätt och alla fem kopplingar godkända.`;
}

document.getElementById('exam-start').addEventListener('click', startExam);
examRestart.addEventListener('click', startExam);
examNext.addEventListener('click', () => {
    if (!examState || !examState.taskDone) return;
    examState.index++;
    if (examState.index === examState.tasks.length) finishExam();
    else renderExamTask();
});

// --- KOPPLINGSLABB LOGIK ---
function attachTerminalEvents() {
    circuitSvg.querySelectorAll('.terminal').forEach(term => {
        term.addEventListener('click', () => handleTerminalClick(term));
    });
}

function handleTerminalClick(term) {
    if (currentModuleKey === 'mod13' && examState && examState.taskDone) return;
    const id = term.getAttribute('data-id');
    if (!selectedTerminal) {
        selectedTerminal = term;
        term.classList.add('selected');
        return;
    }
    const firstId = selectedTerminal.getAttribute('data-id');
    if (firstId === id) {
        selectedTerminal.classList.remove('selected');
        selectedTerminal = null;
        return;
    }

    const exists = connections.some(c => (c[0] === firstId && c[1] === id) || (c[0] === id && c[1] === firstId));
    if (!exists) {
        connections.push([firstId, id]);
        drawWire(selectedTerminal, term);
    }
    selectedTerminal.classList.remove('selected');
    selectedTerminal = null;
}

function drawWire(t1, t2) {
    const x1 = parseFloat(t1.getAttribute('cx'));
    const y1 = parseFloat(t1.getAttribute('cy'));
    const x2 = parseFloat(t2.getAttribute('cx'));
    const y2 = parseFloat(t2.getAttribute('cy'));
    const color = t1.getAttribute('data-color') || '#38bdf8';

    const id1 = t1.getAttribute('data-id');
    const id2 = t2.getAttribute('data-id');

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const midX = (x1 + x2) / 2;
    const midY = Math.max(y1, y2) + 25;
    path.setAttribute('d', `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`);
    path.setAttribute('stroke', color);
    path.setAttribute('class', 'wire');

    path.addEventListener('click', () => {
        if (currentModuleKey === 'mod13' && examState && examState.taskDone) return;
        connections = connections.filter(c => !((c[0] === id1 && c[1] === id2) || (c[0] === id2 && c[1] === id1)));
        path.remove();
        feedbackBox.classList.add('hidden');
    });

    circuitSvg.appendChild(path);
}

function hasDirectWire(idA, idB) {
    return connections.some(c => (c[0] === idA && c[1] === idB) || (c[0] === idB && c[1] === idA));
}

function areNodesConnected(startIds, targetIds) {
    const visited = new Set();
    const queue = [...startIds];
    while (queue.length > 0) {
        const curr = queue.shift();
        if (targetIds.includes(curr)) return true;
        if (visited.has(curr)) continue;
        visited.add(curr);
        connections.forEach(([a, b]) => {
            if (a === curr && !visited.has(b)) queue.push(b);
            if (b === curr && !visited.has(a)) queue.push(a);
        });
    }
    return false;
}

resetWiresBtn.addEventListener('click', () => {
    if (currentModuleKey === 'mod13') {
        if (examState && !examState.taskDone) resetWiringLab(modules[examState.tasks[examState.index].key]);
        return;
    }
    const mod = modules[currentModuleKey];
    if (mod.quiz) resetWiringLab(mod);
    else loadModule(currentModuleKey);
});

testCircuitBtn.addEventListener('click', () => {
    if (currentModuleKey === 'mod13') {
        testExamWiring();
        return;
    }
    const mod = modules[currentModuleKey];
    if (!mod || !mod.lab) return;
    const res = mod.lab.validate();
    feedbackBox.textContent = res.msg;
    feedbackBox.className = `feedback ${res.ok ? 'success' : 'error'}`;
    feedbackBox.classList.remove('hidden');

    if (res.ok) {
        completedModules[currentModuleKey] = true;
        localStorage.setItem('elektrolabbet_completed', JSON.stringify(completedModules));
        updateDropdownLabels();
    }
});

// Starta applikationen
renderGlossary();
updateDropdownLabels();
showHome(false);