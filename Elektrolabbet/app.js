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

// --- DATA FÖR ALLA 10 MODULER ---
const modules = {
    mod1: {
        shortTag: "Modul 1 • Grund & Lag",
        label: "Modul 1: Yrkesrollen, Elsäkerhetslagen & Regelverk",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 1: Yrkesrollen, Elsäkerhetslagen &amp; Regelverk</h2>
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
                        <li>Företaget måste ha minst en <strong>auktoriserad elinstallatör</strong> utsedd som elinstallatör för regelefterlevnad.</li>
                        <li>Yrkesmän och lärlingar arbetar under företagets egenkontrollprogram.</li>
                    </ul>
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
            { q: "Hur många lärlingstimmar krävs normalt efter skolan för att få ECY-certifikat?", a: "1 600 timmar som lärling på ett elinstallationsföretag" }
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
                    "Det är ingen skillnad",
                    "SS 436 40 00 är lag och ELSÄK-FS är frivilligt",
                    "ELSÄK-FS är tvingande föreskrifter; SS 436 40 00 är en standard som visar hur man uppfyller lagkraven",
                    "ELSÄK-FS gäller bara industri och SS 436 40 00 bara villor"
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
            }
        ]
    },

    mod2: {
        shortTag: "Modul 2 • Elsäkerhet & IP",
        label: "Modul 2: Arbete utan spänning (5 Steg), Första hjälpen & IP",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 2: Elsäkerhet vid arbete (SS-EN 50110-1), Elolyckor &amp; IP-klasser</h2>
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
                    "Skyddad mot spolsäkert vatten",
                    "Helt dammtät (siffra 6)",
                    "Tål 6 bars tryck",
                    "Endast för inomhusbruk"
                ],
                correct: 1,
                exp: "Första siffran (0–6) anger skydd mot beröring och inträngande fasta föremål/damm. 6 är högsta klassen (dammtät)."
            },
            {
                q: "En arbetskamrat får en kraftig elstöt (230 V mellan hand och hand) men mår bra efteråt. Vad gäller?",
                options: [
                    "Ingen åtgärd behövs om personen känner sig pigg",
                    "Personen ska dricka vatten och vila 10 minuter",
                    "Personen ska alltid uppsöka sjukhus för EKG-kontroll eftersom hjärtrytmrubbningar kan uppstå fördröjt",
                    "Man behöver bara rapportera om säkringen löste ut"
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
        label: "Modul 3: Praktisk Ellära – Ohms lag, Effekt & Mätning",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 3: Praktisk Ellära – Ohms lag, Effekt &amp; Multimeter</h2>
            <p class="intro">För att felsöka och dimensionera anläggningar måste du behärska sambandet mellan spänning, ström, resistans och effekt – samt hur man mäter dem säkert.</p>
            <div class="fakta-grid">
                <div class="card">
                    <h3>📐 Ohms lag &amp; Effektformeln</h3>
                    <ul>
                        <li><strong>Ohms lag:</strong> <code>U = R · I</code> &nbsp;|&nbsp; <code>I = U / R</code> &nbsp;|&nbsp; <code>R = U / I</code></li>
                        <li><strong>Effekt (Enfas resistiv):</strong> <code>P = U · I</code> &nbsp;|&nbsp; <code>I = P / U</code></li>
                        <li><strong>Räkneexempel 1:</strong> En värmefläkt på 2300 W ansluts till 230 V. Hur stor blir strömmen?<br><code>I = 2300 / 230 = 10 A</code>.</li>
                        <li><strong>Räkneexempel 2:</strong> Ett element har resistansen 46 Ω vid 230 V.<br><code>I = 230 / 46 = 5 A</code> och <code>P = 230 · 5 = 1150 W</code>.</li>
                    </ul>
                </div>
                <div class="card">
                    <h3>🔗 Serie- och Parallellkoppling</h3>
                    <ul>
                        <li><strong>Seriekoppling:</strong> Strömmen (I) är lika stor genom alla komponenter. Spänningen (U) delas upp. Total resistans: <code>R_tot = R1 + R2 + ...</code></li>
                        <li><strong>Parallellkoppling (så kopplas alla uttag/lampor!):</strong> Spänningen (U = 230 V) är densamma över alla förbrukare. Totala strömmen är summan av delströmmarna: <code>I_tot = I1 + I2 + ...</code></li>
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
                    "Den första lampan går sönder"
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
        label: "Modul 4: Nätuppbyggnad (TN-C/TN-S), Ledarfärger & JFB",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 4: Nätuppbyggnad (TN-C / TN-S), Ledarfärger &amp; Jordfelsbrytare</h2>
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
        shortTag: "Modul 5 • Trapp & Uttag",
        label: "Modul 5: Elinstallation – Trappkoppling & Vägguttag",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 5: Elinstallation – Trappkoppling &amp; Jordat Vägguttag</h2>
            <p class="intro">En av de vanligaste kopplingarna i bostäder är trappkoppling (tända och släcka en lampa från två platser) kombinerat med ett fast spänningsmatat vägguttag.</p>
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
            </div>
        `,
        flashcards: [
            { q: "Vad heter de två ledarna som går mellan två trappströmställare?", a: "Mellantrådar" },
            { q: "Vilken plint på trappströmställare 1 ansluts inkommande fas (L) till?", a: "P-plinten (ibland märkt L eller med röd pil in)" },
            { q: "Vilken ledare går från P-plinten på trappströmställare 2 till taklampan?", a: "Tändtråden" },
            { q: "Får neutralledaren (N) brytas i en vanlig enpolig strömställare?", a: "Nej, i enpoliga kretsar bryts alltid fasledaren så att lampan inte är spänningsförande när den är släckt." },
            { q: "Varifrån tar man fas till ett vägguttag som sitter under en strömbrytare?", a: "Från den fasta fasen (P-plinten på första brytaren eller direkt från kopplingsdosan) – aldrig från tändtråden!" }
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
        label: "Modul 6: Kabeldimensionering, Säkringar & Utlösningsvillkor",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 6: Kabeldimensionering, Överlastskydd &amp; Utlösningsvillkoret</h2>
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
            </div>
        `,
        flashcards: [
            { q: "Vilken ledararea krävs normalt för en 16 A grupp av koppar?", a: "2,5 mm² Cu" },
            { q: "Vilken ledararea används normalt för en 10 A belysnings-/uttagsgrupp?", a: "1,5 mm² Cu" },
            { q: "Inom vilken tid måste säkringen lösa ut vid kortslutning på en 230 V slutkrets (utlösningsvillkoret)?", a: "Högst 0,4 sekunder" },
            { q: "Vad händer med en kabels tillåtna belastningsström om den förläggs inbäddad i mineralull (värmeisolering)?", a: "Den sjunker kraftigt eftersom värmen inte leds bort – ofta måste man gå upp en ledararea." },
            { q: "Varför kan en mycket lång kabel kräva grövre area än 1,5 mm² trots att lasten bara är 6 A?", a: "För att klara utlösningsvillkoret (tillräckligt hög kortslutningsström) och undvika för stort spänningsfall." }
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
                    "Kablarna stör varandra magnetiskt så JFB löser ut",
                    "Kablarna värmer upp varandra så kylningen försämras, vilket sänker deras tillåtna strömvärde",
                    "Det är olagligt att lägga fler än 3 kablar bredvid varandra",
                    "Spänningen stiger över 250 V"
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
            }
        ]
    },

    mod7: {
        shortTag: "Modul 7 • Kontroll Del 6",
        label: "Modul 7: Kontroll före drifttagning (SS 436 40 00 del 6)",
        type: "quiz",
        faktaHTML: `
            <h2>Modul 7: Kontroll före drifttagning (SS 436 40 00 – Del 6)</h2>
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
                    "1. Testa jordfelsbrytaren, 2. Mät kontinuitet i PE",
                    "Ordningen spelar ingen roll"
                ],
                correct: 1,
                exp: "Man inspekterar alltid först, mäter sedan spänningslöst (PE-kontinuitet före isolation) och spänningssätter sist."
            },
            {
                q: "Du isolationsprovar en nyinstallerad grupp med 500 V DC och instrumentet visar 0,15 MΩ. Vad innebär det?",
                options: [
                    "Godkänt, gränsen är 0,1 MΩ",
                    "Underkänt! Värdet måste vara minst 1,0 MΩ – felsök efter skadad kabel eller inkopplad elektronik",
                    "Perfekt värde för ett våtrum",
                    "Det betyder att säkringen är trasig"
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
        shortTag: "Modul 8 • Trefas & Motor",
        label: "Modul 8: Trefas (400V), Y/D-koppling & Motorskydd",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 8: Trefas (400 V), Y/D-koppling &amp; Trefasmotorer</h2>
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
        shortTag: "Modul 9 • Kontaktor & Styr",
        label: "Modul 9: Styrkretsar, Kontaktorer (NO/NC) & Hållkrets",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 9: Styrkretsar, Kontaktorer (NO/NC) &amp; Hållkrets</h2>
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
        shortTag: "Modul 10 • PLC & Automation",
        label: "Modul 10: Automation – PLC, PNP-givare & Felsökning",
        type: "wiring",
        faktaHTML: `
            <h2>Modul 10: Automation – PLC, PNP-givare &amp; Felsökning</h2>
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
const quizOptionsEl = document.getElementById('quiz-options');
const quizExplanationEl = document.getElementById('quiz-explanation');
const quizNextBtn = document.getElementById('quiz-next-btn');
const quizRestartBtn = document.getElementById('quiz-restart-btn');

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
    Object.keys(modules).forEach(key => {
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

function loadModule(modKey) {
    if (modKey === 'home') {
        showHome(false);
        return;
    }

    currentModuleKey = modKey;
    const mod = modules[modKey];

    setActiveNavButton(null);
    hideSimulatorView();
    welcomeView.classList.add('hidden');
    gearView.classList.add('hidden');
    linksView.classList.add('hidden');
    moduleViews.classList.remove('hidden');
    moduleTabs.classList.remove('hidden');

    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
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
        tabBtn3.textContent = "3. Interaktiv Övning";
        quizView.classList.add('hidden');
        wiringView.classList.remove('hidden');

        labTitleEl.textContent = mod.lab.title;
        labDescEl.textContent = mod.lab.desc;
        circuitSvg.innerHTML = mod.lab.svgHTML;
        connections = [];
        selectedTerminal = null;
        feedbackBox.classList.add('hidden');
        attachTerminalEvents();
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
function startQuiz() {
    const mod = modules[currentModuleKey];
    quizTitleEl.textContent = `Kunskapsquiz: ${mod.label}`;
    quizDescEl.textContent = "Svara på frågorna nedan för att testa dina kunskaper i modulen.";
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
    quizExplanationEl.classList.add('hidden');
    quizNextBtn.classList.add('hidden');
    quizOptionsEl.innerHTML = '';

    item.options.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-option-btn';
        btn.textContent = optText;
        btn.addEventListener('click', () => handleQuizAnswer(idx, btn));
        quizOptionsEl.appendChild(btn);
    });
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
        allBtns[item.correct].classList.add('correct');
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
        if (passed) {
            completedModules[currentModuleKey] = true;
            localStorage.setItem('elektrolabbet_completed', JSON.stringify(completedModules));
            updateDropdownLabels();
        }
        quizExplanationEl.innerHTML += `<br><br><strong>Resultat: ${quizScore} av ${questions.length} rätt.</strong> ${passed ? '🎉 Modulen är avklarad!' : 'Repetera faktadelen och försök igen för att klara modulen (minst 70 % rätt).'}`;
        quizRestartBtn.classList.remove('hidden');
    }
}

quizNextBtn.addEventListener('click', () => {
    quizIndex++;
    renderQuizQuestion();
});
quizRestartBtn.addEventListener('click', startQuiz);

// --- KOPPLINGSLABB LOGIK ---
function attachTerminalEvents() {
    circuitSvg.querySelectorAll('.terminal').forEach(term => {
        term.addEventListener('click', () => handleTerminalClick(term));
    });
}

function handleTerminalClick(term) {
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

document.getElementById('reset-wires').addEventListener('click', () => {
    loadModule(currentModuleKey);
});

document.getElementById('test-circuit').addEventListener('click', () => {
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