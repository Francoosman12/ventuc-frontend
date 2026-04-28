import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, Mail, Lock, Loader2 } from "lucide-react";
import api from "../api/api";
import { useAuthStore } from "../store/useAuthStore";

const Login = () => {
  const navigate = useNavigate(); // FIX: faltaba esta importación/declaración
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { setAuth } = useAuthStore();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const { data } = await api.post("/auth/login", { email, password });

      setAuth(data.user, data.token);

      // Redirección según rol
      if (data.user.role === "SUPER_ADMIN") {
        navigate("/master-panel");
      } else if (data.user.role === "ADMIN") {
        navigate("/dashboard");
      } else {
        navigate("/pos");
      }
    } catch (err) {
      // Manejo del rate limit (429 - FIX #11 backend)
      if (err.response?.status === 429) {
        setError(
          "Demasiados intentos. Esperá unos minutos antes de volver a intentar.",
        );
      } else {
        setError(
          err.response?.data?.message || "Error al conectar con el servidor",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-purple-heart-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-heart-500 to-purple-heart-700 rounded-3xl shadow-2xl shadow-purple-heart-200 mb-4 animate-bounce-slow">
            <span className="text-white text-4xl font-black">V</span>
          </div>
          <h1 className="text-4xl font-black text-purple-heart-950 tracking-tight">
            VENTUC
          </h1>
          <p className="text-purple-heart-400 font-medium mt-2 text-lg">
            Inicia sesión en tu terminal
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-[2rem] shadow-2xl p-8 border border-purple-heart-100">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm font-medium rounded-r-lg animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="relative">
              <label className="text-sm font-bold text-purple-heart-900 mb-2 block ml-1 uppercase tracking-wider">
                Correo Electrónico
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-purple-heart-300 group-focus-within:text-purple-heart-500 transition-colors" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-11 pr-4 py-4 bg-purple-heart-50 border-2 border-transparent focus:border-purple-heart-300 focus:bg-white rounded-2xl text-purple-heart-900 placeholder-purple-heart-300 transition-all outline-none"
                  placeholder="admin@ventuc.com"
                />
              </div>
            </div>

            <div className="relative">
              <label className="text-sm font-bold text-purple-heart-900 mb-2 block ml-1 uppercase tracking-wider">
                Contraseña
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-purple-heart-300 group-focus-within:text-purple-heart-500 transition-colors" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-11 pr-4 py-4 bg-purple-heart-50 border-2 border-transparent focus:border-purple-heart-300 focus:bg-white rounded-2xl text-purple-heart-900 placeholder-purple-heart-300 transition-all outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button
              disabled={loading}
              className="group relative w-full flex justify-center items-center py-4 bg-gradient-to-r from-purple-heart-600 to-purple-heart-700 text-white rounded-2xl font-bold text-lg hover:shadow-xl hover:shadow-purple-heart-200 active:scale-95 transition-all disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="animate-spin mr-2" />
              ) : (
                <>
                  <LogIn className="w-5 h-5 mr-2" />
                  Acceder
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center mt-8 text-purple-heart-300 text-sm font-semibold uppercase tracking-widest">
          SaaS Compliance ISO 9001:2015
        </p>
      </div>
    </div>
  );
};

export default Login;
