// Every mini app shares one localStorage (same website).
// Always start your key with the folder name, so one app never wipes another.
const KEY = 'example.count';

const button = document.getElementById('tap');
const countEl = document.getElementById('count');

let count = Number(localStorage.getItem(KEY)) || 0;
countEl.textContent = count;

button.addEventListener('click', () => {
  count = count + 1;
  localStorage.setItem(KEY, count);
  countEl.textContent = count;
});

// Calling the backend (src/index.ts). Same website, so the path starts with /api.
const nameInput = document.getElementById('name');
const reply = document.getElementById('reply');

document.getElementById('ask').addEventListener('click', async () => {
  reply.textContent = '…';
  try {
    const res = await fetch(`/api/hello?name=${encodeURIComponent(nameInput.value)}`);
    if (!res.ok) throw new Error(`${res.status}`);
    const data = await res.json();
    reply.textContent = data.message; // textContent: what the server sends is shown, never run
  } catch (err) {
    reply.textContent = `Error: ${err.message}`;
  }
});
