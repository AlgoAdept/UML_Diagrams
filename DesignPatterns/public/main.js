const resultEl = document.getElementById('result');

function appendLog(text) {
  const p = document.createElement('div');
  p.className = 'log-line';
  p.textContent = text;
  resultEl.prepend(p);
  // small fade animation
  p.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
}

async function callDemo(path) {
  appendLog('→ ' + path + ' (requesting)');
  try {
    const res = await fetch(path);
    const json = await res.json();
    if (!json.ok) {
      appendLog('✖ Error: ' + (json.error || 'unknown'));
      return;
    }
    json.output.forEach((line) => appendLog('✔ ' + line));
  } catch (err) {
    appendLog('✖ Fetch error: ' + err);
  }
}

// Card actions
document.querySelectorAll('button[data-action]').forEach(btn => {
  btn.addEventListener('click', () => {
    const action = btn.getAttribute('data-action');
    if (!action) return;
    if (action === 'singleton') {
      callDemo('/api/demo/singleton');
    }
    if (action === 'factory') {
      const type = document.getElementById('factory-type').value;
      const recipient = document.getElementById('factory-recipient').value || undefined;
      const message = document.getElementById('factory-message').value || undefined;
      const qs = new URLSearchParams();
      qs.set('type', type);
      if (recipient) qs.set('recipient', recipient);
      if (message) qs.set('message', message);
      callDemo('/api/demo/factory?' + qs.toString());
    }
    if (action === 'builder') {
      const burger = document.getElementById('builder-burger').checked;
      const fries = document.getElementById('builder-fries').checked;
      const drink = document.getElementById('builder-drink').checked;
      const qs = new URLSearchParams();
      if (burger) qs.set('burger','1');
      if (fries) qs.set('fries','1');
      if (drink) qs.set('drink','1');
      callDemo('/api/demo/builder?' + qs.toString());
    }
    if (action === 'adapter') {
      const gateway = document.getElementById('adapter-gateway').value;
      const amount = document.getElementById('adapter-amount').value || '9.99';
      const qs = new URLSearchParams({ gateway, amount });
      callDemo('/api/demo/adapter?' + qs.toString());
    }
    if (action === 'decorator') {
      const milk = document.getElementById('decorator-milk').checked;
      const sugar = document.getElementById('decorator-sugar').checked;
      const qs = new URLSearchParams();
      if (milk) qs.set('milk','1');
      if (sugar) qs.set('sugar','1');
      callDemo('/api/demo/decorator?' + qs.toString());
    }
    if (action === 'observer') {
      const count = document.getElementById('observer-count').value || '3';
      const message = document.getElementById('observer-message').value || '';
      const qs = new URLSearchParams({ count, message });
      callDemo('/api/demo/observer?' + qs.toString());
    }
    if (action === 'strategy') {
      const strategy = document.getElementById('strategy-type').value;
      const amount = document.getElementById('strategy-amount').value || '100';
      const value = document.getElementById('strategy-value').value || '10';
      const qs = new URLSearchParams({ strategy, amount, value });
      callDemo('/api/demo/strategy?' + qs.toString());
    }
  });
});

