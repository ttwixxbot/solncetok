import { existsSync } from 'node:fs';
import { config } from './src/config.mjs';
import { appliances, places } from './src/content.mjs';
import { openLeads } from './src/leads-store.mjs';

if (!existsSync(config.databasePath)) {
  console.log('Заявок пока нет.');
  process.exit(0);
}

const db = openLeads({ readonly: true });
const rows = db.prepare('SELECT submitted_at, payload FROM leads ORDER BY submitted_at DESC').all();
const applianceNames = new Map(appliances.map(([id, name]) => [id, name]));
const sourceNames = new Map([['home', 'Главная'], ...places.map(({ slug, name }) => [slug, name])]);
const date = new Intl.DateTimeFormat('ru', { dateStyle: 'medium', timeStyle: 'short' });

if (!rows.length) console.log('Заявок пока нет.');
for (const row of rows) {
  const lead = JSON.parse(row.payload);
  const loads = lead.mode === 'power'
    ? `${lead.powerKw} кВт${lead.capacityKwh ? `, аккумулятор ${lead.capacityKwh} кВт·ч` : ''}`
    : [...lead.appliances.map((id) => applianceNames.get(id)), lead.customAppliances].filter(Boolean).join(', ');
  console.log([
    `Заявка ${lead.id} · ${date.format(new Date(row.submitted_at))} · ${sourceNames.get(lead.source)}`,
    [lead.name, lead.phone, lead.city].filter(Boolean).join(' · '),
    loads,
    lead.duration && `Автономность: ${lead.duration}`,
    lead.notes,
    ''
  ].filter((line) => line !== false).join('\n'));
}
db.close();
