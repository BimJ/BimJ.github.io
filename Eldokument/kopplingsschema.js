const SchematicEditor = (() => {
  const { COMP_TEMPLATES: templates, WIRE_COLORS: colors, drawComponentArtwork, drawLoadArtwork, drawDetail, drawWire, switchControls, toggleSwitch } = window.ElektroLabSchematic;
  const ns = 'http://www.w3.org/2000/svg';
  const width = 1200;
  const height = 700;
  const bounds = { minX: -3000, minY: -1750, maxX: 4200, maxY: 2450 };
  // A4 med 8 mm sidmarginal samt 22 mm för ritningshuvud och mellanrum.
  const pageSizes = {
    landscape: { width: 281, height: 172 },
    portrait: { width: 194, height: 259 }
  };
  const pageScale = width / pageSizes.landscape.width;
  let context = null;
  let route = null;
  let drag = null;
  let pan = null;
  let frameDrag = null;
  let movingFrame = false;
  let eraser = false;
  let color = 'L1';

  function newDrawing(number) {
    return { id: `schema-${Date.now()}-${Math.random().toString(36).slice(2)}`, name: `Kopplingsschema ${number}`, items: [], wires: [], view: { x: -40, y: -30, zoom: 0.9 }, print: { orientation: 'landscape', x: 0, y: 0 } };
  }

  function normalize(data) {
    if (data === undefined) {
      const drawing = newDrawing(1);
      return { activeId: drawing.id, drawings: [drawing] };
    }
    if (!data || !Array.isArray(data.drawings) || !data.drawings.length ||
        data.drawings.some(drawing => !drawing || typeof drawing.id !== 'string' ||
          typeof drawing.name !== 'string' || !Array.isArray(drawing.items) || !Array.isArray(drawing.wires))) {
      throw new Error('Ogiltiga kopplingsscheman i projektfilen.');
    }
    if (new Set(data.drawings.map(drawing => drawing.id)).size !== data.drawings.length ||
        data.drawings.some(drawing => {
          const ids = new Set(drawing.items.map(item => item && item.uid));
          const invalidItems = ids.size !== drawing.items.length || drawing.items.some(item =>
            !item || typeof item.uid !== 'string' || !templates[item.type] ||
            !Number.isFinite(item.x) || !Number.isFinite(item.y));
          if (invalidItems) return true;
          const invalidWires = drawing.wires.some(wire => !wire || !colors[wire.colorKey] ||
            !Array.isArray(wire.points) || wire.points.some(p => !p || !Number.isFinite(p.x) || !Number.isFinite(p.y)) ||
            !terminal(drawing, wire.fromUid, wire.fromTerm) || !terminal(drawing, wire.toUid, wire.toTerm));
          const invalidView = drawing.view && (!Number.isFinite(drawing.view.x) || !Number.isFinite(drawing.view.y) ||
            !Number.isFinite(drawing.view.zoom) || drawing.view.zoom < 0.25 || drawing.view.zoom > 4);
          const invalidPrint = drawing.print && (!Object.prototype.hasOwnProperty.call(pageSizes, drawing.print.orientation) ||
            !Number.isFinite(drawing.print.x) || !Number.isFinite(drawing.print.y));
          return invalidWires || invalidView || invalidPrint;
        })) {
      throw new Error('Kopplingsschemat innehåller ogiltiga komponenter eller ledare.');
    }
    data.drawings.forEach(drawing => {
      if (!drawing.print) drawing.print = { orientation: 'landscape', x: 0, y: 0 };
    });
    if (!data.drawings.some(drawing => drawing.id === data.activeId)) data.activeId = data.drawings[0].id;
    return data;
  }

  function active(data) {
    return data.drawings.find(drawing => drawing.id === data.activeId);
  }

  function cancel() {
    route = null;
    drag = null;
    pan = null;
    frameDrag = null;
    movingFrame = false;
    context = null;
  }

  function element(tag, attributes = {}) {
    const node = document.createElementNS(ns, tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  }

  function terminal(drawing, uid, termId) {
    const item = drawing.items.find(entry => entry.uid === uid);
    const term = item && templates[item.type]?.terminals.find(entry => entry.id === termId);
    return term ? { x: item.x + term.x, y: item.y + term.y } : null;
  }

  function removeComponent(uid) {
    context.drawing.items = context.drawing.items.filter(item => item.uid !== uid);
    context.drawing.wires = context.drawing.wires.filter(wire => wire.fromUid !== uid && wire.toUid !== uid);
    draw();
  }

  function addWireHit(parent, line, index, endpointItems = []) {
    const hit = line.cloneNode();
    hit.setAttribute('class', 'schematic-wire-hit');
    hit.setAttribute('stroke', 'transparent');
    parent.appendChild(hit);
    const erase = event => {
      if (!eraser || route) return;
      event.stopPropagation();
      event.preventDefault();
      const position = point(event);
      const component = endpointItems.find(item => templates[item.type].terminals.some(term =>
        Math.hypot(position.x - item.x - term.x, position.y - item.y - term.y) <= 9));
      if (component) {
        removeComponent(component.uid);
      } else {
        context.drawing.wires.splice(index, 1);
        draw();
      }
    };
    line.addEventListener('pointerdown', erase);
    hit.addEventListener('pointerdown', erase);
  }

  function view(drawing) {
    if (!drawing.view) drawing.view = { x: 0, y: 0, zoom: 1 };
    return drawing.view;
  }

  function printFrame(drawing) {
    const page = pageSizes[drawing.print.orientation];
    return { x: drawing.print.x, y: drawing.print.y, width: page.width * pageScale, height: page.height * pageScale };
  }

  function focusFrame() {
    const frame = printFrame(context.drawing);
    const zoomLevel = Math.min(1, width / (frame.width + 80), height / (frame.height + 80));
    context.drawing.view = {
      x: frame.x + (frame.width - width / zoomLevel) / 2,
      y: frame.y + (frame.height - height / zoomLevel) / 2,
      zoom: zoomLevel
    };
    updateView();
  }

  function updateView() {
    if (!context) return;
    const current = view(context.drawing);
    context.svg.setAttribute('viewBox', `${current.x} ${current.y} ${width / current.zoom} ${height / current.zoom}`);
    context.zoom.textContent = `${Math.round(current.zoom * 100)}%`;
  }

  function zoom(factor) {
    const current = view(context.drawing);
    const next = Math.max(0.25, Math.min(4, current.zoom * factor));
    current.x += (width / current.zoom - width / next) / 2;
    current.y += (height / current.zoom - height / next) / 2;
    current.zoom = next;
    updateView();
  }

  function point(event) {
    const position = context.svg.createSVGPoint();
    position.x = event.clientX;
    position.y = event.clientY;
    return position.matrixTransform(context.svg.getScreenCTM().inverse());
  }

  function inside(position) {
    return position.x >= bounds.minX && position.x <= bounds.maxX &&
      position.y >= bounds.minY && position.y <= bounds.maxY;
  }

  function lastPoint() {
    return route.points[route.points.length - 1] || terminal(context.drawing, route.uid, route.termId);
  }

  function project(position) {
    const start = lastPoint();
    const dx = position.x - route.origin.x;
    const dy = position.y - route.origin.y;
    if (!route.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= 4) {
      route.axis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }
    if (!route.axis) return start;
    let value = position[route.axis];
    let distance = 12;
    context.drawing.items.forEach(item => {
      templates[item.type].terminals.forEach(term => {
        if (item.uid === route.uid && term.id === route.termId) return;
        const coordinate = route.axis === 'x' ? item.x + term.x : item.y + term.y;
        const diff = Math.abs(position[route.axis] - coordinate);
        if (diff < distance) {
          distance = diff;
          value = coordinate;
        }
      });
    });
    return route.axis === 'x' ? { x: value, y: start.y } : { x: start.x, y: value };
  }

  function addPoint(position) {
    const start = lastPoint();
    const next = project(position);
    if (next.x !== start.x || next.y !== start.y) route.points.push(next);
    route.axis = null;
    route.origin = position;
    context.message.textContent = '';
  }

  function finish(target) {
    const { uid, termId } = target.dataset;
    if (uid === route.uid && termId === route.termId) return true;
    const end = terminal(context.drawing, uid, termId);
    const start = lastPoint();
    project(end);
    const aligned = route.axis === 'x' ? start.y === end.y
      : route.axis === 'y' ? start.x === end.x
        : start.x === end.x && start.y === end.y;
    if (!aligned) {
      context.message.textContent = 'Anslutningen ligger inte i den valda riktningen. Sätt en brytpunkt i linje med anslutningen och ändra riktning.';
      return false;
    }
    const exists = context.drawing.wires.some(wire =>
      (wire.fromUid === route.uid && wire.fromTerm === route.termId && wire.toUid === uid && wire.toTerm === termId) ||
      (wire.toUid === route.uid && wire.toTerm === route.termId && wire.fromUid === uid && wire.fromTerm === termId));
    if (!exists) {
      context.drawing.wires.push({
        fromUid: route.uid, fromTerm: route.termId, toUid: uid, toTerm: termId,
        colorKey: route.colorKey, points: route.points.slice()
      });
    } else {
      context.message.textContent = 'Anslutningarna är redan förbundna.';
    }
    return true;
  }

  function component(item) {
    const tpl = templates[item.type];
    const group = element('g', { transform: `translate(${item.x},${item.y})`, class: 'schematic-component' });
    group.dataset.uid = item.uid;
    const rect = element('rect', { width: tpl.w, height: tpl.h, rx: 8, fill: '#ebedeb', stroke: '#8d9b9d', 'stroke-width': 1.5 });
    group.appendChild(rect);
    drawComponentArtwork(group, item, tpl);
    const title = element('text', { x: tpl.w / 2, y: 22, fill: '#253640', 'font-size': 11, 'font-weight': 'bold', 'text-anchor': 'middle' });
    title.textContent = tpl.title;
    title.style.pointerEvents = 'none';
    group.appendChild(title);
    if (tpl.isConnector) {
      drawDetail(group, 'line', { x1: tpl.terminals[0].x, x2: tpl.terminals[tpl.terminals.length - 1].x, y1: tpl.terminals[0].y, y2: tpl.terminals[0].y, stroke: '#8498a3', 'stroke-width': 3 });
    }
    drawLoadArtwork(group, item, tpl);
    if (tpl.interactive) {
      switchControls(item, tpl).forEach(control => {
        drawDetail(group, 'rect', { x: control.x, y: tpl.h - 32, width: control.width, height: 22, rx: 4, fill: control.fill });
        const label = element('text', { x: control.x + control.width / 2, y: tpl.h - 17, fill: '#fff', 'font-size': 10, 'font-weight': 'bold', 'text-anchor': 'middle' });
        label.textContent = control.label;
        label.style.pointerEvents = 'none';
        group.appendChild(label);
      });
    }
    group.addEventListener('pointerdown', event => {
      if (event.button !== 0 || route) return;
      if (eraser) {
        event.stopPropagation();
        event.preventDefault();
        removeComponent(item.uid);
        return;
      }
      if (event.target.classList.contains('schematic-terminal')) return;
      event.stopPropagation();
      event.preventDefault();
      const position = point(event);
      drag = { item, dx: position.x - item.x, dy: position.y - item.y };
      context.svg.setPointerCapture(event.pointerId);
    });
    tpl.terminals.forEach(term => {
      const circle = element('circle', { cx: term.x, cy: term.y, r: 7, fill: tpl.isConnector ? '#526773' : '#e4e9e6', stroke: '#526773', 'stroke-width': 2, class: 'schematic-terminal' });
      circle.dataset.uid = item.uid;
      circle.dataset.termId = term.id;
      circle.addEventListener('pointerdown', event => {
        if (event.button !== 0 || route || eraser) return;
        event.preventDefault();
        event.stopPropagation();
        route = { uid: item.uid, termId: term.id, colorKey: color, points: [], axis: null, origin: point(event), pointerId: event.pointerId, routing: false };
        context.svg.setPointerCapture(event.pointerId);
      });
      group.appendChild(circle);
      if (!tpl.isConnector) drawDetail(group, 'path', { d: `M ${term.x - 3} ${term.y - 3} L ${term.x + 3} ${term.y + 3} M ${term.x + 3} ${term.y - 3} L ${term.x - 3} ${term.y + 3}`, stroke: '#526773', 'stroke-width': 1 });
      const right = term.x > tpl.w / 2;
      const above = tpl.isConnector || tpl.interactive;
      const label = element('text', { x: above ? term.x : (right ? term.x - 13 : term.x + 13), y: above ? term.y - 12 : term.y + 4, fill: '#253640', 'font-size': 11, 'text-anchor': above ? 'middle' : (right ? 'end' : 'start') });
      label.style.pointerEvents = 'none';
      label.textContent = term.label;
      group.appendChild(label);
    });
    return group;
  }

  function draw(preview) {
    if (!context) return;
    const { svg, drawing } = context;
    svg.replaceChildren();
    const defs = element('defs');
    const pattern = element('pattern', { id: 'schematic-grid-pattern', width: 25, height: 25, patternUnits: 'userSpaceOnUse' });
    pattern.appendChild(element('path', { d: 'M 25 0 H 0 V 25', fill: 'none', stroke: '#e2e8f0', 'stroke-width': 1 }));
    defs.appendChild(pattern);
    const frame = printFrame(drawing);
    const printClip = element('clipPath', { id: 'schematic-print-clip' });
    printClip.appendChild(element('rect', { x: frame.x, y: frame.y, width: frame.width, height: frame.height }));
    defs.appendChild(printClip);
    svg.appendChild(defs);
    const content = element('g', { class: 'schematic-content' });
    svg.appendChild(content);
    content.appendChild(element('rect', {
      x: bounds.minX, y: bounds.minY, width: bounds.maxX - bounds.minX, height: bounds.maxY - bounds.minY,
      fill: 'url(#schematic-grid-pattern)', class: 'schematic-grid'
    }));
    content.appendChild(element('rect', {
      x: frame.x, y: frame.y, width: frame.width, height: frame.height,
      class: 'schematic-print-frame'
    }));
    const wireLayer = element('g');
    content.appendChild(wireLayer);
    drawing.wires.forEach((wire, index) => {
      const start = terminal(drawing, wire.fromUid, wire.fromTerm);
      const end = terminal(drawing, wire.toUid, wire.toTerm);
      if (!start || !end || !colors[wire.colorKey]) throw new Error('Kopplingsschemat innehåller en ogiltig ledare.');
      const points = [start, ...wire.points, end];
      const line = drawWire(wireLayer, points, wire.colorKey, 'schematic-wire');
      addWireHit(wireLayer, line, index);
    });
    drawing.items.forEach(item => content.appendChild(component(item)));
    drawing.wires.forEach((wire, index) => {
      const clip = element('clipPath', { id: `schematic-wire-clip-${index}` });
      const endpointItems = [wire.fromUid, wire.toUid].map(uid => drawing.items.find(entry => entry.uid === uid));
      endpointItems.forEach(item => {
        const tpl = templates[item.type];
        clip.appendChild(element('rect', { x: item.x, y: item.y, width: tpl.w, height: tpl.h }));
      });
      defs.appendChild(clip);
      const ends = element('g', { 'clip-path': `url(#schematic-wire-clip-${index})`, class: 'schematic-wire-ends' });
      const line = drawWire(ends, [terminal(drawing, wire.fromUid, wire.fromTerm), ...wire.points, terminal(drawing, wire.toUid, wire.toTerm)], wire.colorKey, 'schematic-wire');
      addWireHit(ends, line, index, endpointItems);
      content.appendChild(ends);
    });
    if (route && preview) {
      drawWire(content, [terminal(drawing, route.uid, route.termId), ...route.points, project(preview)], route.colorKey, 'schematic-preview');
      route.points.forEach(anchor => content.appendChild(element('circle', { cx: anchor.x, cy: anchor.y, r: 3, fill: colors[route.colorKey].hex, class: 'schematic-anchor' })));
    }
    if (movingFrame) {
      const hit = element('rect', { x: frame.x, y: frame.y, width: frame.width, height: frame.height, class: 'schematic-frame-hit' });
      hit.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        event.preventDefault();
        event.stopPropagation();
        const position = point(event);
        frameDrag = { dx: position.x - frame.x, dy: position.y - frame.y };
        svg.setPointerCapture(event.pointerId);
      });
      svg.appendChild(hit);
    }
  }

  function render(container, data) {
    cancel();
    const drawing = active(data);
    container.innerHTML = `
      <div class="schematic-editor">
        <div class="schematic-toolbar no-print">
          <label>Ritning <select id="schematic-select"></select></label>
          <button type="button" class="tool-btn" id="schematic-add">Ny ritning</button>
          <label>Namn <input id="schematic-name" maxlength="80"></label>
          <button type="button" class="tool-btn" id="schematic-delete">Ta bort ritning</button>
          <label>Ledare <select id="schematic-color"></select></label>
          <button type="button" class="tool-btn" id="schematic-eraser" aria-pressed="false">Radera (suddgummi): av</button>
          <label>Utskriftsyta <select id="schematic-orientation"><option value="landscape">A4 liggande</option><option value="portrait">A4 stående</option></select></label>
          <button type="button" class="tool-btn" id="schematic-move-frame" aria-pressed="false">Flytta utskriftsram</button>
          <span>Zoom</span>
          <button type="button" class="tool-btn" id="schematic-out" aria-label="Zooma ut">−</button>
          <output id="schematic-zoom"></output>
          <button type="button" class="tool-btn" id="schematic-in" aria-label="Zooma in">+</button>
          <button type="button" class="tool-btn" id="schematic-reset">Återställ vy</button>
          <button type="button" class="tool-btn" id="schematic-fullscreen">Helskärm</button>
        </div>
        <div class="schematic-message no-print" role="status" aria-live="polite"></div>
        <div class="schematic-canvas"><svg id="schematic-svg" xmlns="http://www.w3.org/2000/svg" aria-label="Kopplingsschema"></svg></div>
        <div class="schematic-palette no-print" aria-label="Komponenter"></div>
        <div class="schematic-hint no-print">Dra från en anslutning och klicka eller släpp för en brytpunkt. Esc avbryter. Aktivera Radera och klicka på en kabel eller komponent; anslutna kablar tas bort med komponenten. Dra på tom yta för att panorera. Endast innehållet innanför den streckade ramen skrivs ut; välj Flytta utskriftsram för att placera den. Dubbelklicka på en brytare för att ändra läge; på dubbeltrapp och kronbrytare väljer du vänster eller höger halva. Ritningen simulerar inte kopplingens funktion.</div>
      </div>`;
    const root = container.querySelector('.schematic-editor');
    const svg = root.querySelector('#schematic-svg');
    context = { drawing, svg, message: root.querySelector('.schematic-message'), zoom: root.querySelector('#schematic-zoom') };
    eraser = false;
    root.dataset.printOrientation = drawing.print.orientation;
    const select = root.querySelector('#schematic-select');
    data.drawings.forEach(entry => select.add(new Option(entry.name, entry.id)));
    select.value = drawing.id;
    select.onchange = () => { data.activeId = select.value; renderView(); };
    root.querySelector('#schematic-add').onclick = () => {
      const entry = newDrawing(data.drawings.length + 1);
      data.drawings.push(entry);
      data.activeId = entry.id;
      renderView();
    };
    const name = root.querySelector('#schematic-name');
    name.value = drawing.name;
    name.onchange = () => {
      drawing.name = name.value.trim() || drawing.name;
      name.value = drawing.name;
      select.selectedOptions[0].textContent = drawing.name;
      document.getElementById('tbDocType').textContent = `Kopplingsschema – ${drawing.name}`;
    };
    root.querySelector('#schematic-delete').onclick = () => {
      if (!window.confirm(`Ta bort "${drawing.name}" och alla dess komponenter och ledare?`)) return;
      data.drawings = data.drawings.filter(entry => entry.id !== drawing.id);
      if (!data.drawings.length) data.drawings.push(newDrawing(1));
      data.activeId = data.drawings[0].id;
      renderView();
    };
    const colorSelect = root.querySelector('#schematic-color');
    ['L1', 'N', 'PE', 'T', 'T2'].forEach(key => colorSelect.add(new Option(colors[key].label, key)));
    colorSelect.value = color;
    colorSelect.onchange = () => { color = colorSelect.value; };
    const eraseButton = root.querySelector('#schematic-eraser');
    const frameButton = root.querySelector('#schematic-move-frame');
    const updateModes = () => {
      eraseButton.setAttribute('aria-pressed', String(eraser));
      eraseButton.textContent = `Radera (suddgummi): ${eraser ? 'på' : 'av'}`;
      frameButton.setAttribute('aria-pressed', String(movingFrame));
      svg.classList.toggle('eraser-mode', eraser);
    };
    eraseButton.onclick = () => {
      route = null;
      eraser = !eraser;
      movingFrame = false;
      updateModes();
      context.message.textContent = eraser ? 'Klicka på en ledare eller komponent för att ta bort den.' : '';
      draw();
    };
    frameButton.onclick = () => {
      route = null;
      movingFrame = !movingFrame;
      eraser = false;
      updateModes();
      context.message.textContent = movingFrame ? 'Dra inuti utskriftsramen för att flytta den. Stäng sedan av verktyget för att rita.' : '';
      draw();
    };
    const orientation = root.querySelector('#schematic-orientation');
    orientation.value = drawing.print.orientation;
    orientation.onchange = () => {
      route = null;
      drawing.print.orientation = orientation.value;
      const frame = printFrame(drawing);
      drawing.print.x = Math.min(drawing.print.x, bounds.maxX - frame.width);
      drawing.print.y = Math.min(drawing.print.y, bounds.maxY - frame.height);
      root.dataset.printOrientation = orientation.value;
      focusFrame();
      draw();
    };
    root.querySelector('#schematic-in').onclick = () => zoom(1.25);
    root.querySelector('#schematic-out').onclick = () => zoom(0.8);
    root.querySelector('#schematic-reset').onclick = focusFrame;
    root.querySelector('#schematic-fullscreen').onclick = async () => {
      try {
        if (document.fullscreenElement === root) await document.exitFullscreen();
        else await root.requestFullscreen();
      } catch (error) {
        context.message.textContent = `Kunde inte öppna helskärm: ${error.message}`;
      }
    };
    const palette = root.querySelector('.schematic-palette');
    Object.entries(templates).forEach(([type, tpl]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'tool-btn';
      button.textContent = tpl.title;
      button.onclick = () => {
        const offset = (drawing.items.length % 8) * 25;
        const current = view(drawing);
        const x = Math.max(bounds.minX, Math.min(bounds.maxX - tpl.w, current.x + width / current.zoom / 2 - tpl.w / 2 + offset));
        const y = Math.max(bounds.minY, Math.min(bounds.maxY - tpl.h, current.y + height / current.zoom / 2 - tpl.h / 2 + offset));
        drawing.items.push({ uid: `c-${Date.now()}-${Math.random().toString(36).slice(2)}`, type, x, y, state: type === 'sw6' ? 1 : 0 });
        draw();
      };
      palette.appendChild(button);
    });

    svg.addEventListener('dblclick', event => {
      if (eraser || route || movingFrame) return;
      const target = document.elementFromPoint(event.clientX, event.clientY);
      if (!target || target.classList.contains('schematic-terminal')) return;
      const group = target.closest('.schematic-component');
      const item = group && drawing.items.find(candidate => candidate.uid === group.dataset.uid);
      if (!item || !templates[item.type].interactive) return;
      const index = point(event).x - item.x < templates[item.type].w / 2 ? 0 : 1;
      toggleSwitch(item, index);
      draw();
    });
    svg.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      if (route && route.routing) {
        event.preventDefault();
        event.stopPropagation();
        if (event.target.classList.contains('schematic-terminal')) {
          if (finish(event.target)) route = null;
        } else {
          const position = point(event);
          if (inside(position)) addPoint(position);
        }
        draw(route ? point(event) : null);
      } else if (!route && !eraser && !movingFrame && event.target === svg) {
        pan = { start: point(event) };
        svg.setPointerCapture(event.pointerId);
      }
    });
    svg.addEventListener('pointermove', event => {
      if (route && (route.routing || route.pointerId === event.pointerId)) {
        draw(point(event));
      } else if (frameDrag) {
        const position = point(event);
        const frame = printFrame(drawing);
        drawing.print.x = Math.max(bounds.minX, Math.min(bounds.maxX - frame.width, position.x - frameDrag.dx));
        drawing.print.y = Math.max(bounds.minY, Math.min(bounds.maxY - frame.height, position.y - frameDrag.dy));
        draw();
      } else if (drag) {
        const position = point(event);
        const tpl = templates[drag.item.type];
        drag.item.x = Math.max(bounds.minX, Math.min(bounds.maxX - tpl.w, position.x - drag.dx));
        drag.item.y = Math.max(bounds.minY, Math.min(bounds.maxY - tpl.h, position.y - drag.dy));
        draw();
      } else if (pan) {
        const position = point(event);
        const current = view(drawing);
        current.x -= position.x - pan.start.x;
        current.y -= position.y - pan.start.y;
        updateView();
      }
    });
    svg.addEventListener('pointerup', event => {
      if (route && !route.routing && route.pointerId === event.pointerId) {
        const target = document.elementFromPoint(event.clientX, event.clientY);
        if (target && target.classList.contains('schematic-terminal')) {
          if (finish(target)) route = null;
          else { route.routing = true; route.pointerId = null; }
        } else {
          const position = point(event);
          if (inside(position)) { addPoint(position); route.routing = true; route.pointerId = null; }
          else route = null;
        }
        draw(route ? point(event) : null);
      }
      drag = null;
      pan = null;
      frameDrag = null;
    });
    svg.addEventListener('pointercancel', () => { route = null; drag = null; pan = null; frameDrag = null; draw(); });
    svg.addEventListener('lostpointercapture', () => {
      if ((route && !route.routing) || drag || pan || frameDrag) { route = null; drag = null; pan = null; frameDrag = null; draw(); }
    });
    svg.addEventListener('wheel', event => { event.preventDefault(); zoom(event.deltaY < 0 ? 1.1 : 0.9); }, { passive: false });
    updateView();
    draw();
  }

  document.addEventListener('pointerdown', event => {
    if (!context || !route || !route.routing || context.svg.contains(event.target)) return;
    route = null;
    draw();
  });
  window.addEventListener('keydown', event => {
    if (!context || event.key !== 'Escape') return;
    if (route) { route = null; context.message.textContent = ''; draw(); }
    else if (movingFrame) document.getElementById('schematic-move-frame').click();
  });
  window.addEventListener('beforeprint', () => {
    if (!context) return;
    const frame = printFrame(context.drawing);
    context.svg.setAttribute('viewBox', `${frame.x} ${frame.y} ${frame.width} ${frame.height}`);
  });
  window.addEventListener('afterprint', () => { if (context) updateView(); });
  function printPageStyle() {
    return `@page { size: A4 ${context.drawing.print.orientation}; margin: 8mm; }`;
  }
  return { normalize, active, render, cancel, printPageStyle };
})();
