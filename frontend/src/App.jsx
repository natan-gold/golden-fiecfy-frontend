import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";
import PlaylistCard from "./components/PlaylistCard";
import SongRow from "./components/SongRow";
import CardSkeleton from "./components/CardSkeleton";
import Navbar from "./components/Navbar";
import { useAuth } from "./contexts/AuthContext";
import { usePlayer } from "./contexts/PlayerContext";
import api from "./services/api";
import fallbackTracks from "./data/tracks";

function App() {
  const { user } = useAuth();
  const { currentTrack, isPlaying, playSong } = usePlayer();

  const [playlists, setPlaylists] = useState([]);
  const [deezerChart, setDeezerChart] = useState([]);
  const [deezerTracks, setDeezerTracks] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedPlaylistId, setSelectedPlaylistId] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [reloadTick, setReloadTick] = useState(0);

  const searchInputRef = useRef(null);

  useEffect(() => {
    let ignore = false;

    async function loadCatalog() {
      try {
        const [playlistsRes, chartRes] = await Promise.all([
          api.get("/playlists"),
          api.get("/deezer/chart"),
        ]);

        if (ignore) return;
        setPlaylists(playlistsRes.data?.data || []);
        setDeezerChart(chartRes.data?.data || []);
        setErrorMsg("");
      } catch (error) {
        if (ignore) return;
        console.error("Erro ao carregar dados da API:", error);
        const msg = "Não foi possível conectar com o servidor. Verifique se o Back-end está ligado.";
        setErrorMsg(msg);
        toast.error(msg);
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      ignore = true;
    };
  }, [reloadTick]);

  useEffect(() => {
    const query = searchTerm.trim();

    if (!query) {
      return;
    }

    let ignore = false;
    const timer = setTimeout(async () => {
      try {
        setIsSearching(true);
        const response = await api.get("/deezer/search", { params: { q: query } });
        if (!ignore) {
          setDeezerTracks(response.data?.data || []);
        }
      } catch {
        if (!ignore) {
          setDeezerTracks([]);
        }
      } finally {
        if (!ignore) {
          setIsSearching(false);
        }
      }
    }, 400);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [searchTerm]);

  function handleRetry() {
    setIsLoading(true);
    setErrorMsg("");
    setReloadTick((prev) => prev + 1);
  }

  async function handleCreatePlaylist(name) {
    try {
      const response = await api.post("/playlists", { name });
      const created = response.data?.data || response.data;
      setPlaylists((prev) => [created, ...prev]);
      toast.success(`Playlist "${created.name}" criada!`);
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Erro ao criar playlist.");
      return false;
    }
  }

  async function handleDeletePlaylist(id) {
    try {
      await api.delete(`/playlists/${id}`);
      setPlaylists((prev) => prev.filter((item) => item.id !== id));
      if (selectedPlaylistId === id) {
        setSelectedPlaylistId(null);
      }
      toast.success("Playlist movida para a lixeira.");
    } catch {
      toast.error("Não foi possível excluir a playlist.");
    }
  }

  const selectedPlaylist = playlists.find((pl) => pl.id === selectedPlaylistId) || null;
  const query = searchTerm.trim();
  const visibleTracks = selectedPlaylist
    ? selectedPlaylist.songs || []
    : query
      ? deezerTracks
      : deezerChart;

  const featuredCards = fallbackTracks;

  return (
    <div className="flex flex-col bg-zinc-100 text-zinc-900 dark:bg-black dark:text-white h-screen overflow-hidden transition-colors">
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          playlists={playlists}
          isLoading={isLoading}
          onCreatePlaylist={handleCreatePlaylist}
          onDeletePlaylist={handleDeletePlaylist}
          onSelectPlaylist={setSelectedPlaylistId}
          selectedPlaylistId={selectedPlaylistId}
          onSearchClick={() => searchInputRef.current?.focus()}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <main className="flex-1 bg-white dark:bg-zinc-900 rounded-lg m-2 p-4 sm:p-6 overflow-y-auto border border-zinc-200 dark:border-zinc-800/60 transition-colors">
          <Navbar
            activeFilter={activeFilter}
            onChangeFilter={setActiveFilter}
            onOpenMobileMenu={() => setMobileMenuOpen(true)}
          />

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <h1 className="text-2xl font-bold">Boa tarde, {user?.name || "Usuário"}</h1>

            <input
              ref={searchInputRef}
              className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 px-4 py-2 rounded-full w-full sm:max-w-xs text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              type="text"
              placeholder="Buscar música ou artista..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {errorMsg ? (
            <div className="bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 rounded-xl p-8 text-center my-6">
              <p className="text-lg font-semibold mb-2">Ops! Algo deu errado</p>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-5">{errorMsg}</p>
              <button
                type="button"
                onClick={handleRetry}
                className="bg-green-500 hover:bg-green-400 text-black font-bold px-5 py-2 rounded-full cursor-pointer transition-colors"
              >
                Tentar novamente
              </button>
            </div>
          ) : isLoading ? (
            <div className="flex flex-col gap-8">
              <CardSkeleton count={4} />
              <div className="flex flex-col gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-12 bg-zinc-200 dark:bg-zinc-800/70 rounded-lg animate-pulse"
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-8">
              {activeFilter === "all" && !selectedPlaylist && !query && (
                <section>
                  <h2 className="text-xl font-bold mb-4">Destaques para você</h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                    {featuredCards.map((track) => (
                      <PlaylistCard
                        key={track.id}
                        title={track.title}
                        artist={track.artist}
                        coverUrl={track.coverUrl}
                        subtitle={track.artist}
                        onPlay={() => playSong(track, featuredCards)}
                      />
                    ))}
                  </div>
                </section>
              )}

              <section>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl font-bold">
                    {selectedPlaylist
                      ? `Playlist: ${selectedPlaylist.name}`
                      : query
                        ? `Resultados para "${query}"`
                        : "Músicas"}
                  </h2>
                  <div className="flex items-center gap-3">
                    {isSearching && (
                      <span className="text-xs text-green-500 font-semibold">Buscando...</span>
                    )}
                    {selectedPlaylist && (
                      <button
                        type="button"
                        onClick={() => setSelectedPlaylistId(null)}
                        className="text-xs text-green-600 dark:text-green-400 hover:underline cursor-pointer"
                      >
                        Ver todas as músicas
                      </button>
                    )}
                  </div>
                </div>

                {visibleTracks.length > 0 ? (
                  <div className="flex flex-col gap-1">
                    {visibleTracks.map((track, index) => (
                      <SongRow
                        key={track.id}
                        song={track}
                        index={index}
                        isCurrent={currentTrack?.id === track.id}
                        isPlaying={isPlaying}
                        onPlay={() => playSong(track, visibleTracks)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-zinc-100 dark:bg-zinc-800/50 rounded-lg p-6 text-center text-zinc-500 dark:text-zinc-400 text-sm">
                    {isSearching ? "Buscando músicas..." : "Nenhuma música encontrada."}
                  </div>
                )}
              </section>
            </div>
          )}
        </main>
      </div>

      <Player />
    </div>
  );
}

export default App;
