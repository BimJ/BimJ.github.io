// --- ELEKTRIKER-LATHUND (ORDLISTA) ---
const glossaryData = [
    { term: "AC", sub: "Alternating Current (Växelström)", cat: "grund", desc: "Ström som byter riktning periodiskt (50 Hz i Sverige). Används i elnätet, vägguttag (230V) och trefasmotorer (400V)." },
    { term: "DC", sub: "Direct Current (Likström)", cat: "grund", desc: "Ström som flyter i en enda riktning från plus (+) till minus (0V). 24V DC är standard i industriella styrsystem, PLC och givare." },
    { term: "Spänning (U)", sub: "Enhet: Volt (V)", cat: "grund", desc: "Elektriskt tryck/potentialskillnad som driver strömmen genom en krets. Lågspänning är upp till 1000 V AC eller 1500 V DC." },
    { term: "Ström (I)", sub: "Enhet: Ampere (A)", cat: "grund", desc: "Mängden elektroner som flödar genom en ledare per sekund. Styr hur grov kabelarea (t.ex. 1,5 mm² eller 2,5 mm²) och säkring som krävs." },
    { term: "Resistans (R)", sub: "Enhet: Ohm (Ω)", cat: "grund", desc: "Elektriskt motstånd som bromsar strömmen. Ohms lag: U = R × I." },
    { term: "Effekt (P)", sub: "Enhet: Watt (W)", cat: "grund", desc: "Hur mycket energi en förbrukare omsätter per sekund (P = U × I vid likström)." },
    { term: "L1, L2, L3", sub: "Fasledare (Brun, Svart, Grå)", cat: "farg", desc: "De tre faserna i ett trefassystem. Spänningen mellan två faser är 400V AC, och mellan en fas och nolla 230V AC." },
    { term: "N", sub: "Neutralledare / Nolla (Blå)", cat: "farg", desc: "Returledare för strömmen i en 230V enfas-krets. Får aldrig brytas ensam i en trefasgrupp." },
    { term: "PE", sub: "Protective Earth / Skyddsjord (Gul/Grön)", cat: "farg", desc: "Säkerhetsledare kopplad till apparaters metallhöljen (utsatta delar) så att säkring eller jordfelsbrytare löser ut vid isolationsfel." },
    { term: "PEN", sub: "Kombinerad Skyddsjord & Nolla", cat: "farg", desc: "Ledare som i matande nät (TN-C) kombinerar skyddsjord och nolla. Gul/grön med blå markering i ändarna." },
    { term: "MCB", sub: "Miniature Circuit Breaker (Dvärgbrytare)", cat: "komponent", desc: "Automatsäkring som skyddar kablar och ledningar mot överbelastning och kortslutning." },
    { term: "RCD / JFB", sub: "Residual Current Device (Jordfelsbrytare)", cat: "komponent", desc: "Personskydd som mäter att strömmen ut är exakt lika stor som strömmen tillbaka. Löser ut vid läckström (ofta 30 mA)." },
    { term: "Kontaktor (-K)", sub: "Effektrelä för motorer & kraft", cat: "komponent", desc: "Elektromagnetisk brytare där en svag manöverström (t.ex. 24V på spole A1/A2) sluter kraftiga huvudkontakter (400V)." },
    { term: "NO", sub: "Normally Open (Slutande kontakt)", cat: "automation", desc: "Kontakt som är öppen i vila och sluter vid påverkan. Slutar alltid på siffrorna 3 och 4 (t.ex. 13–14). Används till Startknappar." },
    { term: "NC", sub: "Normally Closed (Brytande kontakt)", cat: "automation", desc: "Kontakt som är sluten i vila och bryter vid påverkan. Slutar alltid på siffrorna 1 och 2 (t.ex. 11–12). Används till Stopp och Nödstopp." },
    { term: "PLC", sub: "Programmable Logic Controller", cat: "automation", desc: "Programmerbart styrsystem (industridator) som läser av givare (DI) och styr reläer, ventiler och motorer (DO)." },
    { term: "PNP / NPN", sub: "Givartyp (Plus- vs Minus-styrande)", cat: "automation", desc: "PNP (standard i Europa) skickar ut +24V på signalkabeln (svart) vid aktivering. NPN skickar ut 0V." },
    { term: "Radplint (-X)", sub: "Kopplingsplint i apparatskåp", cat: "automation", desc: "Plintrad som fungerar som gränssnitt mellan apparatskåpets interna kablar och de yttre fältkablarna ute i maskinen." },
    { term: "ELSÄK-FS", sub: "Elsäkerhetsverkets Föreskrifter", cat: "lag", desc: "Tvingande lagregler/säkerhetskrav som alla elinstallationsföretag och elektriker måste följa." },
    { term: "SS 436 40 00", sub: "Elinstallationsreglerna (Standard)", cat: "lag", desc: "Svensk standard (SEK) för hur elinstallationer utförs säkert. Frångår man standarden krävs dokumenterad riskbedömning i förväg." },
    { term: "Utsatt del", sub: "Elsäkerhetsbegrepp", cat: "lag", desc: "Åtkomlig ledande del (t.ex. metallkapsling) som normalt är spänningslös, men kan bli spänningssatt vid fel på grundisoleringen." },
    { term: "Basskydd & Felskydd", sub: "Beröringsskydd", cat: "lag", desc: "Basskydd skyddar mot direkt beröring (isolering/kapsling). Felskydd skyddar mot indirekt beröring vid fel (skyddsjord + frånkoppling)." }
];

// --- MODULDATA (FAKTA, FLASHCARDS & LABB / QUIZ) ---
const modules = {
    mod1: {
        type: "quiz",
        shortTag: "Introduktion & Lagstiftning",
        label: "Modul 1: Introduktion – Yrkesrollen, Elsäkerhetslagen & Regelverk",
        faktaHTML: `
            <h2>Modul 1: Introduktion – Yrkesrollen, Elsäkerhetslagen &amp; Regelverk</h2>
            <p class="intro">Att arbeta som elektriker är ett ansvarsfullt yrke. Felaktigt utförda elarbeten kan orsaka livsfara och brand. Här är allt du behöver kunna inför branschprovet och yrkeslivet:</p>
            <div class="info-grid">
                <div class="info-card">
                    <h3>🎓 Vägen till Elektriker &amp; ECY-certifikat</h3>
                    <p>Kraven regleras mellan <strong>Installatörsföretagen (IN)</strong> och <strong>Svenska Elektrikerförbundet</strong>. För att få anställning krävs i princip ett <strong>ECY-certifikat</strong> (från Elbranschens centrala yrkesnämnd):</p>
                    <ul>
                        <li><strong>Godkänd grundutbildning:</strong> El- och energiprogrammet (Elteknik) eller vuxenutbildning (2500p varav 2250p godkända inkl. Svenska 1, Engelska 5, Matematik 1, Praktisk ellära, Elkraftteknik, Skötsel av elanläggningar m.fl.).</li>
                        <li><strong>Lärlingstid:</strong> <strong>1 600 timmar</strong> i ett branschanslutet företag (på en <strong>ETG-skola</strong> ingår lärlingstiden i utbildningen).</li>
                        <li><strong>Branschprov:</strong> Godkänt prov hos ECY i <em>Skötsel av elanläggning</em>.</li>
                    </ul>
                </div>

                <div class="info-card">
                    <h3>🏢 Elsäkerhetslagen (2017) &amp; Företagets ansvar</h3>
                    <p>Sedan 1 juli 2017 är det <strong>elinstallationsföretaget</strong> (inte den enskilda montören) som bär ansvaret för att arbetet utförs säkert:</p>
                    <ul>
                        <li><strong>Registrering:</strong> Företaget måste vara registrerat hos <strong>Elsäkerhetsverket</strong> för att få jobba på annans anläggning.</li>
                        <li><strong>Egenkontrollprogram:</strong> Ett dokumenterat system med rutiner som garanterar att arbeten utförs elsäkert.</li>
                        <li><strong>Elinstallatör för regelefterlevnad:</strong> Minst en person med rätt auktorisation ska stötta ledningen i egenkontrollarbetet (företagsledningen har det juridiska ansvaret).</li>
                        <li><strong>Anläggningsinnehavaren:</strong> Fastighetsägaren ansvarar för att anläggningen är säker och att de som anlitas har rätt kompetens.</li>
                    </ul>
                </div>

                <div class="info-card">
                    <h3>🪪 Auktorisationstyper (ELSÄK-FS 2017:4)</h3>
                    <p>Som anställd elektriker behöver du ingen egen auktorisation om du ingår i företagets egenkontrollprogram. Huvudtyperna för auktorisation är:</p>
                    <ul>
                        <li><strong>Auktorisation A:</strong> Alla elinstallationsarbeten – både högspänning och lågspänning.</li>
                        <li><strong>Auktorisation AL:</strong> Alla elinstallationsarbeten inom <strong>lågspänning</strong> (upp till 1000 V AC / 1500 V DC).</li>
                        <li><strong>Auktorisation B:</strong> Begränsad – anslutning och losskoppling av elektrisk utrustning (t.ex. fast anslutning av motorer/maskiner).</li>
                    </ul>
                </div>

                <div class="info-card">
                    <h3>⚖️ Föreskrifter (Krav) vs Standard (Riktlinjer)</h3>
                    <ul>
                        <li><strong>ELSÄK-FS (Föreskrifter):</strong> Tvingande säkerhetskrav beslutade av Elsäkerhetsverket.</li>
                        <li><strong>SS 436 40 00 (Elinstallationsreglerna):</strong> Svensk standard (utvecklad av <strong>SEK</strong>). Inte ett absolut lagkrav, men följer du standarden uppfyller du föreskrifternas krav. <em>Frångår du standard måste en dokumenterad riskbedömning göras i förväg!</em></li>
                        <li><strong>Viktiga ELSÄK-FS:</strong> <code>2008:1</code> (Starkströmsanläggningar, 7 kap.), <code>2008:2</code> (Varningsskyltar), <code>2008:3</code> (Innehavarens kontroll), <code>2017:2</code> (Elinstallationsarbete &amp; undantag), <code>2007:1</code> (EMC – elektromagnetisk kompatibilitet).</li>
                    </ul>
                </div>

                <div class="info-card full-width">
                    <h3>🛡️ Centrala Säkerhetsbegrepp &amp; Undantag i lagen</h3>
                    <table class="iec-table">
                        <tr><th>Begrepp</th><th>Betydelse</th></tr>
                        <tr><td><strong>Lågspänning / Högspänning</strong></td><td>Lågspänning = upp till 1000 V AC / 1500 V DC. Högspänning = över dessa gränser.</td></tr>
                        <tr><td><strong>Utsatt del</strong></td><td>Åtkomlig ledande del (t.ex. metallhölje) som normalt är spänningslös, men kan bli spänningssatt vid isolationsfel.</td></tr>
                        <tr><td><strong>Främmande ledande del</strong></td><td>Ledande del som inte ingår i elinstallationen men kan anta potential (t.ex. vattenrör, ventilationskanal).</td></tr>
                        <tr><td><strong>Direkt beröring &amp; Basskydd</strong></td><td>Kontakt med normal spänningsförande del. Skyddas av <strong>Basskydd</strong> (t.ex. kabelisolering, kapsling).</td></tr>
                        <tr><td><strong>Indirekt beröring &amp; Felskydd</strong></td><td>Kontakt med en <em>utsatt del</em> som blivit spänningssatt vid ett fel. Skyddas av <strong>Felskydd</strong> (t.ex. skyddsjord + automatisk frånkoppling/jordfelsbrytare eller dubbel isolering).</td></tr>
                        <tr><td><strong>Undantag (ELSÄK-FS 2017:2 kap 3)</strong></td><td>Med tillräcklig kunskap (ej i explosiv miljö) får man utan auktorisation bl.a. byta befintliga vägguttag/strömbrytare (högst 16A, 400V), byta stickproppar/sladdar, och arbeta med skyddsklenspänning (max 50V, 200VA, 10A).</td></tr>
                    </table>
                </div>
            </div>
        `,
        flashcards: [
            {
                front: "Vad krävs för att få ett ECY-certifikat?",
                back: "Godkänd grundutbildning, 1 600 timmars godkänd lärlingstid i branschanslutet företag samt godkänt branschprov i Skötsel av elanläggning."
            },
            {
                front: "Vad innebär en ETG-skola?",
                back: "Elteknikbranschens gymnasium – där lärlingstiden ingår direkt i skolutbildningen så att man får ECY-certifikat direkt vid godkänd examen och yrkesprov."
            },
            {
                front: "Vem bär det huvudsakliga ansvaret för att ett elinstallationsarbete utförs korrekt enligt 2017 års Elsäkerhetslag?",
                back: "Elinstallationsföretaget (genom sitt egenkontrollprogram och sin registrering hos Elsäkerhetsverket)."
            },
            {
                front: "Vad är skillnaden mellan Auktorisation A, AL och B?",
                back: "A = Hög- och lågspänning. AL = Endast lågspänning (<1000V AC). B = Begränsad (anslutning och losskoppling av utrustning)."
            },
            {
                front: "Vad är skillnaden mellan ELSÄK-FS och standarden SS 436 40 00?",
                back: "ELSÄK-FS är bindande myndighetsföreskrifter (krav). SS 436 40 00 är en standard som visar hur man uppfyller kraven. Frångår man standard krävs dokumenterad riskbedömning i förväg."
            },
            {
                front: "Vad menas med 'Utsatt del'?",
                back: "En åtkomlig ledande del (t.ex. ett metallhölje) som normalt inte är spänningssatt, men som kan bli det vid fel på grundisoleringen."
            },
            {
                front: "Vad är skillnaden mellan Basskydd och Felskydd?",
                back: "Basskydd skyddar mot direkt beröring (t.ex. isolering). Felskydd skyddar mot indirekt beröring vid fel (t.ex. skyddsjord + jordfelsbrytare)."
            },
            {
                front: "Vilka arbeten får man utföra utan auktorisation enligt undantagen i ELSÄK-FS 2017:2?",
                back: "Om man har tillräcklig kunskap (ej i explosiv miljö): bl.a. byta befintliga vägguttag/strömbrytare (max 16A/400V), byta stickproppar och arbeta med skyddsklenspänning (max 50V, 200VA, 10A)."
            }
        ],
        quiz: {
            title: "Kunskapsquiz: Yrkesrollen, Elsäkerhetslagen & Regelverk",
            desc: "Testa dina kunskaper inför yrkeslivet och ECY-provet! Få minst 8 av 10 rätt för att klara modulen.",
            questions: [
                {
                    q: "Hur många timmars lärlingstid krävs normalt i ett branschanslutet företag för att kunna ansöka om ECY-certifikat?",
                    options: ["800 timmar", "1 200 timmar", "1 600 timmar", "2 500 timmar"],
                    correct: 2,
                    explanation: "För ECY-certifikat krävs godkänd grundutbildning, 1 600 timmars lärlingstid samt godkänt prov i Skötsel av elanläggning."
                },
                {
                    q: "Vad är speciellt med att gå på en ETG-skola (Elteknikbranschens gymnasium)?",
                    options: [
                        "Man får Auktorisation A direkt vid studenten",
                        "Lärlingstiden ingår i skolutbildningen så man slipper 1 600 timmar efteråt",
                        "Man behöver inte göra något branschprov hos ECY",
                        "Utbildningen gäller bara högspänning"
                    ],
                    correct: 1,
                    explanation: "På en ETG-skola är lärlingstiden integrerad i utbildningen, vilket ger ECY-certifikat direkt vid godkänd examen och godkänt ECY-prov."
                },
                {
                    q: "Vem har enligt Elsäkerhetslagen (från 2017) huvudansvaret för att ett elinstallationsarbete utförs korrekt och säkert?",
                    options: [
                        "Den enskilde montören som utför jobbet",
                        "Elinstallationsföretaget som utför arbetet",
                        "Fastighetsägaren (anläggningsinnehavaren)",
                        "Svenska Elektrikerförbundet"
                    ],
                    correct: 1,
                    explanation: "Sedan 1 juli 2017 bär elinstallationsföretaget det fulla ansvaret via sitt dokumenterade egenkontrollprogram och sin registrering hos Elsäkerhetsverket."
                },
                {
                    q: "Vilken roll har en 'Elinstallatör för regelefterlevnad' i ett elinstallationsföretag?",
                    options: [
                        "Har ensam det juridiska straffansvaret för hela företaget",
                        "Stöttar företagsledningen i arbetet med företagets egenkontrollprogram",
                        "Måste fysiskt besiktiga varje vägguttag som monteras",
                        "Utfärdar ECY-certifikat till lärlingar"
                    ],
                    correct: 1,
                    explanation: "Elinstallatören för regelefterlevnad stöttar ledningen med egenkontrollprogrammet, medan företagsledningen har det juridiska ansvaret."
                },
                {
                    q: "Vilken typ av auktorisation krävs för att få utföra alla typer av elinstallationsarbeten inom lågspänning (upp till 1000 V AC), men inte högspänning?",
                    options: ["Auktorisation A", "Auktorisation AL", "Auktorisation B", "ECY-auktorisation"],
                    correct: 1,
                    explanation: "Auktorisation AL omfattar allt elinstallationsarbete inom lågspänningsområdet (L = Lågspänning)."
                },
                {
                    q: "Vad är den avgörande skillnaden mellan föreskrifterna (ELSÄK-FS) och standarden (SS 436 40 00)?",
                    options: [
                        "Standarden är lag, medan ELSÄK-FS bara är frivilliga råd",
                        "ELSÄK-FS är tvingande säkerhetskrav, medan standarden visar hur man uppfyller kraven",
                        "ELSÄK-FS gäller bara i bostäder och standarden bara i industrin",
                        "Det finns ingen skillnad alls"
                    ],
                    correct: 1,
                    explanation: "ELSÄK-FS är tvingande krav. Standarden SS 436 40 00 är inte tvingande, men om man frångår den måste man göra och dokumentera en riskbedömning i förväg."
                },
                {
                    q: "Vad kallas en åtkomlig ledande del (t.ex. metallhöljet på en motor) som normalt är spänningslös, men som kan bli spänningssatt vid ett isolationsfel?",
                    options: ["Främmande ledande del", "Utsatt del", "Basskydd", "Potentialutjämningsdel"],
                    correct: 1,
                    explanation: "En sådan del kallas 'utsatt del'. Skyddet mot att ta i den vid ett fel kallas felskydd."
                },
                {
                    q: "Vad innebär begreppet 'Felskydd'?",
                    options: [
                        "Skydd mot direkt beröring av normal spänningsförande ledare",
                        "Skydd mot indirekt beröring (när en utsatt del blivit spänningssatt vid fel)",
                        "Att man bara använder skruvmejslar med isolerat skaft",
                        "Ett skydd mot elektromagnetiska störningar (EMC)"
                    ],
                    correct: 1,
                    explanation: "Basskydd skyddar mot direkt beröring, medan Felskydd skyddar mot indirekt beröring vid isolationsfel (t.ex. via skyddsjord och jordfelsbrytare)."
                },
                {
                    q: "Vilken föreskrift reglerar användningen av varningsskyltar vid elektriska starkströmsanläggningar?",
                    options: ["ELSÄK-FS 2007:1", "ELSÄK-FS 2008:1", "ELSÄK-FS 2008:2", "ELSÄK-FS 2017:4"],
                    correct: 2,
                    explanation: "ELSÄK-FS 2008:2 behandlar skyltning för att varna människor för fara vid starkströmsanläggningar."
                },
                {
                    q: "Vilket av följande arbeten får du INTE utföra utan auktorisation eller egenkontrollprogram (även om du har kunskap)?",
                    options: [
                        "Byta en trasig stickpropp på en förlängningssladd",
                        "Byta ett befintligt vägguttag (max 16A, 400V) i en bostad",
                        "Installera ett helt nytt vägguttag i ett badrum eller explosiv miljö",
                        "Koppla loss utrustning i ett utbildningslaboratorium"
                    ],
                    correct: 2,
                    explanation: "Undantagen i ELSÄK-FS 2017:2 gäller bara utbyte av befintliga uttag/brytare (högst 16A/400V) och aldrig i potentiellt explosiva miljöer eller nyinstallationer."
                }
            ]
        }
    },

    mod2: {
        type: "lab",
        shortTag: "Kraft & Manöver",
        label: "Modul 2: Lågspänning, Kraft (400V) & Manöver (24V)",
        faktaHTML: `
            <h2>Modul 2: Lågspänning (&lt;1000V), Kraft &amp; Manöver</h2>
            <p class="intro">Enligt elsäkerhetsreglerna räknas all växelspänning upp till <strong>1000 V AC</strong> (och likspänning upp till 1500 V DC) som <strong>lågspänning</strong>. I ett industriskåp möts två världar:</p>
            <div class="info-grid">
                <div class="info-card">
                    <h3><span class="tag ac">400V / 230V AC</span> Kraftkrets (Huvudström)</h3>
                    <p>Driver tunga förbrukare som trefasmotorer, pumpar och värmebatterier.</p>
                    <ul>
                        <li><strong>L1, L2, L3:</strong> De tre faserna (400V mellan två faser, 230V mellan fas och nolla). Färger: Brun, Svart, Grå.</li>
                        <li><strong>N (Nolla):</strong> Returledare vid 230V enfas (Blå).</li>
                        <li><strong>PE (Skyddsjord):</strong> Säkerhetsledare som leder bort felström så jordfelsbrytare/säkring löser ut (Gul/Grön).</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3><span class="tag dc">24V DC</span> Manöverkrets (Styrström)</h3>
                    <p>Hjärnan och nervsystemet i anläggningen. PLC, tryckknappar, givare och reläspolar arbetar oftast med 24V DC (ibland 230V AC i äldre anläggningar).</p>
                    <ul>
                        <li><strong>Varför blanda?</strong> Operatören kan trycka på knappar säkert med 24V, samtidigt som en kontaktor sköter inkopplingen av den farliga 400V-kraften.</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3>🔌 Skyddskomponenter i centralen</h3>
                    <ul>
                        <li><strong>Dvärgbrytare (MCB):</strong> Skyddar kablar mot överbelastning och kortslutning.</li>
                        <li><strong>Motorskyddsbrytare:</strong> Ställs in exakt efter motorns märkström (Ampere) och bryter om motorn går tungt eller tappar en fas.</li>
                        <li><strong>Jordfelsbrytare (RCD):</strong> Mäter att strömmen ut = strömmen tillbaka. Räddar liv vid jordfel (ofta 30 mA).</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3>🧲 Kontaktorn – Bron mellan 24V och 400V</h3>
                    <p>En kontaktor är ett kraftigt relä byggt för att bryta höga strömmar och induktiva laster (motorer):</p>
                    <ul>
                        <li><strong>A1 &amp; A2:</strong> Manöverspolen (t.ex. 24V DC). När spolen får spänning drar elektromagneten ihop huvudkontakterna.</li>
                        <li><strong>1/L1–2/T1, 3/L2–4/T2, 5/L3–6/T3:</strong> Huvudkontakterna som släpper fram 400V till motorn.</li>
                    </ul>
                </div>
            </div>
        `,
        flashcards: [
            {
                front: "Vad definieras som lågspänning enligt elsäkerhetsföreskrifterna?",
                back: "Spänning upp till och med 1000 V växelspänning (AC) eller 1500 V likspänning (DC)."
            },
            {
                front: "Vilken spänning är det mellan L1 och L2, respektive mellan L1 och N i ett svenskt trefassystem?",
                back: "400V AC mellan två faser (huvudspänning) och 230V AC mellan fas och nolla (fasspänning)."
            },
            {
                front: "Vilka ledarfärger gäller för L1, L2, L3, N och PE?",
                back: "L1 = Brun, L2 = Svart, L3 = Grå, N = Blå, PE = Gul/Grön."
            },
            {
                front: "Vad heter anslutningarna för manöverspolen på ett relä eller en kontaktor?",
                back: "A1 och A2."
            },
            {
                front: "Vad är skillnaden mellan en dvärgbrytare (MCB) och ett motorskydd?",
                back: "Dvärgbrytaren skyddar kabeln mot kortslutning/överlast, medan motorskyddet ställs in efter motorns märkström och skyddar själva motorn mot överhettning och fasbortfall."
            }
        ],
        lab: {
            title: "Uppdrag 1: Koppla 400V-motor med 24V-manöver via kontaktor",
            desc: "Koppla in trefaskraften (L1, L2, L3 + PE) till motorn via kontaktorn K1, och styr kontaktorns spole (A1/A2) med 24V-manövern!",
            svgHTML: `
                <g id="wires-layer"></g>
                <rect x="30" y="30" width="210" height="190" rx="8" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
                <text x="135" y="55" fill="#fca5a5" font-size="14" font-weight="bold" text-anchor="middle">400V AC Matning (3-fas)</text>
                
                <text x="195" y="90" fill="#a16207" font-size="13" font-weight="bold" text-anchor="end">L1 (Brun)</text>
                <circle class="terminal" data-id="l1" data-color="#92400e" cx="215" cy="85" r="9" fill="#92400e" stroke="#fff" stroke-width="2"/>

                <text x="195" y="125" fill="#cbd5e1" font-size="13" font-weight="bold" text-anchor="end">L2 (Svart)</text>
                <circle class="terminal" data-id="l2" data-color="#1e293b" cx="215" cy="120" r="9" fill="#020617" stroke="#fff" stroke-width="2"/>

                <text x="195" y="160" fill="#94a3b8" font-size="13" font-weight="bold" text-anchor="end">L3 (Grå)</text>
                <circle class="terminal" data-id="l3" data-color="#64748b" cx="215" cy="155" r="9" fill="#64748b" stroke="#fff" stroke-width="2"/>

                <text x="195" y="195" fill="#a3e635" font-size="13" font-weight="bold" text-anchor="end">PE (Jord)</text>
                <circle class="terminal" data-id="pe" data-color="#84cc16" cx="215" cy="190" r="9" fill="#84cc16" stroke="#fff" stroke-width="2"/>

                <rect x="30" y="250" width="210" height="150" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="135" y="275" fill="#7dd3fc" font-size="14" font-weight="bold" text-anchor="middle">24V DC Manöver</text>

                <text x="195" y="315" fill="#ef4444" font-size="13" font-weight="bold" text-anchor="end">+24V (via brytare)</text>
                <circle class="terminal" data-id="dc_plus" data-color="#ef4444" cx="215" cy="310" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>

                <text x="195" y="365" fill="#3b82f6" font-size="13" font-weight="bold" text-anchor="end">0V (Minus)</text>
                <circle class="terminal" data-id="dc_minus" data-color="#3b82f6" cx="215" cy="360" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>

                <rect x="340" y="30" width="210" height="370" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
                <text x="445" y="55" fill="#f8fafc" font-size="15" font-weight="bold" text-anchor="middle">Kontaktor K1</text>
                <text x="445" y="75" fill="#94a3b8" font-size="12" text-anchor="middle">Huvudkontakter &amp; Spole</text>

                <circle class="terminal" data-id="k1_l1" cx="365" cy="105" r="9" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="382" y="110" fill="#f8fafc" font-size="12">1/L1</text>
                <circle class="terminal" data-id="k1_t1" cx="525" cy="105" r="9" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="508" y="110" fill="#f8fafc" font-size="12" text-anchor="end">2/T1</text>

                <circle class="terminal" data-id="k1_l2" cx="365" cy="145" r="9" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="382" y="150" fill="#f8fafc" font-size="12">3/L2</text>
                <circle class="terminal" data-id="k1_t2" cx="525" cy="145" r="9" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="508" y="150" fill="#f8fafc" font-size="12" text-anchor="end">4/T2</text>

                <circle class="terminal" data-id="k1_l3" cx="365" cy="185" r="9" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="382" y="190" fill="#f8fafc" font-size="12">5/L3</text>
                <circle class="terminal" data-id="k1_t3" cx="525" cy="185" r="9" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="508" y="190" fill="#f8fafc" font-size="12" text-anchor="end">6/T3</text>

                <line x1="360" y1="230" x2="530" y2="230" stroke="#334155" stroke-dasharray="5,5" stroke-width="2"/>
                <text x="445" y="255" fill="#7dd3fc" font-size="12" font-weight="bold" text-anchor="middle">Manöverspole (24V DC)</text>

                <circle class="terminal" data-id="k1_a1" cx="365" cy="310" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="382" y="315" fill="#fca5a5" font-size="13" font-weight="bold">A1 (+)</text>

                <circle class="terminal" data-id="k1_a2" cx="365" cy="360" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="382" y="365" fill="#93c5fd" font-size="13" font-weight="bold">A2 (-)</text>

                <rect x="640" y="60" width="190" height="220" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
                <text x="735" y="88" fill="#f8fafc" font-size="15" font-weight="bold" text-anchor="middle">3-Fasmotor M1</text>
                <circle id="motor-status" cx="765" cy="175" r="32" fill="#334155" stroke="#64748b" stroke-width="3"/>
                <text id="motor-text" x="765" y="180" fill="#94a3b8" font-size="12" font-weight="bold" text-anchor="middle">STOPP</text>

                <circle class="terminal" data-id="m_u1" cx="665" cy="115" r="9" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="682" y="120" fill="#f8fafc" font-size="12">U1</text>

                <circle class="terminal" data-id="m_v1" cx="665" cy="155" r="9" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="682" y="160" fill="#f8fafc" font-size="12">V1</text>

                <circle class="terminal" data-id="m_w1" cx="665" cy="195" r="9" fill="#475569" stroke="#fff" stroke-width="2"/>
                <text x="682" y="200" fill="#f8fafc" font-size="12">W1</text>

                <circle class="terminal" data-id="m_pe" cx="665" cy="245" r="9" fill="#84cc16" stroke="#fff" stroke-width="2"/>
                <text x="682" y="250" fill="#a3e635" font-size="12" font-weight="bold">PE</text>
            `,
            validate: (isConnected, feedbackBox) => {
                if (isConnected('l1', 'l2') || isConnected('l2', 'l3') || isConnected('l1', 'l3')) {
                    feedbackBox.classList.add('error');
                    feedbackBox.innerHTML = "💥 <strong>FAS-KORTSLUTNING!</strong> Du kopplade ihop två faser direkt (400V kortslutning). Huvudsäkringen löste ut!";
                    return false;
                }
                if (isConnected('dc_plus', 'dc_minus')) {
                    feedbackBox.classList.add('error');
                    feedbackBox.innerHTML = "💥 <strong>24V KORTSLUTNING!</strong> Du kopplade +24V direkt till 0V. Automatsäkringen på manövern löste ut.";
                    return false;
                }
                if (isConnected('l1', 'k1_a1') || isConnected('l2', 'k1_a1') || isConnected('l3', 'k1_a1')) {
                    feedbackBox.classList.add('error');
                    feedbackBox.innerHTML = "🔥 <strong>BRÄND SPOLE!</strong> Du kopplade 400V AC in på en 24V DC-manöverspole (A1). Spolen brann upp direkt!";
                    return false;
                }

                const coilOk = (isConnected('dc_plus', 'k1_a1') && isConnected('dc_minus', 'k1_a2')) ||
                               (isConnected('dc_plus', 'k1_a2') && isConnected('dc_minus', 'k1_a1'));
                const supplyOk = isConnected('l1', 'k1_l1') && isConnected('l2', 'k1_l2') && isConnected('l3', 'k1_l3');
                const motorLeadsOk = isConnected('k1_t1', 'm_u1') && isConnected('k1_t2', 'm_v1') && isConnected('k1_t3', 'm_w1');
                const peOk = isConnected('pe', 'm_pe');

                if (coilOk && supplyOk && motorLeadsOk && !peOk) {
                    feedbackBox.classList.add('error');
                    feedbackBox.innerHTML = "⚠️ <strong>LIVSFARLIGT FEL!</strong> Motorn snurrar, men du glömde ansluta <strong>skyddsjorden (PE)</strong> till motorns chassi.";
                    return false;
                }

                if (coilOk && supplyOk && motorLeadsOk && peOk) {
                    const mStatus = document.getElementById('motor-status');
                    const mText = document.getElementById('motor-text');
                    mStatus.setAttribute('fill', '#22c55e');
                    mStatus.style.filter = 'drop-shadow(0 0 15px #22c55e)';
                    mText.textContent = "DRIFT";
                    mText.setAttribute('fill', '#020617');

                    feedbackBox.classList.add('ok');
                    feedbackBox.innerHTML = "✅ <strong>Klockrent!</strong> 24V-manövern drar kontaktorn K1, som säkert sluter alla tre faser (400V) till motorn – och skyddsjorden (PE) är på plats!";
                    return true;
                }

                feedbackBox.classList.add('warn');
                feedbackBox.innerHTML = "🔌 <strong>Ofullständig koppling.</strong> Kontrollera att alla tre faser går via kontaktorn (1/L1-2/T1 osv.), att skyddsjord (PE) går till motorn och att 24V matar A1/A2.";
                return false;
            }
        }
    },

    mod3: {
        type: "lab",
        shortTag: "Styrkrets & Reläteknik",
        label: "Modul 3: Kontaktorer, NO/NC & Hållkrets",
        faktaHTML: `
            <h2>Modul 3: Kontaktorer, NO/NC &amp; Hållkrets (Start/Stopp)</h2>
            <p class="intro">I industrin använder man nästan aldrig vanliga vippströmbrytare för att starta maskiner. Istället används <strong>återfjädrande tryckknappar</strong> och en <strong>hållkrets</strong>.</p>
            <div class="info-grid">
                <div class="info-card">
                    <h3>🟢 NO – Normally Open (Slutande)</h3>
                    <p>En kontakt som är <strong>öppen i vila</strong> och sluter först när du trycker på knappen eller när reläet drar.</p>
                    <ul>
                        <li><strong>Siffermärkning:</strong> Slutar alltid på <strong>3 och 4</strong> (t.ex. 13–14, 23–24).</li>
                        <li><strong>Användning:</strong> Startknappar (gröna) och självhållningskontakter.</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3>🔴 NC – Normally Closed (Brytande)</h3>
                    <p>En kontakt som är <strong>sluten i vila</strong> (leder ström direkt) och bryter när du trycker på knappen.</p>
                    <ul>
                        <li><strong>Siffermärkning:</strong> Slutar alltid på <strong>1 och 2</strong> (t.ex. 11–12, 21–22).</li>
                        <li><strong>Användning:</strong> Stoppknappar (röda) och nödstopp! (Om en kabel går av stannar maskinen automatiskt – <em>felsäkert</em>).</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3>🔄 Hur fungerar en Hållkrets?</h3>
                    <p>Eftersom en startknapp fjädrar tillbaka när du släpper fingret skulle motorn stanna direkt om vi inte byggde en hållkrets:</p>
                    <ul>
                        <li>Vi parallellkopplar en <strong>NO-hjälpkontakt (13–14)</strong> på kontaktorn över startknappen.</li>
                        <li>När du trycker på Start får spolen <strong>A1</strong> ström → kontaktorn drar → hjälpkontakten <strong>13–14</strong> sluter och "håller" strömmen själv även när du släpper startknappen!</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3>🛑 Varför ligger Stopp i serie?</h3>
                    <p>Stoppknappen (NC, 11–12) placeras <strong>i serie</strong> före både Startknappen och hållkontakten 13–14. När du trycker på Stopp bryts strömmen till hela kretsen, kontaktorn faller och hållkretsen släpper.</p>
                </div>
            </div>
        `,
        flashcards: [
            {
                front: "Vad betyder NO och vilka slutsiffror har en NO-kontakt enligt standard?",
                back: "Normally Open (slutande kontakt). Slutar alltid på 3 och 4 (t.ex. 13–14)."
            },
            {
                front: "Vad betyder NC och vilka slutsiffror har en NC-kontakt enligt standard?",
                back: "Normally Closed (brytande kontakt). Slutar alltid på 1 och 2 (t.ex. 11–12)."
            },
            {
                front: "Varför använder man en NC-kontakt (brytande) till Stopp- och Nödstoppsknappar?",
                back: "Av säkerhetsskäl (felsäkerhet). Om en ledare lossnar eller går av bryts kretsen och maskinen stannar direkt."
            },
            {
                front: "Hur kopplar man en hållkrets (självhållning) på en kontaktor?",
                back: "Man parallellkopplar kontaktorns egen slutande hjälpkontakt (13–14) över den återfjädrande Startknappen (3–4)."
            },
            {
                front: "Vad händer med en hållkrets vid ett strömavbrott när strömmen sedan kommer tillbaka?",
                back: "Maskinen förblir avstängd tills någon trycker på Start igen (nollspänningsskydd) – viktigt för personskyddet!"
            }
        ],
        lab: {
            title: "Uppdrag 2: Bygg en riktig Start/Stopp-krets med självhållning",
            desc: "Koppla +24V via Stoppknappen (NC) till Startknappen (NO) och vidare till spolen A1. Glöm inte hållkretsen över 13–14 så att kontaktorn förblir dragen när du släpper Start!",
            svgHTML: `
                <g id="wires-layer"></g>
                <rect x="30" y="50" width="160" height="320" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="110" y="80" fill="#7dd3fc" font-size="15" font-weight="bold" text-anchor="middle">24V DC Styr</text>

                <text x="150" y="135" fill="#ef4444" font-size="14" font-weight="bold" text-anchor="end">+24V</text>
                <circle class="terminal" data-id="p24" data-color="#ef4444" cx="170" cy="130" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>

                <text x="150" y="325" fill="#3b82f6" font-size="14" font-weight="bold" text-anchor="end">0V</text>
                <circle class="terminal" data-id="m0" data-color="#3b82f6" cx="170" cy="320" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>

                <rect x="250" y="40" width="160" height="120" rx="8" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
                <text x="330" y="65" fill="#fca5a5" font-size="14" font-weight="bold" text-anchor="middle">STOPP (NC)</text>
                <text x="330" y="83" fill="#94a3b8" font-size="11" text-anchor="middle">Brytande i vila</text>

                <circle class="terminal" data-id="stop_11" cx="275" cy="120" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="275" y="145" fill="#f8fafc" font-size="12" text-anchor="middle">11</text>
                <line x1="284" y1="115" x2="376" y2="115" stroke="#ef4444" stroke-width="3"/>
                <circle class="terminal" data-id="stop_12" cx="385" cy="120" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="385" y="145" fill="#f8fafc" font-size="12" text-anchor="middle">12</text>

                <rect x="460" y="40" width="160" height="120" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
                <text x="540" y="65" fill="#86efac" font-size="14" font-weight="bold" text-anchor="middle">START (NO)</text>
                <text x="540" y="83" fill="#94a3b8" font-size="11" text-anchor="middle">Återfjädrande</text>

                <circle class="terminal" data-id="start_3" cx="485" cy="120" r="9" fill="#22c55e" stroke="#fff" stroke-width="2"/>
                <text x="485" y="145" fill="#f8fafc" font-size="12" text-anchor="middle">3</text>
                <line x1="494" y1="120" x2="575" y2="105" stroke="#22c55e" stroke-width="3"/>
                <circle class="terminal" data-id="start_4" cx="595" cy="120" r="9" fill="#22c55e" stroke="#fff" stroke-width="2"/>
                <text x="595" y="145" fill="#f8fafc" font-size="12" text-anchor="middle">4</text>

                <rect x="660" y="50" width="175" height="320" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
                <text x="747" y="78" fill="#f8fafc" font-size="15" font-weight="bold" text-anchor="middle">Kontaktor K1</text>

                <text x="747" y="102" fill="#eab308" font-size="12" font-weight="bold" text-anchor="middle">Hjälpkontakt (NO)</text>
                <circle class="terminal" data-id="k_13" cx="695" cy="130" r="9" fill="#eab308" stroke="#fff" stroke-width="2"/>
                <text x="712" y="135" fill="#f8fafc" font-size="12">13</text>

                <circle class="terminal" data-id="k_14" cx="695" cy="180" r="9" fill="#eab308" stroke="#fff" stroke-width="2"/>
                <text x="712" y="185" fill="#f8fafc" font-size="12">14</text>

                <line x1="675" y1="225" x2="820" y2="225" stroke="#334155" stroke-dasharray="4,4" stroke-width="2"/>
                <text x="747" y="250" fill="#7dd3fc" font-size="12" font-weight="bold" text-anchor="middle">Spole (24V DC)</text>

                <circle class="terminal" data-id="k_a1" cx="695" cy="280" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="712" y="285" fill="#fca5a5" font-size="13" font-weight="bold">A1</text>

                <circle class="terminal" data-id="k_a2" cx="695" cy="330" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="712" y="335" fill="#93c5fd" font-size="13" font-weight="bold">A2</text>

                <circle id="k1-lamp" cx="785" cy="305" r="18" fill="#334155" stroke="#64748b" stroke-width="2"/>
            `,
            validate: (isConnected, feedbackBox) => {
                if (isConnected('p24', 'm0')) {
                    feedbackBox.classList.add('error');
                    feedbackBox.innerHTML = "💥 <strong>KORTSLUTNING!</strong> Du kopplade +24V rakt till 0V.";
                    return false;
                }

                const toStop = isConnected('p24', 'stop_11') || isConnected('p24', 'stop_12');
                const stopOut = isConnected('p24', 'stop_11') ? 'stop_12' : 'stop_11';
                const stopToStart = isConnected(stopOut, 'start_3') || isConnected(stopOut, 'start_4');
                const startOut = isConnected(stopOut, 'start_3') ? 'start_4' : 'start_3';
                const startToA1 = isConnected(startOut, 'k_a1');
                const a2ToZero = isConnected('k_a2', 'm0');

                const hold1 = (isConnected(stopOut, 'k_13') && (isConnected('k_14', startOut) || isConnected('k_14', 'k_a1')));
                const hold2 = (isConnected(stopOut, 'k_14') && (isConnected('k_13', startOut) || isConnected('k_13', 'k_a1')));
                const holdOk = hold1 || hold2;

                if (toStop && stopToStart && startToA1 && a2ToZero && !holdOk) {
                    feedbackBox.classList.add('warn');
                    feedbackBox.innerHTML = "⚠️ <strong>Nästan framme!</strong> Kontaktorn drar så länge du håller inne Startknappen, men faller direkt när du släpper den. Du saknar <strong>hållkretsen över 13–14</strong> parallellt med Startknappen!";
                    return false;
                }

                if (toStop && stopToStart && startToA1 && a2ToZero && holdOk) {
                    const lamp = document.getElementById('k1-lamp');
                    lamp.setAttribute('fill', '#22c55e');
                    lamp.style.filter = 'drop-shadow(0 0 12px #22c55e)';

                    feedbackBox.classList.add('ok');
                    feedbackBox.innerHTML = "✅ <strong>Perfekt industrikoppling!</strong> Stoppknappen bryter hela kretsen i serie, Startknappen drar spolen A1 och hjälpkontakten 13–14 skapar en självhållning!";
                    return true;
                }

                feedbackBox.classList.add('warn');
                feedbackBox.innerHTML = "🔌 <strong>Kretsen fungerar inte som den ska.</strong> Kontrollera ordningen: +24V → Stopp (11–12) → Start (3–4) → Spole A1, samt A2 → 0V, och 13–14 parallellt med Start.";
                return false;
            }
        }
    },

    mod4: {
        type: "lab",
        shortTag: "PLC & Givare",
        label: "Modul 4: PLC, Induktiva Givare (PNP) & I/O",
        faktaHTML: `
            <h2>Modul 4: PLC, Givare (PNP/NPN) &amp; Digitala I/O</h2>
            <p class="intro">I modern industriautomation ersätts mekaniska relälogiker av en <strong>PLC (Programmable Logic Controller)</strong>. Din uppgift som elektriker är att koppla fältkomponenterna rätt mot PLC:ns in- och utgångskort.</p>
            <div class="info-grid">
                <div class="info-card">
                    <h3>🧠 PLC: Ingångar (DI) &amp; Utgångar (DO)</h3>
                    <ul>
                        <li><strong>DI (Digital Input):</strong> Tar emot 24V-signaler från givare, tryckknappar och gränslägesbrytare (1 = 24V, 0 = 0V).</li>
                        <li><strong>DO (Digital Output):</strong> Skickar ut 24V DC för att dra reläer, magnetventiler och signallampor.</li>
                        <li><strong>M / 0V (Referens):</strong> PLC-kortet måste alltid ha 0V-referens ansluten för att kunna mäta om en ingång har +24V!</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3>📡 Induktiv givare (3-trådig) &amp; Färgkod</h3>
                    <p>En induktiv givare känner av metallföremål beröringsfritt och har nästan alltid tre ledare med standardiserade färger:</p>
                    <ul>
                        <li><strong>Brun (BN):</strong> Matning +24V DC.</li>
                        <li><strong>Blå (BU):</strong> Matning 0V DC.</li>
                        <li><strong>Svart (BK):</strong> Själva utgångssignalen till PLC-ingången!</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3>➕ PNP vs NPN (Viktig skillnad!)</h3>
                    <ul>
                        <li><strong>PNP (Plus-styrande – Standard i Europa):</strong> När givaren ser metall skickar den ut <strong>+24V på den svarta ledaren</strong> in till PLC:n.</li>
                        <li><strong>NPN (Minus-styrande – Vanligare i Asien):</strong> Skickar ut 0V på den svarta ledaren. Blandar du PNP-givare med ett NPN-kort fungerar det inte!</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3>🛡️ Frihjulsdiod vid induktiva laster</h3>
                    <p>När en PLC-utgång (DO) driver en reläspole eller magnetventil (induktiv last) bildas en kraftig spänningsspik när strömmen bryts. Därför sitter en <strong>frihjulsdiod</strong> antiparallellt över spolen för att skydda PLC:ns transistorutgång.</p>
                </div>
            </div>
        `,
        flashcards: [
            {
                front: "Vilka tre trådfärger har en standard 3-trådig givare och vad går de till?",
                back: "Brun = +24V, Blå = 0V, Svart = Signalutgång (till PLC-ingång)."
            },
            {
                front: "Vad innebär en PNP-givare (industristandard i Sverige/Europa)?",
                back: "Att givaren är plus-styrande (sourcing) – den skickar ut +24V på signalkabeln (svart) när den aktiveras."
            },
            {
                front: "Vad står DI och DO för på ett PLC-system?",
                back: "DI = Digital Input (Digital ingång, t.ex. från givare). DO = Digital Output (Digital utgång, t.ex. till ventil eller lampa)."
            },
            {
                front: "Varför måste PLC:ns ingångskort ha en gemensam 0V (M) inkopplad?",
                back: "För att PLC:n ska ha en nollpunkt att mäta 24V-signalen emot – utan sluten krets tillbaka till 0V registreras ingen signal."
            },
            {
                front: "Varför placerar man en frihjulsdiod över en 24V-reläspole som styrs av en PLC?",
                back: "För att kortsluta den höga bakspänningsspik (induktiv kick) som uppstår när spolen bryts, så att PLC-utgången inte bränns sönder."
            }
        ],
        lab: {
            title: "Uppdrag 3: Koppla Induktiv PNP-givare & Signallampa till PLC",
            desc: "Strömförsörj både den induktiva givaren och PLC-modulen med 24V DC. Koppla givarens signal (Svart) till PLC-ingång DI 0.0, och koppla larm-lampan H1 till PLC-utgång DO 0.0!",
            svgHTML: `
                <g id="wires-layer"></g>
                <rect x="25" y="40" width="150" height="360" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="100" y="70" fill="#7dd3fc" font-size="14" font-weight="bold" text-anchor="middle">24V DC PSU</text>

                <text x="135" y="135" fill="#ef4444" font-size="14" font-weight="bold" text-anchor="end">+24V</text>
                <circle class="terminal" data-id="psu_p" data-color="#ef4444" cx="155" cy="130" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>

                <text x="135" y="335" fill="#3b82f6" font-size="14" font-weight="bold" text-anchor="end">0V</text>
                <circle class="terminal" data-id="psu_m" data-color="#3b82f6" cx="155" cy="330" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>

                <rect x="230" y="40" width="180" height="175" rx="8" fill="#1e293b" stroke="#eab308" stroke-width="2"/>
                <text x="320" y="65" fill="#fde047" font-size="14" font-weight="bold" text-anchor="middle">Induktiv Givare B1</text>
                <text x="320" y="83" fill="#94a3b8" font-size="11" text-anchor="middle">3-trådig PNP (24V DC)</text>

                <text x="275" y="115" fill="#d97706" font-size="12" font-weight="bold">Brun (+)</text>
                <circle class="terminal" data-id="sens_bn" data-color="#b45309" cx="255" cy="110" r="9" fill="#b45309" stroke="#fff" stroke-width="2"/>

                <text x="275" y="150" fill="#60a5fa" font-size="12" font-weight="bold">Blå (-)</text>
                <circle class="terminal" data-id="sens_bu" data-color="#3b82f6" cx="255" cy="145" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>

                <text x="365" y="185" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="end">Svart (Signal)</text>
                <circle class="terminal" data-id="sens_bk" data-color="#0f172a" cx="385" cy="180" r="9" fill="#020617" stroke="#fff" stroke-width="2"/>

                <rect x="230" y="245" width="180" height="155" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
                <text x="320" y="270" fill="#86efac" font-size="14" font-weight="bold" text-anchor="middle">Signallampa H1</text>
                <circle id="plc-lamp" cx="320" cy="312" r="20" fill="#334155" stroke="#64748b" stroke-width="2"/>

                <text x="275" y="365" fill="#94a3b8" font-size="12" font-weight="bold">X2 (0V)</text>
                <circle class="terminal" data-id="lamp_x2" data-color="#3b82f6" cx="255" cy="360" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>

                <text x="365" y="365" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="end">X1 (+24V)</text>
                <circle class="terminal" data-id="lamp_x1" data-color="#eab308" cx="385" cy="360" r="9" fill="#eab308" stroke="#fff" stroke-width="2"/>

                <rect x="510" y="40" width="330" height="360" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
                <text x="675" y="70" fill="#f8fafc" font-size="16" font-weight="bold" text-anchor="middle">SIEMENS / ABB PLC</text>
                <text x="675" y="90" fill="#94a3b8" font-size="12" text-anchor="middle">CPU + Digital I/O (24V DC)</text>

                <circle class="terminal" data-id="plc_lplus" cx="540" cy="125" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="558" y="130" fill="#fca5a5" font-size="13" font-weight="bold">L+ (+24V Matning)</text>

                <circle class="terminal" data-id="plc_m" cx="540" cy="165" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <text x="558" y="170" fill="#93c5fd" font-size="13" font-weight="bold">M (0V Referens)</text>

                <line x1="525" y1="200" x2="825" y2="200" stroke="#334155" stroke-dasharray="4,4" stroke-width="2"/>

                <circle class="terminal" data-id="plc_di0" cx="540" cy="245" r="9" fill="#eab308" stroke="#fff" stroke-width="2"/>
                <text x="558" y="250" fill="#fde047" font-size="13" font-weight="bold">DI 0.0 (Ingång Givare)</text>
                <circle id="led-di0" cx="790" cy="245" r="8" fill="#334155" stroke="#64748b" stroke-width="2"/>

                <circle class="terminal" data-id="plc_do0" cx="540" cy="335" r="9" fill="#22c55e" stroke="#fff" stroke-width="2"/>
                <text x="558" y="340" fill="#86efac" font-size="13" font-weight="bold">DO 0.0 (Utgång Lampa)</text>
                <circle id="led-do0" cx="790" cy="335" r="8" fill="#334155" stroke="#64748b" stroke-width="2"/>
            `,
            validate: (isConnected, feedbackBox) => {
                if (isConnected('psu_p', 'psu_m')) {
                    feedbackBox.classList.add('error');
                    feedbackBox.innerHTML = "💥 <strong>KORTSLUTNING!</strong> Du kopplade +24V direkt till 0V.";
                    return false;
                }
                if (isConnected('sens_bn', 'psu_m') && isConnected('sens_bu', 'psu_p')) {
                    feedbackBox.classList.add('error');
                    feedbackBox.innerHTML = "🔥 <strong>FELPOLARISERAD GIVARE!</strong> Brun ska alltid ha +24V och Blå ska ha 0V.";
                    return false;
                }

                const plcPowerOk = isConnected('psu_p', 'plc_lplus') && isConnected('psu_m', 'plc_m');
                const sensorPowerOk = isConnected('psu_p', 'sens_bn') && isConnected('psu_m', 'sens_bu');
                const sensorSignalOk = isConnected('sens_bk', 'plc_di0');
                const lampOk = isConnected('plc_do0', 'lamp_x1') && isConnected('lamp_x2', 'psu_m');

                if (sensorPowerOk && sensorSignalOk && !plcPowerOk) {
                    feedbackBox.classList.add('warn');
                    feedbackBox.innerHTML = "⚠️ <strong>PLC:n är strömlös!</strong> Givaren får ström, men PLC:n saknar matning på <strong>L+ (+24V)</strong> och/eller <strong>M (0V)</strong>.";
                    return false;
                }

                if (plcPowerOk && sensorPowerOk && sensorSignalOk && !lampOk) {
                    document.getElementById('led-di0').setAttribute('fill', '#22c55e');
                    feedbackBox.classList.add('warn');
                    feedbackBox.innerHTML = "⚠️ <strong>Ingång DI 0.0 lyser grönt!</strong> PLC:n ser givaren, men signallampan H1 på utgång <strong>DO 0.0</strong> saknar anslutning (DO 0.0 → X1 och X2 → 0V).";
                    return false;
                }

                if (plcPowerOk && sensorPowerOk && sensorSignalOk && lampOk) {
                    document.getElementById('led-di0').setAttribute('fill', '#22c55e');
                    document.getElementById('led-do0').setAttribute('fill', '#22c55e');
                    const lamp = document.getElementById('plc-lamp');
                    lamp.setAttribute('fill', '#22c55e');
                    lamp.style.filter = 'drop-shadow(0 0 15px #22c55e)';

                    feedbackBox.classList.add('ok');
                    feedbackBox.innerHTML = "✅ <strong>Snyggt jobbat!</strong> Givaren (Brun/Blå/Svart) matar DI 0.0 med +24V (PNP), PLC:n bearbetar signalen och tänder lampan via utgång DO 0.0!";
                    return true;
                }

                feedbackBox.classList.add('warn');
                feedbackBox.innerHTML = "🔌 <strong>Ofullständig koppling.</strong> Se till att både PLC och givare har +24V/0V, att svart ledare går till DI 0.0, och att lampan sitter mellan DO 0.0 och 0V.";
                return false;
            }
        }
    },

    mod5: {
        type: "lab",
        shortTag: "Elscheman & Felsökning",
        label: "Modul 5: Elscheman (IEC), Radplintar & Felsökning",
        faktaHTML: `
            <h2>Modul 5: Elscheman (IEC-standard), Radplintar &amp; Felsökning</h2>
            <p class="intro">När du öppnar ett apparatskåp ute i industrin har varje komponent och plint en bokstavs- och sifferkod enligt standarden <strong>IEC 81346 / 60617</strong>.</p>
            <div class="info-grid">
                <div class="info-card">
                    <h3>📖 Komponentbeteckningar i elschemat</h3>
                    <table class="iec-table">
                        <tr><th>Kod</th><th>Komponent</th><th>Exempel</th></tr>
                        <tr><td><strong>-F</strong></td><td>Skydd / Säkring</td><td>-F1 (Dvärgbrytare / Motorskydd)</td></tr>
                        <tr><td><strong>-K</strong></td><td>Relä / Kontaktor</td><td>-K1 (Huvudkontaktor), -K2 (Hjälprelä)</td></tr>
                        <tr><td><strong>-Q</strong></td><td>Huvudbrytare / Effektbrytare</td><td>-Q1 (Säkerhetsbrytare / Huvudbrytare)</td></tr>
                        <tr><td><strong>-S</strong></td><td>Manöverdon / Brytare</td><td>-S1 (Start), -S2 (Nödstopp)</td></tr>
                        <tr><td><strong>-B</strong></td><td>Givare / Sensor</td><td>-B1 (Induktiv givare), -B2 (Fotocell)</td></tr>
                        <tr><td><strong>-X</strong></td><td>Kopplingsplint / Radplint</td><td>-X1:1, -X1:2 (Gränsen mellan skåp &amp; fält)</td></tr>
                    </table>
                </div>
                <div class="info-card">
                    <h3>🧱 Vad är en Radplint (-X1)?</h3>
                    <p>I ett apparatskåp kopplar man aldrig kablar från maskinen ute på golvet direkt in i PLC:n eller kontaktorn. Alla yttre kablar landar på en <strong>radplint (-X1)</strong> längst ner i skåpet.</p>
                    <ul>
                        <li><strong>Översida:</strong> Intern skåpkablage (RK/H07V-K).</li>
                        <li><strong>Undersida:</strong> Yttre fältkablar (t.ex. ÖLFLEX) ut till motorer, givare och nödstopp.</li>
                        <li><strong>Bygel (Överkoppling):</strong> Används för att fördela t.ex. +24V eller 0V över flera plintar bredvid varandra.</li>
                    </ul>
                </div>
                <div class="info-card">
                    <h3>🔍 Systematisk felsökning med Multimeter</h3>
                    <ol>
                        <li><strong>Spänningsmätning (V):</strong> Mät alltid mot en säker referens (0V eller N/PE). Har du 24V fram till plint <code>-X1:1</code> men 0V efter säkerhetsbrytaren på <code>-X1:2</code>? Då är kretsen bruten där!</li>
                        <li><strong>Kontinuitet / Summer (Ω):</strong> Endast på <em>spänningslös</em> anläggning! Piper multimetern är ledaren eller NC-kontakten hel.</li>
                    </ol>
                </div>
            </div>
        `,
        flashcards: [
            {
                front: "Vad betecknar bokstaven -X i ett industriellt elschema (t.ex. -X1:4)?",
                back: "Kopplingsplint / Radplint (plintrad X1, plint nummer 4)."
            },
            {
                front: "Vad står beteckningarna -K, -F, -B och -S för i ett elschema?",
                back: "-K = Relä/Kontaktor, -F = Säkring/Skydd, -B = Givare/Sensor, -S = Tryckknapp/Manöverdon."
            },
            {
                front: "Varför använder man radplintar (-X1) i apparatskåp?",
                back: "För att skapa en tydlig och servicevänlig gräns mellan skåpets interna ledningar och de yttre kablarna ute i maskinen."
            },
            {
                front: "Du mäter +24V på ingången till en stängd nödstoppsknapp (plint 11), men 0V på utgången (plint 12). Vad är felet?",
                back: "Avbrott i nödstoppsknappens NC-kontakt (den är intryckt, trasig eller glapp)."
            },
            {
                front: "Får man mäta resistans (Ohm / kontinuitet) på en spänningssatt krets?",
                back: "Nej, aldrig! Det ger helt fel mätvärden och kan förstöra multimetern. Mät alltid spänning (Volt) när anläggningen är igång."
            }
        ],
        lab: {
            title: "Uppdrag 4 (Felsökning): Hitta avbrottet på radplint -X1!",
            desc: "En underhållstekniker har bytt säkerhetsbrytaren -S1 ute vid skyddsgrinden, men reläet -K1 drar inte längre! Granska de befintliga kablarna över radplint -X1 och koppla in de saknade trådarna så att slingan sluts.",
            svgHTML: `
                <g id="wires-layer"></g>
                <rect x="25" y="35" width="230" height="380" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <text x="140" y="62" fill="#7dd3fc" font-size="14" font-weight="bold" text-anchor="middle">Apparatskåp (Internt)</text>

                <text x="195" y="115" fill="#ef4444" font-size="13" font-weight="bold" text-anchor="end">-F1 (+24V Ut)</text>
                <circle class="terminal" data-id="f1_out" data-color="#ef4444" cx="215" cy="110" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>

                <text x="195" y="215" fill="#eab308" font-size="13" font-weight="bold" text-anchor="end">-K1 Spole A1</text>
                <circle class="terminal" data-id="k1_a1" data-color="#eab308" cx="215" cy="210" r="9" fill="#eab308" stroke="#fff" stroke-width="2"/>

                <text x="195" y="315" fill="#3b82f6" font-size="13" font-weight="bold" text-anchor="end">-K1 Spole A2</text>
                <circle class="terminal" data-id="k1_a2" data-color="#3b82f6" cx="215" cy="310" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>

                <text x="195" y="375" fill="#3b82f6" font-size="13" font-weight="bold" text-anchor="end">0V Skena</text>
                <circle class="terminal" data-id="bus_0v" data-color="#3b82f6" cx="215" cy="370" r="9" fill="#3b82f6" stroke="#fff" stroke-width="2"/>

                <circle id="fault-lamp" cx="100" cy="260" r="22" fill="#334155" stroke="#64748b" stroke-width="3"/>
                <text id="fault-text" x="100" y="300" fill="#94a3b8" font-size="11" font-weight="bold" text-anchor="middle">-K1 AV</text>

                <rect x="350" y="35" width="180" height="380" rx="8" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>
                <text x="440" y="62" fill="#f8fafc" font-size="15" font-weight="bold" text-anchor="middle">Radplint -X1</text>
                <text x="440" y="80" fill="#94a3b8" font-size="11" text-anchor="middle">Vänster = Skåp | Höger = Fält</text>

                <rect x="375" y="95" width="130" height="34" rx="4" fill="#0f172a" stroke="#475569"/>
                <text x="440" y="117" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">-X1 : 1</text>
                <circle class="terminal" data-id="x1_1_in" cx="375" cy="112" r="8" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <circle class="terminal" data-id="x1_1_out" cx="505" cy="112" r="8" fill="#ef4444" stroke="#fff" stroke-width="2"/>

                <rect x="375" y="195" width="130" height="34" rx="4" fill="#0f172a" stroke="#475569"/>
                <text x="440" y="217" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">-X1 : 2</text>
                <circle class="terminal" data-id="x1_2_in" cx="375" cy="212" r="8" fill="#eab308" stroke="#fff" stroke-width="2"/>
                <circle class="terminal" data-id="x1_2_out" cx="505" cy="212" r="8" fill="#eab308" stroke="#fff" stroke-width="2"/>

                <rect x="375" y="325" width="130" height="34" rx="4" fill="#0f172a" stroke="#475569"/>
                <text x="440" y="347" fill="#f8fafc" font-size="12" font-weight="bold" text-anchor="middle">-X1 : 3 (0V)</text>
                <circle class="terminal" data-id="x1_3_in" cx="375" cy="342" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
                <circle class="terminal" data-id="x1_3_out" cx="505" cy="342" r="8" fill="#3b82f6" stroke="#fff" stroke-width="2"/>

                <rect x="620" y="75" width="225" height="210" rx="8" fill="#1e293b" stroke="#22c55e" stroke-width="2"/>
                <text x="732" y="102" fill="#86efac" font-size="14" font-weight="bold" text-anchor="middle">Säkerhetsbrytare -S1</text>
                <text x="732" y="120" fill="#94a3b8" font-size="11" text-anchor="middle">Skyddsgrind stängd (NC sluten)</text>

                <circle class="terminal" data-id="s1_11" cx="655" cy="160" r="9" fill="#ef4444" stroke="#fff" stroke-width="2"/>
                <text x="673" y="165" fill="#f8fafc" font-size="13" font-weight="bold">11 (In)</text>
                <line x1="655" y1="170" x2="655" y2="220" stroke="#22c55e" stroke-width="3"/>
                <circle class="terminal" data-id="s1_12" cx="655" cy="230" r="9" fill="#eab308" stroke="#fff" stroke-width="2"/>
                <text x="673" y="235" fill="#f8fafc" font-size="13" font-weight="bold">12 (Ut)</text>
            `,
            initialConnections: [
                ['f1_out', 'x1_1_in'],
                ['x1_1_out', 's1_11'],
                ['x1_2_in', 'k1_a1'],
                ['bus_0v', 'x1_3_in']
            ],
            validate: (isConnected, feedbackBox) => {
                if (isConnected('x1_1_in', 'x1_2_in') || isConnected('x1_1_out', 'x1_2_out') || isConnected('f1_out', 'k1_a1')) {
                    feedbackBox.classList.add('error');
                    feedbackBox.innerHTML = "🚨 <strong>FÖRBJUDEN BYGLING!</strong> Du kopplade förbi säkerhetsbrytaren -S1! Maskinen startar nu även när skyddsgrinden är öppen – allvarlig olycksrisk!";
                    return false;
                }

                const pathOutOk = isConnected('f1_out', 'x1_1_in') && isConnected('x1_1_out', 's1_11');
                const pathReturnOk = isConnected('s1_12', 'x1_2_out') && isConnected('x1_2_in', 'k1_a1');
                const a2ZeroOk = isConnected('k1_a2', 'bus_0v') || isConnected('k1_a2', 'x1_3_in');

                if (pathOutOk && pathReturnOk && !a2ZeroOk) {
                    feedbackBox.classList.add('warn');
                    feedbackBox.innerHTML = "⚠️ <strong>Säkerhetsslingan är hel fram till A1!</strong> Men reläet -K1 drar fortfarande inte – kolla nollan (0V) på spolens <strong>A2</strong>!";
                    return false;
                }

                if (pathOutOk && pathReturnOk && a2ZeroOk) {
                    const lamp = document.getElementById('fault-lamp');
                    const txt = document.getElementById('fault-text');
                    lamp.setAttribute('fill', '#22c55e');
                    lamp.style.filter = 'drop-shadow(0 0 15px #22c55e)';
                    txt.textContent = "-K1 DRAGEN";
                    txt.setAttribute('fill', '#86efac');

                    feedbackBox.classList.add('ok');
                    feedbackBox.innerHTML = "✅ <strong>Felsökning avklarad!</strong> Du hittade både den lösa returledaren från säkerhetsbrytaren (-S1:12 → -X1:2) och den saknade 0V-anslutningen på -K1:A2!";
                    return true;
                }

                feedbackBox.classList.add('warn');
                feedbackBox.innerHTML = "🔍 <strong>Fortfarande avbrott i kretsen.</strong> Följ strömmen steg för steg från -F1 (+24V) → -X1:1 → -S1 (11–12) → -X1:2 → -K1 (A1) → A2 → 0V.";
                return false;
            }
        }
    }
};

// --- TILLSTÅND & SPARFUNKTION ---
let completedModules = JSON.parse(localStorage.getItem('elektrolabbet_completed') || '{}');
let currentModuleKey = 'home';
let currentCardIndex = 0;
let selectedTerminal = null;
let connections = [];

// Quiz-tillstånd
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

// DOM-element
const moduleSelect = document.getElementById('module-select');
const welcomeView = document.getElementById('welcome-view');
const moduleViews = document.getElementById('module-views');
const moduleTabs = document.getElementById('module-tabs');
const moduleCardsGrid = document.getElementById('module-cards-grid');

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

// --- STARTSIDA & MODULKORT ---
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

function showHome() {
    currentModuleKey = 'home';
    moduleSelect.value = 'home';
    welcomeView.classList.remove('hidden');
    moduleViews.classList.add('hidden');
    moduleTabs.classList.add('hidden');
    renderHomeModuleCards();
}

document.getElementById('home-btn').addEventListener('click', showHome);
document.getElementById('logo-home').addEventListener('click', showHome);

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
        showHome();
        return;
    }

    currentModuleKey = modKey;
    const mod = modules[modKey];

    // Visa modulvy och dölj startsidan
    welcomeView.classList.add('hidden');
    moduleViews.classList.remove('hidden');
    moduleTabs.classList.remove('hidden');

    // Återställ till Flik 1 (Fakta) vid byte av modul
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelector('.tab-btn[data-tab="fakta"]').classList.add('active');
    document.getElementById('fakta').classList.add('active');

    // 1. Ladda Fakta
    faktaContainer.innerHTML = mod.faktaHTML;

    // 2. Ladda Flashcards
    currentCardIndex = 0;
    renderCard();

    // 3. Växla Flik 3 beroende på om modulen är Kopplingslabb eller Quiz
    if (mod.type === "quiz") {
        tabBtn3.textContent = "3. Kunskapsquiz";
        wiringView.classList.add('hidden');
        quizView.classList.remove('hidden');
        startQuiz();
    } else {
        tabBtn3.textContent = "3. Interaktiv Kopplingsövning";
        quizView.classList.add('hidden');
        wiringView.classList.remove('hidden');

        labTitleEl.textContent = mod.lab.title;
        labDescEl.textContent = mod.lab.desc;
        circuitSvg.innerHTML = mod.lab.svgHTML;
        connections = [];
        selectedTerminal = null;
        feedbackBox.classList.add('hidden');
        attachTerminalEvents();

        if (mod.lab.initialConnections) {
            mod.lab.initialConnections.forEach(pair => {
                const t1 = circuitSvg.querySelector(`.terminal[data-id="${pair[0]}"]`);
                const t2 = circuitSvg.querySelector(`.terminal[data-id="${pair[1]}"]`);
                if (t1 && t2) {
                    connections.push([pair[0], pair[1]]);
                    drawWire(t1, t2);
                }
            });
        }
    }
}

// Fliknavigering
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.dataset.tab).classList.add('active');
    });
});

moduleSelect.addEventListener('change', (e) => loadModule(e.target.value));

// --- FLASHCARDS ---
function renderCard() {
    if (currentModuleKey === 'home') return;
    const cards = modules[currentModuleKey].flashcards;
    flashcardEl.classList.remove('flipped');
    setTimeout(() => {
        cardFrontEl.textContent = cards[currentCardIndex].front;
        cardBackEl.textContent = cards[currentCardIndex].back;
        cardCounterEl.textContent = `${currentCardIndex + 1} / ${cards.length}`;
    }, 120);
}

flashcardEl.addEventListener('click', () => flashcardEl.classList.toggle('flipped'));
document.getElementById('next-card').addEventListener('click', () => {
    const cards = modules[currentModuleKey].flashcards;
    currentCardIndex = (currentCardIndex + 1) % cards.length;
    renderCard();
});
document.getElementById('prev-card').addEventListener('click', () => {
    const cards = modules[currentModuleKey].flashcards;
    currentCardIndex = (currentCardIndex - 1 + cards.length) % cards.length;
    renderCard();
});

// --- KOPPLINGSLABB ---
function attachTerminalEvents() {
    const terminals = circuitSvg.querySelectorAll('.terminal');
    terminals.forEach(term => {
        term.addEventListener('click', () => {
            const termId = term.dataset.id;
            if (!selectedTerminal) {
                selectedTerminal = term;
                term.classList.add('selected');
            } else if (selectedTerminal === term) {
                term.classList.remove('selected');
                selectedTerminal = null;
            } else {
                const fromId = selectedTerminal.dataset.id;
                const toId = termId;
                const exists = connections.some(c =>
                    (c[0] === fromId && c[1] === toId) || (c[0] === toId && c[1] === fromId)
                );
                if (!exists) {
                    connections.push([fromId, toId]);
                    drawWire(selectedTerminal, term);
                }
                selectedTerminal.classList.remove('selected');
                selectedTerminal = null;
                feedbackBox.classList.add('hidden');
            }
        });
    });
}

function drawWire(term1, term2) {
    const wiresLayer = circuitSvg.querySelector('#wires-layer');
    const x1 = term1.getAttribute('cx');
    const y1 = term1.getAttribute('cy');
    const x2 = term2.getAttribute('cx');
    const y2 = term2.getAttribute('cy');

    const wireColor = term1.dataset.color || term2.dataset.color || '#eab308';

    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    line.setAttribute('stroke', wireColor);
    line.setAttribute('stroke-width', '5');
    line.setAttribute('stroke-linecap', 'round');
    line.classList.add('wire-line');

    const id1 = term1.dataset.id;
    const id2 = term2.dataset.id;
    line.addEventListener('click', () => {
        connections = connections.filter(c =>
            !((c[0] === id1 && c[1] === id2) || (c[0] === id2 && c[1] === id1))
        );
        line.remove();
        feedbackBox.classList.add('hidden');
    });

    wiresLayer.appendChild(line);
}

document.getElementById('reset-wires').addEventListener('click', () => {
    loadModule(currentModuleKey);
});

function isConnected(a, b) {
    return connections.some(c => (c[0] === a && c[1] === b) || (c[0] === b && c[1] === a));
}

document.getElementById('test-circuit').addEventListener('click', () => {
    feedbackBox.classList.remove('hidden', 'ok', 'error', 'warn');
    const passed = modules[currentModuleKey].lab.validate(isConnected, feedbackBox);
    if (passed) {
        completedModules[currentModuleKey] = true;
        localStorage.setItem('elektrolabbet_completed', JSON.stringify(completedModules));
        updateDropdownLabels();
    }
});

// --- QUIZ-LOGIK ---
function startQuiz() {
    const quizData = modules[currentModuleKey].quiz;
    quizTitleEl.textContent = quizData.title;
    quizDescEl.textContent = quizData.desc;
    quizIndex = 0;
    quizScore = 0;
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const questions = modules[currentModuleKey].quiz.questions;
    const currentQ = questions[quizIndex];
    quizAnswered = false;

    quizProgressEl.textContent = `Fråga ${quizIndex + 1} av ${questions.length}`;
    quizScoreBadgeEl.textContent = `Poäng: ${quizScore}`;
    quizQuestionEl.textContent = currentQ.q;

    quizOptionsEl.innerHTML = '';
    quizExplanationEl.classList.add('hidden');
    quizNextBtn.classList.add('hidden');
    quizRestartBtn.classList.add('hidden');

    currentQ.options.forEach((optText, idx) => {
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

    const questions = modules[currentModuleKey].quiz.questions;
    const currentQ = questions[quizIndex];
    const allBtns = quizOptionsEl.querySelectorAll('.quiz-option-btn');

    allBtns.forEach(b => b.disabled = true);

    quizExplanationEl.classList.remove('hidden', 'ok', 'error', 'warn');

    if (selectedIdx === currentQ.correct) {
        quizScore++;
        quizScoreBadgeEl.textContent = `Poäng: ${quizScore}`;
        clickedBtn.classList.add('correct');
        quizExplanationEl.classList.add('ok');
        quizExplanationEl.innerHTML = `✅ <strong>Rätt svar!</strong> ${currentQ.explanation}`;
    } else {
        clickedBtn.classList.add('wrong');
        allBtns[currentQ.correct].classList.add('correct');
        quizExplanationEl.classList.add('error');
        quizExplanationEl.innerHTML = `❌ <strong>Inte riktigt.</strong> ${currentQ.explanation}`;
    }

    if (quizIndex < questions.length - 1) {
        quizNextBtn.textContent = "Nästa fråga ➡";
        quizNextBtn.classList.remove('hidden');
    } else {
        quizNextBtn.textContent = "Visa slutresultat 🏆";
        quizNextBtn.classList.remove('hidden');
    }
}

quizNextBtn.addEventListener('click', () => {
    const questions = modules[currentModuleKey].quiz.questions;
    if (quizIndex < questions.length - 1) {
        quizIndex++;
        renderQuizQuestion();
    } else {
        showQuizSummary();
    }
});

function showQuizSummary() {
    const total = modules[currentModuleKey].quiz.questions.length;
    const passed = quizScore >= Math.ceil(total * 0.8);

    quizProgressEl.textContent = "Quiz avslutat!";
    quizQuestionEl.textContent = `Du fick ${quizScore} av ${total} rätt!`;
    quizOptionsEl.innerHTML = '';
    quizNextBtn.classList.add('hidden');
    quizRestartBtn.classList.remove('hidden');

    quizExplanationEl.classList.remove('hidden', 'ok', 'error', 'warn');
    if (passed) {
        quizExplanationEl.classList.add('ok');
        quizExplanationEl.innerHTML = "🎉 <strong>Godkänt resultat!</strong> Du har stenkoll på elsäkerhetslagen, auktorisationer och regelverket. Modulen är nu markerad som avklarad!";
        completedModules[currentModuleKey] = true;
        localStorage.setItem('elektrolabbet_completed', JSON.stringify(completedModules));
        updateDropdownLabels();
    } else {
        quizExplanationEl.classList.add('warn');
        quizExplanationEl.innerHTML = "📚 <strong>Bra kämpat!</strong> Du behöver minst 8 rätt för att bli godkänd. Repetera gärna faktafliken och flashcards, och testa igen!";
    }
}

quizRestartBtn.addEventListener('click', startQuiz);

// --- INITIERING ---
renderGlossary();
updateDropdownLabels();
showHome();