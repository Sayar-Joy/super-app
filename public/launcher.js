// Launcher: reads apps.json and draws one icon per mini app.
// You do not need to edit this file. Add apps in apps.json.

const grid = document.getElementById('grid');
const empty = document.getElementById('empty');
const error = document.getElementById('error');

// Greeting by local time of day
const hour = new Date().getHours();
document.getElementById('hello').textContent =
  hour < 12 ? 'မင်္ဂလာ နံနက်ခင်းပါ' : hour < 17 ? 'မင်္ဂလာ နေ့လယ်ခင်းပါ' : 'မင်္ဂလာ ညနေခင်းပါ';

fetch('apps.json')
  .then((res) => {
    if (!res.ok) throw new Error(`apps.json ဖတ်မရဘူး (${res.status})`);
    return res.json();
  })
  .then((apps) => {
    if (!Array.isArray(apps)) throw new Error('apps.json က [ ... ] list ဖြစ်ရမယ်');
    if (apps.length === 0) {
      empty.hidden = false;
      return;
    }
    apps.forEach((app, i) => grid.append(card(app, i)));
  })
  .catch((err) => {
    error.hidden = false;
    error.textContent = `⚠ ${err.message} — apps.json မှာ comma, quote, bracket စစ်ပါ`;
    console.error(err);
  });

function card(app, i) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = `apps/${app.folder}/`;
  a.className = 'app';
  a.style.setProperty('--tint', app.color || '#0e6e7e');
  a.style.setProperty('--i', i);

  const icon = document.createElement('span');
  icon.className = 'icon';
  icon.textContent = app.icon || '•';

  const name = document.createElement('span');
  name.className = 'name';
  // textContent, not innerHTML: a name in apps.json is never run as code
  name.textContent = app.name || app.folder;

  a.append(icon, name);
  li.append(a);
  return li;
}

// Installable on a phone (Add to Home Screen)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
