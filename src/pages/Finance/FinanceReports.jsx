import { useEffect } from "react";
import {
  TrendingUp,
  TrendingDown,
  Target,
  History,
  Loader2,
  DollarSign,
  CheckCircle,
  ArrowRight,
  AlertCircle,
  Wallet,
  Users,
  Award,
  BarChart3,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useFinanceStore } from "../../store/useFinanceStore";
import { useSaleStore } from "../../store/useSaleStore";

const FinanceReports = () => {
  const navigate = useNavigate();
  const { financeStats, financeHistory, fetchFinanceData, loading } =
    useFinanceStore();
  const { sellersStats, fetchSellersStats } = useSaleStore();

  useEffect(() => {
    fetchFinanceData();
    fetchSellersStats();
  }, [fetchFinanceData, fetchSellersStats]);

  if (loading || !financeStats) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-purple-heart-500 min-h-[60vh]">
        <Loader2 className="animate-spin mb-4" size={48} />
        <p className="font-black uppercase tracking-widest text-xs">
          Sincronizando reportes de rendimiento...
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-[1500px] mx-auto p-4 space-y-10 animate-in fade-in duration-700 pb-20">
      {/* HEADER INTEGRADO */}
      <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
        <div>
          <p className="text-[10px] font-black text-purple-heart-400 uppercase tracking-[0.2em] mb-1">
            Estrategia y Rentabilidad
          </p>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">
            Finanzas <span className="text-purple-heart-200">/</span> Auditoría
          </h1>
        </div>
        <button
          onClick={() => navigate("/finance/close")}
          className="bg-purple-heart-950 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-purple-heart-900/20 hover:bg-black transition-all active:scale-95 flex items-center gap-3"
        >
          <Wallet size={16} /> Realizar Arqueo / Cierre
        </button>
      </div>

      {/* KPI GRID SUPERIOR */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-purple-heart-950 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group text-white">
          <Target
            size={140}
            className="absolute -right-10 -bottom-10 opacity-5 group-hover:rotate-12 transition-transform duration-700"
          />
          <p className="text-[10px] font-black text-purple-heart-400 uppercase mb-2 tracking-widest">
            Ingresos Mes Actual
          </p>
          <h2 className="text-5xl font-light tracking-tighter">
            $ {financeStats.totalRevenue.toLocaleString()}
          </h2>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-2 text-emerald-500 font-black mb-4 uppercase text-[10px]">
            <TrendingUp size={16} /> Margen Bruto Estimado
          </div>
          <p className="text-5xl font-black text-slate-800 tracking-tighter">
            {financeStats.margin}%
          </p>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between">
          <p className="text-[10px] font-black text-slate-400 uppercase mb-2 tracking-widest">
            Ajuste Neto de Auditoría
          </p>
          <h3
            className={`text-4xl font-black ${financeStats.totalDifference < 0 ? "text-red-500" : "text-emerald-500"}`}
          >
            $ {financeStats.totalDifference.toLocaleString()}
          </h3>
          <div
            className={`mt-4 text-[9px] p-2 rounded-lg font-bold flex items-center gap-2 w-fit ${financeStats.totalDifference < 0 ? "bg-red-50 text-red-500" : "bg-emerald-50 text-emerald-600"}`}
          >
            {financeStats.totalDifference < 0 ? (
              <AlertCircle size={12} />
            ) : (
              <CheckCircle size={12} />
            )}
            {financeStats.totalDifference < 0
              ? "Faltantes detectados"
              : "Cajas niveladas"}
          </div>
        </div>
      </div>

      {/* SECCIÓN NUEVA: DESEMPEÑO POR VENDEDOR */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 px-2">
          <Award className="text-purple-heart-600" />
          <h2 className="text-xl font-black text-slate-800 uppercase tracking-tighter">
            Ranking de Desempeño Operativo
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {sellersStats?.length > 0 ? (
            sellersStats.map((seller, index) => (
              <div
                key={seller._id}
                className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden"
              >
                {/* Indicador de Ranking */}
                <div className="absolute top-4 right-6 text-4xl font-black text-slate-50 italic group-hover:text-purple-heart-50 transition-colors">
                  0{index + 1}
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-purple-heart-50 border-2 border-white shadow-sm rounded-2xl flex items-center justify-center font-black text-purple-heart-600 text-lg">
                    {seller.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-black text-slate-800 leading-none">
                      {seller.name}
                    </p>
                    <p className="text-[9px] font-bold text-slate-300 uppercase mt-1 tracking-widest">
                      {seller.role}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 relative">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                        Recaudación
                      </p>
                      <p className="text-2xl font-black text-purple-heart-900 leading-none mt-1">
                        $ {seller.totalRevenue.toLocaleString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                        Tickets
                      </p>
                      <p className="text-lg font-bold text-slate-700 leading-none mt-1">
                        {seller.salesCount}
                      </p>
                    </div>
                  </div>

                  {/* Barra de progreso visual (basada en el GMV relativo podría ser una mejora futura) */}
                  <div className="w-full h-1.5 bg-slate-50 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-heart-400 rounded-full"
                      style={{ width: "70%" }}
                    />
                  </div>

                  <div className="flex items-center gap-2 text-[10px] font-black text-purple-heart-400 uppercase">
                    <BarChart3 size={12} /> Ticket Prom: $
                    {seller.averageTicket?.toLocaleString()}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-10 bg-slate-50 rounded-3xl border border-dashed border-slate-200 text-center text-slate-400 font-bold uppercase text-xs">
              Inicia ventas para generar el ranking de desempeño
            </div>
          )}
        </div>
      </div>

      {/* TABLA DE HISTORIAL CON DETECTOR DE ANOMALÍAS */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <h3 className="text-xl font-black text-slate-800 flex items-center gap-3 uppercase tracking-tighter">
            <History className="text-purple-heart-600" /> Trazabilidad de
            Sesiones
          </h3>
          <span className="text-[10px] font-black text-purple-heart-400 uppercase border border-purple-heart-100 px-4 py-1 rounded-full bg-white">
            Historial de Arqueos Realizados
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-100">
                <th className="px-8 py-5">Jornada</th>
                <th className="px-8 py-5 text-center">Horarios</th>
                <th className="px-8 py-5 text-center">Esperado (Sist.)</th>
                <th className="px-8 py-5 text-center">Real (Cierre)</th>
                <th className="px-8 py-5 text-center">Estado Auditoría</th>
                <th className="px-8 py-5 text-right">Diferencia</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm">
              {financeHistory.map((session) => {
                const diff =
                  (session.closingBalance || 0) -
                  (session.expectedBalance || 0);
                const hasError = Math.abs(diff) > 0.01;

                return (
                  <tr
                    key={session._id}
                    className="hover:bg-slate-50/50 transition-all group"
                  >
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="font-black text-slate-700">
                          {new Date(session.closedAt).toLocaleDateString(
                            "es-AR",
                            { day: "2-digit", month: "short", year: "numeric" },
                          )}
                        </span>
                        <span className="text-[9px] font-bold text-purple-heart-400 uppercase">
                          Por: {session.openedBy?.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center font-mono text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                      {new Date(session.openedAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}{" "}
                      a{" "}
                      {new Date(session.closedAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="px-8 py-6 text-center text-slate-500 font-bold">
                      $ {session.expectedBalance?.toLocaleString() || "0"}
                    </td>
                    <td className="px-8 py-6 text-center font-black text-slate-800">
                      $ {session.closingBalance?.toLocaleString() || "0"}
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span
                        className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase ${!hasError ? "bg-emerald-100 text-emerald-700" : diff < 0 ? "bg-red-100 text-red-700" : "bg-orange-100 text-orange-700"}`}
                      >
                        {!hasError
                          ? "Nivelado"
                          : diff < 0
                            ? "Faltante"
                            : "Sobrante"}
                      </span>
                    </td>
                    <td
                      className={`px-8 py-6 text-right font-black ${!hasError ? "text-slate-300" : diff < 0 ? "text-red-500" : "text-emerald-600"}`}
                    >
                      {diff > 0 && "+"}
                      {diff.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default FinanceReports;
