import { ChevronLeft, ChevronRight, Menu, Sun, Moon, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";

function Navbar({ activeFilter = "all", onChangeFilter, onOpenMobileMenu }) {
  const { user, avatar, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    toast.info("Você saiu da conta.");
    navigate("/login");
  }

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  const filters = [
    { key: "all", label: "Todos" },
    { key: "songs", label: "Músicas" },
  ];

  return (
    <header className="sticky top-0 z-20 -mx-4 sm:-mx-6 -mt-4 sm:-mt-6 px-4 sm:px-6 pt-4 pb-3 mb-6 bg-white/85 dark:bg-zinc-900/90 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800/70 flex flex-col gap-3 font-semibold transition-colors">
      <div className="flex justify-between items-center w-full gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Abrir menu"
            className="lg:hidden w-9 h-9 cursor-pointer rounded-full bg-zinc-200 dark:bg-black/70 flex items-center justify-center text-zinc-800 dark:text-white"
          >
            <Menu className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Voltar"
            className="w-8 h-8 cursor-pointer rounded-full bg-zinc-200 dark:bg-black/70 hidden sm:flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => navigate(1)}
            aria-label="Avançar"
            className="w-8 h-8 cursor-pointer rounded-full bg-zinc-200 dark:bg-black/70 hidden sm:flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-2 sm:gap-3 items-center">
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === "dark" ? "Modo claro" : "Modo escuro"}
            aria-label="Alternar tema"
            className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/profile"
            title="Ver perfil do usuário"
            className="flex items-center gap-2 bg-zinc-200/80 dark:bg-black/60 hover:bg-zinc-300/80 dark:hover:bg-zinc-800 pr-3 pl-1 py-1 rounded-full transition-colors"
          >
            {avatar ? (
              <img
                src={avatar}
                alt={user?.name || "Perfil"}
                className="w-7 h-7 rounded-full object-cover"
              />
            ) : (
              <div className="bg-green-500 text-black font-bold w-7 h-7 rounded-full flex items-center justify-center text-sm">
                {initial}
              </div>
            )}
            <span className="hidden sm:inline text-sm text-zinc-900 dark:text-white max-w-28 truncate">
              {user?.name || "Perfil"}
            </span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            title="Sair"
            className="h-9 cursor-pointer bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-800 dark:text-white text-sm font-semibold px-3 rounded-full flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sair</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {filters.map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => onChangeFilter?.(item.key)}
            className={`px-4 py-1 text-sm rounded-full cursor-pointer transition-colors ${
              activeFilter === item.key
                ? "bg-zinc-900 text-white dark:bg-white dark:text-black"
                : "bg-zinc-200 text-zinc-700 hover:bg-zinc-300 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </header>
  );
}

export default Navbar;
