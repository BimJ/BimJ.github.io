// --- ELEKTROLABBET: KOPPLINGSLEKPLATS & SIMULATOR ---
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
        L1: { label: "L1 (Brun)", hex: "#b45309" },
        L2: { label: "L2 (Svart)", hex: "#94a3b8" },
        L3: { label: "L3 (Grå)", hex: "#64748b" },
        N:  { label: "N (Blå)", hex: "#3b82f6" },
        PE: { label: "PE (Gul/Grön)", hex: "#22c55e" },
        T:  { label: "Tänd/Mellantråd (Orange)", hex: "#f97316" }
    };

    const COMP_TEMPLATES = {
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
                { id: "K1", label: "Klämma 1", x: 35, y: 55, color: "#b45309" },
                { id: "K2", label: "Klämma 2", x: 35, y: 100, color: "#3b82f6" },
                { id: "K3", label: "Klämma 3", x: 115, y: 55, color: "#22c55e" },
                { id: "K4", label: "Klämma 4", x: 115, y: 100, color: "#f97316" }
            ]
        },
        box65: {
            title: "KOPPLINGSDOSA IP65",
            ip: 65,
            w: 155,
            h: 135,
            stroke: "#22c55e",
            terminals: [
                { id: "K1", label: "Wago 1", x: 35, y: 55, color: "#b45309" },
                { id: "K2", label: "Wago 2", x: 35, y: 100, color: "#3b82f6" },
                { id: "K3", label: "Wago 3", x: 120, y: 55, color: "#22c55e" },
                { id: "K4", label: "Wago 4", x: 120, y: 100, color: "#f97316" }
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

    // Simulator-tillstånd
    let simItems = [];
    let simWires = [];
    let nextUid = 1;
    let selectedTerm = null;
    let draggingItem = null;
    let dragOffset = { x: 0, y: 0 };
    let isPowered = false;

    const svgEl = () => document.getElementById("sim-svg");
    const envSelect = () => document.getElementById("sim-env-select");
    const cableSelect = () => document.getElementById("sim-cable-select");
    const wireColorSelect = () => document.getElementById("sim-wire-color");
    const resultBox = () => document.getElementById("sim-feedback");

    function addComponent(type, x = 80, y = 80) {
        const tpl = COMP_TEMPLATES[type];
        if (!tpl) return;
        const uid = `c${nextUid++}`;
        simItems.push({
            uid,
            type,
            x,
            y,
            state: type === "sw6" ? 1 : 0, // 0 = AV, 1 = PÅ (för sw6: 1 = P->M1, 2 = P->M2)
            active: false
        });
        isPowered = false;
        renderWorkspace();
    }

    function loadPresetLampCircuit() {
        simItems = [];
        simWires = [];
        nextUid = 1;
        isPowered = false;
        envSelect().value = "dry";
        cableSelect().value = "eklk3";
        updateEnvInfo();

        addComponent("panel", 30, 40);
        addComponent("box20", 260, 45);
        addComponent("sw1", 265, 250);
        addComponent("lamp20", 520, 45);
        showFeedback("info", "📋 Mall laddad: Elcentral, Kopplingsdosa IP20, Strömställare 1-pol och Taklampa IP20. Dra ledarna och klicka på 'Spänningssätt & Testa'!");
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

    function renderWorkspace() {
        const svg = svgEl();
        if (!svg) return;
        svg.innerHTML = "";

        // Rita rutnät i bakgrunden
        const defs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
        defs.innerHTML = `
            <pattern id="sim-grid" width="25" height="25" patternUnits="userSpaceOnUse">
                <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#1e293b" stroke-width="1"/>
            </pattern>
        `;
        svg.appendChild(defs);
        const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
        bg.setAttribute("width", "100%");
        bg.setAttribute("height", "100%");
        bg.setAttribute("fill", "url(#sim-grid)");
        svg.appendChild(bg);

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
            rect.setAttribute("fill", "#1e293b");
            rect.setAttribute("stroke", item.active ? "#facc15" : tpl.stroke);
            rect.setAttribute("stroke-width", item.active ? "3" : "2");
            g.appendChild(rect);

            const title = document.createElementNS("http://www.w3.org/2000/svg", "text");
            title.setAttribute("x", tpl.w / 2);
            title.setAttribute("y", 22);
            title.setAttribute("fill", "#f8fafc");
            title.setAttribute("font-size", "11");
            title.setAttribute("font-weight", "bold");
            title.setAttribute("text-anchor", "middle");
            title.textContent = tpl.title;
            g.appendChild(title);

            // Visuell lampa / uttag / strömbrytar-knapp
            if (item.type === "lamp20" || item.type === "lamp44") {
                const bulb = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                bulb.setAttribute("cx", tpl.w - 42);
                bulb.setAttribute("cy", 88);
                bulb.setAttribute("r", 22);
                bulb.setAttribute("fill", item.active ? "#facc15" : "#334155");
                bulb.setAttribute("stroke", item.active ? "#fef08a" : "#94a3b8");
                bulb.setAttribute("stroke-width", "2");
                g.appendChild(bulb);
            } else if (item.type === "socket" || item.type === "cee16") {
                const ind = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                ind.setAttribute("cx", tpl.w - 42);
                ind.setAttribute("cy", tpl.h / 2 + 8);
                ind.setAttribute("r", 18);
                ind.setAttribute("fill", item.active ? "#22c55e" : "#334155");
                ind.setAttribute("stroke", "#94a3b8");
                ind.setAttribute("stroke-width", "2");
                g.appendChild(ind);
            } else if (tpl.interactive) {
                const swBtn = document.createElementNS("http://www.w3.org/2000/svg", "rect");
                swBtn.setAttribute("x", tpl.w / 2 - 28);
                swBtn.setAttribute("y", tpl.h - 32);
                swBtn.setAttribute("width", 56);
                swBtn.setAttribute("height", 22);
                swBtn.setAttribute("rx", 4);
                const isOn = item.type === "sw6" ? true : item.state === 1;
                swBtn.setAttribute("fill", item.type === "sw6" ? "#0284c7" : (isOn ? "#22c55e" : "#475569"));
                swBtn.style.cursor = "pointer";

                const swTxt = document.createElementNS("http://www.w3.org/2000/svg", "text");
                swTxt.setAttribute("x", tpl.w / 2);
                swTxt.setAttribute("y", tpl.h - 17);
                swTxt.setAttribute("fill", "#fff");
                swTxt.setAttribute("font-size", "10");
                swTxt.setAttribute("font-weight", "bold");
                swTxt.setAttribute("text-anchor", "middle");
                swTxt.style.pointerEvents = "none";
                if (item.type === "sw6") {
                    swTxt.textContent = item.state === 1 ? "LÄGE 1" : "LÄGE 2";
                } else {
                    swTxt.textContent = item.state === 1 ? "PÅ (SLUTEN)" : "AV (BRUTEN)";
                }

                swBtn.addEventListener("mousedown", e => e.stopPropagation());
                swBtn.addEventListener("click", e => {
                    e.stopPropagation();
                    if (item.type === "sw6") {
                        item.state = item.state === 1 ? 2 : 1;
                    } else {
                        item.state = item.state === 1 ? 0 : 1;
                    }
                    if (isPowered) {
                        runSimulation(false);
                    } else {
                        renderWorkspace();
                    }
                });

                g.appendChild(swBtn);
                g.appendChild(swTxt);
            }

            // Dra komponent med musen
            g.addEventListener("mousedown", e => {
                if (e.target.classList.contains("terminal")) return;
                draggingItem = item;
                const pt = svg.getBoundingClientRect();
                const scaleX = 920 / pt.width;
                const scaleY = 470 / pt.height;
                dragOffset.x = (e.clientX - pt.left) * scaleX - item.x;
                dragOffset.y = (e.clientY - pt.top) * scaleY - item.y;
            });

            // Dubbelklick för att ta bort komponent
            g.addEventListener("dblclick", e => {
                if (e.target.classList.contains("terminal")) return;
                simWires = simWires.filter(w => w.fromUid !== item.uid && w.toUid !== item.uid);
                simItems = simItems.filter(i => i.uid !== item.uid);
                isPowered = false;
                renderWorkspace();
            });

            // Rita plintar
            tpl.terminals.forEach(t => {
                const isSelected = selectedTerm && selectedTerm.uid === item.uid && selectedTerm.termId === t.id;
                const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
                c.setAttribute("cx", t.x);
                c.setAttribute("cy", t.y);
                c.setAttribute("r", isSelected ? "11" : "8");
                c.setAttribute("fill", t.color);
                c.setAttribute("stroke", isSelected ? "#facc15" : "#fff");
                c.setAttribute("stroke-width", isSelected ? "3.5" : "2");
                c.setAttribute("class", "terminal");

                c.addEventListener("mousedown", e => e.stopPropagation());
                c.addEventListener("click", e => {
                    e.stopPropagation();
                    handleSimTerminalClick(item.uid, t.id);
                });

                const lbl = document.createElementNS("http://www.w3.org/2000/svg", "text");
                const isRightSide = t.x > tpl.w / 2;
                lbl.setAttribute("x", isRightSide ? t.x - 13 : t.x + 13);
                lbl.setAttribute("y", t.y + 4);
                lbl.setAttribute("fill", "#e2e8f0");
                lbl.setAttribute("font-size", "11");
                lbl.setAttribute("text-anchor", isRightSide ? "end" : "start");
                lbl.style.pointerEvents = "none";
                lbl.textContent = t.label;

                g.appendChild(c);
                g.appendChild(lbl);
            });

            svg.appendChild(g);
        });

        // Rita ledare ovanpå
        simWires.forEach((w, idx) => {
            const p1 = getTerminalCoords(w.fromUid, w.fromTerm);
            const p2 = getTerminalCoords(w.toUid, w.toTerm);
            if (!p1 || !p2) return;

            const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
            const midX = (p1.x + p2.x) / 2;
            const midY = Math.max(p1.y, p2.y) + 28;
            path.setAttribute("d", `M ${p1.x} ${p1.y} Q ${midX} ${midY} ${p2.x} ${p2.y}`);
            path.setAttribute("stroke", WIRE_COLORS[w.colorKey]?.hex || "#38bdf8");
            path.setAttribute("class", "wire");
            path.innerHTML = `<title>Kabel: ${CABLES[w.cableKey]?.name || w.cableKey} | Part: ${w.colorKey} (Klicka för att radera)</title>`;

            path.addEventListener("click", () => {
                simWires.splice(idx, 1);
                isPowered = false;
                renderWorkspace();
            });
            svg.appendChild(path);
        });
    }

    function handleSimTerminalClick(uid, termId) {
        if (!selectedTerm) {
            selectedTerm = { uid, termId };
            renderWorkspace();
            return;
        }
        if (selectedTerm.uid === uid && selectedTerm.termId === termId) {
            selectedTerm = null;
            renderWorkspace();
            return;
        }
        const exists = simWires.some(w =>
            (w.fromUid === selectedTerm.uid && w.fromTerm === selectedTerm.termId && w.toUid === uid && w.toTerm === termId) ||
            (w.toUid === selectedTerm.uid && w.toTerm === selectedTerm.termId && w.fromUid === uid && w.fromTerm === termId)
        );
        if (!exists) {
            simWires.push({
                fromUid: selectedTerm.uid,
                fromTerm: selectedTerm.termId,
                toUid: uid,
                toTerm: termId,
                colorKey: wireColorSelect().value,
                cableKey: cableSelect().value
            });
        }
        selectedTerm = null;
        isPowered = false;
        renderWorkspace();
    }

    // Bygg elektrisk graf för given brytarställning
    function buildElectricalGraph(overrideSwitchStates = null) {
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

            if (item.type === "box20" || item.type === "box65") {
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

        const adj = buildElectricalGraph();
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
                renderWorkspace();
                showFeedback("error", "💥 <strong>KORTSLUTNING!</strong> En fasledare är hopkopplad med neutralledaren (N). Dvärgbrytaren B10 löste ut omedelbart!");
                return;
            }
        }
        for (const node of liveL1) {
            if (liveL2.has(node) || liveL3.has(node)) {
                simItems.forEach(i => i.active = false);
                isPowered = false;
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
                renderWorkspace();
                showFeedback("error", "⚡ <strong>JORDFEL (JFB LÖSTE UT)!</strong> En fasledare har kontakt med skyddsjord (PE). Jordfelsbrytaren (30 mA) bröt strömmen.");
                return;
            }
        }

        // 3. Kontrollera skyddsjord (PE), funktion och farlig nollbrytning på alla förbrukare
        const issues = [];
        let activeLoadsCount = 0;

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
                    const flippedStates = {};
                    switches.forEach(sw => {
                        flippedStates[sw.uid] = sw.type === "sw6" ? (sw.state === 1 ? 2 : 1) : (sw.state === 1 ? 0 : 1);
                    });
                    const adjFlipped = buildElectricalGraph(flippedStates);
                    const netNFlipped = getConnectedSet(adjFlipped, nNodes);
                    if (netNFlipped.has(`${load.uid}:N`)) {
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
                    // Kan bero på att strömbrytaren står i läge AV!
                    const switches = simItems.filter(i => COMP_TEMPLATES[i.type].interactive);
                    if (switches.length > 0) {
                        issues.push(`ℹ️ <strong>${tpl.title}</strong> är just nu släckt (strömbrytaren är i läge AV – klicka på strömbrytaren på ritningen för att tända!).`);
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
            if (item.type === "panel") return;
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
            showFeedback("success", `✅ <strong>GODKÄND INSTALLATION!</strong> Kretsen fungerar felfritt, skyddsjord (PE) är obruten, strömbrytare bryter fasen och både IP-klass &amp; kabelval följer SS 436 40 00 för <strong>${env.label}</strong>. Testa gärna att klicka på strömbrytaren på arbetsbänken!`);
        } else {
            showFeedback(activeLoadsCount > 0 ? "warn" : "error", `<strong>Besiktningsprotokoll:</strong><ul style="margin-top:0.5rem; padding-left:1.2rem;">${issues.map(i => `<li>${i}</li>`).join("")}</ul>`);
        }
    }

    // Initiera händelser när sidan laddas
    window.addEventListener("DOMContentLoaded", () => {
        const simBtn = document.getElementById("simulator-page-btn");
        const simBackBtn = document.getElementById("sim-back-btn");
        const simView = document.getElementById("simulator-view");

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
        if (simBackBtn) {
            simBackBtn.addEventListener("click", () => {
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

        envSelect().addEventListener("change", () => {
            updateEnvInfo();
            if (isPowered) runSimulation();
        });

        document.getElementById("sim-test-btn").addEventListener("click", () => runSimulation(true));
        document.getElementById("sim-preset-btn").addEventListener("click", loadPresetLampCircuit);
        document.getElementById("sim-clear-btn").addEventListener("click", () => {
            simItems = [];
            simWires = [];
            selectedTerm = null;
            isPowered = false;
            resultBox().classList.add("hidden");
            renderWorkspace();
        });

        // Släpp komponent vid musuppsläpp
        window.addEventListener("mousemove", e => {
            if (!draggingItem) return;
            const svg = svgEl();
            const pt = svg.getBoundingClientRect();
            const scaleX = 920 / pt.width;
            const scaleY = 470 / pt.height;
            draggingItem.x = Math.max(10, Math.min(740, (e.clientX - pt.left) * scaleX - dragOffset.x));
            draggingItem.y = Math.max(10, Math.min(310, (e.clientY - pt.top) * scaleY - dragOffset.y));
            renderWorkspace();
        });

        window.addEventListener("mouseup", () => {
            draggingItem = null;
        });

        updateEnvInfo();
    });
})();