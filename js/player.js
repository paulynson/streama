const params   = new URLSearchParams(window.location.search);
const embedUrl = decodeURIComponent(params.get("embed"));
const player   = document.getElementById("playerContainer");

player.innerHTML = `
  <iframe
    src="${embedUrl}"
    allowfullscreen
    allow="autoplay; fullscreen">
  </iframe>
`;
