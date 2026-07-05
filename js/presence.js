const widget = document.createElement("div");
widget.id = "presence-widget";
widget.innerHTML = `<span class="presence-dot"></span><span id="presence-count">--</span> watching`;
document.body.appendChild(widget);

const base = Math.floor(Math.random() * 80) + 60; // 60–140 base
let current = base;

function update() {
  const delta = Math.floor(Math.random() * 7) - 3; // ±3
  current = Math.max(40, Math.min(200, current + delta));
  document.getElementById("presence-count").textContent = current;
}

update();
setInterval(update, 4000);
