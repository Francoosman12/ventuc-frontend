import { useState, useEffect } from "react";
import { useFinanceStore } from "../../store/useFinanceStore";
import { useNavigate } from "react-router-dom"; // Importante para salir de aquí
import api from "../../api/api";
import {
  Save,
  AlertCircle,
  TrendingUp,
  Loader2,
} from "lucide-react";
import { showError, showinfo, showSucess } from "../../utils/messages";

export const CloseBox = () => {
  const { activeSession, checkActiveSession } = useFinanceStore();
  const navigate = useNavigate();

  const [closingBalance, setClosingBalance] = useState("");
  const [summary, setSummary] = useState(null);
  const [isClosing, setIsClosing] = useState(false);
  const [isLoadingSummary, setIsLoadingSummary] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      if (!activeSession?._id) {
        setIsLoadingSummary(false);
        return;
      }
      try {
        const { data } = await api.get(`/finance/summary/${activeSession._id}`);
        setSummary(data);
      } catch (error) {
        console.error("Error al obtener resumen:", error);
      } finally {
        setIsLoadingSummary(false);
      }
    };
    fetchSummary();
  }, [activeSession]);

  const handleClose = async () => {
    // 1. Validaciones previas
    if (!closingBalance || Number(closingBalance) < 0) {
      return showinfo("Por favor, ingresa un monto de cierre válido.");
    }

    setIsClosing(true);
    try {
      // 2. Enviar como Número al backend
      await api.post("/finance/close", {
        closingBalance: Number(closingBalance),
      });

      // 3. Actualizar estado global y limpiar la sesión activa
      await checkActiveSession();

      showSucess("✅ Caja cerrada exitosamente. El reporte ha sido archivado.");

      // 4. Redireccionar al Dashboard de inicio
      navigate("/");
    } catch (error) {
      console.error(error);
      showError(
        error.response?.data?.message || "Error al intentar cerrar la caja.",
      );
    } finally {
      setIsClosing(false);
    }
  };

  // Si no hay sesión, avisar al usuario o redireccionar
  if (!activeSession && !isLoadingSummary) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-purple-heart-400">
        <AlertCircle size={48} className="mb-4 opacity-20" />
        <p className="font-bold uppercase tracking-widest text-sm">
          No hay una caja abierta actualmente
        </p>
        <button
          onClick={() => navigate("/pos")}
          className="mt-4 text-purple-heart-600 font-bold underline"
        >
          Ir al punto de venta
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-10 space-y-10 animate-in fade-in duration-700">
      <header>
        <h1 className="text-4xl font-black text-purple-heart-950 tracking-tighter uppercase italic">
          Cierre de Turno
        </h1>
        <p className="text-purple-heart-400 font-medium">
          Revisión de activos y arqueo final de caja.
        </p>
      </header>

      {isLoadingSummary ? (
        <div className="flex items-center justify-center p-20 text-purple-heart-300">
          <Loader2 className="animate-spin mr-2" /> Calculando totales...
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card Ventas Totales */}
            <div className="bg-purple-heart-950 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
              <TrendingUp
                className="absolute -right-4 -top-4 opacity-10 group-hover:scale-110 transition-transform"
                size={120}
              />
              <p className="font-bold text-purple-heart-400 uppercase text-[10px] tracking-[0.2em] mb-2">
                Total Ventas (Sistema)
              </p>
              <h2 className="text-5xl font-light leading-none">
                ${(summary?.breakdown?.total || 0).toLocaleString()}
              </h2>
            </div>

            {/* Detalles por método - Ajustado para coincidir con el backend */}
            <div className="col-span-1 md:col-span-2 bg-white p-8 rounded-[2.5rem] shadow-xl border border-purple-heart-100 flex flex-col sm:flex-row justify-around items-center gap-6">
              <div className="text-center">
                <p className="text-[10px] font-black text-purple-heart-300 uppercase tracking-widest mb-1">
                  Efectivo
                </p>
                <p className="text-3xl font-black text-slate-800">
                  ${(summary?.breakdown?.EFECTIVO || 0).toLocaleString()}
                </p>
              </div>
              <div className="hidden sm:block w-px h-12 bg-purple-heart-50"></div>
              <div className="text-center">
                <p className="text-[10px] font-black text-purple-heart-300 uppercase tracking-widest mb-1">
                  Tarjetas / QR
                </p>
                <p className="text-3xl font-black text-slate-800">
                  $
                  {(
                    (summary?.breakdown?.TARJETA || 0) +
                    (summary?.breakdown?.QR || 0) +
                    (summary?.breakdown?.TRANSFERENCIA || 0)
                  ).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] shadow-2xl border border-purple-heart-100 text-center relative overflow-hidden">
            {/* Adorno visual */}
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-purple-heart-500 to-transparent opacity-50"></div>

            <h3 className="text-2xl font-black text-purple-heart-950 mb-8 flex items-center justify-center gap-3">
              <AlertCircle className="text-amber-500" /> Confirmación de
              Efectivo Real
            </h3>

            <div className="max-w-md mx-auto relative mb-10 group">
              <span className="absolute left-8 top-1/2 -translate-y-1/2 text-3xl font-black text-purple-heart-200 group-focus-within:text-purple-heart-500 transition-colors">
                $
              </span>
              <input
                type="number"
                placeholder="0.00"
                className="w-full pl-16 pr-8 py-8 bg-purple-heart-50 border-none rounded-3xl text-5xl font-black text-purple-heart-900 outline-none focus:ring-4 focus:ring-purple-heart-100 transition-all text-center placeholder:opacity-30"
                value={closingBalance}
                onChange={(e) => setClosingBalance(e.target.value)}
              />
            </div>

            <button
              onClick={handleClose}
              disabled={isClosing}
              className="w-full max-w-sm flex items-center justify-center gap-4 bg-purple-heart-950 text-white py-6 rounded-[2rem] font-black text-xl hover:bg-black transition-all shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isClosing ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <Save
                    size={24}
                    className="group-hover:scale-110 transition-transform"
                  />
                  FINALIZAR JORNADA
                </>
              )}
            </button>
            <p className="mt-6 text-xs text-purple-heart-300 font-bold uppercase tracking-tighter">
              Una vez cerrada, la información no podrá ser modificada (ISO
              9001).
            </p>
          </div>
        </>
      )}
    </div>
  );
};
