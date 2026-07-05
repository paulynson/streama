const container = document.getElementById("matches");

// Show skeletons while loading
for (let i = 0; i < 6; i++) {
  container.innerHTML += `<div class="skeleton"></div>`;
}

fetch("https://streamed.pk/api/matches/football")
  .then(response => response.json())
  .then(matches => {

    container.innerHTML = "";

    matches.forEach((match, i) => {

      const poster = match.poster
        ? `<img class="poster" src="https://streamed.pk${match.poster}" alt="${match.title}">`
        : "";

      const homeBadge = `https://streamed.pk/api/images/proxy/${match.teams.home.badge}.webp`;
      const awayBadge = `https://streamed.pk/api/images/proxy/${match.teams.away.badge}.webp`;

      const date   = new Date(match.date).toLocaleString();
      const source = match.sources?.[0]?.source || "";
      const id     = match.sources?.[0]?.id || "";

      const card = document.createElement("div");
      card.className = "match-card";
      card.style.animationDelay = `${i * 0.05}s`;

      card.innerHTML = `
        ${poster}
        <div class="card-content">
          <div class="title">${match.title}</div>
          <div class="teams">
            <div class="team">
              <img src="${homeBadge}" alt="${match.teams.home.name}">
              <div class="team-name">${match.teams.home.name}</div>
            </div>
            <div class="vs">VS</div>
            <div class="team">
              <img src="${awayBadge}" alt="${match.teams.away.name}">
              <div class="team-name">${match.teams.away.name}</div>
            </div>
          </div>
          <div class="date">${date}</div>
          ${match.popular ? '<div class="popular">🔥 Popular</div>' : ""}
          <button
            class="watch-btn"
            data-source="${source}"
            data-id="${id}"
            data-title="${encodeURIComponent(match.title)}">
            Watch Stream
          </button>
        </div>
      `;

      card.querySelector(".watch-btn").addEventListener("click", function () {
        const s = this.dataset.source;
        const d = this.dataset.id;
        const t = this.dataset.title;

        if (!s || !d) {
          alert("No stream available for this match.");
          return;
        }

        window.location.href =
          `streams.html?source=${encodeURIComponent(s)}&id=${encodeURIComponent(d)}&title=${t}`;
      });

      container.appendChild(card);
    });

  })
  .catch(error => {
    container.innerHTML = `<p style="color:var(--muted);grid-column:1/-1;text-align:center">Failed to load matches. Please try again.</p>`;
    console.error("Error fetching matches:", error);
  });
