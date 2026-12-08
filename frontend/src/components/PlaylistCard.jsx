import { Play } from "lucide-react";
import LikeButton from "./LikeButton";

function PlaylistCard({ title, artist, subtitle, coverUrl, onPlay }) {
  return (
    <div
      onClick={onPlay}
      className="group flex flex-col bg-zinc-100 dark:bg-zinc-800/80 rounded-lg p-4 hover:bg-zinc-200/80 dark:hover:bg-zinc-700/80 transition-colors cursor-pointer border border-zinc-200/70 dark:border-transparent"
    >
      <div className="relative w-full mb-3">
        <img
          className="w-full h-44 object-cover rounded-xl border border-zinc-200 dark:border-zinc-700"
          src={coverUrl}
          alt={`Capa de ${title}`}
        />
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPlay?.();
          }}
          aria-label={`Tocar ${title}`}
          className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-green-500 text-black flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all cursor-pointer hover:scale-105"
        >
          <Play fill="black" className="w-4 h-4 ml-0.5" />
        </button>
      </div>

      <h3 className="font-bold text-base text-zinc-900 dark:text-white truncate">{title}</h3>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 truncate">
        {artist || "Artista"}
      </p>

      <div className="flex items-center justify-between mt-3 pt-2 border-t border-zinc-200 dark:border-zinc-700/60">
        <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate max-w-[75%]">
          {subtitle || "Música"}
        </span>
        <div onClick={(e) => e.stopPropagation()}>
          <LikeButton />
        </div>
      </div>
    </div>
  );
}

export default PlaylistCard;
