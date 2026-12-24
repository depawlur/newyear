// Bookmarks stay on this device and never change the itinerary.
const storageKey = 'novy-god-2027-ideas-v1';
const saved = document.querySelector('#saved');
const summary = document.querySelector('#saved-count');
const message = document.querySelector('#saved-note');
const records = [...document.querySelectorAll('[data-idea]')];
const favorites = new Set();
const noStorage = () => {message.textContent = 'Браузер не сохраняет выбор. Отметки останутся до перезагрузки страницы.'};
try {
  const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(ids)) for (const id of ids) favorites.add(id);
} catch {noStorage()}

function updateSaved() {
  saved.replaceChildren();
  for (const row of records) {
    const selected = favorites.has(row.id);
    const button = row.querySelector('button');
    button.setAttribute('aria-pressed', String(selected));
    button.textContent = selected ? '★' : '☆';
    if (!selected) continue;
    const link = document.createElement('a');
    link.href = '#' + row.id;
    link.textContent = row.querySelector('strong').textContent;
    const item = document.createElement('li');
    item.append(link);
    saved.append(item);
  }
  summary.textContent = saved.childElementCount;
  document.querySelector('#saved-empty').hidden = saved.childElementCount > 0;
}
for (const row of records) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'favorite';
  button.setAttribute('aria-label','В избранное — ' + row.querySelector('strong').textContent);
  button.addEventListener('click', () => {
    if (favorites.has(row.id)) favorites.delete(row.id);
    else favorites.add(row.id);
    try {localStorage.setItem(storageKey,JSON.stringify([...favorites]))} catch {noStorage()}
    updateSaved();
  });
  row.querySelector('th').prepend(button);
}
updateSaved();
document.querySelectorAll('[data-enhance]').forEach(el=>el.hidden=false);
document.querySelector('#print-ideas').addEventListener('click', () => window.print());
