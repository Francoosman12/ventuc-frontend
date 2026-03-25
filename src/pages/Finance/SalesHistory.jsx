import { useEffect, useState } from "react";
import { useSaleStore } from "../../store/useSaleStore";
import {
  Receipt,
  Search,
  Printer,
  Eye,
  Calendar,
  User,
  CreditCard,
} from "lucide-react";

const SalesHistory = () => {
  const { salesList, fetchSales, loading } = useSaleStore();
  const [filter, setFilter] = useState("");

  useEffect(() => {
    fetchSales();
  }, []);

  const filteredSales = salesList.filter(
    (sale) =>
      sale._id.includes(filter) ||
      sale.paymentMethod.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <div className="max-w-[1400px] mx-auto p-4 space-y-10 animate-in fade-in duration-700">
      {/* HEADER */}
      <div className="flex justify-between items-center bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">
            Ventas <span className="text-purple-heart-200">/</span> Operaciones
          </h1>
        </div>
      </div>

      {/* BUSCADOR FLAT */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
        <Search className="text-slate-300" size={20} />
        <input
          type="text"
          placeholder="Buscar por ID de transacción o método de pago..."
          className="flex-1 bg-[#f4f7f9] border-none p-3 rounded-lg outline-none text-sm font-medium"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      {/* TABLA DE VENTAS */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50/50 text-slate-400 uppercase text-[9px] font-black tracking-widest border-b border-slate-100">
              <th className="px-8 py-4 text-center w-20">REF</th>
              <th className="px-8 py-4">Fecha & Hora</th>
              <th className="px-8 py-4">Usuario</th>
              <th className="px-8 py-4">Método</th>
              <th className="px-8 py-4">Total Operado</th>
              <th className="px-8 py-4 text-right">Detalle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {filteredSales.map((sale) => (
              <tr
                key={sale._id}
                className="hover:bg-[#f4f7f9]/30 transition-all group"
              >
                <td className="px-8 py-5 text-center">
                  <span className="text-[10px] font-mono font-bold text-slate-400">
                    #{sale._id.slice(-5).toUpperCase()}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2 text-slate-700 font-medium text-sm">
                    <Calendar size={14} className="text-purple-heart-200" />
                    {new Date(sale.createdAt).toLocaleDateString()}
                    <span className="text-[10px] text-slate-300 font-bold ml-2">
                      {new Date(sale.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2 text-slate-600 font-bold text-xs uppercase tracking-tighter">
                    <User size={14} className="text-purple-heart-300" />
                    {sale.userId?.name || "Administrador"}
                  </div>
                </td>
                <td className="px-8 py-5">
                  <span
                    className={`text-[9px] font-black uppercase px-2 py-1 rounded border ${
                      sale.paymentMethod === "EFECTIVO"
                        ? "border-emerald-100 text-emerald-600 bg-emerald-50"
                        : "border-purple-heart-100 text-purple-heart-600 bg-purple-heart-50"
                    }`}
                  >
                    {sale.paymentMethod}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <span className="font-light text-slate-800 text-xl tracking-tighter">
                    $ {sale.totalAmount.toLocaleString()}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                    <button
                      className="p-2.5 bg-white border border-slate-100 text-slate-400 hover:text-purple-heart-600 hover:shadow-sm rounded-lg transition-all"
                      title="Ver Detalle"
                    >
                      <Eye size={15} />
                    </button>
                    {/* Boton de Impresión que activa el window.print() */}
                    <button
                      onClick={() => window.print()}
                      className="p-2.5 bg-white border border-slate-100 text-slate-400 hover:text-orange-500 hover:shadow-sm rounded-lg transition-all"
                      title="Imprimir Duplicado"
                    >
                      <Printer size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredSales.length === 0 && !loading && (
          <div className="py-20 text-center flex flex-col items-center gap-3">
            <Receipt size={40} className="text-slate-100" />
            <p className="text-slate-300 text-[10px] font-black uppercase tracking-[0.2em]">
              Sin operaciones detectadas en este periodo
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SalesHistory;
