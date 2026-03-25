import { useState } from "react";
import {
  Home,
  Package,
  ShoppingCart,
  Users,
  Truck,
  CreditCard,
  LogOut,
  Settings,
  Receipt,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  // Estado para manejar qué menús desplegables están abiertos
  // Detectamos la ruta actual para que el menú se abra solo al recargar si estás dentro de una opción
  const [openMenus, setOpenMenus] = useState({
    productos:
      location.pathname.includes("/inventory") ||
      location.pathname.includes("/categories"),
    finanzas: location.pathname.includes("/finance"),
  });

  const toggleMenu = (menu) => {
    setOpenMenus((prev) => ({ ...prev, [menu]: !prev[menu] }));
  };

  // Función para detectar si un link es el activo
  const isActive = (path) => location.pathname === path;

  // Roles que pueden ver las herramientas de gestión de local
  const isManagement = user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";

  return (
    <aside className="w-72 h-screen bg-purple-heart-950 text-white flex flex-col sticky top-0 border-r border-purple-heart-900 shadow-2xl shrink-0 z-50 font-sans">
      {/* BRANDING / LOGO */}
      <div className="p-8 text-center border-b border-purple-heart-900">
        <h2 className="text-3xl font-black bg-gradient-to-r from-purple-heart-300 to-white bg-clip-text text-transparent italic tracking-tighter uppercase">
          VENTUC
        </h2>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        {/* --- SECCIÓN MASTER (SOLO SUPER_ADMIN) --- */}
        {user?.role === "SUPER_ADMIN" && (
          <div className="mb-4">
            <p className="px-6 mb-2 text-[10px] font-black text-purple-heart-500 uppercase tracking-widest opacity-50">
              SaaS Control
            </p>
            <button
              onClick={() => navigate("/master-panel")}
              className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold ${
                isActive("/master-panel")
                  ? "bg-purple-heart-600 shadow-lg text-white"
                  : "bg-purple-heart-900/30 text-purple-heart-300 hover:text-white"
              }`}
            >
              <ShieldCheck size={20} className="text-purple-heart-100" />
              <span className="text-sm">CONTROL MAESTRO</span>
            </button>
          </div>
        )}

        {/* --- SECCIÓN ADMINISTRACIÓN DEL LOCAL --- */}
        {isManagement && (
          <>
            <p className="px-6 mt-4 mb-2 text-[10px] font-black text-purple-heart-500 uppercase tracking-widest opacity-50">
              Analítica y Gestión
            </p>

            {/* INICIO / DASHBOARD (RUTA CAMBIADA A /dashboard) */}
            <button
              onClick={() => navigate("/dashboard")}
              className={`w-full flex items-center gap-4 px-6 py-3.5 rounded-2xl transition-all font-bold ${
                isActive("/dashboard")
                  ? "bg-purple-heart-600 shadow-lg text-white"
                  : "text-purple-heart-300 hover:bg-purple-heart-800/50 hover:text-white"
              }`}
            >
              <Home size={20} />
              <span className="text-sm tracking-tight">Dashboard General</span>
            </button>

            {/* GRUPO PRODUCTOS */}
            <div>
              <button
                onClick={() => toggleMenu("productos")}
                className={`w-full flex items-center justify-between gap-4 px-6 py-3.5 rounded-2xl font-bold transition-all ${
                  location.pathname.includes("/inventory") ||
                  location.pathname.includes("/categories")
                    ? "text-white"
                    : "text-purple-heart-300 hover:bg-purple-heart-800/50 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-4">
                  <Package size={20} />
                  <span className="text-sm tracking-tight">Catálogo</span>
                </div>
                {openMenus.productos ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>

              <div
                className={`mt-1 ml-6 space-y-1 overflow-hidden transition-all duration-300 ${
                  openMenus.productos ? "max-h-40" : "max-h-0"
                }`}
              >
                <button
                  onClick={() => navigate("/inventory")}
                  className={`w-full text-left px-6 py-2.5 rounded-xl text-xs font-bold transition-all border-l-2 ${
                    isActive("/inventory")
                      ? "border-purple-heart-400 bg-purple-heart-800/40 text-white"
                      : "border-transparent text-purple-heart-400 hover:text-white"
                  }`}
                >
                  Inventario Master
                </button>
                <button
                  onClick={() => navigate("/categories")}
                  className={`w-full text-left px-6 py-2.5 rounded-xl text-xs font-bold transition-all border-l-2 ${
                    isActive("/categories")
                      ? "border-purple-heart-400 bg-purple-heart-800/40 text-white"
                      : "border-transparent text-purple-heart-400 hover:text-white"
                  }`}
                >
                  Categorías
                </button>
              </div>
            </div>

            {/* GRUPO FINANZAS */}
            <div>
              <button
                onClick={() => toggleMenu("finanzas")}
                className={`w-full flex items-center justify-between gap-4 px-6 py-3.5 rounded-2xl font-bold transition-all ${
                  location.pathname.includes("/finance")
                    ? "text-white"
                    : "text-purple-heart-300 hover:bg-purple-heart-800/50 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-4">
                  <CreditCard size={20} />
                  <span className="text-sm">Finanzas</span>
                </div>
                {openMenus.finanzas ? (
                  <ChevronUp size={16} />
                ) : (
                  <ChevronDown size={16} />
                )}
              </button>

              <div
                className={`mt-1 ml-6 space-y-1 overflow-hidden transition-all duration-300 ${
                  openMenus.finanzas ? "max-h-40" : "max-h-0"
                }`}
              >
                <button
                  onClick={() => navigate("/finance")}
                  className={`w-full text-left px-6 py-2.5 rounded-xl text-xs font-bold transition-all border-l-2 ${
                    isActive("/finance")
                      ? "border-purple-heart-400 bg-purple-heart-800/40 text-white"
                      : "border-transparent text-purple-heart-400 hover:text-white"
                  }`}
                >
                  Informes Diarios
                </button>
                <button
                  onClick={() => navigate("/finance/sales")}
                  className={`w-full text-left px-6 py-2.5 rounded-xl text-xs font-bold transition-all border-l-2 ${
                    isActive("/finance/sales")
                      ? "border-purple-heart-400 bg-purple-heart-800/40 text-white"
                      : "border-transparent text-purple-heart-400 hover:text-white"
                  }`}
                >
                  Libro de Ventas
                </button>
              </div>
            </div>
          </>
        )}

        {/* --- SECCIÓN OPERATIVA --- */}
        <p className="px-6 mt-4 mb-2 text-[10px] font-black text-purple-heart-500 uppercase tracking-widest opacity-50">
          Terminal POS
        </p>

        <button
          onClick={() => navigate("/pos")}
          className={`w-full flex items-center gap-4 px-6 py-3.5 rounded-2xl transition-all font-bold ${
            isActive("/pos")
              ? "bg-purple-heart-600 shadow-lg text-white"
              : "text-purple-heart-300 hover:bg-purple-heart-800/50 hover:text-white"
          }`}
        >
          <ShoppingCart size={20} />
          <span className="text-sm tracking-tight">Vender Ahora</span>
        </button>

        {/* PROVEEDORES */}
        <button
          onClick={() => navigate("/suppliers")}
          className={`w-full flex items-center gap-4 px-6 py-3.5 rounded-2xl transition-all font-bold ${
            isActive("/suppliers")
              ? "bg-purple-heart-600 shadow-lg text-white"
              : "text-purple-heart-300 hover:bg-purple-heart-800/50 hover:text-white"
          }`}
        >
          <Truck size={20} />
          <span className="text-sm tracking-tight">Proveedores B2B</span>
        </button>

        {/* AJUSTES FINALES (SOLO ADMIN) */}
        {isManagement && (
          <>
            <p className="px-6 mt-6 mb-2 text-[10px] font-black text-purple-heart-500 uppercase tracking-widest opacity-50">
              Ajustes Sistema
            </p>
            <button
              onClick={() => navigate("/staff")}
              className={`w-full flex items-center gap-4 px-6 py-3.5 rounded-2xl transition-all font-bold ${isActive("/staff") ? "bg-purple-heart-600 shadow-lg text-white" : "text-purple-heart-300 hover:bg-purple-heart-800/50 hover:text-white"}`}
            >
              <Users size={20} />
              <span className="text-sm">Personal y Roles</span>
            </button>
            <button
              onClick={() => navigate("/settings")}
              className={`w-full flex items-center gap-4 px-6 py-3.5 rounded-2xl transition-all font-bold ${isActive("/settings") ? "bg-purple-heart-600 shadow-lg text-white" : "text-purple-heart-300 hover:bg-purple-heart-800/50 hover:text-white"}`}
            >
              <Settings size={20} />
              <span className="text-sm">Configuración</span>
            </button>
          </>
        )}
      </nav>

      {/* FOOTER: Perfil y Salida */}
      <div className="p-6 border-t border-purple-heart-900 bg-purple-heart-950/50">
        <div className="flex items-center gap-4 px-2 mb-4">
          <div className="w-10 h-10 bg-purple-heart-500 text-white rounded-xl flex items-center justify-center font-black shadow-inner">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-black text-white truncate uppercase leading-none mb-1">
              {user?.name}
            </p>
            <span className="text-[9px] font-bold text-purple-heart-400 uppercase bg-purple-heart-900/50 px-2 py-0.5 rounded border border-purple-heart-800 tracking-widest">
              {user?.role}
            </span>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white/5 hover:bg-red-500 text-purple-heart-400 hover:text-white rounded-xl transition-all font-black text-[10px] uppercase tracking-widest border border-white/5"
        >
          <LogOut size={14} /> Salir del sistema
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
