const fs = require('node:fs');
const { randomUUID } = require('node:crypto');
const { ENTRY_SECTION: section, ENTRY_DATE: date, ORIGINAL_LANGUAGE: originalInput } = process.env;
const originalLanguage = { English: 'en', Spanish: 'es', Portuguese: 'por', en: 'en', es: 'es', por: 'por' }[originalInput];
const languages = ['en', 'es', 'por'];
if (!['poems', 'chronicles'].includes(section)) throw new Error('Choose poems or chronicles.');
if (!languages.includes(originalLanguage)) throw new Error('Choose the original language.');
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || Number.isNaN(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) throw new Error('Use a valid date in YYYY-MM-DD format.');
const translations = {};
for (const language of languages) {
  const title = process.env['TITLE_' + language.toUpperCase()]?.trim();
  const body = process.env['TEXT_' + language.toUpperCase()]?.trim();
  if (!title || !body) throw new Error('Provide both title and text for ' + language + '.');
  translations[language] = { title, body };
}
const filename = 'content/' + section + '.json';
const data = JSON.parse(fs.readFileSync(filename, 'utf8').replace(/^\uFEFF/, ''));
if (!Array.isArray(data.entries)) throw new Error('Archive entries are missing.');
const original = translations[originalLanguage];
if (data.entries.some(entry => entry.title === original.title && entry.date === date)) throw new Error('An entry with the same original title and date already exists in this section.');
data.entries.push({ id: randomUUID(), originalLanguage, title: original.title, date, body: original.body, translations });
fs.writeFileSync(filename, JSON.stringify(data, null, 2) + '\n');
console.log('Added a multilingual entry to the archive.');
