'use strict';

const isQuote = document.documentElement.dataset.document === 'quote';
const keys = {
  seller: 'fakturaportalen.seller.v1',
  history: isQuote ? 'offertportalen.history.v1' : 'fakturaportalen.history.v1',
  theme: 'fakturaportalen.theme.v1'
};
const blockedStorage = new Set();
const sellerFields = ['sellerName', 'sellerAddress', 'sellerPostal', 'sellerCity', 'sellerOrg', 'sellerVat', 'sellerGiro', 'sellerIban', 'sellerBic', 'sellerEmail', 'sellerPhone', 'sellerWeb', 'fTax', 'accent'];
const legacyInvoiceFields = ['number', 'reference', 'date', 'terms', 'customDays', 'ourReference', 'yourReference', 'interest', 'message', 'customerName', 'customerAddress', 'customerPostal', 'customerCity', 'customerId'];
const serviceDefaults = { servicePeriod: '', customerVat: '', reduction: 'none', personalNumber: '', propertyType: 'property', propertyDesignation: '', apartmentNumber: '', associationOrg: '', reverseVat: false, quoteNumber: '' };
const quoteDefaults = { validUntil: '', acceptedDate: '', quoteTerms: '', approved: false };
const baseInvoiceFields = [...legacyInvoiceFields, ...Object.keys(serviceDefaults)];
const invoiceFields = isQuote ? [...baseInvoiceFields, ...Object.keys(quoteDefaults)] : baseInvoiceFields;
const lineDefaults = { description: '', details: '', kind: 'other', quantity: '1', unit: 'st', price: '0', vat: '25' };
const reductionRates = { none: 0, rot: 30, rut: 50 };
const checkboxFields = new Set(['fTax', 'reverseVat', 'approved']);
const form = document.getElementById('invoice-form');
const lineEditor = document.getElementById('line-editor');
const status = document.getElementById('status');
const moneyFormatter = new Intl.NumberFormat('sv-SE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const quantityFormatter = new Intl.NumberFormat('sv-SE', { maximumFractionDigits: 4 });
let logo = '';
let logoRequest = 0;
let history = [];

function showStatus(message, isError = false) {
  status.textContent = message;
  status.classList.toggle('error', isError);
  status.hidden = false;
}

function readStorage(key, fallback, isValid) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const value = JSON.parse(raw);
    if (!isValid(value)) throw new Error('Ogiltigt innehåll');
    return value;
  } catch (error) {
    blockedStorage.add(key);
    showStatus(`Kunde inte läsa sparade uppgifter (${key}). Kontrollera webbläsarens lagring innan du fortsätter.`, true);
    return fallback;
  }
}

function writeStorage(key, value) {
  if (blockedStorage.has(key)) {
    showStatus('Uppgifterna kunde inte sparas eftersom tidigare lagrad data inte kunde läsas.', true);
    return false;
  }
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showStatus('Kunde inte spara lokalt. Kontrollera webbläsarens lagringsutrymme och inställningar.', true);
    return false;
  }
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function field(name) { return form.elements.namedItem(name); }
function fieldValues(names) {
  return Object.fromEntries(names.map(name => [name, field(name).type === 'checkbox' ? field(name).checked : field(name).value]));
}
function setFields(values, names) {
  names.forEach(name => {
    if (field(name).type === 'checkbox') field(name).checked = values[name];
    else field(name).value = values[name];
  });
}
function isRecord(value) { return value !== null && typeof value === 'object' && !Array.isArray(value); }
function validFields(value, names) {
  return isRecord(value) && names.every(name => checkboxFields.has(name) ? typeof value[name] === 'boolean' : typeof value[name] === 'string');
}
function validSeller(value) {
  return validFields(value, sellerFields) && /^#[0-9a-f]{6}$/i.test(value.accent) &&
    typeof value.logo === 'string' && (!value.logo || /^data:image\/(png|jpeg|webp|gif);base64,/i.test(value.logo));
}
function validInvoice(value, quote = isQuote) {
  if (!validFields(value, legacyInvoiceFields)) return false;
  const invoice = { ...serviceDefaults, ...value };
  const requiredFields = quote ? [...baseInvoiceFields, ...Object.keys(quoteDefaults)] : baseInvoiceFields;
  return validFields(invoice, requiredFields) && ['10', '14', '20', '30', 'custom'].includes(invoice.terms) &&
    ['none', 'rot', 'rut'].includes(invoice.reduction) && ['property', 'apartment'].includes(invoice.propertyType) &&
    !(invoice.reverseVat && invoice.reduction !== 'none') &&
    Array.isArray(value.lines) && value.lines.every(line => isRecord(line) &&
      ['description', 'quantity', 'unit', 'price', 'vat'].every(name => typeof line[name] === 'string') &&
      ['25', '12', '6', '0'].includes(line.vat) &&
      (line.details === undefined || typeof line.details === 'string') &&
      (line.kind === undefined || ['labor', 'other'].includes(line.kind)));
}
function validHistory(value) {
  return Array.isArray(value) && value.every(item => isRecord(item) && typeof item.id === 'string' &&
    typeof item.savedAt === 'string' && validSeller(item.seller) && validInvoice(item.invoice));
}
function sellerData() { return { ...fieldValues(sellerFields), logo }; }
function invoiceData() {
  const values = fieldValues(invoiceFields);
  if (!values.reverseVat) values.customerVat = '';
  if (values.reduction === 'none') values.personalNumber = '';
  if (values.reduction !== 'rot' || values.propertyType !== 'property') values.propertyDesignation = '';
  if (values.reduction !== 'rot' || values.propertyType !== 'apartment') {
    values.apartmentNumber = '';
    values.associationOrg = '';
  }
  return { ...values, lines: [...lineEditor.querySelectorAll('.line-card')].map(card => {
    const line = Object.fromEntries(Object.keys(lineDefaults).map(name => [name, card.querySelector(`[data-field="${name}"]`).value]));
    const vat = card.querySelector('[data-field="vat"]');
    if (vat.dataset.normalVat !== undefined) line.vat = vat.dataset.normalVat;
    return line;
  }) };
}
function today() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}
function dueDate(date, terms, customDays) {
  const days = terms === 'custom' ? customDays : terms;
  if (!/^\d{1,4}$/.test(days) || Number(days) > 3650 || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return '';
  const parsed = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return '';
  parsed.setUTCDate(parsed.getUTCDate() + Number(days));
  const result = parsed.toISOString();
  return /^\d{4}-\d{2}-\d{2}T/.test(result) ? result.slice(0, 10) : '';
}
function nextNumber(value) {
  const match = /^(.*?)(\d+)$/.exec(value.trim());
  if (!match) return null;
  return match[1] + String(BigInt(match[2]) + 1n).padStart(match[2].length, '0');
}

// Beräkningar görs i heltalsören för att undvika flyttalsavrundning.
function scaledDecimal(value, decimals) {
  const normalized = value.trim().replace(',', '.');
  if (!new RegExp(`^\\d{1,12}(?:\\.\\d{1,${decimals}})?$`).test(normalized)) return null;
  const [whole, fraction = ''] = normalized.split('.');
  return BigInt(whole) * 10n ** BigInt(decimals) + BigInt(fraction.padEnd(decimals, '0'));
}
function calculate(lines, reduction = 'none', reverseVat = false) {
  const vatTotals = new Map();
  const laborTotals = new Map();
  let subtotal = 0n;
  const results = lines.map(line => {
    const quantity = scaledDecimal(line.quantity, 4);
    const price = scaledDecimal(line.price, 2);
    if (quantity === null || price === null || !line.description.trim()) return null;
    const amount = (quantity * price + 5000n) / 10000n;
    if (amount > 9000000000000n) return null;
    subtotal += amount;
    const rate = reverseVat ? 0 : Number(line.vat);
    vatTotals.set(rate, (vatTotals.get(rate) || 0n) + amount);
    if (line.kind === 'labor') laborTotals.set(rate, (laborTotals.get(rate) || 0n) + amount);
    return { amount, quantity };
  });
  if (!lines.length || results.some(result => result === null) || subtotal > 9000000000000n) return null;
  const vat = (reverseVat ? [] : [...vatTotals]).sort((a, b) => b[0] - a[0]).map(([rate, base]) => ({
    rate, base, amount: (base * BigInt(rate) + 50n) / 100n
  }));
  const laborGross = [...laborTotals].reduce((sum, [rate, base]) => sum + base + (base * BigInt(rate) + 50n) / 100n, 0n);
  const reductionAmount = (laborGross * BigInt(reductionRates[reduction]) + 50n) / 100n;
  const beforeRounding = subtotal + vat.reduce((sum, item) => sum + item.amount, 0n) - reductionAmount;
  const total = ((beforeRounding + 50n) / 100n) * 100n;
  return { results, subtotal, vat, laborGross, reductionAmount, rounding: total - beforeRounding, total };
}
function money(ore) { return `${moneyFormatter.format(Number(ore) / 100)} kr`; }
function invalidateApproval() {
  if (!isQuote || !field('approved').checked) return;
  field('approved').checked = false;
  field('acceptedDate').value = '';
  showStatus('Offerten har ändrats. Markera den som godkänd på nytt när kunden har accepterat ändringarna.');
}
function lineLabel(text, control) {
  const label = element('label', '', text);
  label.append(control);
  return label;
}
function addLine(values = {}) {
  values = { ...lineDefaults, ...values };
  const card = element('div', 'line-card');
  const top = element('div', 'line-top');
  const title = element('strong', 'line-title');
  const remove = element('button', 'remove-line', 'Ta bort');
  remove.type = 'button';
  remove.addEventListener('click', () => { invalidateApproval(); card.remove(); updateLineTitles(); render(); });
  top.append(title, remove);
  const fields = element('div', 'line-fields');
  const makeInput = (name, value, mode) => {
    const input = element('input');
    input.dataset.field = name;
    input.value = value;
    if (mode) input.inputMode = mode;
    return input;
  };
  const titleField = lineLabel('Titel / artikel *', makeInput('description', values.description));
  titleField.classList.add('wide');
  const details = element('textarea');
  details.dataset.field = 'details';
  details.rows = 3;
  details.value = values.details;
  details.placeholder = 'Till exempel arbetsmoment, tidsperiod eller materialdetaljer';
  const detailsField = lineLabel('Omfattning och beskrivning', details);
  detailsField.classList.add('wide');
  const kind = element('select');
  kind.dataset.field = 'kind';
  [['other', 'Material / övrigt'], ['labor', 'Arbetskostnad']].forEach(([value, label]) => {
    const option = element('option', '', label);
    option.value = value;
    kind.append(option);
  });
  kind.value = values.kind;
  const vat = element('select');
  vat.dataset.field = 'vat';
  ['25', '12', '6', '0'].forEach(rate => {
    const option = element('option', '', `${rate} %`);
    option.value = rate;
    vat.append(option);
  });
  vat.value = values.vat;
  fields.append(titleField, detailsField, lineLabel('Typ av kostnad', kind), lineLabel('Antal *', makeInput('quantity', values.quantity, 'decimal')),
    lineLabel('Enhet', makeInput('unit', values.unit)), lineLabel('Á-pris exkl. moms *', makeInput('price', values.price, 'decimal')),
    lineLabel('Momssats', vat));
  card.append(top, fields, element('p', 'line-result'));
  lineEditor.append(card);
  updateLineTitles();
}
function updateLineTitles() {
  [...lineEditor.children].forEach((card, index) => {
    card.querySelector('.line-title').textContent = `Rad ${index + 1}`;
    card.querySelector('.remove-line').setAttribute('aria-label', `Ta bort rad ${index + 1}`);
  });
}
function appendDetail(list, label, value, className = '') {
  if (!value) return;
  const row = element('div', className);
  row.append(element('dt', '', label), element('dd', '', value));
  list.append(row);
}
function addTextLines(container, lines) {
  container.replaceChildren();
  lines.filter(Boolean).forEach(line => container.append(element('div', '', line)));
}
function cityLine(postal, city) { return [postal.trim(), city.trim()].filter(Boolean).join(' '); }

function syncReverseVat(enabled) {
  lineEditor.querySelectorAll('[data-field="vat"]').forEach(select => {
    if (enabled) {
      if (select.dataset.normalVat === undefined) select.dataset.normalVat = select.value;
      select.value = '0';
    } else if (select.dataset.normalVat !== undefined) {
      select.value = select.dataset.normalVat;
      delete select.dataset.normalVat;
    }
    select.disabled = enabled;
  });
}

function render() {
  const seller = sellerData();
  syncReverseVat(field('reverseVat').checked);
  const invoice = invoiceData();
  const due = dueDate(invoice.date, invoice.terms, invoice.customDays);
  field('dueDate').value = due;
  document.getElementById('custom-days-field').hidden = invoice.terms !== 'custom';
  if (isQuote) document.getElementById('accepted-date-field').hidden = !invoice.approved;
  const hasReduction = invoice.reduction !== 'none';
  const isRot = invoice.reduction === 'rot';
  document.getElementById('personal-number-field').hidden = !hasReduction;
  document.getElementById('property-type-field').hidden = !isRot;
  document.getElementById('property-field').hidden = !isRot || invoice.propertyType !== 'property';
  document.getElementById('apartment-field').hidden = !isRot || invoice.propertyType !== 'apartment';
  document.getElementById('association-field').hidden = !isRot || invoice.propertyType !== 'apartment';
  document.getElementById('customer-vat-field').hidden = !invoice.reverseVat;
  const calculated = calculate(invoice.lines, invoice.reduction, invoice.reverseVat);
  const paper = document.getElementById('invoice-paper');
  paper.style.setProperty('--invoice-accent', seller.accent);
  const logoImage = document.getElementById('preview-logo');
  logoImage.hidden = !seller.logo;
  if (seller.logo) logoImage.src = seller.logo;
  else logoImage.removeAttribute('src');
  document.getElementById('preview-seller-name').textContent = seller.sellerName || 'Ditt företag';
  addTextLines(document.getElementById('preview-seller-address'), [seller.sellerAddress, cityLine(seller.sellerPostal, seller.sellerCity)]);
  document.getElementById('preview-number').textContent = invoice.number || '—';
  document.getElementById('preview-customer').textContent = invoice.customerName || 'Kundnamn';
  addTextLines(document.getElementById('preview-customer-address'), [invoice.customerAddress, cityLine(invoice.customerPostal, invoice.customerCity)]);
  document.getElementById('preview-customer-id').textContent = invoice.customerId ? `Org.nr / kundnr: ${invoice.customerId}` : '';
  addTextLines(document.getElementById('preview-service-details'), [
    hasReduction && invoice.personalNumber && `Personnummer: ${invoice.personalNumber}`,
    isRot && invoice.propertyType === 'property' && invoice.propertyDesignation && `Fastighetsbeteckning: ${invoice.propertyDesignation}`,
    isRot && invoice.propertyType === 'apartment' && invoice.apartmentNumber && `Bostadsrättsnummer: ${invoice.apartmentNumber}`,
    isRot && invoice.propertyType === 'apartment' && invoice.associationOrg && `Föreningens org.nr: ${invoice.associationOrg}`,
    invoice.reverseVat && invoice.customerVat && `Kundens VAT-nr: ${invoice.customerVat}`
  ]);
  const meta = document.getElementById('preview-meta');
  meta.replaceChildren();
  appendDetail(meta, isQuote ? 'Offertdatum' : 'Fakturadatum', invoice.date || '—');
  if (isQuote) {
    appendDetail(meta, 'Acceptera senast', invoice.validUntil || '—');
    if (invoice.approved) appendDetail(meta, 'Godkänd', invoice.acceptedDate || '—');
  } else {
    appendDetail(meta, 'Förfallodatum', due || '—');
    appendDetail(meta, 'Offertreferens', invoice.quoteNumber);
  }
  appendDetail(meta, 'Betalningsvillkor', `${invoice.terms === 'custom' ? invoice.customDays : invoice.terms} dagar netto`);
  if (!isQuote) appendDetail(meta, 'OCR / betalningsreferens', invoice.reference);
  appendDetail(meta, 'Vår referens', invoice.ourReference);
  appendDetail(meta, 'Er referens', invoice.yourReference);
  appendDetail(meta, isQuote ? 'Planerad period / leverans' : 'Utförd period / leveransdatum', invoice.servicePeriod);
  if (!isQuote) appendDetail(meta, 'Dröjsmålsränta', invoice.interest);
  const body = document.getElementById('preview-lines');
  body.replaceChildren();
  invoice.lines.forEach((line, index) => {
    const quantity = scaledDecimal(line.quantity, 4);
    const price = scaledDecimal(line.price, 2);
    const amount = quantity !== null && price !== null && line.description.trim() ? (quantity * price + 5000n) / 10000n : null;
    const validAmount = amount !== null && amount <= 9000000000000n;
    const row = element('tr');
    const titleCell = element('td');
    titleCell.append(element('strong', '', line.description || 'Titel / artikel'));
    if (line.details.trim()) titleCell.append(element('span', 'line-description', line.details));
    row.append(titleCell);
    [quantity === null ? '—' : quantityFormatter.format(Number(quantity) / 10000),
      line.unit, price === null ? '—' : money(price), `${invoice.reverseVat ? '0' : line.vat} %`, validAmount ? money(amount) : '—']
      .forEach(value => row.append(element('td', '', value)));
    body.append(row);
    lineEditor.children[index].querySelector('.line-result').textContent = validAmount
      ? `Radsumma exkl. moms: ${money(amount)}`
      : 'Fyll i titel, antal och pris (högst 4 decimaler för antal och 2 för pris).';
  });
  document.getElementById('preview-reverse-notice').hidden = !invoice.reverseVat;
  const totals = document.getElementById('preview-totals');
  totals.replaceChildren();
  appendDetail(totals, 'Delsumma exkl. moms', calculated ? money(calculated.subtotal) : '—');
  if (calculated) {
    calculated.vat.forEach(item => appendDetail(totals, `Moms ${item.rate} %`, money(item.amount)));
    if (hasReduction) {
      appendDetail(totals, 'Arbetskostnad inkl. moms', money(calculated.laborGross));
      appendDetail(totals, `${invoice.reduction.toUpperCase()} ${reductionRates[invoice.reduction]} %`, money(-calculated.reductionAmount));
    }
    if (calculated.rounding !== 0n) appendDetail(totals, 'Öresavrundning', money(calculated.rounding));
  }
  appendDetail(totals, isQuote ? (invoice.reverseVat ? 'Totalt' : 'Totalt inkl. moms') : 'Att betala', calculated ? money(calculated.total) : '—', 'total-final');
  const reductionNotice = document.getElementById('preview-reduction-notice');
  reductionNotice.hidden = !hasReduction;
  reductionNotice.textContent = hasReduction ? `${invoice.reduction.toUpperCase()}-avdraget är preliminärt. ${isQuote ? 'Ansökan om utbetalning görs vid fakturering hos Skatteverket.' : 'Ansökan om utbetalning görs hos Skatteverket.'}` : '';
  if (isQuote) {
    const terms = document.getElementById('preview-terms');
    terms.textContent = invoice.quoteTerms.trim() ? `Offertvillkor\n${invoice.quoteTerms}` : '';
    terms.hidden = !invoice.quoteTerms.trim();
  }
  const message = document.getElementById('preview-message');
  message.textContent = invoice.message;
  message.hidden = !invoice.message.trim();
  const footer = document.getElementById('preview-footer');
  footer.replaceChildren();
  const columns = [
    ['Företag', seller.sellerName, seller.sellerOrg && `Org.nr: ${seller.sellerOrg}`, seller.sellerVat && `Momsreg.nr: ${seller.sellerVat}`, seller.fTax && 'Godkänd för F-skatt'],
    ['Kontakt', seller.sellerEmail, seller.sellerPhone, seller.sellerWeb],
    ['Betalning', seller.sellerGiro && `Bankgiro / Plusgiro: ${seller.sellerGiro}`, seller.sellerIban && `IBAN: ${seller.sellerIban}`, seller.sellerBic && `BIC: ${seller.sellerBic}`]
  ];
  columns.forEach(([heading, ...lines]) => {
    const column = element('div');
    column.append(element('strong', '', heading));
    lines.filter(Boolean).forEach(line => column.append(element('div', '', line)));
    footer.append(column);
  });
}

function validationError(invoice, quote) {
  if (!invoice.number.trim() || !invoice.customerName.trim()) {
    return `Fyll i ${quote ? 'offertnummer' : 'fakturanummer'} och kundnamn innan du fortsätter.`;
  }
  if (!dueDate(invoice.date, invoice.terms, invoice.customDays)) {
    return `Ange ett giltigt ${quote ? 'offertdatum' : 'fakturadatum'} och betalningsvillkor på 0–3650 hela dagar.`;
  }
  if (quote && (!dueDate(invoice.validUntil, '0', '') || invoice.validUntil < invoice.date)) {
    return 'Ange en giltig sista svarsdag som inte är före offertdatumet.';
  }
  if (quote && invoice.approved && (!dueDate(invoice.acceptedDate, '0', '') || invoice.acceptedDate < invoice.date)) {
    return 'Ange ett giltigt datum för godkännande som inte är före offertdatumet.';
  }
  if (invoice.reverseVat && !invoice.customerVat.trim()) {
    return 'Ange kundens momsregistreringsnummer vid omvänd betalningsskyldighet.';
  }
  if (invoice.reduction !== 'none' && !invoice.personalNumber.trim()) {
    return 'Ange kundens personnummer för ROT eller RUT.';
  }
  if (invoice.reduction === 'rot' && (invoice.propertyType === 'property'
    ? !invoice.propertyDesignation.trim()
    : !invoice.apartmentNumber.trim() || !invoice.associationOrg.trim())) {
    return 'Ange fastighetsbeteckning eller bostadsrättsnummer och föreningens organisationsnummer för ROT.';
  }
  if (!calculate(invoice.lines, invoice.reduction, invoice.reverseVat)) {
    return `Kontrollera ${quote ? 'offertraderna' : 'fakturaraderna'}: lägg till minst en rad och ange titel, giltigt antal och pris.`;
  }
  return '';
}
function validate() {
  const error = validationError(invoiceData(), isQuote);
  if (error) showStatus(error, true);
  return !error;
}
function saveSeller() { writeStorage(keys.seller, sellerData()); }
function renderHistory() {
  const container = document.getElementById('history');
  container.replaceChildren();
  if (!history.length) {
    container.append(element('p', 'history-empty', isQuote ? 'Inga sparade offerter ännu.' : 'Inga sparade fakturor ännu.'));
    return;
  }
  history.forEach(item => {
    const row = element('div', 'history-item');
    const info = element('div');
    info.append(element('strong', '', `${item.invoice.number} · ${item.invoice.customerName}`),
      element('small', '', `Sparad ${new Date(item.savedAt).toLocaleString('sv-SE')}`));
    const actions = element('div', 'history-actions');
    const open = element('button', 'text-button', 'Öppna');
    open.type = 'button';
    open.setAttribute('aria-label', `Öppna ${isQuote ? 'offert' : 'faktura'} ${item.invoice.number}`);
    open.addEventListener('click', () => {
      if (!confirm(isQuote ? 'Öppna offerten? Nuvarande offert och säljaruppgifter ersätts.' : 'Öppna fakturan? Nuvarande faktura och säljaruppgifter ersätts.')) return;
      logoRequest++;
      setFields(item.seller, sellerFields);
      logo = item.seller.logo;
      setFields({ ...serviceDefaults, ...item.invoice }, invoiceFields);
      lineEditor.replaceChildren();
      item.invoice.lines.forEach(addLine);
      document.getElementById('logo-input').value = '';
      render();
      if (writeStorage(keys.seller, sellerData())) showStatus(isQuote ? 'Offerten har öppnats.' : 'Fakturan har öppnats.');
    });
    const remove = element('button', 'remove-line', 'Radera');
    remove.type = 'button';
    remove.setAttribute('aria-label', `Radera ${isQuote ? 'offert' : 'faktura'} ${item.invoice.number}`);
    remove.addEventListener('click', () => {
      if (!confirm(`Radera sparad ${isQuote ? 'offert' : 'faktura'} ${item.invoice.number}?`)) return;
      const updated = history.filter(entry => entry.id !== item.id);
      if (writeStorage(keys.history, updated)) { history = updated; renderHistory(); showStatus(isQuote ? 'Offerten har raderats.' : 'Fakturan har raderats.'); }
    });
    actions.append(open, remove);
    row.append(info, actions);
    container.append(row);
  });
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const button = document.getElementById('theme-button');
  button.textContent = theme === 'dark' ? '☀ Ljust läge' : '☾ Mörkt läge';
  button.setAttribute('aria-pressed', String(theme === 'dark'));
}

const savedSeller = readStorage(keys.seller, null, validSeller);
if (savedSeller) { setFields(savedSeller, sellerFields); logo = savedSeller.logo; }
history = readStorage(keys.history, [], validHistory);
setTheme(readStorage(keys.theme, 'light', value => value === 'light' || value === 'dark'));
field('date').value = today();
addLine();
renderHistory();
render();

form.addEventListener('input', event => {
  if (isQuote && !['approved', 'acceptedDate'].includes(event.target.name)) invalidateApproval();
  if (sellerFields.includes(event.target.name)) saveSeller();
  if (event.target.name === 'reverseVat' && field('reverseVat').checked && field('reduction').value !== 'none') {
    field('reverseVat').checked = false;
    showStatus('Omvänd betalningsskyldighet kan inte kombineras med ROT eller RUT.', true);
  } else if (event.target.name === 'reduction' && field('reduction').value !== 'none' && field('reverseVat').checked) {
    field('reduction').value = 'none';
    showStatus('ROT eller RUT kan inte kombineras med omvänd betalningsskyldighet.', true);
  }
  render();
});
form.addEventListener('change', render);
form.addEventListener('submit', event => event.preventDefault());
document.getElementById('add-line').addEventListener('click', () => { invalidateApproval(); addLine(); render(); });
document.getElementById('next-number').addEventListener('click', () => {
  const next = nextNumber(field('number').value);
  if (next === null) { showStatus(`${isQuote ? 'Offertnumret' : 'Fakturanumret'} måste sluta med en siffra för att kunna räknas upp.`, true); return; }
  invalidateApproval();
  field('number').value = next;
  render();
});
if (!isQuote) document.getElementById('reference-button').addEventListener('click', () => {
  if (!field('number').value.trim()) { showStatus('Ange ett fakturanummer först.', true); return; }
  field('reference').value = field('number').value.trim();
  render();
  showStatus('Betalningsreferensen har fyllts i. Kontrollera med banken om OCR krävs.');
});
document.getElementById('logo-input').addEventListener('change', event => {
  const file = event.target.files[0];
  if (!file) return;
  if (!['image/png', 'image/jpeg', 'image/webp', 'image/gif'].includes(file.type) || file.size > 2 * 1024 * 1024) {
    showStatus('Välj en PNG-, JPEG-, WebP- eller GIF-bild på högst 2 MB.', true);
    event.target.value = '';
    return;
  }
  const request = ++logoRequest;
  const reader = new FileReader();
  reader.onload = () => {
    if (request !== logoRequest) return;
    const image = new Image();
    image.onload = () => {
      if (request !== logoRequest) return;
      invalidateApproval();
      logo = reader.result;
      render();
      if (writeStorage(keys.seller, sellerData())) showStatus('Logotypen har sparats lokalt.');
    };
    image.onerror = () => {
      if (request === logoRequest) showStatus('Bilden kunde inte öppnas. Välj en giltig bildfil.', true);
    };
    image.src = reader.result;
  };
  reader.onerror = () => {
    if (request === logoRequest) showStatus('Kunde inte läsa bildfilen. Försök igen.', true);
  };
  reader.readAsDataURL(file);
});
document.getElementById('remove-logo').addEventListener('click', () => {
  invalidateApproval();
  logoRequest++;
  logo = '';
  document.getElementById('logo-input').value = '';
  render();
  if (writeStorage(keys.seller, sellerData())) showStatus('Logotypen har tagits bort.');
});
document.getElementById('theme-button').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  writeStorage(keys.theme, next);
});
document.getElementById('save-button').addEventListener('click', () => {
  if (!validate()) return;
  const entry = { id: `${Date.now()}-${Math.random().toString(36).slice(2)}`, savedAt: new Date().toISOString(), seller: sellerData(), invoice: invoiceData() };
  const updated = [entry, ...history];
  if (writeStorage(keys.history, updated)) { history = updated; renderHistory(); showStatus(isQuote ? 'Offerten har sparats lokalt.' : 'Fakturan har sparats lokalt.'); }
});
document.getElementById('new-button').addEventListener('click', () => {
  const next = nextNumber(field('number').value);
  if (next === null) { showStatus(`${isQuote ? 'Offertnumret' : 'Fakturanumret'} måste sluta med en siffra för att kunna räknas upp.`, true); return; }
  if (!confirm(isQuote ? 'Skapa en ny offert? Nuvarande offertuppgifter rensas.' : 'Skapa en ny faktura? Nuvarande fakturauppgifter rensas.')) return;
  const seller = sellerData();
  form.reset();
  setFields(seller, sellerFields);
  field('number').value = next;
  field('date').value = today();
  lineEditor.replaceChildren();
  addLine();
  render();
  showStatus(isQuote ? 'En ny offert har skapats. Säljaruppgifterna är kvar.' : 'En ny faktura har skapats. Säljaruppgifterna är kvar.');
});
document.getElementById('print-button').addEventListener('click', () => { if (validate()) window.print(); });
function downloadJson(data, filename) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  const link = element('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function quoteExport() {
  const quote = invoiceData();
  const calculated = calculate(quote.lines, quote.reduction, quote.reverseVat);
  return {
    format: 'offertportalen', version: 1, currency: 'SEK', seller: sellerData(), quote,
    totals: {
      subtotalExcludingVat: Number(calculated.subtotal) / 100,
      vat: calculated.vat.map(item => ({ rate: item.rate, taxableAmount: Number(item.base) / 100, amount: Number(item.amount) / 100 })),
      laborCostIncludingVat: Number(calculated.laborGross) / 100,
      taxReduction: { type: quote.reduction, percentage: reductionRates[quote.reduction], amount: Number(calculated.reductionAmount) / 100 },
      rounding: Number(calculated.rounding) / 100, total: Number(calculated.total) / 100
    }
  };
}
function exportQuote(converting) {
  if (!validate()) return;
  const quote = invoiceData();
  if (converting && !quote.approved) {
    showStatus('Markera offerten som godkänd och ange datumet för godkännandet innan den omvandlas.', true);
    return;
  }
  downloadJson(quoteExport(), `offert-${quote.number.replace(/[^a-zA-Z0-9_-]/g, '_')}.json`);
  showStatus(converting
    ? 'Godkänd offert har exporterats. Öppna FakturaPortalen och välj Importera offert-JSON för att skapa fakturan.'
    : 'Offertdata har exporterats som JSON.');
}
document.getElementById('export-button').addEventListener('click', () => {
  if (isQuote) { exportQuote(false); return; }
  if (!validate()) return;
  const invoice = invoiceData();
  const calculated = calculate(invoice.lines, invoice.reduction, invoice.reverseVat);
  const data = {
    format: 'fakturaportalen', version: 2, currency: 'SEK',
    seller: sellerData(),
    invoice: { ...invoice, dueDate: dueDate(invoice.date, invoice.terms, invoice.customDays),
      lines: invoice.lines.map((line, index) => ({
        ...line, quantity: Number(calculated.results[index].quantity) / 10000,
        price: Number(scaledDecimal(line.price, 2)) / 100, vat: invoice.reverseVat ? 0 : Number(line.vat),
        standardVat: Number(line.vat),
        amountExcludingVat: Number(calculated.results[index].amount) / 100
      })) },
    totals: {
      subtotalExcludingVat: Number(calculated.subtotal) / 100,
      vat: calculated.vat.map(item => ({ rate: item.rate, taxableAmount: Number(item.base) / 100, amount: Number(item.amount) / 100 })),
      laborCostIncludingVat: Number(calculated.laborGross) / 100,
      taxReduction: { type: invoice.reduction, percentage: reductionRates[invoice.reduction], amount: Number(calculated.reductionAmount) / 100 },
      rounding: Number(calculated.rounding) / 100, total: Number(calculated.total) / 100
    }
  };
  downloadJson(data, `faktura-${invoice.number.replace(/[^a-zA-Z0-9_-]/g, '_')}.json`);
  showStatus('Fakturadata har exporterats som JSON.');
});
if (isQuote) {
  document.getElementById('convert-button').addEventListener('click', () => exportQuote(true));
} else {
  const importFile = document.getElementById('import-file');
  document.getElementById('import-button').addEventListener('click', () => importFile.click());
  importFile.addEventListener('change', async () => {
    const file = importFile.files[0];
    importFile.value = '';
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      showStatus('JSON-filen är för stor. Välj en offertfil på högst 5 MB.', true);
      return;
    }
    let data;
    try {
      data = JSON.parse(await file.text());
    } catch (error) {
      showStatus('Kunde inte läsa JSON-filen. Välj en giltig offertfil.', true);
      return;
    }
    if (!isRecord(data) || data.format !== 'offertportalen' || data.version !== 1 ||
        data.currency !== 'SEK' || !validSeller(data.seller) || !validInvoice(data.quote, true)) {
      showStatus('Filen är inte en giltig offert från Offertportalen.', true);
      return;
    }
    const quote = { ...serviceDefaults, ...data.quote };
    const error = validationError(quote, true);
    if (error || !quote.approved) {
      showStatus(error || 'Endast en offert markerad som godkänd kan importeras till en faktura.', true);
      return;
    }
    if (!confirm('Importera offerten? Nuvarande fakturauppgifter och säljare i formuläret ersätts. Fakturanummer och fakturadatum behålls.')) return;
    const number = field('number').value;
    const date = field('date').value;
    const message = [quote.message, quote.quoteTerms.trim() && `Offertvillkor:\n${quote.quoteTerms}`].filter(Boolean).join('\n\n');
    logoRequest++;
    setFields(data.seller, sellerFields);
    logo = data.seller.logo;
    setFields({ ...quote, number, date, reference: '', quoteNumber: quote.number, message }, invoiceFields);
    lineEditor.replaceChildren();
    quote.lines.forEach(addLine);
    document.getElementById('logo-input').value = '';
    render();
    showStatus('Offerten har importerats. Kontrollera fakturanummer, datum, leveransperiod och villkor innan fakturan sparas eller skickas.');
  });
}
