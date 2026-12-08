import { Play, Pause } from "lucide-react";
import { formatDuration } from "../utils/formatters";

function SongRow({ song, index, isCurrent, isPlaying, onPlay }) {
  const artistName = song.album?.artist?.name || "Artista";
  const duration = song.duration_formatted || formatDuration(song.duration_seconds);

  return (
    <div
      onClick={onPlay}
      className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800/80 transition-colors cursor-pointer ${
        isCurrent ? "bg-zinc-100 dark:bg-zinc-800/90" : ""
      }`}
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <span className="w-6 text-center text-sm text-zinc-500 dark:text-zinc-400 flex items-center justify-center">
          {isCurrent && isPlaying ? (
            <Pause className="w-4 h-4 text-green-500" />
          ) : isCurrent ? (
            <Play className="w-4 h-4 text-green-500" />
          ) : (
            index + 1
          )}
        </span>

        {song.album?.cover_img && (
          <img
            src={song.album.cover_img}
            alt={song.title}
            className="w-10 h-10 rounded object-cover shrink-0"
          />
        )}

        <div className="min-w-0 flex-1">
          <p
            className={`text-sm font-semibold truncate ${
              isCurrent ? "text-green-600 dark:text-green-400" : "text-zinc-900 dark:text-white"
            }`}
          >
            {song.title}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
            {artistName}
            {song.album?.title ? ` • ${song.album.title}` : ""}
          </p>
        </div>
      </div>

      <span className="text-xs text-zinc-500 dark:text-zinc-400 w-12 text-right font-mono shrink-0">
        {duration}
      </span>
    </div>
  );
}

export default SongRow;
