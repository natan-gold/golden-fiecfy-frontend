import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, Trash2, Sun, Moon } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";

function Profile() {
  const { user, avatar, updateAvatar, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const initial = user?.name ? user.name.charAt(0).toUpperCase() : "U";

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Selecione um arquivo de imagem válido.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      toast.error("A imagem deve ter no máximo 2 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      updateAvatar(reader.result);
      toast.success("Imagem de perfil salva!");
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveAvatar() {
    updateAvatar("");
    toast.info("Imagem de perfil removida.");
  }

  async function handleLogout() {
    await logout();
    toast.info("Você saiu da conta.");
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-zinc-100 text-zinc-900 dark:bg-black dark:text-white flex items-center justify-center p-4 transition-colors">
      <div className="w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Voltar para o início
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            title={theme === "dark" ? "Ativar modo claro" : "Ativar modo escuro"}
            className="p-2 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 hover:opacity-80 cursor-pointer transition-opacity"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="relative group mb-4">
            {avatar ? (
              <img
                src={avatar}
                alt={user?.name || "Perfil"}
                className="w-28 h-28 rounded-full object-cover border-4 border-green-500 shadow-md"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-green-500 text-black font-bold text-4xl flex items-center justify-center border-4 border-green-400 shadow-md">
                {initial}
              </div>
            )}

            <label
              htmlFor="avatar-upload"
              title="Alterar imagem de perfil"
              className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black flex items-center justify-center shadow-lg cursor-pointer hover:scale-105 transition-transform"
            >
              <Camera className="w-4 h-4" />
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="hidden"
              />
            </label>
          </div>

          {avatar && (
            <button
              type="button"
              onClick={handleRemoveAvatar}
              className="inline-flex items-center gap-1.5 text-xs text-red-500 hover:underline mb-4 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Remover imagem
            </button>
          )}

          <h1 className="text-2xl font-bold">{user?.name || "Usuário"}</h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            {user?.email || "sem e-mail"}
          </p>
        </div>

        <div className="mt-8 bg-zinc-100 dark:bg-zinc-800/70 rounded-xl p-4 flex flex-col gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-zinc-500 dark:text-zinc-400">Nome</span>
            <span className="font-semibold">{user?.name || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500 dark:text-zinc-400">E-mail</span>
            <span className="font-semibold">{user?.email || "-"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500 dark:text-zinc-400">Plano</span>
            <span className="font-semibold text-green-600 dark:text-green-400">Golden Fiecfy</span>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={handleLogout}
            className="px-5 py-2 rounded-full bg-red-500 hover:bg-red-600 text-white text-sm font-bold cursor-pointer transition-colors"
          >
            Sair da conta
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
