import { useEffect } from "react";
import {
  Package,
  ShoppingCart,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Award,
  Trophy,
  ChevronRight,
  UserCheck,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useDashboardStore } from "../store/useDashboardStore";
import { useSaleStore } from "../store/useSaleStore"; // Asegúrate de tener este import

const StatCard = ({ icon: Icon, title, value, detail, colorClass, trend }) => (
  <div className="bg-white p-6 rounded-[2rem] border border-purple-heart-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-44">
    <div className="flex justify-between items-start">
      <div className={`p-3 rounded-2xl ${colorClass} text-white shadow-lg`}>
        <Icon size={24} />
      </div>
      {trend && (
        <span className="flex items-center text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg uppercase">
          {trend}
        </span>
      )}
    </div>
    <div className="mt-4">
      <p className="text-purple-heart-400 font-bold uppercase text-[10px] tracking-widest">
        {title}
      </p>
      <h3 className="text-3xl font-black text-purple-heart-950 mt-1 leading-none">
        {value}
      </h3>
      <p className="text-[10px] text-purple-heart-300 mt-2 font-bold uppercase tracking-tighter leading-tight">
        {detail}
      </p>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuthStore();
  const { summary, fetchSummary, loading: dashLoading } = useDashboardStore();
  const {
    sellersStats,
    fetchSellersStats,
    loading: salesLoading,
  } = useSaleStore();

  useEffect(() => {
    fetchSummary();
    fetchSellersStats();
  }, []);

  // Obtenemos al empleado estrella (el primero de la lista que devuelve el backend)
  const topSeller =
    sellersStats && sellersStats.length > 0 ? sellersStats[0] : null;

  if (dashLoading || !summary) {
    return (
      <div className="h-full flex items-center justify-center min-h-[80vh] text-purple-heart-600">
        <Loader2 className="animate-spin" size={48} />
      </div>
    );
  }

  return (
    <div className="max-w-[1600px] mx-auto p-4 lg:p-10 space-y-10 animate-in fade-in duration-700 text-slate-700">
      {/* HEADER */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-5xl font-black text-purple-heart-950 tracking-tighter italic">
            HUB <span className="text-purple-heart-400">/</span>{" "}
            {user?.name.split(" ")[0]}
          </h1>
          <p className="text-purple-heart-400 font-medium text-lg mt-1 italic">
            Inteligencia de Negocios y Control de Procesos ISO 9001
          </p>
        </div>

        <div className="hidden lg:flex items-center gap-4 bg-white p-5 rounded-[2rem] border border-purple-heart-100 shadow-sm">
          <div className="text-right">
            <p className="text-[9px] font-black text-purple-heart-300 uppercase leading-none mb-1">
              Status de Red
            </p>
            <p className="text-sm font-bold text-slate-800 uppercase tracking-tighter">
              Nodo Central Online
            </p>
          </div>
          <CheckCircle2
            className="text-emerald-500"
            size={32}
            strokeWidth={3}
          />
        </div>
      </header>

      {/* KPI GRID CON SECCIÓN DE EMPLEADO */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          icon={DollarSign}
          title="Facturación Hoy"
          value={`$${summary.revenueToday.toLocaleString()}`}
          detail={`${summary.salesTodayCount} transacciones liquidadas`}
          trend="Real-Time"
          colorClass="bg-purple-heart-950"
        />

        {/* KPI DEL EMPLEADO LÍDER */}
        <StatCard
          icon={Trophy}
          title="Mejor Desempeño"
          value={topSeller ? topSeller.name.split(" ")[0] : "---"}
          detail={
            topSeller
              ? `Generó $${topSeller.totalRevenue.toLocaleString()}`
              : "Calculando..."
          }
          trend="Ranking #1"
          colorClass="bg-purple-heart-600"
        />

        <StatCard
          icon={Package}
          title="Inventario"
          value={summary.totalStock.toLocaleString()}
          detail="Unidades físicas en planta"
          colorClass="bg-slate-700"
        />
        <StatCard
          icon={AlertTriangle}
          title="Alertas Stock"
          value={summary.criticalStockCount.toString().padStart(2, "0")}
          detail="Requieren reposición inmediata"
          trend="Critical"
          colorClass={
            summary.criticalStockCount > 0 ? "bg-red-500" : "bg-slate-400"
          }
        />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* GRÁFICO (9 de 12 col) */}
        <div className="lg:col-span-8 bg-white p-10 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col min-h-[480px]">
          <div className="flex justify-between items-center mb-12">
            <h3 className="text-xl font-black text-slate-800 uppercase italic tracking-tighter">
              Flujo Semanal de Facturación
            </h3>
            <span className="text-[10px] font-black text-purple-heart-300 uppercase tracking-[0.3em]">
              Business Analytics
            </span>
          </div>

          <div className="flex-1 flex items-end justify-between gap-4 md:gap-8 px-4 border-b border-purple-heart-50 pb-6">
            {summary.weeklyData.map((h, i) => (
              <div
                key={i}
                className="group relative w-full flex flex-col items-center"
              >
                <div
                  style={{ height: `${h}%` }}
                  className="w-full max-w-[40px] bg-slate-50 group-hover:bg-purple-heart-600 rounded-xl transition-all duration-700 shadow-inner border border-transparent group-hover:border-purple-heart-400 cursor-pointer"
                />
                <span className="text-[9px] font-black text-slate-300 mt-6 uppercase tracking-widest">
                  D{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* LADO DERECHO: REPORTE DE EMPLEADOS (Ranking) */}
        <div className="lg:col-span-4 space-y-6">
          {/* CARD RANKING DETALLADO */}
          <div className="bg-white p-8 rounded-[3rem] border border-slate-100 shadow-xl flex flex-col">
            <div className="flex items-center justify-between mb-8 border-b border-slate-50 pb-4">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <UserCheck size={18} className="text-purple-heart-600" />{" "}
                Performance Staff
              </h3>
              <span className="text-[9px] font-black text-purple-heart-200">
                Este mes
              </span>
            </div>

            <div className="space-y-5">
              {sellersStats && sellersStats.length > 0 ? (
                sellersStats.slice(0, 4).map((seller, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center group transition-all cursor-default"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-[#f4f7f9] rounded-xl flex items-center justify-center font-black text-slate-400 group-hover:bg-purple-heart-950 group-hover:text-white transition-all text-xs border border-white">
                        0{i + 1}
                      </div>
                      <div className="flex flex-col leading-none">
                        <span className="font-black text-slate-700 group-hover:text-purple-heart-600 transition-colors">
                          {seller.name}
                        </span>
                        <span className="text-[9px] font-bold text-slate-300 uppercase mt-1 tracking-widest">
                          {seller.salesCount} tickets
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-black text-slate-800 italic">
                      $ {seller.totalRevenue.toLocaleString()}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-center py-10 text-xs font-bold text-slate-200 uppercase tracking-widest animate-pulse italic">
                  Sin registros registrados
                </p>
              )}
            </div>

            <button
              onClick={() => navigate("/finance")}
              className="w-full mt-10 py-4 bg-[#f4f7f9] hover:bg-purple-heart-50 text-purple-heart-400 hover:text-purple-heart-600 rounded-2xl font-black text-[9px] uppercase tracking-[0.2em] transition-all"
            >
              Ver Analítica de RRHH{" "}
              <ChevronRight size={10} className="inline ml-1" />
            </button>
          </div>

          {/* AUDITORÍA ISO EN MINIATURA */}
          <div className="bg-purple-heart-950 p-8 rounded-[3rem] text-white shadow-2xl relative overflow-hidden group">
            <Activity className="absolute -top-10 -right-10 w-48 h-48 opacity-5 group-hover:rotate-12 transition-transform duration-1000" />
            <h3 className="text-sm font-black uppercase mb-8 tracking-[0.2em] flex items-center gap-3">
              Live Feed{" "}
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></div>
            </h3>
            <div className="space-y-4">
              {summary.latestLogs.slice(0, 3).map((log, i) => (
                <div
                  key={i}
                  className="flex gap-4 border-l-2 border-purple-heart-600 pl-4"
                >
                  <div>
                    <p className="text-xs font-black leading-none">
                      {log.action}
                    </p>
                    <p className="text-[9px] font-bold text-purple-heart-400 mt-1 uppercase opacity-60">
                      Status Check OK
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
