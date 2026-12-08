import { useRef } from "react";
import { formatDuration } from "../utils/formatters";

function ProgressBar({ currentTime, duration, onSeek }) {
  const barRef = useRef(null);
  const percent = duration ? (currentTime / duration) * 100 : 0;

  function handleClick(e) {
    if (!duration || !barRef.current) return;
    const rect = barRef.current.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    onSeek(ratio * duration);
  }

  return (
    <div className="flex flex-row w-full items-center justify-center gap-2">
      <p>{formatDuration(currentTime)}</p>
      <div
        ref={barRef}
        onClick={handleClick}
        className="group w-full bg-zinc-800 h-1 hover:h-2 rounded-full flex items-center cursor-pointer transition-all duration-200"
        style={{
          backgroundImage: `linear-gradient(to right, white ${percent}%, grey ${percent}%)`,
        }}
      />
      <p>{formatDuration(duration)}</p>
    </div>
  );
}

export default ProgressBar;
