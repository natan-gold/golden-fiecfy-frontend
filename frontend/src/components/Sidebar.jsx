import { useState } from "react";
import { FaHouseChimney } from "react-icons/fa6";
import { FaSearch, FaBook, FaPlus, FaTrash } from "react-icons/fa";
import { X } from "lucide-react";
import SidebarItem from "./SidebarItem";
import Logo from "./Logo";
import { formatDateBR } from "../utils/formatters";

function Sidebar({
  playlists = [],
  isLoading = false,
  onCreatePlaylist,
  onDeletePlaylist,
  onSelectPlaylist,
  selectedPlaylistId = null,
  onSearchClick,
  mobileOpen = false,
  onCloseMobile,
}) {
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [creating, setCreating] = useState(false);

  async function handleCreate(e) {
    e.preventDefault();
    if (!newName.trim() || !onCreatePlaylist) return;

    setCreating(true);
    const ok = await onCreatePlaylist(newName.trim());
    setCreating(false);

    if (ok) {
      setNewName("");
      setShowForm(false);
    }
  }

  const content = (
    <aside className="w-72 lg:w-full h-full p-2 flex flex-col gap-2 text-zinc-900 dark:text-white bg-zinc-100 dark:bg-black transition-colors">
      <div className="flex items-center justify-between">
        <Logo />
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-2 text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white cursor-pointer"
            aria-label="Fechar menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      <nav className="bg-white dark:bg-[#121212] border border-zinc-200 dark:border-transparent rounded-lg py-3 flex flex-col gap-3">
        <SidebarItem label="Início" iconClass={<FaHouseChimney />} to="/" />
        <SidebarItem
          label="Buscar"
          iconClass={<FaSearch />}
          onClick={() => {
            onSearchClick?.();
            onCloseMobile?.();
          }}
        />
      </nav>

      <section className="bg-white dark:bg-[#121212] border border-zinc-200 dark:border-transparent flex-1 rounded-lg flex flex-col overflow-hidden">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3 text-zinc-500 dark:text-zinc-400">
            <FaBook className="w-5 h-5" />
            <p className="font-semibold text-zinc-900 dark:text-white">Sua Biblioteca</p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            title="Nova playlist"
            className="text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer p-1"
          >
            <FaPlus className="w-4 h-4" />
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="px-3 pb-3 flex gap-2">
            <input
              type="text"
              placeholder="Nome da playlist..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="flex-1 min-w-0 bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-md px-2.5 py-1.5 text-sm text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-green-500"
            />
            <button
              type="submit"
              disabled={creating}
              className="bg-green-500 hover:bg-green-400 text-black text-xs font-bold px-3 rounded-md cursor-pointer disabled:opacity-60"
            >
              Criar
            </button>
          </form>
        )}

        <div className="flex-1 overflow-y-auto px-2 pb-3 flex flex-col gap-1">
          {isLoading ? (
            Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className="h-12 bg-zinc-200 dark:bg-zinc-800/70 rounded animate-pulse mx-1 my-1"
              />
            ))
          ) : playlists.length > 0 ? (
            playlists.map((playlist) => (
              <div
                key={playlist.id}
                onClick={() => {
                  onSelectPlaylist?.(
                    selectedPlaylistId === playlist.id ? null : playlist.id
                  );
                  onCloseMobile?.();
                }}
                className={`flex items-center justify-between gap-2 rounded p-2 hover:bg-zinc-100 dark:hover:bg-[#242424] cursor-pointer ${
                  selectedPlaylistId === playlist.id ? "bg-zinc-100 dark:bg-[#242424]" : ""
                }`}
              >
                <div className="min-w-0">
                  <p className="text-zinc-900 dark:text-white text-sm font-semibold truncate">
                    {playlist.name}
                  </p>
                  <p className="text-zinc-500 dark:text-zinc-400 text-xs truncate">
                    {playlist.songs_count ?? playlist.songs?.length ?? 0} músicas
                    {playlist.created_at ? ` • ${formatDateBR(playlist.created_at)}` : ""}
                  </p>
                </div>

                {onDeletePlaylist && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeletePlaylist(playlist.id);
                    }}
                    title="Excluir playlist"
                    className="text-zinc-400 hover:text-red-500 p-1.5 cursor-pointer shrink-0"
                  >
                    <FaTrash className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            ))
          ) : (
            <div className="p-4 bg-zinc-100 dark:bg-[#242424] m-1 rounded font-semibold flex flex-col items-start gap-1">
              <h3 className="text-sm">Crie sua primeira playlist</h3>
              <p className="font-light text-xs text-zinc-500 dark:text-zinc-400">
                É fácil, vamos te ajudar
              </p>
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="px-4 py-1.5 bg-zinc-900 text-white dark:bg-white dark:text-black text-xs rounded-full mt-3 hover:scale-105 transition-transform cursor-pointer"
              >
                Criar playlist
              </button>
            </div>
          )}
        </div>
      </section>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:block lg:w-72 shrink-0 h-full">{content}</div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/75 lg:hidden flex">
          {content}
          <div className="flex-1" onClick={onCloseMobile} />
        </div>
      )}
    </>
  );
}

export default Sidebar;
