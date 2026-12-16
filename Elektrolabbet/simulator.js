// --- ELEKTROLABBET: KOPPLINGSSCHEMA & SIMULATOR ---
(function () {
    const ENVIRONMENTS = {
        dry: {
            label: "🏠 Torrt bostadsrum (IP20)",
            reqIp: 20,
            allowedCables: ["fq", "eklk3", "eklk5", "n1xv3", "n1xv5"],
            desc: "Godkänner infällda dosor (IP20) med FQ i rör samt fast förlagd EKLK/EXLQ eller N1XV."
        },
        damp: {
            label: "🚗 Garage / Grovkök (IP44)",
            reqIp: 44,
            allowedCables: ["eklk3", "eklk5", "n1xv3", "n1xv5"],
            desc: "Kräver minst IP44 på dosor/uttag samt fast kabel (EKLK/EXLQ eller N1XV). Oskyddad FQ/RKK godkänns ej."
        },
        outdoor: {
            label: "🌧️ Utomhus / Fasad (IP44/IP65)",
            reqIp: 44,
            allowedCables: ["eklk3", "eklk5", "n1xv3", "n1xv5"],
            desc: "Kräver minst IP44 (helst IP65) på kapslingar samt väderbeständig kabel (EKLK/EXLQ eller markkabel N1XV)."
        }
    };

    const CABLES = {
        fq: { name: "FQ 1,5 mm² (Enkelledare i rör)", maxCores: 5, outdoorOk: false, fixedOk: true },
        eklk3: { name: "EKLK / EXLQ 3G1,5 (Skärmad 3-ledare)", maxCores: 3, outdoorOk: true, fixedOk: true },
        eklk5: { name: "EKLK / EXLQ 5G1,5 (Skärmad 5-ledare)", maxCores: 5, outdoorOk: true, fixedOk: true },
        n1xv3: { name: "N1XV 3G1,5 (Mark/Utomhuskabel)", maxCores: 3, outdoorOk: true, fixedOk: true },
        n1xv5: { name: "N1XV 5G2,5 (Trefas markkabel)", maxCores: 5, outdoorOk: true, fixedOk: true },
        rkk: { name: "RKK 3G1,5 (Mjuk anslutningskabel)", maxCores: 3, outdoorOk: false, fixedOk: false }
    };

    const WIRE_COLORS = {
        L1: { label: "Fas (Brun)", hex: "#b45309" },
        L2: { label: "Fas (Brun)", hex: "#b45309" },
        L3: { label: "Fas (Brun)", hex: "#b45309" },
        N:  { label: "N (Blå)", hex: "#3b82f6" },
        PE: { label: "PE (Gul/Grön)", hex: "#3d8b40" },
        T:  { label: "Tänd/Mellantråd (Orange)", hex: "#f97316" },
        T2: { label: "Tänd/Mellantråd 2 (Svart)", hex: "#20242a" }
    };

    function connectorTemplate(count) {
        return {
            title: `KOPPLINGSPLINT ${count}`,
            w: 170,
            h: 95,
            isConnector: true,
            terminals: Array.from({ length: count }, (_, index) => ({
                id: `${index + 1}`,
                label: `${index + 1}`,
                x: 25 + index * 120 / (count - 1),
                y: 65
            }))
        };
    }

    const COMP_TEMPLATES = {
        connector2: connectorTemplate(2),
        connector3: connectorTemplate(3),
        connector4: connectorTemplate(4),
        panel: {
            title: "ELCENTRAL (230/400V)",
            ip: 20,
            w: 165,
            h: 215,
            stroke: "#38bdf8",
            terminals: [
                { id: "L1", label: "L1", x: 140, y: 50, color: "#b45309" },
                { id: "L2", label: "L2", x: 140, y: 82, color: "#94a3b8" },
                { id: "L3", label: "L3", x: 140, y: 114, color: "#64748b" },
                { id: "N",  label: "N",  x: 140, y: 150, color: "#3b82f6" },
                { id: "PE", label: "PE", x: 140, y: 185, color: "#22c55e" }
            ]
        },
        box20: {
            title: "KOPPLINGSDOSA IP20",
            ip: 20,
            w: 150,
            h: 135,
            stroke: "#94a3b8",
            terminals: [
                { id: "K1", label: "K1", x: 35, y: 55, color: "#b45309" },
                { id: "K2", label: "K2", x: 35, y: 100, color: "#3b82f6" },
                { id: "K3", label: "K3", x: 115, y: 55, color: "#22c55e" },
                { id: "K4", label: "K4", x: 115, y: 100, color: "#f97316" }
            ]
        },
        box65: {
            title: "KOPPLINGSDOSA IP65",
            ip: 65,
            w: 155,
            h: 135,
            stroke: "#22c55e",
            terminals: [
                { id: "K1", label: "K1", x: 35, y: 55, color: "#b45309" },
                { id: "K2", label: "K2", x: 35, y: 100, color: "#3b82f6" },
                { id: "K3", label: "K3", x: 120, y: 55, color: "#22c55e" },
                { id: "K4", label: "K4", x: 120, y: 100, color: "#f97316" }
            ]
        },
        sw1: {
            title: "STRÖMBRYTARE 1-POL",
            ip: 20,
            w: 145,
            h: 120,
            stroke: "#eab308",
            interactive: true,
            terminals: [
                { id: "L", label: "L (in)", x: 30, y: 65, color: "#b45309" },
                { id: "T", label: "↓ (ut)", x: 115, y: 65, color: "#f97316" }
            ]
        },
        sw6: {
            title: "TRAPPBRYTARE (6)",
            ip: 20,
            w: 155,
            h: 145,
            stroke: "#eab308",
            interactive: true,
            terminals: [
                { id: "P",  label: "P", x: 30, y: 82, color: "#b45309" },
                { id: "M1", label: "1", x: 125, y: 58, color: "#f97316" },
                { id: "M2", label: "2", x: 125, y: 108, color: "#f97316" }
            ]
        },
        doubletrapp: {
            title: "DUBBELTRAPP",
            ip: 20,
            w: 200,
            h: 190,
            interactive: true,
            terminals: [
                { id: "P1", label: "P1", x: 30, y: 63 },
                { id: "P2", label: "P2", x: 30, y: 121 },
                { id: "M11", label: "1:1", x: 170, y: 49 },
                { id: "M12", label: "1:2", x: 170, y: 77 },
                { id: "M21", label: "2:1", x: 170, y: 107 },
                { id: "M22", label: "2:2", x: 170, y: 135 }
            ]
        },
        kron: {
            title: "KRONBRYTARE",
            ip: 20,
            w: 180,
            h: 155,
            interactive: true,
            terminals: [
                { id: "L", label: "L", x: 30, y: 80 },
                { id: "T1", label: "1", x: 150, y: 58 },
                { id: "T2", label: "2", x: 150, y: 108 }
            ]
        },
        timer: {
            title: "BELYSNINGSTIMER IP44",
            ip: 44,
            w: 165,
            h: 145,
            interactive: true,
            terminals: [
                { id: "L", label: "L", x: 30, y: 52 },
                { id: "N", label: "N", x: 30, y: 100 },
                { id: "T", label: "L' (ut)", x: 135, y: 76 }
            ]
        },
        dimmer: {
            title: "VRIDDIMMER 230V",
            ip: 20,
            w: 150,
            h: 125,
            stroke: "#a855f7",
            interactive: true,
            terminals: [
                { id: "L", label: "L", x: 30, y: 68, color: "#b45309" },
                { id: "T", label: "∿ (ut)", x: 120, y: 68, color: "#f97316" }
            ]
        },
        pir: {
            title: "RÖRELSEVAKT IP44",
            ip: 44,
            w: 160,
            h: 140,
            stroke: "#06b6d4",
            interactive: true,
            terminals: [
                { id: "L",  label: "L",  x: 30, y: 52, color: "#b45309" },
                { id: "N",  label: "N",  x: 30, y: 98, color: "#3b82f6" },
                { id: "T",  label: "L' (ut)", x: 130, y: 75, color: "#f97316" }
            ]
        },
        lamp20: {
            title: "TAKLAMPA IP20",
            ip: 20,
            w: 155,
            h: 155,
            stroke: "#facc15",
            isLoad: true,
            terminals: [
                { id: "L",  label: "L",  x: 30, y: 52, color: "#f97316" },
                { id: "N",  label: "N",  x: 30, y: 88, color: "#3b82f6" },
                { id: "PE", label: "PE", x: 30, y: 124, color: "#22c55e" }
            ]
        },
        lamp44: {
            title: "FASADLAMPA IP44",
            ip: 44,
            w: 160,
            h: 155,
            stroke: "#22c55e",
            isLoad: true,
            terminals: [
                { id: "L",  label: "L",  x: 30, y: 52, color: "#f97316" },
                { id: "N",  label: "N",  x: 30, y: 88, color: "#3b82f6" },
                { id: "PE", label: "PE", x: 30, y: 124, color: "#22c55e" }
            ]
        },
        socket: {
            title: "VÄGGUTTAG IP44",
            ip: 44,
            w: 160,
            h: 155,
            stroke: "#10b981",
            isLoad: true,
            terminals: [
                { id: "L",  label: "L",  x: 30, y: 52, color: "#b45309" },
                { id: "N",  label: "N",  x: 30, y: 88, color: "#3b82f6" },
                { id: "PE", label: "PE", x: 30, y: 124, color: "#22c55e" }
            ]
        },
        socketSingle: {
            title: "VÄGGUTTAG ENKEL IP20",
            ip: 20,
            w: 165,
            h: 155,
            isLoad: true,
            terminals: [
                { id: "L", label: "L", x: 30, y: 52 },
                { id: "N", label: "N", x: 30, y: 88 },
                { id: "PE", label: "PE", x: 30, y: 124 }
            ]
        },
        socketDouble: {
            title: "VÄGGUTTAG DUBBEL IP20",
            ip: 20,
            w: 190,
            h: 155,
            isLoad: true,
            terminals: [
                { id: "L", label: "L", x: 30, y: 52 },
                { id: "N", label: "N", x: 30, y: 88 },
                { id: "PE", label: "PE", x: 30, y: 124 }
            ]
        },
        lampSocket: {
            title: "LAMPUTTAG IP20",
            ip: 20,
            w: 155,
            h: 155,
            isLoad: true,
            terminals: [
                { id: "L", label: "L", x: 30, y: 52 },
                { id: "N", label: "N", x: 30, y: 88 },
                { id: "PE", label: "PE", x: 30, y: 124 }
            ]
        },
        cee16: {
            title: "CEE-UTTAG 400V IP44",
            ip: 44,
            w: 170,
            h: 210,
            stroke: "#ef4444",
            isLoad: true,
            terminals: [
                { id: "L1", label: "L1", x: 30, y: 48, color: "#b45309" },
                { id: "L2", label: "L2", x: 30, y: 80, color: "#94a3b8" },
                { id: "L3", label: "L3", x: 30, y: 112, color: "#64748b" },
                { id: "N",  label: "N",  x: 30, y: 144, color: "#3b82f6" },
                { id: "PE", label: "PE", x: 30, y: 176, color: "#22c55e" }
            ]
        }
    };

    const switchedLampComponents = [
        { key: "central", type: "panel", x: 25, y: 35 },
        { key: "box", type: "box20", x: 235, y: 45 },
        { key: "switch", type: "sw1", x: 440, y: 220 },
        { key: "lamp", type: "lamp20", x: 690, y: 115 }
    ];
    const switchedLampConnections = [
        { from: "central:L1", to: "box:K1", colorKey: "L1" },
        { from: "box:K1", to: "switch:L", colorKey: "L1" },
        { from: "switch:T", to: "box:K4", colorKey: "T" },
        { from: "box:K4", to: "lamp:L", colorKey: "T" },
        { from: "central:N", to: "box:K2", colorKey: "N" },
        { from: "box:K2", to: "lamp:N", colorKey: "N" },
        { from: "central:PE", to: "box:K3", colorKey: "PE" },
        { from: "box:K3", to: "lamp:PE", colorKey: "PE" }
    ];
    const directSwitchComponents = [
        { key: "central", type: "panel", x: 35, y: 35 },
        { key: "switch", type: "sw1", x: 350, y: 190 },
        { key: "lamp", type: "lamp20", x: 665, y: 115 }
    ];
    const directSwitchConnections = [
        { from: "central:L1", to: "switch:L", colorKey: "L1" },
        { from: "switch:T", to: "lamp:L", colorKey: "T" },
        { from: "central:N", to: "lamp:N", colorKey: "N" },
        { from: "central:PE", to: "lamp:PE", colorKey: "PE" }
    ];
    const WIRING_EXERCISES = [
        {
            title: "Övning 1: Koppla enpolig brytare",
            goal: "Bygg en säker koppling där strömbrytaren styr taklampans fas. Använd kopplingsdosans separata plintar.",
            components: switchedLampComponents,
            connections: switchedLampConnections,
            check: "Slut brytaren och välj Testa kopplingen. Lampan ska lysa; öppna brytaren igen så ska den slockna. Ett saknat N eller PE rapporteras som fel.",
            initialStates: { switch: 1 }
        },
        {
            title: "Övning 2: Hitta brytarfel på nollan",
            goal: "Granska den förkopplade kretsen. Rätta felet så att brytaren bryter fasen och inte neutralledaren.",
            components: switchedLampComponents,
            connections: switchedLampConnections,
            starterConnections: [
                { from: "central:L1", to: "box:K1", colorKey: "L1" },
                { from: "box:K1", to: "lamp:L", colorKey: "L1" },
                { from: "central:N", to: "box:K2", colorKey: "N" },
                { from: "box:K2", to: "switch:L", colorKey: "N" },
                { from: "switch:T", to: "lamp:N", colorKey: "N" },
                { from: "central:PE", to: "box:K3", colorKey: "PE" },
                { from: "box:K3", to: "lamp:PE", colorKey: "PE" }
            ],
            check: "Testa den felkopplade kretsen: simulatorn varnar att brytaren bryter nollan. Efter rättning ska brytaren bryta fasen och lampan fungera normalt."
        },
        {
            title: "Övning 3: Återställ skyddsjorden",
            goal: "Hitta den saknade skyddsjordsförbindelsen och koppla PE från centralen till lampan via kopplingsdosan.",
            components: switchedLampComponents,
            connections: switchedLampConnections,
            starterConnections: switchedLampConnections.filter(connection => connection.colorKey !== "PE"),
            check: "Testa före rättning för att se varningen om saknad PE. När PE är obruten ska varningen försvinna och lampan kunna lysa."
        },
        {
            title: "Övning 4: Koppla direkt från centralen",
            goal: "Koppla en strömbrytare och taklampa utan kopplingsdosa. Neutralledaren och skyddsjorden ska gå direkt till lampan.",
            components: directSwitchComponents,
            connections: directSwitchConnections,
            check: "Slut brytaren och testa. Lampan ska lysa; öppna brytaren och testa igen så ska den slockna.",
            initialStates: { switch: 1 }
        },
        {
            title: "Övning 5: Hitta förbikopplad brytare",
            goal: "Lampan i startkopplingen har fast fas och påverkas inte av strömbrytaren. Koppla om så att brytaren styr lampan.",
            components: switchedLampComponents,
            connections: switchedLampConnections,
            starterConnections: [
                { from: "central:L1", to: "box:K1", colorKey: "L1" },
                { from: "box:K1", to: "lamp:L", colorKey: "L1" },
                { from: "central:N", to: "box:K2", colorKey: "N" },
                { from: "box:K2", to: "lamp:N", colorKey: "N" },
                { from: "central:PE", to: "box:K3", colorKey: "PE" },
                { from: "box:K3", to: "lamp:PE", colorKey: "PE" }
            ],
            check: "Testa startkopplingen och växla brytaren: lampan ändras inte. Efter rättning ska den tändas och släckas med brytaren."
        },
        {
            title: "Övning 6: Grenkoppla lampa och uttag",
            goal: "Koppla ett konstant matat vägguttag och en separat brytarstyrd lampa. Förgrena N och PE till båda förbrukarna.",
            components: [
                switchedLampComponents[0],
                switchedLampComponents[1],
                switchedLampComponents[2],
                switchedLampComponents[3],
                { key: "socket", type: "socketSingle", x: 690, y: 295 }
            ],
            connections: [
                { from: "central:L1", to: "box:K1", colorKey: "L1" },
                { from: "box:K1", to: "switch:L", colorKey: "L1" },
                { from: "box:K1", to: "socket:L", colorKey: "L1" },
                { from: "switch:T", to: "box:K4", colorKey: "T" },
                { from: "box:K4", to: "lamp:L", colorKey: "T" },
                { from: "central:N", to: "box:K2", colorKey: "N" },
                { from: "box:K2", to: "lamp:N", colorKey: "N" },
                { from: "box:K2", to: "socket:N", colorKey: "N" },
                { from: "central:PE", to: "box:K3", colorKey: "PE" },
                { from: "box:K3", to: "lamp:PE", colorKey: "PE" },
                { from: "box:K3", to: "socket:PE", colorKey: "PE" }
            ],
            check: "Testa kopplingen. Uttaget ska ha konstant L, N och PE; strömbrytaren ska bara påverka lampan. Saknad PE visas som fel.",
            initialStates: { switch: 1 }
        },
        {
            title: "Övning 7: Styr från två platser",
            goal: "Koppla två trappbrytare så att samma lampa kan tändas och släckas från båda platserna.",
            components: [
                { key: "central", type: "panel", x: 30, y: 35 },
                { key: "switchA", type: "sw6", x: 265, y: 55 },
                { key: "switchB", type: "sw6", x: 510, y: 55 },
                { key: "lamp", type: "lamp20", x: 710, y: 260 }
            ],
            connections: [
                { from: "central:L1", to: "switchA:P", colorKey: "L1" },
                { from: "switchA:M1", to: "switchB:M1", colorKey: "T" },
                { from: "switchA:M2", to: "switchB:M2", colorKey: "T2" },
                { from: "switchB:P", to: "lamp:L", colorKey: "T" },
                { from: "central:N", to: "lamp:N", colorKey: "N" },
                { from: "central:PE", to: "lamp:PE", colorKey: "PE" }
            ],
            check: "Testa med båda brytarna i olika lägen. Lampan ska växla läge när du trycker på endera brytaren."
        },
        {
            title: "Övning 8: Styr två lampor var för sig",
            goal: "Använd kronbrytarens två separata utgångar för att styra varsin lampa. Dela N och PE via kopplingsdosan.",
            components: [
                { key: "central", type: "panel", x: 25, y: 35 },
                { key: "box", type: "box20", x: 225, y: 50 },
                { key: "switch", type: "kron", x: 440, y: 120 },
                { key: "lampA", type: "lamp20", x: 690, y: 35 },
                { key: "lampB", type: "lamp20", x: 690, y: 285 }
            ],
            connections: [
                { from: "central:L1", to: "box:K1", colorKey: "L1" },
                { from: "box:K1", to: "switch:L", colorKey: "L1" },
                { from: "switch:T1", to: "lampA:L", colorKey: "T" },
                { from: "switch:T2", to: "lampB:L", colorKey: "T2" },
                { from: "central:N", to: "box:K2", colorKey: "N" },
                { from: "box:K2", to: "lampA:N", colorKey: "N" },
                { from: "box:K2", to: "lampB:N", colorKey: "N" },
                { from: "central:PE", to: "box:K3", colorKey: "PE" },
                { from: "box:K3", to: "lampA:PE", colorKey: "PE" },
                { from: "box:K3", to: "lampB:PE", colorKey: "PE" }
            ],
            check: "Testa och växla kronbrytarens två knappar var för sig. Varje knapp ska styra sin egen lampa.",
            initialStates: { switch: 3 }
        },
        {
            title: "Övning 9: Koppla dimmer och lampa",
            goal: "Koppla dimmern i serie med lampans fas. Dra N och PE direkt från centralen till lampan.",
            components: [
                { key: "central", type: "panel", x: 35, y: 35 },
                { key: "dimmer", type: "dimmer", x: 365, y: 170 },
                { key: "lamp", type: "lamp20", x: 675, y: 115 }
            ],
            connections: [
                { from: "central:L1", to: "dimmer:L", colorKey: "L1" },
                { from: "dimmer:T", to: "lamp:L", colorKey: "T" },
                { from: "central:N", to: "lamp:N", colorKey: "N" },
                { from: "central:PE", to: "lamp:PE", colorKey: "PE" }
            ],
            check: "Testa med dimmerutgången på och av. Lampan ska få L via dimmern; N och PE ska vara obrutna.",
            initialStates: { dimmer: 1 }
        },
        {
            title: "Övning 10: Hitta fas mot skyddsjord",
            goal: "Testa den förkopplade kretsen, lokalisera jordfelet och koppla om så fasen går via brytaren till lampan.",
            components: directSwitchComponents,
            connections: directSwitchConnections,
            starterConnections: [
                { from: "central:L1", to: "central:PE", colorKey: "L1" },
                { from: "central:N", to: "lamp:N", colorKey: "N" },
                { from: "central:PE", to: "lamp:PE", colorKey: "PE" }
            ],
            check: "Före rättning ska simulatorn visa jordfel/JFB-utlösning. Efter rättning ska felet försvinna och brytaren styra lampan.",
            initialStates: { switch: 1 }
        }
    ];

    // Simulator-tillstånd
    let simItems = [];
    let simWires = [];
    let nextUid = 1;
    let draggingWire = null;
    let draggingItem = null;
    let dragOffset = { x: 0, y: 0 };
    let isPowered = false;
    let eraserMode = false;
    let currentExercise = null;
    const timerHandles = new Map();
    const TIMER_DURATION_MS = 10000;

    const svgEl = () => document.getElementById("sim-svg");
    const envSelect = () => document.getElementById("sim-env-select");
    const exerciseSelect = () => document.getElementById("sim-exercise-select");
    const cableSelect = () => document.getElementById("sim-cable-select");
    const wireColorSelect = () => document.getElementById("sim-wire-color");
    const resultBox = () => document.getElementById("sim-feedback");

    function resetTimers() {
        timerHandles.forEach(handle => clearTimeout(handle));
        timerHandles.clear();
        simItems.forEach(item => {
            if (item.type === "timer") item.state = 0;
        });
    }

    function invalidateSimulation() {
        isPowered = false;
        resetTimers();
        simItems.forEach(item => item.active = false);
        resultBox().classList.add("hidden");
    }

    function removeComponent(uid) {
        simWires = simWires.filter(w => w.fromUid !== uid && w.toUid !== uid);
        simItems = simItems.filter(item => item.uid !== uid);
        invalidateSimulation();
        renderWorkspace();
    }

    function addComponent(type, x = 80, y = 80) {
        const tpl = COMP_TEMPLATES[type];
        if (!tpl) return;
        const uid = `c${nextUid++}`;
        simItems.push({
            uid,
            type,
            x,
            y,
            state: type === "sw6" ? 1 : 0,
            active: false
        });
        invalidateSimulation();
        renderWorkspace();
    }

    function updatePresetButton() {
        const button = document.getElementById("sim-preset-btn");
        const selectedExercise = exerciseSelect().value;
        if (selectedExercise === "free") {
            button.textContent = "📋 Ladda startmall (Brytare + Lampa)";
            return;
        }

        const exercise = WIRING_EXERCISES[Number(selectedExercise) - 1];
        button.textContent = exercise
            ? `🔄 Ladda om: ${exercise.title}`
            : "📋 Ladda startmall (Brytare + Lampa)";
    }

    function loadPresetLampCircuit() {
        currentExercise = null;
        exerciseSelect().value = "free";
        updatePresetButton();
        renderExerciseInstructions(null);
        simItems = [];
        simWires = [];
        nextUid = 1;
        draggingWire = null;
        isPowered = false;
        envSelect().value = "dry";
        cableSelect().value = "eklk3";
        updateEnvInfo();

        addComponent("panel", 30, 40);
        addComponent("box20", 260, 45);
        addComponent("sw1", 265, 250);
        addComponent("lamp20", 520, 45);
        showFeedback("info", "📋 Mall laddad: Dra ledare mellan plintarna och välj sedan 'Testa kopplingen'.");
    }

    function renderExerciseInstructions(exercise) {
        const container = document.getElementById("sim-exercise-instructions");
        const title = document.getElementById("sim-exercise-title");
        const goal = document.getElementById("sim-exercise-goal");
        const connections = document.getElementById("sim-exercise-connections");
        const check = document.getElementById("sim-exercise-check");
        connections.innerHTML = "";
        container.classList.toggle("hidden", !exercise);
        if (!exercise) return;

        title.textContent = exercise.title;
        goal.textContent = exercise.goal;
        check.textContent = exercise.check;
        exercise.connections.forEach(connection => {
            const item = document.createElement("li");
            item.textContent = `${formatExerciseEndpoint(connection.from)} → ${formatExerciseEndpoint(connection.to)} (${WIRE_COLORS[connection.colorKey].label})`;
            connections.appendChild(item);
        });
    }

    function formatExerciseEndpoint(endpoint) {
        if (!currentExercise) return endpoint;
        const [componentKey, terminalId] = endpoint.split(":");
        const component = currentExercise.components.find(item => item.key === componentKey);
        if (!component) return endpoint;
        const terminal = COMP_TEMPLATES[component.type].terminals.find(item => item.id === terminalId);
        return `${COMP_TEMPLATES[component.type].title} · ${terminal ? terminal.label : terminalId}`;
    }

    function loadWiringExercise(index) {
        const exercise = WIRING_EXERCISES[index - 1];
        if (!exercise) return;

        resetTimers();
        currentExercise = exercise;
        updatePresetButton();
        simItems = exercise.components.map((component, componentIndex) => ({
            uid: `c${componentIndex + 1}`,
            type: component.type,
            x: component.x,
            y: component.y,
            state: exercise.initialStates && exercise.initialStates[component.key] !== undefined
                ? exercise.initialStates[component.key]
                : (component.type === "sw6" ? 1 : 0),
            active: false
        }));
        nextUid = simItems.length + 1;
        draggingWire = null;
        draggingItem = null;
        const uidByKey = new Map(exercise.components.map((component, componentIndex) => [
            component.key,
            simItems[componentIndex].uid
        ]));
        simWires = (exercise.starterConnections || []).map(connection => {
            const [fromKey, fromTerm] = connection.from.split(":");
            const [toKey, toTerm] = connection.to.split(":");
            return {
                fromUid: uidByKey.get(fromKey),
                fromTerm,
                toUid: uidByKey.get(toKey),
                toTerm,
                colorKey: connection.colorKey,
                cableKey: cableSelect().value,
                points: []
            };
        });
        invalidateSimulation();
        renderExerciseInstructions(exercise);
        renderWorkspace();
        showFeedback("info", `📋 ${exercise.title} är laddad. Läs målet och testa gärna startkopplingen innan du ändrar den.`);
    }

    function exerciseWireKey(from, to, colorKey) {
        return `${[from, to].sort().join(" ↔ ")} | ${colorKey}`;
    }

    function getExerciseWireStatus(exercise) {
        const expected = new Set(exercise.connections.map(connection => exerciseWireKey(connection.from, connection.to, connection.colorKey)));
        const keyByUid = new Map(simItems.map((item, index) => [
            item.uid,
            exercise.components[index] && exercise.components[index].key
        ]));
        const actual = new Set(simWires.map(wire => {
            const fromKey = keyByUid.get(wire.fromUid) || `extra-${wire.fromUid}`;
            const toKey = keyByUid.get(wire.toUid) || `extra-${wire.toUid}`;
            return exerciseWireKey(`${fromKey}:${wire.fromTerm}`, `${toKey}:${wire.toTerm}`, wire.colorKey);
        }));
        const missing = [...expected].filter(connection => !actual.has(connection));
        const extra = [...actual].filter(connection => !expected.has(connection));
        const componentsMatch = simItems.length === exercise.components.length
            && simItems.every((item, index) => item.type === exercise.components[index].type);
        return { missing, extra, componentsMatch, matches: componentsMatch && missing.length === 0 && extra.length === 0 };
    }

    function describeExerciseWireStatus(status) {
        const messages = [];
        if (!status.componentsMatch) {
            messages.push("Arbetsytans komponenter skiljer sig från övningen. Välj övningen igen för att återställa startläget.");
        }
        if (status.missing.length) {
            messages.push(`Saknas: ${status.missing.slice(0, 4).map(connection => {
                const [pair, colorKey] = connection.split(" | ");
                const [from, to] = pair.split(" ↔ ");
                return `${formatExerciseEndpoint(from)} → ${formatExerciseEndpoint(to)} (${WIRE_COLORS[colorKey].label})`;
            }).join("; ")}${status.missing.length > 4 ? " med flera" : ""}.`);
        }
        if (status.extra.length) {
            messages.push(`Kontrollera eller ta bort felaktiga ledare (${status.extra.length} st).`);
        }
        return messages.join(" ");
    }

    function runExerciseTest() {
        const exercise = currentExercise;
        runSimulation(true);
        if (!exercise) return;

        const simulationMessage = resultBox().innerHTML;
        const simulationFailed = resultBox().classList.contains("error");
        const status = getExerciseWireStatus(exercise);
        if (status.matches && resultBox().classList.contains("success")) {
            showFeedback("success", `✅ <strong>${exercise.title} är godkänd!</strong> ${exercise.check}`);
        } else if (status.matches) {
            showFeedback("warn", `${simulationMessage}<hr><strong>Ledningarna följer uppgiftens kopplingslista.</strong> ${exercise.check}`);
        } else if (simulationFailed) {
            showFeedback("error", `${simulationMessage}<hr><strong>Övningen är inte klar.</strong> ${describeExerciseWireStatus(status)}`);
        } else {
            showFeedback("warn", `<strong>Övningen är inte klar.</strong> ${describeExerciseWireStatus(status)}<hr><strong>Simulatortest:</strong> ${simulationMessage}`);
        }
    }

    function updateEnvInfo() {
        const env = ENVIRONMENTS[envSelect().value];
        const infoEl = document.getElementById("sim-env-desc");
        if (infoEl && env) infoEl.textContent = env.desc;
    }

    function getTerminalCoords(uid, termId) {
        const item = simItems.find(i => i.uid === uid);
        if (!item) return null;
        const tpl = COMP_TEMPLATES[item.type];
        const t = tpl.terminals.find(tm => tm.id === termId);
        if (!t) return null;
        return { x: item.x + t.x, y: item.y + t.y };
    }

    function svgPoint(event) {
        const svg = svgEl();
        const point = svg.createSVGPoint();
        point.x = event.clientX;
        point.y = event.clientY;
        return point.matrixTransform(svg.getScreenCTM().inverse());
    }

    function drawWire(parent, points, colorKey, className) {
        // Behåll räta vinklar om en ansluten komponent har flyttats.
        const orthogonalPoints = [points[0]];
        for (let i = 1; i < points.length; i++) {
            const previous = points[i - 1];
            const next = points[i];
            if (previous.x !== next.x && previous.y !== next.y) {
                orthogonalPoints.push(Math.abs(next.x - previous.x) >= Math.abs(next.y - previous.y)
                    ? { x: next.x, y: previous.y }
                    : { x: previous.x, y: next.y });
            }
            orthogonalPoints.push(next);
        }
        const line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
        line.setAttribute("points", orthogonalPoints.map(point => `${point.x},${point.y}`).join(" "));
        line.setAttribute("stroke", WIRE_COLORS[colorKey].hex);
        line.setAttribute("class", className);
        parent.appendChild(line);
        if (colorKey === "PE") {
            const stripe = line.cloneNode();
            stripe.setAttribute("stroke", "#facc15");
            stripe.setAttribute("stroke-width", "3");
            stripe.setAttribute("stroke-dasharray", "10 8");
            stripe.style.pointerEvents = "none";
            parent.appendChild(stripe);
        }
        return line;
    }

    function drawDetail(parent, tag, attributes) {
        const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
        Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
        element.style.pointerEvents = "none";
        parent.appendChild(element);
        return element;
    }

    function drawComponentArtwork(g, item, tpl) {
        const colors = {
            panel: "#e1e8ec",
            box20: "#f7f5ea",
            box65: "#e5ece7",
            sw1: "#c5dda9",
            sw6: "#c5dda9",
            doubletrapp: "#c5dda9",
            kron: "#c5dda9",
            timer: "#dfd9e8",
            dimmer: "#dfd9e8",
            pir: "#dce9dc",
            lamp20: "#f6f1dc",
            lamp44: "#e7ecd9",
            socket: "#d9e8d7",
            socketSingle: "#d9e8d7",
            socketDouble: "#d9e8d7",
            lampSocket: "#d9e8d7",
            cee16: "#f0d8d6"
        };
        const boardBottom = tpl.interactive ? tpl.h - 37 : tpl.h - 11;
        drawDetail(g, "rect", {
            x: 18, y: 33, width: tpl.w - 36, height: boardBottom - 33, rx: 3,
            fill: tpl.isConnector ? "#e9e1d3" : colors[item.type], stroke: "#9ca9a2", "stroke-width": 1
        });

        [10, tpl.w - 10].forEach(x => {
            [11, tpl.h - 10].forEach(y => {
                drawDetail(g, "circle", { cx: x, cy: y, r: 3.5, fill: "#fff", stroke: "#8a989c", "stroke-width": 1 });
            });
        });

        if (item.type === "panel") {
            tpl.terminals.forEach(t => {
                drawDetail(g, "rect", { x: 31, y: t.y - 11, width: 68, height: 22, rx: 2, fill: "#fbfcfa", stroke: "#a7b3b5" });
                drawDetail(g, "rect", { x: 61, y: t.y - 7, width: 16, height: 14, rx: 2, fill: "#81909a" });
            });
        } else if (item.type === "box20" || item.type === "box65") {
            tpl.terminals.forEach(t => {
                drawDetail(g, "rect", { x: t.x - 11, y: t.y - 11, width: 22, height: 22, rx: 3, fill: "#ded7ca", stroke: "#acb4ae" });
                drawDetail(g, "rect", { x: t.x - 8, y: t.y - 11, width: 16, height: 4, rx: 1, fill: "#d78b45" });
            });
        } else if (tpl.isConnector) {
            tpl.terminals.forEach(t => {
                drawDetail(g, "rect", { x: t.x - 9, y: 36, width: 18, height: 8, rx: 2, fill: "#d68a41", stroke: "#a85d26" });
            });
        } else if (item.type === "sw1" || item.type === "sw6") {
            [4, tpl.w - 10].forEach(x => {
                drawDetail(g, "rect", { x, y: tpl.h / 2 - 10, width: 6, height: 20, rx: 3, fill: "#fff", stroke: "#9aa7a7" });
            });
            const line = { fill: "none", stroke: "#52675a", "stroke-width": 1.5, "stroke-linecap": "round" };
            const path = item.type === "sw1"
                ? `M 30 65 H 50 M 95 65 H 115 M 50 65 L ${item.state === 1 ? "95 65" : "90 51"}`
                : `M 30 82 H 58 M 95 58 H 125 M 95 108 H 125 M 58 82 L ${item.state === 1 ? "95 58" : "95 108"}`;
            drawDetail(g, "path", { d: path, ...line });
            drawDetail(g, "circle", { cx: item.type === "sw1" ? 50 : 58, cy: item.type === "sw1" ? 65 : 82, r: 2.5, fill: "#52675a" });
        } else if (item.type === "doubletrapp") {
            const line = { fill: "none", stroke: "#52675a", "stroke-width": 1.5, "stroke-linecap": "round" };
            [0, 1].forEach(index => {
                const y = index === 0 ? 63 : 121;
                const outputY = y + ((item.state & (1 << index)) ? 14 : -14);
                drawDetail(g, "path", { d: `M 30 ${y} H 72 L 128 ${outputY} H 170 M 128 ${y - 14} H 170 M 128 ${y + 14} H 170`, ...line });
                drawDetail(g, "circle", { cx: 72, cy: y, r: 2.5, fill: "#52675a" });
            });
        } else if (item.type === "kron") {
            const line = { fill: "none", stroke: "#52675a", "stroke-width": 1.5, "stroke-linecap": "round" };
            drawDetail(g, "path", { d: "M 30 80 H 65 V 58 M 65 80 V 108", ...line });
            [0, 1].forEach(index => {
                const y = index === 0 ? 58 : 108;
                const endY = (item.state & (1 << index)) ? y : y - 12;
                drawDetail(g, "path", { d: `M 65 ${y} L 115 ${endY} M 115 ${y} H 150`, ...line });
                drawDetail(g, "circle", { cx: 65, cy: y, r: 2.5, fill: "#52675a" });
            });
        } else if (item.type === "timer") {
            drawDetail(g, "circle", { cx: 84, cy: 71, r: 20, fill: "#f9faf8", stroke: "#87959a", "stroke-width": 2 });
            drawDetail(g, "path", { d: "M 84 57 V 71 L 95 78", stroke: "#526773", "stroke-width": 2, fill: "none", "stroke-linecap": "round" });
        } else if (item.type === "dimmer") {
            drawDetail(g, "circle", { cx: tpl.w / 2, cy: 65, r: 16, fill: "#f9faf8", stroke: "#87959a", "stroke-width": 2 });
            drawDetail(g, "path", { d: `M ${tpl.w / 2} 53 V 63`, stroke: "#526773", "stroke-width": 2, "stroke-linecap": "round" });
        } else if (item.type === "pir") {
            drawDetail(g, "circle", { cx: tpl.w / 2, cy: 75, r: 17, fill: "#f6faf3", stroke: "#839a8d", "stroke-width": 2 });
            drawDetail(g, "path", { d: `M ${tpl.w / 2 - 11} 75 H ${tpl.w / 2 + 11} M ${tpl.w / 2} 64 V 86`, stroke: "#a5b7a9", "stroke-width": 1 });
        }
    }

    function drawLoadArtwork(g, item, tpl) {
        if (item.type === "lamp20" || item.type === "lamp44") {
            drawDetail(g, "circle", { cx: tpl.w - 42, cy: 88, r: 22, fill: item.active ? "#ffe66a" : "#fff", stroke: item.active ? "#d29b00" : "#70858f", "stroke-width": 2 });
            drawDetail(g, "path", { d: `M ${tpl.w - 57} 73 L ${tpl.w - 27} 103 M ${tpl.w - 27} 73 L ${tpl.w - 57} 103`, stroke: "#70858f", "stroke-width": 1.5 });
        } else if (["socket", "socketSingle", "socketDouble", "lampSocket", "cee16"].includes(item.type)) {
            const centers = item.type === "socketDouble" ? [tpl.w - 64, tpl.w - 27] : [tpl.w - 42];
            centers.forEach(cx => {
                const cy = tpl.h / 2 + 8;
                drawDetail(g, "circle", { cx, cy, r: item.type === "socketDouble" ? 16 : 20, fill: item.type === "cee16" ? "#bc514b" : (item.active ? "#ddf7e4" : "#fff"), stroke: item.active ? "#23884a" : "#70858f", "stroke-width": 2 });
                const holes = item.type === "cee16" ? [[0, -10], [-10, -2], [10, -2], [-6, 9], [6, 9]]
                    : item.type === "lampSocket" ? [[-6, -3], [6, -3], [0, 7]] : [[-6, 0], [6, 0]];
                holes.forEach(([x, y]) => drawDetail(g, "circle", { cx: cx + x, cy: cy + y, r: 2.5, fill: item.type === "cee16" ? "#fff" : "#526773" }));
            });
        }
    }

    function switchControls(item, tpl) {
        if (item.type === "doubletrapp" || item.type === "kron") {
            return [0, 1].map(index => {
                const on = Boolean(item.state & (1 << index));
                return {
                    x: 14 + index * (tpl.w / 2 - 7), width: tpl.w / 2 - 21,
                    fill: item.type === "doubletrapp" ? "#0284c7" : (on ? "#22c55e" : "#475569"),
                    label: item.type === "doubletrapp" ? `${index + 1}: LÄGE ${on ? 2 : 1}` : `${index + 1}: ${on ? "PÅ" : "AV"}`
                };
            });
        }
        return [{
            x: tpl.w / 2 - 40, width: 80,
            fill: item.type === "sw6" ? "#0284c7" : (item.state === 1 ? "#22c55e" : "#475569"),
            label: item.type === "timer" ? (item.state === 1 ? "STARTA OM" : "STARTA 10 s")
                : item.type === "sw6" ? (item.state === 1 ? "LÄGE 1" : "LÄGE 2")
                    : (item.state === 1 ? "PÅ (SLUTEN)" : "AV (BRUTEN)")
        }];
    }

    function toggleSwitch(item, index) {
        if (item.type === "doubletrapp" || item.type === "kron") item.state ^= 1 << index;
        else if (item.type === "sw6") item.state = item.state === 1 ? 2 : 1;
        else item.state = item.state === 1 ? 0 : 1;
    }

    function renderWorkspace() {
        const svg = svgEl();
        if (!svg) return;
        if (!draggingWire) document.getElementById("sim-route-hint").classList.add("hidden");
        svg.innerHTML = "";

        const wireLayer = document.createElementNS("http://www.w3.org/2000/svg", "g");
        svg.appendChild(wireLayer);
        simWires.forEach((w, idx) => {
            const p1 = getTerminalCoords(w.fromUid, w.fromTerm);
            const p2 = getTerminalCoords(w.toUid, w.toTerm);
            if (!p1 || !p2) return;
            const line = drawWire(wireLayer, [p1, ...w.points, p2], w.colorKey, "wire");
            const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
            title.textContent = `Kabel: ${CABLES[w.cableKey].name} | Part: ${WIRE_COLORS[w.colorKey].label} (klicka för att radera)`;
            line.appendChild(title);
            line.addEventListener("click", () => {
                if (draggingWire) return;
                simWires.splice(idx, 1);
                invalidateSimulation();
                renderWorkspace();
            });
        });

        // Rita alla komponenter
        simItems.forEach(item => {
            const tpl = COMP_TEMPLATES[item.type];
            const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
            g.setAttribute("transform", `translate(${item.x}, ${item.y})`);
            g.style.cursor = "grab";

            const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
            rect.setAttribute("width", tpl.w);
            rect.setAttribute("height", tpl.h);
            rect.setAttribute("rx", "8");
            rect.setAttribute("fill", item.active ? "#fffbe6" : "#ebedeb");
            rect.setAttribute("stroke", item.active ? "#d29b00" : "#8d9b9d");
            rect.setAttribute("stroke-width", item.active ? "2.5" : "1.5");
            g.appendChild(rect);
            drawComponentArtwork(g, item, tpl);

            const title = document.createElementNS("http://www.w3.org/2000/svg", "text");
            title.setAttribute("x", tpl.w / 2);
            title.setAttribute("y", 22);
            title.setAttribute("fill", "#253640");
            title.setAttribute("font-size", "11");
            title.setAttribute("font-weight", "bold");
            title.setAttribute("text-anchor", "middle");
            title.textContent = tpl.title;
            g.appendChild(title);

            if (tpl.isConnector) {
                const bus = document.createElementNS("http://www.w3.org/2000/svg", "line");
                bus.setAttribute("x1", tpl.terminals[0].x);
                bus.setAttribute("x2", tpl.terminals[tpl.terminals.length - 1].x);
                bus.setAttribute("y1", tpl.terminals[0].y);
                bus.setAttribute("y2", tpl.terminals[0].y);
                bus.setAttribute("stroke", "#8498a3");
                bus.setAttribute("stroke-width", "3");
                g.appendChild(bus);
            }

            drawLoadArtwork(g, item, tpl);
            if (tpl.interactive) switchControls(item, tpl).forEach((control, index) => {
                const swBtn = document.createElementNS("http://www.w3.org/2000/svg", "rect");
                swBtn.classList.add("switch-control");
                swBtn.setAttribute("x", control.x);
                swBtn.setAttribute("y", tpl.h - 32);
                swBtn.setAttribute("width", control.width);
                swBtn.setAttribute("height", 22);
                swBtn.setAttribute("rx", 4);
                swBtn.setAttribute("fill", control.fill);
                swBtn.style.cursor = "pointer";

                const swTxt = document.createElementNS("http://www.w3.org/2000/svg", "text");
                swTxt.setAttribute("x", control.x + control.width / 2);
                swTxt.setAttribute("y", tpl.h - 17);
                swTxt.setAttribute("fill", "#fff");
                swTxt.setAttribute("font-size", "10");
                swTxt.setAttribute("font-weight", "bold");
                swTxt.setAttribute("text-anchor", "middle");
                swTxt.style.pointerEvents = "none";
                swTxt.textContent = control.label;

                swBtn.addEventListener("pointerdown", e => {
                    if (!draggingWire && !eraserMode) e.stopPropagation();
                });
                swBtn.addEventListener("click", e => {
                    e.stopPropagation();
                    if (draggingWire || eraserMode) return;
                    if (item.type === "timer") {
                        startTimer(item);
                        return;
                    }
                    toggleSwitch(item, index);
                    if (isPowered) {
                        runSimulation(false);
                    } else {
                        renderWorkspace();
                    }
                });
                swBtn.addEventListener("dblclick", e => {
                    e.preventDefault();
                    e.stopPropagation();
                });

                g.appendChild(swBtn);
                g.appendChild(swTxt);
            });

            // Dra komponenten, men inte dess plintar eller brytarknapp.
            g.addEventListener("pointerdown", e => {
                if (e.button !== 0 || draggingWire) return;
                if (eraserMode) {
                    e.preventDefault();
                    e.stopPropagation();
                    removeComponent(item.uid);
                    return;
                }
                if (e.target.classList.contains("terminal")) return;
                e.preventDefault();
                draggingItem = item;
                const pt = svgPoint(e);
                dragOffset.x = pt.x - item.x;
                dragOffset.y = pt.y - item.y;
                svg.setPointerCapture(e.pointerId);
            });

            // Dubbelklick för att ta bort komponent
            g.addEventListener("dblclick", e => {
                if (draggingWire || eraserMode || e.target.classList.contains("terminal")) return;
                removeComponent(item.uid);
            });

            // Rita plintar
            tpl.terminals.forEach(t => {
                const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                c.setAttribute("cx", t.x);
                c.setAttribute("cy", t.y);
                c.setAttribute("r", "7");
                c.setAttribute("fill", tpl.isConnector ? "#526773" : "#e4e9e6");
                c.setAttribute("stroke", "#526773");
                c.setAttribute("stroke-width", "2");
                c.setAttribute("class", "terminal");
                c.dataset.uid = item.uid;
                c.dataset.termId = t.id;
                c.addEventListener("pointerdown", e => {
                    if (e.button !== 0 || draggingItem || draggingWire || eraserMode) return;
                    e.preventDefault();
                    e.stopPropagation();
                    draggingWire = {
                        uid: item.uid,
                        termId: t.id,
                        colorKey: wireColorSelect().value,
                        cableKey: cableSelect().value,
                        pointerId: e.pointerId,
                        points: [],
                        axis: null,
                        directionOrigin: svgPoint(e),
                        routing: false
                    };
                    svg.setPointerCapture(e.pointerId);
                });

                const lbl = document.createElementNS("http://www.w3.org/2000/svg", "text");
                const isRightSide = t.x > tpl.w / 2;
                const labelAbove = tpl.isConnector || tpl.interactive;
                lbl.setAttribute("x", labelAbove ? t.x : (isRightSide ? t.x - 13 : t.x + 13));
                lbl.setAttribute("y", labelAbove ? t.y - 12 : t.y + 4);
                lbl.setAttribute("fill", "#253640");
                lbl.setAttribute("font-size", "11");
                lbl.setAttribute("text-anchor", labelAbove ? "middle" : (isRightSide ? "end" : "start"));
                lbl.style.pointerEvents = "none";
                lbl.textContent = t.label;

                g.appendChild(c);
                if (!tpl.isConnector) {
                    drawDetail(g, "path", {
                        d: `M ${t.x - 3} ${t.y - 3} L ${t.x + 3} ${t.y + 3} M ${t.x + 3} ${t.y - 3} L ${t.x - 3} ${t.y + 3}`,
                        stroke: "#526773", "stroke-width": 1
                    });
                }
                g.appendChild(lbl);
            });

            svg.appendChild(g);
        });

        simWires.forEach((w, idx) => {
            const p1 = getTerminalCoords(w.fromUid, w.fromTerm);
            const p2 = getTerminalCoords(w.toUid, w.toTerm);
            if (!p1 || !p2) return;
            const clip = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
            clip.id = `sim-wire-clip-${idx}`;
            [w.fromUid, w.toUid].forEach(uid => {
                const item = simItems.find(i => i.uid === uid);
                const tpl = COMP_TEMPLATES[item.type];
                const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
                rect.setAttribute("x", item.x);
                rect.setAttribute("y", item.y);
                rect.setAttribute("width", tpl.w);
                rect.setAttribute("height", tpl.h);
                clip.appendChild(rect);
            });
            svg.appendChild(clip);
            const ends = document.createElementNS("http://www.w3.org/2000/svg", "g");
            ends.setAttribute("clip-path", `url(#${clip.id})`);
            drawWire(ends, [p1, ...w.points, p2], w.colorKey, "wire-display");
            svg.appendChild(ends);
        });
    }

    function connectTerminals(from, uid, termId) {
        if (from.uid === uid && from.termId === termId) return;
        const exists = simWires.some(w =>
            (w.fromUid === from.uid && w.fromTerm === from.termId && w.toUid === uid && w.toTerm === termId) ||
            (w.toUid === from.uid && w.toTerm === from.termId && w.fromUid === uid && w.fromTerm === termId)
        );
        if (!exists) {
            simWires.push({
                fromUid: from.uid,
                fromTerm: from.termId,
                toUid: uid,
                toTerm: termId,
                colorKey: from.colorKey,
                cableKey: from.cableKey,
                points: from.points.slice()
            });
            invalidateSimulation();
        }
    }

    // Bygg elektrisk graf för given brytarställning
    function buildElectricalGraph(overrideSwitchStates = null, poweredTimers = new Set()) {
        const adj = {};
        const addEdge = (a, b) => {
            if (!adj[a]) adj[a] = [];
            if (!adj[b]) adj[b] = [];
            adj[a].push(b);
            adj[b].push(a);
        };

        // Fysiska ledare
        simWires.forEach(w => {
            addEdge(`${w.fromUid}:${w.fromTerm}`, `${w.toUid}:${w.toTerm}`);
        });

        // Interna kopplingar i komponenter
        simItems.forEach(item => {
            const st = overrideSwitchStates && overrideSwitchStates[item.uid] !== undefined
                ? overrideSwitchStates[item.uid]
                : item.state;

            if (COMP_TEMPLATES[item.type].isConnector) {
                const terminals = COMP_TEMPLATES[item.type].terminals;
                terminals.slice(1).forEach(t => addEdge(`${item.uid}:${terminals[0].id}`, `${item.uid}:${t.id}`));
            } else if (item.type === "box20" || item.type === "box65") {
                // I kopplingsdosan fungerar K1, K2, K3, K4 som 4 separata Wago-plintar (man kan ansluta flera trådar till varje)
            } else if (item.type === "sw1" || item.type === "dimmer" || item.type === "pir") {
                if (st === 1) {
                    addEdge(`${item.uid}:L`, `${item.uid}:T`);
                }
            } else if (item.type === "sw6") {
                if (st === 1) {
                    addEdge(`${item.uid}:P`, `${item.uid}:M1`);
                } else {
                    addEdge(`${item.uid}:P`, `${item.uid}:M2`);
                }
            } else if (item.type === "doubletrapp") {
                addEdge(`${item.uid}:P1`, `${item.uid}:${st & 1 ? "M12" : "M11"}`);
                addEdge(`${item.uid}:P2`, `${item.uid}:${st & 2 ? "M22" : "M21"}`);
            } else if (item.type === "kron") {
                if (st & 1) addEdge(`${item.uid}:L`, `${item.uid}:T1`);
                if (st & 2) addEdge(`${item.uid}:L`, `${item.uid}:T2`);
            } else if (item.type === "timer" && st === 1 && poweredTimers.has(item.uid)) {
                addEdge(`${item.uid}:L`, `${item.uid}:T`);
            }
        });

        return adj;
    }

    function getConnectedSet(adj, startNodes) {
        const visited = new Set();
        const queue = [...startNodes];
        while (queue.length > 0) {
            const curr = queue.shift();
            if (visited.has(curr)) continue;
            visited.add(curr);
            (adj[curr] || []).forEach(nxt => {
                if (!visited.has(nxt)) queue.push(nxt);
            });
        }
        return visited;
    }

    function timerHasSupply(item, adj) {
        const panels = simItems.filter(i => i.type === "panel");
        const live = getConnectedSet(adj, panels.flatMap(p => ["L1", "L2", "L3"].map(phase => `${p.uid}:${phase}`)));
        const neutral = getConnectedSet(adj, panels.map(p => `${p.uid}:N`));
        return live.has(`${item.uid}:L`) && neutral.has(`${item.uid}:N`)
            && !neutral.has(`${item.uid}:L`) && !live.has(`${item.uid}:N`);
    }

    function electricalGraph(overrideSwitchStates = null) {
        const poweredTimers = new Set();
        let adj;
        let added;
        do {
            adj = buildElectricalGraph(overrideSwitchStates, poweredTimers);
            added = false;
            simItems.forEach(item => {
                const state = overrideSwitchStates && overrideSwitchStates[item.uid] !== undefined
                    ? overrideSwitchStates[item.uid] : item.state;
                if (item.type === "timer" && state === 1 && !poweredTimers.has(item.uid) && timerHasSupply(item, adj)) {
                    poweredTimers.add(item.uid);
                    added = true;
                }
            });
        } while (added);
        return adj;
    }

    function startTimer(item) {
        if (!isPowered) {
            showFeedback("warn", "⚠️ Testa kopplingen innan du startar timern.");
            return;
        }
        if (!timerHasSupply(item, electricalGraph())) {
            showFeedback("warn", "⚠️ Timern behöver både fas på L och neutralledare på N för att kunna starta.");
            return;
        }
        clearTimeout(timerHandles.get(item.uid));
        timerHandles.delete(item.uid);
        item.state = 1;
        runSimulation(false);
        if (!isPowered) {
            item.state = 0;
            renderWorkspace();
            return;
        }
        timerHandles.set(item.uid, setTimeout(() => {
            timerHandles.delete(item.uid);
            item.state = 0;
            if (isPowered) runSimulation(false);
            else renderWorkspace();
        }, TIMER_DURATION_MS));
    }

    function showFeedback(type, htmlMsg) {
        const box = resultBox();
        box.className = `feedback ${type}`;
        box.innerHTML = htmlMsg;
        box.classList.remove("hidden");
    }

    function runSimulation(resetStatuses = true) {
        const panels = simItems.filter(i => i.type === "panel");
        if (panels.length === 0) {
            showFeedback("warn", "⚠️ Lägg ut en <strong>Elcentral (230/400V)</strong> på arbetsbänken först.");
            return;
        }
        const loads = simItems.filter(i => COMP_TEMPLATES[i.type].isLoad);
        if (loads.length === 0) {
            showFeedback("warn", "⚠️ Lägg ut minst en förbrukare (t.ex. <strong>Taklampa</strong> eller <strong>Vägguttag</strong>) för att testa kretsen.");
            return;
        }

        let adj = electricalGraph();
        let timerStopped;
        do {
            timerStopped = false;
            simItems.forEach(item => {
                if (item.type === "timer" && item.state === 1
                    && !timerHasSupply(item, electricalGraph({ [item.uid]: 0 }))) {
                    clearTimeout(timerHandles.get(item.uid));
                    timerHandles.delete(item.uid);
                    item.state = 0;
                    timerStopped = true;
                }
            });
            if (timerStopped) adj = electricalGraph();
        } while (timerStopped);
        const l1Nodes = panels.map(p => `${p.uid}:L1`);
        const l2Nodes = panels.map(p => `${p.uid}:L2`);
        const l3Nodes = panels.map(p => `${p.uid}:L3`);
        const nNodes  = panels.map(p => `${p.uid}:N`);
        const peNodes = panels.map(p => `${p.uid}:PE`);

        const liveL1 = getConnectedSet(adj, l1Nodes);
        const liveL2 = getConnectedSet(adj, l2Nodes);
        const liveL3 = getConnectedSet(adj, l3Nodes);
        const allLive = new Set([...liveL1, ...liveL2, ...liveL3]);
        const netN   = getConnectedSet(adj, nNodes);
        const netPE  = getConnectedSet(adj, peNodes);

        // 1. Kortslutningstest (Fas mot Nolla eller Fas mot Fas)
        for (const node of allLive) {
            if (netN.has(node)) {
                simItems.forEach(i => i.active = false);
                isPowered = false;
                resetTimers();
                renderWorkspace();
                showFeedback("error", "💥 <strong>KORTSLUTNING!</strong> En fasledare är hopkopplad med neutralledaren (N). Dvärgbrytaren B10 löste ut omedelbart!");
                return;
            }
        }
        for (const node of liveL1) {
            if (liveL2.has(node) || liveL3.has(node)) {
                simItems.forEach(i => i.active = false);
                isPowered = false;
                resetTimers();
                renderWorkspace();
                showFeedback("error", "💥 <strong>FASKORTSLUTNING (400 V)!</strong> Två olika faser är direkt hopkopplade.");
                return;
            }
        }

        // 2. Jordfelstest (Fas mot Skyddsjord PE)
        for (const node of allLive) {
            if (netPE.has(node)) {
                simItems.forEach(i => i.active = false);
                isPowered = false;
                resetTimers();
                renderWorkspace();
                showFeedback("error", "⚡ <strong>JORDFEL (JFB LÖSTE UT)!</strong> En fasledare har kontakt med skyddsjord (PE). Jordfelsbrytaren (30 mA) bröt strömmen.");
                return;
            }
        }

        // 3. Kontrollera skyddsjord (PE), funktion och farlig nollbrytning på alla förbrukare
        const issues = [];
        let activeLoadsCount = 0;

        simItems.filter(item => item.type === "timer").forEach(item => {
            if (!timerHasSupply(item, adj)) {
                issues.push("⚠️ <strong>BELYSNINGSTIMER</strong> behöver fas på L och neutralledare på N för att fungera.");
            }
        });

        loads.forEach(load => {
            const tpl = COMP_TEMPLATES[load.type];
            load.active = false;

            if (!netPE.has(`${load.uid}:PE`)) {
                issues.push(`❌ <strong>${tpl.title}</strong> saknar obruten skyddsjord (PE) till elcentralen.`);
            }

            if (load.type === "cee16") {
                const hasAllPhases = liveL1.has(`${load.uid}:L1`) && liveL2.has(`${load.uid}:L2`) && liveL3.has(`${load.uid}:L3`);
                const hasN = netN.has(`${load.uid}:N`);
                if (hasAllPhases && hasN) {
                    load.active = true;
                    activeLoadsCount++;
                } else {
                    issues.push(`⚠️ <strong>${tpl.title}</strong> saknar en eller flera faser (L1, L2, L3) eller neutralledare (N).`);
                }
            } else {
                const hasL = allLive.has(`${load.uid}:L`);
                const hasN = netN.has(`${load.uid}:N`);

                // Kontrollera om en strömbrytare råkar bryta Nollan istället för Fasen!
                const switches = simItems.filter(i => COMP_TEMPLATES[i.type].interactive);
                if (switches.length > 0 && hasL && !hasN) {
                    const alternatives = switches.flatMap(sw => {
                        if (sw.type === "doubletrapp" || sw.type === "kron") {
                            return [sw.state ^ 1, sw.state ^ 2, sw.state ^ 3].map(state => ({ [sw.uid]: state }));
                        }
                        return [{ [sw.uid]: sw.type === "sw6" ? (sw.state === 1 ? 2 : 1) : (sw.state === 1 ? 0 : 1) }];
                    });
                    alternatives.push(Object.assign({}, ...switches.map(sw => ({
                        [sw.uid]: sw.type === "doubletrapp" || sw.type === "kron" ? sw.state ^ 3
                            : sw.type === "sw6" ? (sw.state === 1 ? 2 : 1) : (sw.state === 1 ? 0 : 1)
                    }))));
                    if (alternatives.some(states => getConnectedSet(electricalGraph(states), nNodes).has(`${load.uid}:N`))) {
                        issues.push(`❌ <strong>Farlig koppling på ${tpl.title}:</strong> Strömbrytaren bryter neutralledaren (N) istället för fasen! Armaturen förblir spänningsförande även när den är släckt.`);
                    }
                }

                if (hasL && hasN) {
                    load.active = true;
                    activeLoadsCount++;
                } else if (!hasL && !hasN) {
                    issues.push(`⚠️ <strong>${tpl.title}</strong> saknar både fas och nolla.`);
                } else if (!hasN) {
                    issues.push(`⚠️ <strong>${tpl.title}</strong> saknar neutralledare (N) tillbaka till elcentralen.`);
                } else if (!hasL) {
                    const switches = simItems.filter(i => COMP_TEMPLATES[i.type].interactive);
                    if (switches.length > 0) {
                        issues.push(`ℹ️ Simulatorn hittar ingen fas på L hos <strong>${tpl.title}</strong>. Kontrollera fasmatningen och läget på brytare eller timer.`);
                    } else {
                        issues.push(`⚠️ <strong>${tpl.title}</strong> saknar fasmatning (L) från centralen.`);
                    }
                }
            }
        });

        // 4. Besiktning av miljö, IP-klass & kabelval (SS 436 40 00)
        const envKey = envSelect().value;
        const env = ENVIRONMENTS[envKey];

        simItems.forEach(item => {
            if (item.type === "panel" || COMP_TEMPLATES[item.type].isConnector) return;
            const tpl = COMP_TEMPLATES[item.type];
            if (tpl.ip < env.reqIp) {
                issues.push(`🌧️ <strong>IP-klassfel:</strong> <em>${tpl.title}</em> (IP${tpl.ip}) är inte godkänd i <strong>${env.label}</strong> (kräver minst IP${env.reqIp}).`);
            }
        });

        const usedCables = [...new Set(simWires.map(w => w.cableKey))];
        usedCables.forEach(cKey => {
            const cObj = CABLES[cKey];
            if (!env.allowedCables.includes(cKey)) {
                issues.push(`🔌 <strong>Kabelvalsfel:</strong> <em>${cObj.name}</em> är inte godkänd för denna förläggning i <strong>${env.label}</strong>.`);
            }
        });

        // Kontrollera om för många ledare dragits mellan samma två komponenter för vald kabel
        const pairCounts = {};
        simWires.forEach(w => {
            const pair = [w.fromUid, w.toUid].sort().join("-");
            if (!pairCounts[pair]) pairCounts[pair] = { count: 0, cableKey: w.cableKey };
            pairCounts[pair].count++;
        });
        Object.values(pairCounts).forEach(p => {
            const maxC = CABLES[p.cableKey]?.maxCores || 5;
            if (p.count > maxC) {
                issues.push(`📏 <strong>För få ledare i kabeln:</strong> Du har dragit ${p.count} parter mellan två komponenter, men vald kabel (<em>${CABLES[p.cableKey].name}</em>) har bara ${maxC} ledare!`);
            }
        });

        isPowered = true;
        renderWorkspace();

        if (issues.length === 0 && activeLoadsCount > 0) {
            showFeedback("success", `✅ <strong>Simuleringen hittade inga fel i de kontroller som gjorts.</strong> Testa gärna att ändra strömbrytarens läge. Resultatet ersätter inte kontroll eller besiktning av en verklig installation.`);
        } else {
            showFeedback(activeLoadsCount > 0 ? "warn" : "error", `<strong>Resultat av simuleringen:</strong><ul style="margin-top:0.5rem; padding-left:1.2rem;">${issues.map(i => `<li>${i}</li>`).join("")}</ul>`);
        }
    }

    // Delas med Eldokuments ritningsvy så att komponenter och ledare har samma utseende.
    window.ElektroLabSchematic = { COMP_TEMPLATES, WIRE_COLORS, drawComponentArtwork, drawLoadArtwork, drawDetail, drawWire, switchControls, toggleSwitch };

    // Initiera händelser när sidan laddas
    window.addEventListener("DOMContentLoaded", () => {
        const simBtn = document.getElementById("simulator-page-btn");
        const simBackBtn = document.getElementById("sim-back-btn");
        const simView = document.getElementById("simulator-view");
        const fullscreenBtn = document.getElementById("sim-fullscreen-btn");

        if (!simBtn || !simView) return;

        window.showSimulatorPage = function () {
            document.getElementById("module-select").value = "home";
            document.getElementById("welcome-view").classList.add("hidden");
            document.getElementById("gear-view").classList.add("hidden");
            document.getElementById("links-view").classList.add("hidden");
            document.getElementById("module-views").classList.add("hidden");
            document.getElementById("module-tabs").classList.add("hidden");
            simView.classList.remove("hidden");

            document.querySelectorAll("header .btn").forEach(b => b.classList.remove("nav-active"));
            simBtn.classList.add("nav-active");

            if (simItems.length === 0) {
                loadPresetLampCircuit();
            } else {
                renderWorkspace();
            }
            window.scrollTo({ top: 0, behavior: "smooth" });
        };

        simBtn.addEventListener("click", window.showSimulatorPage);
        fullscreenBtn.addEventListener("click", async () => {
            try {
                if (document.fullscreenElement === simView) {
                    await document.exitFullscreen();
                } else {
                    await simView.requestFullscreen();
                }
            } catch (error) {
                showFeedback("error", "Kunde inte ändra helskärmsläge. Kontrollera webbläsarens inställningar.");
                console.error("Kunde inte ändra helskärmsläge:", error);
            }
        });
        document.addEventListener("fullscreenchange", () => {
            const fullscreen = document.fullscreenElement === simView;
            fullscreenBtn.textContent = fullscreen ? "⛶ Avsluta helskärm" : "⛶ Helskärm";
            fullscreenBtn.setAttribute("aria-pressed", String(fullscreen));
        });
        if (simBackBtn) {
            simBackBtn.addEventListener("click", () => {
                if (document.fullscreenElement === simView) {
                    document.exitFullscreen().catch(error => {
                        console.error("Kunde inte avsluta helskärmsläge:", error);
                    });
                }
                simView.classList.add("hidden");
                document.getElementById("home-btn").click();
            });
        }

        // Lägg till komponenter via knappar
        document.querySelectorAll("[data-add-comp]").forEach(btn => {
            btn.addEventListener("click", () => {
                const type = btn.getAttribute("data-add-comp");
                const offset = (simItems.length % 5) * 28;
                addComponent(type, 120 + offset, 90 + offset);
            });
        });

        exerciseSelect().addEventListener("change", () => {
            if (exerciseSelect().value === "free") {
                loadPresetLampCircuit();
            } else {
                loadWiringExercise(Number(exerciseSelect().value));
            }
        });

        envSelect().addEventListener("change", () => {
            updateEnvInfo();
            if (isPowered) runSimulation();
        });

        document.getElementById("sim-test-btn").addEventListener("click", runExerciseTest);
        document.getElementById("sim-preset-btn").addEventListener("click", () => {
            if (exerciseSelect().value === "free") {
                loadPresetLampCircuit();
            } else {
                loadWiringExercise(Number(exerciseSelect().value));
            }
        });
        document.getElementById("sim-clear-btn").addEventListener("click", () => {
            simItems = [];
            simWires = [];
            draggingWire = null;
            invalidateSimulation();
            renderWorkspace();
        });
        const buildInfoButton = document.getElementById("sim-build-info-btn");
        const buildInfoPanel = document.getElementById("sim-build-instructions");
        buildInfoButton.addEventListener("click", () => {
            const expanded = buildInfoButton.getAttribute("aria-expanded") === "true";
            buildInfoButton.setAttribute("aria-expanded", String(!expanded));
            buildInfoButton.textContent = expanded ? "ℹ️ Så bygger du" : "ℹ️ Dölj bygginfo";
            buildInfoPanel.classList.toggle("hidden", expanded);
            buildInfoPanel.setAttribute("aria-hidden", String(expanded));
        });

        const svg = svgEl();
        const eraserBtn = document.getElementById("sim-eraser-btn");
        const eraserHint = document.getElementById("sim-eraser-hint");
        const routeHint = document.getElementById("sim-route-hint");

        function setEraserMode(enabled) {
            eraserMode = enabled;
            eraserBtn.setAttribute("aria-pressed", String(enabled));
            eraserBtn.textContent = enabled ? "🧽 Suddgummi: på" : "🧽 Suddgummi: av";
            eraserHint.textContent = enabled
                ? "Klicka på en ledare eller komponent för att ta bort den."
                : "Aktivera för att radera ledare eller komponenter.";
            svg.classList.toggle("eraser-mode", enabled);
        }

        eraserBtn.addEventListener("click", () => setEraserMode(!eraserMode));
        const insideWorkspace = point => point.x >= 0 && point.x <= 920 && point.y >= 0 && point.y <= 470;

        function lastWirePoint() {
            return draggingWire.points[draggingWire.points.length - 1]
                || getTerminalCoords(draggingWire.uid, draggingWire.termId);
        }

        function projectedWirePoint(point) {
            const start = lastWirePoint();
            const dx = point.x - draggingWire.directionOrigin.x;
            const dy = point.y - draggingWire.directionOrigin.y;
            if (!draggingWire.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= 4) {
                draggingWire.axis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
            }
            if (!draggingWire.axis) return start;

            const axis = draggingWire.axis;
            let value = point[axis];
            let distance = 12;
            simItems.forEach(item => {
                COMP_TEMPLATES[item.type].terminals.forEach(terminal => {
                    if (item.uid === draggingWire.uid && terminal.id === draggingWire.termId) return;
                    const coordinate = axis === "x" ? item.x + terminal.x : item.y + terminal.y;
                    const diff = Math.abs(point[axis] - coordinate);
                    if (diff < distance) {
                        distance = diff;
                        value = coordinate;
                    }
                });
            });
            return axis === "x" ? { x: value, y: start.y } : { x: start.x, y: value };
        }

        function addWirePoint(point) {
            const start = lastWirePoint();
            const projected = projectedWirePoint(point);
            if (projected.x !== start.x || projected.y !== start.y) {
                draggingWire.points.push(projected);
            }
            draggingWire.axis = null;
            draggingWire.directionOrigin = point;
            routeHint.classList.add("hidden");
        }

        function finishWire(target) {
            if (target.dataset.uid === draggingWire.uid && target.dataset.termId === draggingWire.termId) return true;
            const terminal = getTerminalCoords(target.dataset.uid, target.dataset.termId);
            const start = lastWirePoint();
            projectedWirePoint(terminal);
            if (start.x !== terminal.x && start.y !== terminal.y) {
                const corner = draggingWire.axis === "y"
                    ? { x: start.x, y: terminal.y }
                    : { x: terminal.x, y: start.y };
                draggingWire.points.push(corner);
            }
            connectTerminals(draggingWire, target.dataset.uid, target.dataset.termId);
            return true;
        }

        function updateWirePreview(point) {
            svg.querySelectorAll(".wire-preview").forEach(element => element.remove());
            const points = [getTerminalCoords(draggingWire.uid, draggingWire.termId), ...draggingWire.points];
            drawWire(svg, [...points, projectedWirePoint(point)], draggingWire.colorKey, "wire-preview");
            draggingWire.points.forEach(anchor => {
                const marker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                marker.setAttribute("cx", anchor.x);
                marker.setAttribute("cy", anchor.y);
                marker.setAttribute("r", "3");
                marker.style.fill = WIRE_COLORS[draggingWire.colorKey].hex;
                marker.setAttribute("class", "wire-preview");
                svg.appendChild(marker);
            });
        }

        svg.addEventListener("pointerdown", e => {
            if (!draggingWire || !draggingWire.routing || e.button !== 0) return;
            e.preventDefault();
            e.stopPropagation();
            const target = e.target;
            if (target.classList.contains("terminal")) {
                if (finishWire(target)) {
                    draggingWire = null;
                    renderWorkspace();
                }
            } else {
                const point = svgPoint(e);
                if (insideWorkspace(point)) {
                    addWirePoint(point);
                    updateWirePreview(point);
                }
            }
        });

        svg.addEventListener("pointermove", e => {
            if (draggingWire && (draggingWire.routing || draggingWire.pointerId === e.pointerId)) {
                updateWirePreview(svgPoint(e));
                return;
            }
            if (!draggingItem) return;
            const pt = svgPoint(e);
            const tpl = COMP_TEMPLATES[draggingItem.type];
            draggingItem.x = Math.max(0, Math.min(920 - tpl.w, pt.x - dragOffset.x));
            draggingItem.y = Math.max(0, Math.min(470 - tpl.h, pt.y - dragOffset.y));
            renderWorkspace();
        });

        svg.addEventListener("pointerup", e => {
            if (draggingWire && !draggingWire.routing && draggingWire.pointerId === e.pointerId) {
                const target = document.elementFromPoint(e.clientX, e.clientY);
                if (target && target.classList.contains("terminal")) {
                    if (finishWire(target)) {
                        draggingWire = null;
                    } else {
                        draggingWire.routing = true;
                        draggingWire.pointerId = null;
                    }
                } else {
                    const point = svgPoint(e);
                    if (insideWorkspace(point)) {
                        addWirePoint(point);
                        draggingWire.routing = true;
                        draggingWire.pointerId = null;
                    } else {
                        draggingWire = null;
                    }
                }
                renderWorkspace();
                if (draggingWire) updateWirePreview(svgPoint(e));
            }
            draggingItem = null;
        });

        svg.addEventListener("pointercancel", () => {
            draggingItem = null;
            draggingWire = null;
            renderWorkspace();
        });
        svg.addEventListener("lostpointercapture", () => {
            if ((!draggingWire || draggingWire.routing) && !draggingItem) return;
            draggingItem = null;
            draggingWire = null;
            renderWorkspace();
        });
        document.addEventListener("pointerdown", e => {
            if (!draggingWire || !draggingWire.routing || svg.contains(e.target)) return;
            draggingWire = null;
            renderWorkspace();
        });
        window.addEventListener("keydown", e => {
            if (e.key !== "Escape") return;
            if (!draggingWire) {
                if (eraserMode) setEraserMode(false);
                return;
            }
            const pointerId = draggingWire.pointerId;
            draggingWire = null;
            if (pointerId !== null && svg.hasPointerCapture(pointerId)) svg.releasePointerCapture(pointerId);
            renderWorkspace();
        });

        updateEnvInfo();
    });
})();