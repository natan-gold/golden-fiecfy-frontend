import logoSpotify from "../assets/spotify_logo.png";

function Logo() {
  return (
    <div className="flex p-2 justify-start items-center gap-3 flex-row">
      <img
        className="w-10 h-10 rounded-full object-cover"
        src={logoSpotify}
        alt="Logo do Golden Fiecfy"
      />
      <h2 className="text-lg font-bold text-zinc-900 dark:text-white">
        <span className="text-amber-500 dark:text-amber-400">Golden</span> Fiecfy
      </h2>
    </div>
  );
}

export default Logo;
