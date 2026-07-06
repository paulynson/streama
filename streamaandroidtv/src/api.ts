const BASE = 'https://streamed.pk';

export const fetchMatches = () =>
  fetch(`${BASE}/api/matches/football`).then(r => r.json());

export const fetchStreams = (source: string, id: string) =>
  fetch(`${BASE}/api/stream/${source}/${id}`).then(r => r.json());

export const badgeUrl = (badge: string) =>
  `${BASE}/api/images/proxy/${badge}.webp`;

export const posterUrl = (poster: string) => `${BASE}${poster}`;
