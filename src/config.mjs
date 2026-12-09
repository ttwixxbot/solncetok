import { resolve } from 'node:path';

const read = (key) => process.env[key]?.trim() ?? '';

function siteOrigin() {
  const configured = read('SITE_URL');
  if (!configured) return '';
  const url = new URL(configured);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) {
    throw new Error('SITE_URL должен содержать публичный адрес сайта.');
  }
  return url.origin;
}

function phoneLabel(phone) {
  const digits = phone.match(/^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/);
  return digits ? `+7 (${digits[1]}) ${digits[2]}-${digits[3]}-${digits[4]}` : phone;
}

const phone = read('CONTACT_PHONE').replace(/[\s()-]/g, '');
if (phone && !/^\+\d{10,15}$/.test(phone)) {
  throw new Error('Укажите CONTACT_PHONE в международном формате, например +79000000000.');
}

export const config = {
  host: read('HOST') || '127.0.0.1',
  port: Number(read('PORT') || '4173'),
  siteUrl: siteOrigin(),
  phone,
  phoneLabel: read('CONTACT_PHONE_LABEL') || phoneLabel(phone) || '+7 (000) 000-00-00',
  email: read('CONTACT_EMAIL'),
  operator: read('OPERATOR_NAME'),
  databasePath: resolve(read('DATA_DIR') || './data', 'leads.sqlite')
};
