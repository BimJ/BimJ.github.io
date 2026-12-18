"use strict";

const STORAGE_KEY = "kontorsladan-korjournalen-trips-v1";
const RATES = {
  2026: { private: 25, benefit: 12, electric: 9.5 },
  2027: { private: 25, benefit: 12, electric: 9.5 }
};
const VEHICLES = {
  private: "Egen bil",
  benefit: "Förmånsbil – inte helt eldriven",
  electric: "Förmånsbil – helt eldriven"
};
const form = document.querySelector("#trip-form");
const fields = form.elements;
const status = document.querySelector("#status");
const yearFilter = document.querySelector("#year-filter");
const tripList = document.querySelector("#trip-list");
const exportButton = document.querySelector("#export-button");
const printButton = document.querySelector("#print-button");
const backupButton = document.querySelector("#backup-button");
const restoreFile = document.querySelector("#restore-file");
const moneyFormat = new Intl.NumberFormat("sv-SE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const distanceFormat = new Intl.NumberFormat("sv-SE", { maximumFractionDigits: 3 });
const monthFormat = new Intl.DateTimeFormat("sv-SE", { month: "long", year: "numeric", timeZone: "UTC" });
let trips = [];
let storageAvailable = true;

function showStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle("error", isError);
  status.hidden = false;
}

function parseNumber(value) {
  const normalized = value.trim().replace(/\s/g, "").replace(",", ".");
  if (!/^\d+(?:\.\d{1,3})?$/.test(normalized)) return null;
  const number = Number(normalized);
  return Number.isFinite(number) && number <= 1000000 ? number : null;
}

function getRate(date, vehicle) {
  const year = Number(date.slice(0, 4));
  return RATES[year] && RATES[year][vehicle];
}

function getEstimate() {
  const distance = parseNumber(fields.distance.value);
  const rate = getRate(fields.date.value, fields.vehicle.value);
  if (distance === null || distance <= 0 || !rate) return null;
  const thousandths = Math.round(distance * 1000) * (fields.roundTrip.checked ? 2 : 1);
  return { distance: thousandths / 1000, rate, amount: Math.round(thousandths * Math.round(rate * 100) / 1000) / 100 };
}

function updateEstimate() {
  const amount = document.querySelector("#estimate-amount");
  const detail = document.querySelector("#estimate-detail");
  const estimate = getEstimate();
  amount.textContent = `${moneyFormat.format(estimate ? estimate.amount : 0)} kr`;
  if (fields.date.value && !getRate(fields.date.value, fields.vehicle.value)) {
    detail.textContent = "Schablonsatser finns för närvarande endast för 2026 och 2027. Välj ett datum inom dessa år.";
  } else if (estimate) {
    detail.textContent = `${distanceFormat.format(estimate.distance)} mil × ${moneyFormat.format(estimate.rate)} kr/mil${fields.roundTrip.checked ? " (tur och retur)" : ""}`;
  } else {
    detail.textContent = "Ange datum och en giltig sträcka större än noll.";
  }
}

function validTrips(value) {
  return Array.isArray(value) && value.every(trip =>
    trip && typeof trip.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(trip.date) &&
    typeof trip.vehicle === "string" && Object.hasOwn(VEHICLES, trip.vehicle) &&
    ["start", "destination", "purpose", "contact", "registration"].every(key => typeof trip[key] === "string") &&
    typeof trip.roundTrip === "boolean" &&
    ["distance", "rate", "amount"].every(key => typeof trip[key] === "number" && Number.isFinite(trip[key]) && trip[key] >= 0) &&
    ["odometerStart", "odometerEnd"].every(key => trip[key] === null || (typeof trip[key] === "number" && Number.isFinite(trip[key]) && trip[key] >= 0))
  );
}

function saveTrips(updated, allowReplaceUnreadable = false) {
  if (!storageAvailable && !allowReplaceUnreadable) {
    showStatus("Resorna kunde inte läsas från webbläsarens lagring. Inga ändringar har sparats; kontrollera lagringen innan du fortsätter.", true);
    return false;
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    trips = updated;
    storageAvailable = true;
    return true;
  } catch (error) {
    showStatus("Kunde inte spara i webbläsaren. Kontrollera lagringsutrymme och webbläsarinställningar; ändringen har inte sparats.", true);
    return false;
  }
}

function visibleTrips() {
  return trips.filter(trip => yearFilter.value === "all" || trip.date.slice(0, 4) === yearFilter.value)
    .slice().sort((a, b) => b.date.localeCompare(a.date));
}

function appendText(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  parent.appendChild(element);
  return element;
}

function detailsFor(trip) {
  const details = [];
  if (trip.contact) details.push(`Besökt: ${trip.contact}`);
  if (trip.registration) details.push(`Reg.nr: ${trip.registration}`);
  if (trip.odometerStart !== null) details.push(`Mätarställning: ${distanceFormat.format(trip.odometerStart)}–${distanceFormat.format(trip.odometerEnd)} km`);
  return details;
}

function render() {
  const selectedYear = yearFilter.value;
  const years = [...new Set(trips.map(trip => trip.date.slice(0, 4)))].sort().reverse();
  yearFilter.replaceChildren(new Option("Alla år", "all"));
  years.forEach(year => yearFilter.add(new Option(year, year)));
  yearFilter.value = years.includes(selectedYear) ? selectedYear : "all";
  const visible = visibleTrips();
  const distance = visible.reduce((sum, trip) => sum + trip.distance, 0);
  const amount = visible.reduce((sum, trip) => sum + Math.round(trip.amount * 100), 0) / 100;
  document.querySelector("#trip-count").textContent = String(visible.length);
  document.querySelector("#total-distance").textContent = `${distanceFormat.format(distance)} mil`;
  document.querySelector("#total-amount").textContent = `${moneyFormat.format(amount)} kr`;
  exportButton.disabled = visible.length === 0;
  printButton.disabled = visible.length === 0;
  backupButton.disabled = !storageAvailable;
  document.querySelector("#empty-state").hidden = visible.length > 0;
  tripList.replaceChildren();

  const months = new Map();
  visible.forEach(trip => {
    const key = trip.date.slice(0, 7);
    if (!months.has(key)) months.set(key, []);
    months.get(key).push(trip);
  });

  months.forEach((monthTrips, key) => {
    const month = document.createElement("section");
    month.className = "trip-month";
    const date = new Date(`${key}-01T00:00:00Z`);
    const heading = appendText(month, "div", "", "month-heading");
    appendText(heading, "h3", Number.isNaN(date.getTime()) ? key : monthFormat.format(date), "month-title");
    const monthDistance = monthTrips.reduce((sum, trip) => sum + trip.distance, 0);
    const monthAmount = monthTrips.reduce((sum, trip) => sum + Math.round(trip.amount * 100), 0) / 100;
    appendText(heading, "p", `${monthTrips.length} ${monthTrips.length === 1 ? "resa" : "resor"} · ${distanceFormat.format(monthDistance)} mil · ${moneyFormat.format(monthAmount)} kr`, "month-summary");
    const cards = appendText(month, "div", "", "month-trips");

    monthTrips.forEach(trip => {
      const card = document.createElement("article");
      card.className = "trip";
      const top = appendText(card, "div", "", "trip-top");
      appendText(top, "strong", `${trip.start} → ${trip.destination}${trip.roundTrip ? " → tillbaka" : ""}`);
      appendText(top, "span", trip.date, "trip-date");
      appendText(card, "p", trip.purpose, "trip-detail");
      appendText(card, "p", `${VEHICLES[trip.vehicle]} · ${distanceFormat.format(trip.distance)} mil · ${moneyFormat.format(trip.rate)} kr/mil`, "trip-detail");
      const details = detailsFor(trip);
      if (details.length) appendText(card, "p", details.join(" · "), "trip-detail");
      const bottom = appendText(card, "div", "", "trip-bottom");
      appendText(bottom, "span", `${moneyFormat.format(trip.amount)} kr`, "trip-amount");
      const remove = appendText(bottom, "button", "Ta bort", "delete-button");
      remove.type = "button";
      remove.setAttribute("aria-label", `Ta bort resan ${trip.date} till ${trip.destination}`);
      remove.addEventListener("click", () => {
        if (!window.confirm(`Vill du ta bort resan till ${trip.destination} den ${trip.date}?`)) return;
        if (saveTrips(trips.filter(item => item !== trip))) {
          render();
          showStatus("Resan har tagits bort.");
        }
      });
      cards.appendChild(card);
    });
    tripList.appendChild(month);
  });
  renderPrint(visible, distance, amount);
}

function renderPrint(visible, distance, amount) {
  document.querySelector("#print-period").textContent = yearFilter.value === "all" ? "Period: alla sparade år" : `År: ${yearFilter.value}`;
  document.querySelector("#print-summary").textContent = `${visible.length} resor · ${distanceFormat.format(distance)} mil · ${moneyFormat.format(amount)} kr`;
  const rows = document.querySelector("#print-rows");
  rows.replaceChildren();
  visible.forEach(trip => {
    const row = document.createElement("tr");
    const first = appendText(row, "td", trip.date);
    appendText(first, "span", VEHICLES[trip.vehicle]);
    const journey = appendText(row, "td", `${trip.start} → ${trip.destination}${trip.roundTrip ? " → tillbaka" : ""}`);
    appendText(journey, "span", [trip.purpose, ...detailsFor(trip)].join("\n"));
    appendText(row, "td", distanceFormat.format(trip.distance));
    appendText(row, "td", moneyFormat.format(trip.rate));
    appendText(row, "td", `${moneyFormat.format(trip.amount)} kr`);
    rows.appendChild(row);
  });
}

function csvCell(value) {
  let text = String(value);
  // Spreadsheet programs may execute formula-like text even when the CSV cell is quoted.
  if (/^[\s\u0000-\u001f]*[=+\-@]/.test(text)) text = `'${text}`;
  return `"${text.replace(/"/g, '""')}"`;
}

function csvNumber(value) {
  return String(value).replace(".", ",");
}

function exportCsv() {
  const header = ["Datum", "Startadress", "Destination", "Tur och retur", "Ärende / syfte", "Besökt kund / kontakt", "Fordon", "Registreringsnummer", "Mätarställning start (km)", "Mätarställning slut (km)", "Total sträcka (mil)", "Sats (kr/mil)", "Schablonbelopp (kr)"];
  const rows = visibleTrips().map(trip => [
    trip.date, trip.start, trip.destination, trip.roundTrip ? "Ja" : "Nej", trip.purpose,
    trip.contact, VEHICLES[trip.vehicle], trip.registration,
    trip.odometerStart === null ? "" : csvNumber(trip.odometerStart),
    trip.odometerEnd === null ? "" : csvNumber(trip.odometerEnd),
    csvNumber(trip.distance), csvNumber(trip.rate), csvNumber(trip.amount)
  ]);
  const csv = "\ufeff" + [header, ...rows].map(row => row.map(csvCell).join(";")).join("\r\n") + "\r\n";
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `korjournal-${yearFilter.value === "all" ? "alla-ar" : yearFilter.value}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function exportBackup() {
  const backup = { format: "korjournalen", version: 1, exportedAt: new Date().toISOString(), trips };
  const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "korjournalen-sakerhetskopia.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showStatus("Säkerhetskopian med alla sparade resor har laddats ner. Förvara filen säkert.");
}

async function restoreBackup() {
  const file = restoreFile.files[0];
  restoreFile.value = "";
  if (!file) return;
  let backup;
  try {
    backup = JSON.parse(await file.text());
  } catch (error) {
    showStatus("Kunde inte läsa JSON-filen. Inga resor har ändrats.", true);
    return;
  }
  if (!backup || typeof backup !== "object" || backup.format !== "korjournalen" ||
      backup.version !== 1 || !validTrips(backup.trips)) {
    showStatus("Filen är inte en giltig säkerhetskopia från Körjournalen. Inga resor har ändrats.", true);
    return;
  }
  const count = backup.trips.length;
  if (!window.confirm(`Läs in säkerhetskopian med ${count} ${count === 1 ? "resa" : "resor"}? Alla befintliga sparade resor, även från andra år, ersätts. Detta kan inte ångras.`)) return;
  if (saveTrips(backup.trips, true)) {
    yearFilter.value = "all";
    render();
    showStatus(`${count} ${count === 1 ? "resa har" : "resor har"} återställts från säkerhetskopian.`);
  }
}

form.addEventListener("input", updateEstimate);
form.addEventListener("change", updateEstimate);
form.addEventListener("submit", event => {
  event.preventDefault();
  const estimate = getEstimate();
  const start = fields.start.value.trim();
  const destination = fields.destination.value.trim();
  const purpose = fields.purpose.value.trim();
  const odometerStart = fields.odometerStart.value.trim() ? parseNumber(fields.odometerStart.value) : null;
  const odometerEnd = fields.odometerEnd.value.trim() ? parseNumber(fields.odometerEnd.value) : null;
  if (!start || !destination || !purpose) {
    showStatus("Fyll i startadress, destination och ärende med giltig text.", true);
    return;
  }
  if (!estimate) {
    showStatus("Ange en giltig sträcka större än noll och ett datum med tillgänglig schablonsats (2026 eller 2027).", true);
    return;
  }
  if ((fields.odometerStart.value.trim() || fields.odometerEnd.value.trim()) &&
      (odometerStart === null || odometerEnd === null || odometerEnd < odometerStart)) {
    showStatus("Ange båda mätarställningarna som giltiga tal. Slutställningen får inte vara lägre än startställningen.", true);
    return;
  }
  const trip = {
    date: fields.date.value, vehicle: fields.vehicle.value, start, destination, purpose,
    contact: fields.contact.value.trim(), registration: fields.registration.value.trim(),
    odometerStart, odometerEnd, roundTrip: fields.roundTrip.checked,
    distance: estimate.distance, rate: estimate.rate, amount: estimate.amount
  };
  if (saveTrips([...trips, trip])) {
    const date = fields.date.value;
    const vehicle = fields.vehicle.value;
    form.reset();
    fields.date.value = date;
    fields.vehicle.value = vehicle;
    yearFilter.value = "all";
    render();
    updateEstimate();
    showStatus("Resan har sparats lokalt i webbläsaren.");
  }
});
yearFilter.addEventListener("change", render);
exportButton.addEventListener("click", exportCsv);
printButton.addEventListener("click", () => window.print());
backupButton.addEventListener("click", exportBackup);
document.querySelector("#restore-button").addEventListener("click", () => restoreFile.click());
restoreFile.addEventListener("change", restoreBackup);

try {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    const parsed = JSON.parse(saved);
    if (!validTrips(parsed)) throw new Error("Ogiltigt lagringsformat");
    trips = parsed;
  }
} catch (error) {
  storageAvailable = false;
  showStatus("Kunde inte läsa sparade resor. Ingen befintlig data kommer att skrivas över; kontrollera webbläsarens lagring.", true);
}

const today = new Date();
fields.date.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
updateEstimate();
render();
