const widget = document.createElement("div");
widget.id = "presence-widget";
widget.innerHTML = `<span class="presence-dot"></span><span id="presence-count">--</span> watching`;
document.body.appendChild(widget);

// Try to derive the viewers count from server-rendered stream cards (use server-provided `stream.viewers`).
// If no stream cards are present yet, fall back to a lightweight simulated counter.
let simulated = Math.floor(Math.random() * 80) + 60; // 60–140 base

function parseViewerText(text) {
  if (!text) return 0;
  // Expect formats like "👥 82,548 viewers" or just a number
  const num = text.replace(/[^0-9]/g, "");
  return num ? parseInt(num, 10) : 0;
}

function sumFromStreamCards() {
  const nodes = document.querySelectorAll('.stream-card .viewers');
  if (!nodes || nodes.length === 0) return 0;
  let total = 0;
  nodes.forEach(n => {
    total += parseViewerText(n.textContent || n.innerText);
  });
  return total;
}

function updatePresence() {
  const total = sumFromStreamCards();
  const el = document.getElementById('presence-count');
  if (!el) return;

  if (total > 0) {
    el.textContent = total.toLocaleString();
  } else {
    // no server data yet — show simulated small delta
    const delta = Math.floor(Math.random() * 7) - 3; // ±3
    simulated = Math.max(40, Math.min(200, simulated + delta));
    el.textContent = simulated.toString();
  }
}

// Update periodically to reflect server data or simulation fallback.
updatePresence();
setInterval(updatePresence, 4000);
