import { useEffect, useState } from "react";
import {
  ShieldAlert,
  Building2,
  Users,
  ToggleLeft,
  ToggleRight,
  Search,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Loader2,
} from "lucide-react";
import api from "../../api/api";
import TenantDetailModal from "../../components/Admin/TenantDetailModal";
import { showError } from "../../utils/messages";

const MasterDashboard = () => {
  const [tenants, setTenants] = useState([]);
  const [stats, setStats] = useState(null);
  const [filter, setFilter] = useState("");
  const [loading, setLoading] = useState(true); // Nuevo estado de carga
  const [selectedTenantData, setSelectedTenantData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFetchingDetail, setIsFetchingDetail] = useState(false); //

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsRes, tenantsRes] = await Promise.all([
          api.get("/master/stats"),
          api.get("/master/tenants"),
        ]);
        setStats(statsRes.data);
        setTenants(tenantsRes.data);
      } catch (error) {
        console.error("Error al cargar Master Data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleToggle = async (id) => {
    try {
      await api.patch(`/master/tenant-toggle/${id}`);
      setTenants(
        tenants.map((t) =>
          t._id === id ? { ...t, isActive: !t.isActive } : t,
        ),
      );
    } catch (error) {
      showError("No se pudo cambiar el estado del comercio");
    }
  };

  // PANTALLA DE CARGA (Para evitar el error de toLocaleString)
  if (loading || !stats) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[60vh] text-purple-heart-500">
        <div className="w-12 h-12 border-4 border-purple-heart-200 border-t-purple-heart-600 rounded-full animate-spin mb-4" />
        <p className="font-black uppercase tracking-widest text-xs">
          Accediendo al Panel de Control Maestro...
        </p>
      </div>
    );
  }

  const openDetails = async (id) => {
    setIsFetchingDetail(true);
    try {
      // Llamamos a la nueva ruta que creamos en el masterController
      const { data } = await api.get(`/master/tenants/${id}`);
      setSelectedTenantData(data); // Guardamos la info (tenant, staff, stats)
      setIsModalOpen(true); // Abrimos el modal
    } catch (error) {
      console.error("No se pudo obtener el detalle", error);
      showError("Error al cargar la información del comercio");
    } finally {
      setIsFetchingDetail(false);
    }
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 lg:p-10 space-y-10 animate-in fade-in duration-700 text-slate-700 relative">
      {/* OVERLAY DE CARGA PARA EL DETALLE (Solo aparece mientras traemos la info del comercio) */}
      {isFetchingDetail && (
        <div className="fixed inset-0 bg-white/20 backdrop-blur-[2px] z-[200] flex items-center justify-center">
          <div className="bg-purple-heart-950 text-white p-6 rounded-3xl shadow-2xl flex items-center gap-4">
            <Loader2 className="animate-spin" size={24} />
            <span className="text-xs font-black uppercase tracking-widest">
              Consultando Expediente...
            </span>
          </div>
        </div>
      )}

      {/* MASTER HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-200 pb-10 gap-6">
        <div>
          <p className="text-[10px] font-black text-purple-heart-500 uppercase tracking-[0.3em] mb-2">
            Infraestructura SaaS Retail-Go
          </p>
          <h1 className="text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter italic">
            GOD MODE.
          </h1>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-[2rem] shadow-2xl flex flex-col items-end min-w-[250px]">
          <p className="text-[9px] font-black uppercase opacity-40 tracking-widest mb-1">
            Volumen Transaccionado Total
          </p>
          <p className="text-4xl font-light tracking-tighter text-purple-heart-200">
            $ {stats?.totalRevenue?.toLocaleString() || "0"}
          </p>
        </div>
      </header>

      {/* KPI GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex items-center justify-between hover:scale-105 transition-transform duration-300">
          <div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
              Comercios
            </p>
            <h3 className="text-4xl font-black text-slate-900 tracking-tight">
              {stats?.totalShops || 0}
            </h3>
          </div>
          <div className="p-4 bg-slate-50 rounded-2xl text-purple-heart-500">
            <Building2 size={30} />
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex items-center justify-between hover:scale-105 transition-transform duration-300">
          <div>
            <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">
              Activos
            </p>
            <h3 className="text-4xl font-black text-emerald-600 tracking-tight">
              {stats?.activeTenants || 0}
            </h3>
          </div>
          <div className="p-4 bg-emerald-50 rounded-2xl text-emerald-500">
            <CheckCircle2 size={30} />
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex items-center justify-between hover:scale-105 transition-transform duration-300">
          <div>
            <p className="text-[10px] font-black text-red-400 uppercase tracking-widest mb-1">
              Suspendidos
            </p>
            <h3 className="text-4xl font-black text-red-600 tracking-tight">
              {stats?.inactiveTenants || 0}
            </h3>
          </div>
          <div className="p-4 bg-red-50 rounded-2xl text-red-500">
            <ShieldAlert size={30} />
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-xl flex items-center justify-between hover:scale-105 transition-transform duration-300">
          <div>
            <p className="text-[10px] font-black text-purple-heart-400 uppercase tracking-widest mb-1">
              Global Staff
            </p>
            <h3 className="text-4xl font-black text-slate-900 tracking-tight">
              {stats?.usersCount || 0}
            </h3>
          </div>
          <div className="p-4 bg-purple-heart-50 rounded-2xl text-purple-heart-600">
            <Users size={30} />
          </div>
        </div>
      </div>

      {/* LISTADO DE TENANTS */}
      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-xl overflow-hidden">
        <div className="p-8 lg:p-10 border-b border-slate-50 flex flex-col md:flex-row justify-between items-center bg-[#fcfdfe] gap-4">
          <h2 className="text-lg font-black uppercase tracking-widest flex items-center gap-3">
            Directorio de Licencias
          </h2>
          <div className="relative group w-full md:w-80">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-purple-heart-500 transition-colors"
              size={16}
            />
            <input
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filtrar por nombre comercial..."
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-xl text-xs font-bold text-slate-600 outline-none focus:ring-2 focus:ring-purple-heart-100 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[9px] font-black text-slate-300 uppercase tracking-[0.2em] border-b border-slate-100">
                <th className="px-10 py-5 font-black uppercase italic tracking-tighter">
                  Negocio / Dueño
                </th>
                <th className="px-10 py-5">Tipo de Negocio</th>
                <th className="px-10 py-5 text-center w-40">Membresía</th>
                <th className="px-10 py-5 text-center">Acceso SaaS</th>
                <th className="px-10 py-5 text-right w-44 font-black">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {tenants
                .filter((t) =>
                  t.name.toLowerCase().includes(filter.toLowerCase()),
                )
                .map((t) => (
                  <tr
                    key={t._id}
                    className="hover:bg-slate-50/80 transition-all group cursor-pointer"
                    onClick={() =>
                      openDetails(t._id)
                    } /* <--- ABRE EL MODAL DE DETALLE */
                  >
                    <td className="px-10 py-7">
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 bg-slate-100 rounded-xl flex items-center justify-center font-black text-slate-400 group-hover:bg-purple-heart-950 group-hover:text-white transition-all shadow-inner border border-white">
                          {t.name.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-800 text-lg leading-none mb-1 tracking-tight group-hover:text-purple-heart-600 transition-colors">
                            {t.name}
                          </span>
                          <p className="text-[9px] text-slate-300 font-bold uppercase tracking-widest flex items-center gap-1.5 mt-1">
                            Haz clic para auditar <ExternalLink size={10} />
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-7">
                      <span className="text-[10px] font-black bg-white border border-slate-100 text-slate-500 px-3 py-1.5 rounded-lg uppercase tracking-tighter group-hover:border-purple-heart-100 group-hover:text-purple-heart-500 transition-all">
                        {t.businessType || "General Retail"}
                      </span>
                    </td>
                    <td className="px-10 py-7 text-center">
                      <span
                        className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase border ${
                          t.plan === "enterprise"
                            ? "bg-amber-100 text-amber-700 border-amber-200"
                            : "bg-purple-heart-50 text-purple-heart-700 border-purple-heart-100"
                        }`}
                      >
                        {t.plan || "BASIC"}
                      </span>
                    </td>
                    <td className="px-10 py-7 text-center font-black">
                      <div
                        className={`inline-flex items-center gap-1.5 text-[9px] uppercase px-2.5 py-1.5 rounded-md border ${t.isActive ? "border-emerald-100 text-emerald-600" : "border-red-100 text-red-500 italic animate-pulse"}`}
                      >
                        {t.isActive ? (
                          <CheckCircle2 size={12} />
                        ) : (
                          <AlertTriangle size={12} />
                        )}
                        {t.isActive ? "Autorizado" : "Restringido"}
                      </div>
                    </td>
                    <td className="px-10 py-7 text-right">
                      {/* 
                         stopPropagation es VITAL aquí para que al habilitar/deshabilitar 
                         NO se abra el modal de detalle automáticamente 
                      */}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggle(t._id);
                        }}
                        className={`transition-all duration-300 p-2 hover:scale-125 ${t.isActive ? "text-purple-heart-600" : "text-slate-300"}`}
                      >
                        {t.isActive ? (
                          <ToggleRight size={44} strokeWidth={1} />
                        ) : (
                          <ToggleLeft size={44} strokeWidth={1} />
                        )}
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* RENDER DEL COMPONENTE MODAL */}
      <TenantDetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        data={selectedTenantData}
      />
    </div>
  );
};

/* const LayoutDashboard = ({ size, className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="7" height="9" x="3" y="3" rx="1" />
    <rect width="7" height="5" x="14" y="3" rx="1" />
    <rect width="7" height="9" x="14" y="12" rx="1" />
    <rect width="7" height="5" x="3" y="16" rx="1" />
  </svg>
); */

export default MasterDashboard;
