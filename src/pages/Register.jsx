import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  Building2,
  User,
  Mail,
  Lock,
  Briefcase,
  ArrowRight,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import api from "../api/api";
import { useAuthStore } from "../store/useAuthStore";

const Register = () => {
  const navigate = useNavigate();
  const { setAuth } = useAuthStore();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    companyName: "",
    adminName: "",
    email: "",
    password: "",
    businessType: "", // Importante para el Onboarding automático
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.businessType) {
      setError("Por favor, selecciona el rubro de tu negocio");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const { data } = await api.post("/auth/register", formData);
      setAuth(data.user, data.token);

      // Como es un registro exitoso de ADMIN, va al Dashboard Principal
      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Error en el servidor al crear la cuenta",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f7f9] flex items-center justify-center p-6">
      <div className="max-w-[1000px] w-full bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:flex-row h-full md:h-[700px]">
        {/* LADO IZQUIERDO: INFORMACIÓN / BRANDING */}
        <div className="w-full md:w-5/12 bg-purple-heart-950 p-12 text-white flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-black italic tracking-tighter mb-6">
              VENTUC
            </h2>
            <p className="text-purple-heart-300 font-medium text-lg leading-relaxed">
              Únete a la red SaaS que está transformando la gestión minorista en
              Argentina.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="bg-purple-heart-800 p-2 rounded-xl text-purple-heart-300">
                <CheckCircle2 size={18} />
              </div>
              <p className="text-sm font-bold text-purple-heart-100">
                Infraestructura multi-tenant segura.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-purple-heart-800 p-2 rounded-xl text-purple-heart-300">
                <CheckCircle2 size={18} />
              </div>
              <p className="text-sm font-bold text-purple-heart-100">
                Configuración automática por rubro.
              </p>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-purple-heart-800 p-2 rounded-xl text-purple-heart-300">
                <CheckCircle2 size={18} />
              </div>
              <p className="text-sm font-bold text-purple-heart-100">
                Cumplimiento norma ISO 9001.
              </p>
            </div>
          </div>

          <p className="text-[10px] font-black uppercase text-purple-heart-600 tracking-widest">
            Power by Ventuc Frame
          </p>
        </div>

        {/* LADO DERECHO: FORMULARIO */}
        <div className="w-full md:w-7/12 p-8 md:p-14 overflow-y-auto custom-scrollbar">
          <div className="mb-10 text-center md:text-left">
            <h1 className="text-4xl font-black text-slate-800 tracking-tight leading-none mb-2">
              Comienza Hoy <span className="text-purple-heart-600">.</span>
            </h1>
            <p className="text-slate-400 font-medium italic">
              Crea la instancia de control para tu comercio
            </p>
          </div>

          {error && (
            <p className="mb-6 p-4 bg-red-50 text-red-500 rounded-2xl text-xs font-black uppercase border border-red-100 text-center">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">
                  Nombre Empresa
                </label>
                <div className="relative">
                  <Building2
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  />
                  <input
                    required
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-purple-heart-100 font-bold text-slate-700"
                    placeholder="Negocio S.A."
                    onChange={(e) =>
                      setFormData({ ...formData, companyName: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">
                  Admin Principal
                </label>
                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  />
                  <input
                    required
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-purple-heart-100 font-bold text-slate-700"
                    placeholder="Nombre completo"
                    onChange={(e) =>
                      setFormData({ ...formData, adminName: e.target.value })
                    }
                  />
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">
                Correo Electrónico
              </label>
              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                />
                <input
                  required
                  type="email"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-purple-heart-100 font-bold text-slate-700"
                  placeholder="admin@tienda.com"
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Reemplaza el bloque del select de Rubro por este */}
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">
                Estructura Inicial (Rubro)
              </label>
              <div className="relative">
                <Briefcase
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 z-10"
                />
                <select
                  required
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-purple-heart-100 font-bold text-slate-700 cursor-pointer appearance-none relative z-0"
                  value={formData.businessType}
                  onChange={(e) =>
                    setFormData({ ...formData, businessType: e.target.value })
                  }
                >
                  <option value="">Selecciona tu nicho comercial</option>
                  <option value="SUPERMERCADO">
                    🛒 Supermercado / Almacén
                  </option>
                  <option value="FERRETERIA">🛠️ Ferretería / Corralón</option>
                  <option value="INDUMENTARIA">
                    👗 Boutique de Ropa / Calzado
                  </option>
                  <option value="GASTRONOMIA">
                    🍳 Gastronomía / Restaurante
                  </option>
                  <option value="ELECTRO_Y_TECH">
                    💻 Electro y Tecnología
                  </option>
                  <option value="RETAIL_GENERICO">
                    📦 Comercio General (Vacío)
                  </option>
                </select>

                {/* Adorno visual: Flechita custom para el select */}
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-2 tracking-widest">
                Establecer Contraseña
              </label>
              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                />
                <input
                  required
                  type="password"
                  title="Minimo 8 caracteres"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 rounded-2xl outline-none focus:ring-2 focus:ring-purple-heart-100 font-bold text-slate-700"
                  placeholder="••••••••"
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
              </div>
            </div>

            <button
              disabled={loading}
              className="w-full py-5 bg-purple-heart-600 text-white rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl shadow-purple-heart-200 hover:bg-purple-heart-700 transition-all active:scale-95 flex justify-center items-center gap-3"
            >
              {loading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  Finalizar y Crear Comercio <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs font-bold text-slate-400">
            ¿Ya tienes una licencia?{" "}
            <Link to="/login" className="text-purple-heart-600 underline">
              Inicia Sesión aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
