import { useEffect, useRef, useState } from "react";
import ProgressBar from "./ProgressBar";
import { usePlayer } from "../contexts/PlayerContext";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Shuffle,
  Repeat,
} from "lucide-react";

function Player() {
  const audioRef = useRef(null);
  const {
    currentTrack,
    isPlaying,
    setIsPlaying,
    shouldAutoplay,
    nextTrack,
    prevTrack,
  } = usePlayer();

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);

  async function togglePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
      } catch (err) {
        console.error("Não foi possível tocar:", err);
      }
    } else {
      audio.pause();
    }
  }

  useEffect(() => {
    if (shouldAutoplay.current && audioRef.current) {
      audioRef.current.play().catch(() => {});
    }
  }, [currentTrack?.id, currentTrack?.audioUrl, shouldAutoplay]);

  function seek(seconds) {
    if (!audioRef.current) return;
    audioRef.current.currentTime = seconds;
    setCurrentTime(seconds);
  }

  function changeVolume(e) {
    const v = Number(e.target.value);
    if (audioRef.current) {
      audioRef.current.volume = v;
    }
    setVolume(v);
  }

  useEffect(() => {
    if (!("mediaSession" in navigator) || !currentTrack) return;

    navigator.mediaSession.metadata = new MediaMetadata({
      title: currentTrack.title,
      artist: currentTrack.artist,
      artwork: currentTrack.coverUrl ? [{ src: currentTrack.coverUrl }] : [],
    });

    navigator.mediaSession.setActionHandler("play", () => audioRef.current?.play());
    navigator.mediaSession.setActionHandler("pause", () => audioRef.current?.pause());
    navigator.mediaSession.setActionHandler("nexttrack", () => nextTrack(true));
    navigator.mediaSession.setActionHandler("previoustrack", () => prevTrack(true));
  }, [currentTrack, nextTrack, prevTrack]);

  return (
    <footer className="min-h-20 bg-white dark:bg-black border-t border-zinc-200 dark:border-zinc-800 px-3 sm:px-4 py-2 flex flex-col sm:flex-row items-center justify-between gap-2 font-bold transition-colors">
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        onLoadStart={() => {
          setCurrentTime(0);
          setDuration(0);
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => nextTrack(true)}
        onError={(e) => {
          console.error("Erro ao carregar o áudio:", e.currentTarget.error);
        }}
      />

      <div className="flex items-center gap-3 w-full sm:w-1/3 min-w-0">
        <div className="w-12 h-12 sm:w-14 sm:h-14 bg-zinc-200 dark:bg-zinc-800 rounded shrink-0 overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src={currentTrack.coverUrl}
            alt={currentTrack.title}
          />
        </div>
        <div className="flex flex-col min-w-0">
          <strong className="text-sm text-zinc-900 dark:text-white truncate">
            {currentTrack.title}
          </strong>
          <span className="text-xs text-zinc-500 dark:text-zinc-400 font-normal truncate">
            {currentTrack.artist}
          </span>
        </div>
      </div>

      <div className="w-full sm:w-1/3 flex justify-center items-center flex-col gap-1.5">
        <div className="flex items-center justify-center gap-2">
          <button
            type="button"
            className="hidden sm:flex group cursor-pointer w-8 h-8 rounded-full items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-green-500 transition-colors"
            aria-label="Aleatório"
          >
            <Shuffle className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => prevTrack(isPlaying)}
            className="cursor-pointer w-8 h-8 rounded-full flex items-center justify-center text-zinc-800 dark:text-white hover:text-green-500 transition-colors"
            aria-label="Anterior"
          >
            <SkipBack fill="currentColor" className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={togglePlay}
            className="flex cursor-pointer items-center w-8 h-8 rounded-full justify-center bg-zinc-900 text-white dark:bg-white dark:text-black hover:scale-105 transition-transform hover:bg-green-500 dark:hover:bg-green-400"
            aria-label={isPlaying ? "Pausar" : "Tocar"}
          >
            {isPlaying ? (
              <Pause fill="currentColor" className="w-4 h-4" />
            ) : (
              <Play fill="currentColor" className="w-4 h-4 ml-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => nextTrack(isPlaying)}
            className="cursor-pointer w-8 h-8 rounded-full flex items-center justify-center text-zinc-800 dark:text-white hover:text-green-500 transition-colors"
            aria-label="Próxima"
          >
            <SkipForward fill="currentColor" className="w-4 h-4" />
          </button>

          <button
            type="button"
            className="hidden sm:flex cursor-pointer w-8 h-8 rounded-full items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-green-500 transition-colors"
            aria-label="Repetir"
          >
            <Repeat className="w-4 h-4" />
          </button>
        </div>

        <div className="w-full max-w-md text-xs text-zinc-500 dark:text-zinc-400 font-normal">
          <ProgressBar currentTime={currentTime} duration={duration} onSeek={seek} />
        </div>
      </div>

      <div className="hidden lg:flex items-center justify-end gap-2 w-1/3 opacity-85">
        <Volume2 className="w-5 h-5 text-zinc-700 dark:text-white" />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={changeVolume}
          aria-label="Volume"
          className="w-24 accent-green-500 cursor-pointer"
        />
      </div>
    </footer>
  );
}

export default Player;
