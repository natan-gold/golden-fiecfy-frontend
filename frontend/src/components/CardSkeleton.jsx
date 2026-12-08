function CardSkeleton({ count = 4 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-zinc-200 dark:bg-zinc-800/70 rounded-lg p-4 flex flex-col gap-3 animate-pulse"
        >
          <div className="w-full h-44 bg-zinc-300 dark:bg-zinc-700 rounded-xl" />
          <div className="h-5 bg-zinc-300 dark:bg-zinc-700 rounded w-3/4" />
          <div className="h-4 bg-zinc-300 dark:bg-zinc-700 rounded w-1/2" />
        </div>
      ))}
    </div>
  );
}

export default CardSkeleton;
