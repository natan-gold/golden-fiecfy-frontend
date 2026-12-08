import { createContext, useContext, useRef, useState } from "react";
import fallbackTracks from "../data/tracks";
import { normalizeSong } from "../utils/formatters";

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [queue, setQueue] = useState(fallbackTracks);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const shouldAutoplay = useRef(false);

  const currentTrack = queue[currentIndex] || fallbackTracks[0];

  function playSong(song, newQueue = null) {
    if (Array.isArray(newQueue) && newQueue.length > 0) {
      const normalizedQueue = newQueue.map((item, idx) => normalizeSong(item, idx));
      const foundIndex = normalizedQueue.findIndex((item) => item.id === song.id);
      shouldAutoplay.current = true;
      setQueue(normalizedQueue);
      setCurrentIndex(foundIndex >= 0 ? foundIndex : 0);
      return;
    }

    const normalized = normalizeSong(song, currentIndex);
    shouldAutoplay.current = true;
    setQueue([normalized]);
    setCurrentIndex(0);
  }

  function goToTrack(index, autoplay = isPlaying) {
    if (queue.length === 0) return;
    shouldAutoplay.current = autoplay;
    setCurrentIndex((index + queue.length) % queue.length);
  }

  function nextTrack(autoplay = isPlaying) {
    goToTrack(currentIndex + 1, autoplay);
  }

  function prevTrack(autoplay = isPlaying) {
    goToTrack(currentIndex - 1, autoplay);
  }

  return (
    <PlayerContext.Provider
      value={{
        queue,
        setQueue,
        currentIndex,
        currentTrack,
        isPlaying,
        setIsPlaying,
        shouldAutoplay,
        playSong,
        goToTrack,
        nextTrack,
        prevTrack,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePlayer() {
  return useContext(PlayerContext);
}
