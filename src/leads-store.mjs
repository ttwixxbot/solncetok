import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { appliances, durations, places } from './content.mjs';
import { config } from './config.mjs';

const permittedAppliances = new Set(appliances.map(([id]) => id));
const permittedSources = new Set(['home', ...places.map(({ slug }) => slug)]);
const clean = (value) => typeof value === 'string' ? value.trim() : '';
const positiveNumber = (value) => /^\d{1,5}(?:[.,]\d{1,4})?$/.test(value) && Number(value.replace(',', '.')) > 0;

export function validateLead(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;

  const id = clean(input.id);
  const source = clean(input.source);
  const name = clean(input.name);
  const rawPhone = clean(input.phone);
  const city = clean(input.city);
  const mode = clean(input.mode);
  const duration = clean(input.duration);
  const notes = clean(input.notes);

  if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id)) return null;
  if (!permittedSources.has(source) || input.consent !== true) return null;
  if (name.length > 80 || city.length < 2 || city.length > 100 || notes.length > 800) return null;
  if (!/^[+\d() .-]{10,28}$/.test(rawPhone) || !/^\d{10,15}$/.test(rawPhone.replace(/\D/g, ''))) return null;
  if (duration && !durations.includes(duration)) return null;

  const lead = { id, source, name, phone: rawPhone, city, mode, duration, notes, consent: true };
  if (mode === 'power') {
    const power = clean(input.power);
    const capacity = clean(input.capacity);
    if (!positiveNumber(power) || (capacity && !positiveNumber(capacity))) return null;
    return { ...lead, powerKw: Number(power.replace(',', '.')), capacityKwh: capacity ? Number(capacity.replace(',', '.')) : null };
  }
  if (mode !== 'appliances') return null;
  if (!Array.isArray(input.appliances) || !input.appliances.every((item) => permittedAppliances.has(item))) return null;
  const selected = [...new Set(input.appliances)];
  const customAppliances = clean(input.customAppliances);
  if ((!selected.length && !customAppliances) || customAppliances.length > 200) return null;
  return { ...lead, appliances: selected, customAppliances };
}

export function openLeads({ readonly = false } = {}) {
  if (!readonly) mkdirSync(dirname(config.databasePath), { recursive: true, mode: 0o700 });
  const database = new DatabaseSync(config.databasePath, { readOnly: readonly, timeout: 5000 });
  if (!readonly) database.exec(`
    CREATE TABLE IF NOT EXISTS leads (
      id TEXT PRIMARY KEY NOT NULL,
      submitted_at TEXT NOT NULL,
      payload TEXT NOT NULL
    );
  `);
  return database;
}

export function saveLead(database, lead) {
  const payload = JSON.stringify(lead);
  const saved = database.prepare('INSERT OR IGNORE INTO leads VALUES (?, ?, ?)')
    .run(lead.id, new Date().toISOString(), payload);
  if (saved.changes) return true;
  return database.prepare('SELECT payload FROM leads WHERE id = ?').get(lead.id)?.payload === payload;
}
