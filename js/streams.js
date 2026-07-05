const params = new URLSearchParams(window.location.search);

const source = params.get("source");
const id     = params.get("id");
const title  = params.get("title");

document.getElementById("matchTitle").textContent = decodeURIComponent(title);

fetch(`https://streamed.pk/api/stream/${source}/${id}`)
  .then(res => res.json())
  .then(streams => {

    const container = document.getElementById("streamList");

    streams.forEach(stream => {

      container.innerHTML += `
        <div class="stream-card">
          <h3>Stream ${stream.streamNo}</h3>
          <div class="stream-meta">
            <span class="badge lang">${stream.language}</span>
            <span class="badge ${stream.hd ? "hd" : ""}">${stream.hd ? "HD" : "SD"}</span>
          </div>
          <div class="viewers">👥 ${stream.viewers.toLocaleString()} viewers</div>
          <button class="watch-btn" onclick="playStream('${encodeURIComponent(stream.embedUrl)}')">
            Watch Stream
          </button>
        </div>
      `;

    });

  });

function playStream(embedUrl) {
  window.location.href = `player.html?embed=${embedUrl}`;
}
