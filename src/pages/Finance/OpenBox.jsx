import { useState } from "react";
import { useFinanceStore } from "../../store/useFinanceStore";
import { Wallet, ArrowRightCircle } from "lucide-react";
import { showinfo } from "../../utils/messages";

export const OpenBox = () => {
  const [amount, setAmount] = useState("");
  const { openBox } = useFinanceStore();

  const handleOpen = async () => {
    if (!amount || amount < 0) return showinfo("Ingresa un monto válido");
    await openBox(amount);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto animate-in zoom-in-95 duration-300">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-purple-heart-100 text-center">
        <div className="w-20 h-20 bg-purple-heart-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
          <Wallet className="text-purple-heart-600" size={40} />
        </div>
        <h2 className="text-3xl font-black text-purple-heart-950 mb-2">
          Apertura de Caja
        </h2>
        <p className="text-purple-heart-500 mb-8 font-medium">
          Para comenzar a vender, ingresa el efectivo inicial en caja.
        </p>

        <div className="space-y-4">
          <div className="relative">
            <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-2xl text-purple-heart-300">
              $
            </span>
            <input
              type="number"
              placeholder="0.00"
              className="w-full pl-12 pr-6 py-5 bg-purple-heart-50 border-none rounded-2xl text-2xl font-black text-purple-heart-700 outline-none focus:ring-4 focus:ring-purple-heart-100 transition-all"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <button
            onClick={handleOpen}
            className="w-full flex items-center justify-center gap-3 bg-purple-heart-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-purple-heart-700 shadow-xl shadow-purple-heart-200 transition-all active:scale-95"
          >
            Abrir Caja de Hoy <ArrowRightCircle />
          </button>
        </div>
      </div>
    </div>
  );
};
