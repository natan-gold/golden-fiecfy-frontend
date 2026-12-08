import fallbackTracks from "../data/tracks";

export function normalizeSong(song, index = 0) {
  const fallback = fallbackTracks[index % fallbackTracks.length];

  return {
    id: song.id ?? fallback.id,
    title: song.title || fallback.title,
    artist: song.album?.artist?.name || song.artist || fallback.artist,
    albumTitle: song.album?.title || "",
    durationSeconds: song.duration_seconds ?? 0,
    durationFormatted: song.duration_formatted || "",
    coverUrl: song.album?.cover_img || song.coverUrl || fallback.coverUrl,
    audioUrl: song.audio_path || song.audioUrl || fallback.audioUrl,
  };
}

export function formatDuration(seconds) {
  if (!Number.isFinite(Number(seconds)) || Number(seconds) < 0) {
    return "00:00";
  }

  const total = Math.floor(Number(seconds));
  const min = Math.floor(total / 60).toString().padStart(2, "0");
  const sec = (total % 60).toString().padStart(2, "0");

  return `${min}:${sec}`;
}

export function formatDateBR(isoDate) {
  if (!isoDate) return "";

  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleDateString("pt-BR");
}
