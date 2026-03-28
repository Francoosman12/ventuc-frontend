import { useState, useEffect } from "react";
import {
  X,
  Database,
  ShoppingBag,
  Save,
  Edit2,
  Briefcase,
  Award,
  BarChart3,
  TrendingUp,
} from "lucide-react";
import api from "../../api/api";
import { showError, showSucess } from "../../utils/messages";

const TenantDetailModal = ({ isOpen, onClose, data, onRefresh }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [editForm, setEditForm] = useState({
    name: "",
    businessType: "",
    plan: "",
  });

  useEffect(() => {
    if (data?.tenant) {
      setEditForm({
        name: data.tenant.name || "",
        businessType: data.tenant.businessType || "",
        plan: data.tenant.plan || "basic",
      });
    }
  }, [data]);

  if (!isOpen || !data) return null;

  const handleUpdate = async () => {
    setLoading(true);
    try {
      await api.put(`/master/tenants/${data.tenant._id}`, editForm);
      setIsEditing(false);
      if (onRefresh) onRefresh();
      showSucess("✅ Datos actualizados correctamente");
    } catch (error) {
      showError("❌ Error al actualizar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-purple-heart-950/60 backdrop-blur-md z-[200] flex justify-end animate-in fade-in duration-300 font-sans">
      <div className="bg-white w-full max-w-2xl h-full shadow-2xl flex flex-col animate-in slide-in-from-right-full duration-500 overflow-y-auto">
        {/* HEADER TÉCNICO */}
        <div className="bg-purple-heart-950 p-8 text-white">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-[10px] font-black text-purple-heart-400 uppercase tracking-[0.2em] mb-2 leading-none">
                Administración de Plataforma
              </p>
              {isEditing ? (
                <input
                  autoFocus
                  value={editForm.name}
                  onChange={(e) =>
                    setEditForm({ ...editForm, name: e.target.value })
                  }
                  className="bg-purple-heart-900 text-3xl font-black text-white outline-none rounded-xl px-3 py-1 border-b-2 border-purple-heart-500 w-full"
                />
              ) : (
                <h2 className="text-4xl font-black italic uppercase tracking-tighter">
                  {data.tenant.name}
                </h2>
              )}
            </div>
            <button
              onClick={onClose}
              className="p-2 bg-white/5 hover:bg-white/20 rounded-full transition-colors border border-white/10"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex gap-2">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex items-center gap-2 bg-purple-heart-600 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-purple-heart-700 transition-all shadow-lg shadow-purple-heart-900/40"
              >
                <Edit2 size={14} /> Editar Contrato
              </button>
            ) : (
              <button
                onClick={handleUpdate}
                disabled={loading}
                className="flex items-center gap-2 bg-emerald-500 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg"
              >
                {loading ? (
                  "Sincronizando..."
                ) : (
                  <>
                    <Save size={14} /> Guardar Cambios
                  </>
                )}
              </button>
            )}
            {isEditing && (
              <button
                onClick={() => setIsEditing(false)}
                className="px-6 py-2.5 text-xs font-black uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity"
              >
                Cancelar
              </button>
            )}
          </div>
        </div>

        {/* CUERPO AUDITORÍA */}
        <div className="p-8 lg:p-10 space-y-12">
          {/* SECCIÓN 1: AJUSTES SaaS */}
          <div className="space-y-6">
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] flex items-center gap-2 border-l-2 border-purple-heart-200 pl-3">
              Configuración Comercial
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#fcfdfe] rounded-2xl border border-slate-100 focus-within:border-purple-heart-200 transition-all">
                <label className="text-[8px] font-black text-slate-300 uppercase tracking-widest block mb-2">
                  Industria Base
                </label>
                <div className="flex items-center gap-2">
                  <Briefcase size={16} className="text-purple-heart-300" />
                  {isEditing ? (
                    <select
                      value={editForm.businessType}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          businessType: e.target.value,
                        })
                      }
                      className="bg-transparent font-bold text-slate-800 text-sm outline-none w-full cursor-pointer"
                    >
                      <option value="SUPERMERCADO">Supermercado</option>
                      <option value="FERRETERIA">Ferretería</option>
                      <option value="INDUMENTARIA">Boutique Ropa</option>
                      <option value="GASTRONOMIA">Gastronomía</option>
                      <option value="ELECTRO_Y_TECH">Tecnología</option>
                    </select>
                  ) : (
                    <span className="font-bold text-slate-700 text-sm">
                      {data.tenant.businessType}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4 bg-[#fcfdfe] rounded-2xl border border-slate-100">
                <label className="text-[8px] font-black text-slate-300 uppercase tracking-widest block mb-2">
                  Plan Licencia
                </label>
                <div className="flex items-center gap-2">
                  <Award size={16} className="text-purple-heart-300" />
                  {isEditing ? (
                    <select
                      value={editForm.plan}
                      onChange={(e) =>
                        setEditForm({ ...editForm, plan: e.target.value })
                      }
                      className="bg-transparent font-bold text-slate-800 text-sm outline-none w-full"
                    >
                      <option value="basic">Socio Basic</option>
                      <option value="pro">Socio Premium</option>
                      <option value="enterprise">Corporativo</option>
                    </select>
                  ) : (
                    <span className="font-bold text-slate-700 text-sm uppercase">
                      {data.tenant.plan}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SECCIÓN 2: KPIs REALES */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-purple-heart-50/50 p-6 rounded-[2rem] border border-purple-heart-100 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-purple-heart-400 font-black text-[9px] uppercase tracking-widest mb-2">
                <Database size={12} /> Stock Global
              </div>
              <p className="text-3xl font-black text-purple-heart-900 tracking-tighter">
                {data.stats.productsCount}{" "}
                <span className="text-xs font-light text-purple-heart-300">
                  items
                </span>
              </p>
            </div>
            <div className="bg-slate-50 p-6 rounded-[2rem] border border-slate-100 flex flex-col justify-center">
              <div className="flex items-center gap-2 text-slate-300 font-black text-[9px] uppercase tracking-widest mb-2">
                <ShoppingBag size={12} /> Transacciones
              </div>
              <p className="text-3xl font-black text-slate-800 tracking-tighter">
                {data.stats.salesCount}{" "}
                <span className="text-xs font-light text-slate-300">
                  ventas
                </span>
              </p>
            </div>
          </div>

          {/* SECCIÓN 3: PERFORMANCE POR VENDEDOR (DATOS REALES) */}
          <div>
            <div className="flex items-center justify-between mb-8 border-l-2 border-purple-heart-200 pl-3">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] leading-none">
                Rendimiento de Staff / Vendedores
              </h4>
              <BarChart3 size={16} className="text-slate-200" />
            </div>

            <div className="space-y-4">
              {data.staff.map((member) => (
                <div
                  key={member._id}
                  className="flex items-center justify-between p-6 bg-white border border-slate-100 rounded-[2.2rem] hover:bg-[#fcfdfe] hover:shadow-xl hover:shadow-purple-heart-100/20 transition-all group"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-slate-400 group-hover:bg-purple-heart-950 group-hover:text-white transition-all shadow-inner uppercase border-2 border-white">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-base font-black text-slate-800 leading-none group-hover:text-purple-heart-600 transition-colors">
                          {member.name}
                        </p>
                        <span
                          className={`text-[8px] font-black px-1.5 py-0.5 rounded ${member.role === "ADMIN" ? "bg-purple-heart-100 text-purple-heart-600" : "bg-slate-100 text-slate-400"}`}
                        >
                          {member.role}
                        </span>
                      </div>
                      <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-tight italic">
                        {member.email}
                      </p>
                    </div>
                  </div>

                  {/* REPORTE DE VENTA POR USUARIO */}
                  <div className="text-right flex flex-col items-end">
                    <div className="flex items-center gap-1.5 text-emerald-500 mb-1">
                      <TrendingUp size={12} />
                      <span className="text-[10px] font-black uppercase tracking-tighter">
                        Facturación Real
                      </span>
                    </div>
                    <p className="text-2xl font-light text-slate-900 tracking-tighter">
                      $ {member.totalSold?.toLocaleString() || "0"}
                    </p>
                    <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mt-1">
                      {member.salesCount || 0} Tickets generados
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 pb-10">
            <button className="w-full py-4 border-2 border-dashed border-slate-100 rounded-3xl text-slate-300 text-[10px] font-black uppercase tracking-[0.3em] hover:border-purple-heart-200 hover:text-purple-heart-400 transition-all">
              Cerrar Reporte Técnico
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TenantDetailModal;
