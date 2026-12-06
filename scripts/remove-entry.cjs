const fs = require('node:fs');
const { ENTRY_SECTION: section, ENTRY_TITLE: rawTitle, ENTRY_DATE: date, CONFIRM_REMOVAL: confirmation } = process.env;
if (!['poems', 'chronicles'].includes(section)) throw new Error('Choose poems or chronicles.');
if (!rawTitle || !rawTitle.trim()) throw new Error('Enter the exact title.');
if (!/^\d{4}-\d{2}-\d{2}$/.test(date || '') || Number.isNaN(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) throw new Error('Use a valid date in YYYY-MM-DD format.');
if (confirmation !== 'REMOVE') throw new Error('Type REMOVE in the confirmation field.');
const filename = `content/${section}.json`;
const data = JSON.parse(fs.readFileSync(filename, 'utf8').replace(/^\uFEFF/, ''));
if (!Array.isArray(data.entries)) throw new Error('Archive entries are missing.');
const matches = data.entries.reduce((indices, entry, index) => {
  if (entry.title === rawTitle.trim() && entry.date === date) indices.push(index);
  return indices;
}, []);
if (matches.length === 0) throw new Error('No entry matches that exact title and date in the chosen section.');
if (matches.length !== 1) throw new Error('Multiple entries match that title and date. No content was removed; resolve the duplicate first.');
data.entries.splice(matches[0], 1);
fs.writeFileSync(filename, JSON.stringify(data, null, 2) + '\n');
console.log(`Removed one entry from ${section}.`);
