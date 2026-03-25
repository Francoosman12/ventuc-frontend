import { useState, useEffect, useMemo } from "react"; // Añadimos useMemo por performance
import { useNavigate } from "react-router-dom";
import { useSaleStore } from "../store/useSaleStore";
import { useInventoryStore } from "../store/useInventoryStore";
import { useFinanceStore } from "../store/useFinanceStore";
import { OpenBox } from "./Finance/OpenBox";
import {
  Search,
  ShoppingCart,
  Trash2,
  Banknote,
  CreditCard,
  Loader2,
  CheckCircle,
  Package,
} from "lucide-react";

const POS = () => {
  const navigate = useNavigate();
  const { activeSession, checkActiveSession } = useFinanceStore();
  const {
    cart,
    total,
    addToCart,
    processSale,
    removeFromCart,
    loading: saleLoading,
  } = useSaleStore();
  const { products, fetchProducts, loading: invLoading } = useInventoryStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todas"); // Estado para categorías
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    checkActiveSession();
    fetchProducts();
  }, []);

  // 1. Extraer categorías únicas dinámicamente
  const categories = useMemo(() => {
    const cats = products.map((p) => p.category || "General");
    return ["Todas", ...new Set(cats)];
  }, [products]);

  // 2. Lógica de Filtrado y ORDENAMIENTO (Stock disponible primero)
  const processedProducts = useMemo(() => {
    // Primero filtramos
    const filtered = products.filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.barcode?.includes(searchQuery);
      const matchesCategory =
        selectedCategory === "Todas" || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });

    // Luego ordenamos: stock > 0 va arriba (valor -1 en sort)
    return [...filtered].sort((a, b) => {
      if (a.stock > 0 && b.stock <= 0) return -1;
      if (a.stock <= 0 && b.stock > 0) return 1;
      return 0;
    });
  }, [products, searchQuery, selectedCategory]);

  const handleBarcodeSubmit = (e) => {
    e.preventDefault();
    const product = products.find((p) => p.barcode === searchQuery);
    if (product) {
      addToCart(product);
      setSearchQuery("");
    }
  };

  const onConfirmSale = async (method) => {
    const res = await processSale(method);
    if (res.success) {
      setShowSuccess(true);
      fetchProducts();
    }
  };

  if (!activeSession) return <OpenBox />;

  return (
    <div className="h-[calc(100vh-100px)] flex flex-col lg:flex-row gap-6 p-4 animate-in fade-in duration-500 overflow-hidden">
      {/* SECCIÓN IZQUIERDA: BUSCADOR, CATEGORÍAS Y GRID */}
      <div className="flex-1 flex flex-col gap-6 overflow-hidden">
        {/* Input de búsqueda / Escáner */}
        <div className="bg-white p-4 rounded-[2rem] shadow-sm border border-purple-heart-100 shrink-0">
          <form onSubmit={handleBarcodeSubmit} className="relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-purple-heart-300 group-focus-within:text-purple-heart-500 transition-colors" />
            <input
              autoFocus
              className="w-full pl-16 pr-6 py-5 bg-purple-heart-50 border-2 border-transparent focus:border-purple-heart-500 rounded-2xl text-xl font-bold outline-none transition-all placeholder:text-purple-heart-200"
              placeholder="Escanea el código o busca por nombre..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>

        {/* Grid de Productos Disponible (con scroll) */}
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          {invLoading ? (
            <div className="h-full flex items-center justify-center text-purple-heart-300 font-bold uppercase tracking-widest animate-pulse">
              Sincronizando productos...
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-10">
              {processedProducts.map((p) => (
                <button
                  key={p._id}
                  onClick={() => addToCart(p)}
                  className={`relative flex flex-col text-left p-5 rounded-[1.5rem] bg-white border-2 border-transparent transition-all group overflow-hidden ${
                    p.stock <= 0
                      ? "opacity-40 grayscale cursor-not-allowed border-slate-100"
                      : "hover:border-purple-heart-500 hover:shadow-xl shadow-sm active:scale-95 border-slate-50"
                  }`}
                  disabled={p.stock <= 0}
                >
                  <span className="text-[9px] font-black text-purple-heart-300 uppercase mb-2">
                    {p.category || "General"}
                  </span>
                  <p className="font-bold text-slate-800 text-xs leading-tight mb-4 flex-1 line-clamp-2">
                    {p.name}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="font-black text-purple-heart-600 text-lg">
                      ${p.salePrice}
                    </span>
                    {p.stock > 0 && (
                      <div className="w-8 h-8 rounded-lg bg-purple-heart-50 flex items-center justify-center group-hover:bg-purple-heart-600 group-hover:text-white transition-colors">
                        <Plus className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                  {/* Badge de stock con colores dinámicos */}
                  <div
                    className={`absolute top-3 right-3 text-[8px] font-black px-2 py-0.5 rounded-md ${
                      p.stock <= 0
                        ? "bg-slate-100 text-slate-400"
                        : p.stock <= 5
                          ? "bg-red-50 text-red-500"
                          : "bg-emerald-50 text-emerald-500"
                    }`}
                  >
                    {p.stock <= 0 ? "SIN STOCK" : `STOCK: ${p.stock}`}
                  </div>
                </button>
              ))}
            </div>
          )}
          {!invLoading && processedProducts.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-slate-300 py-20">
              <Package size={48} className="mb-4 opacity-20" />
              <p className="font-bold uppercase tracking-tighter italic">
                No hay coincidencias
              </p>
            </div>
          )}
        </div>
      </div>

      {/* SECCIÓN DERECHA: TICKET (Sin cambios significativos en tu estructura base) */}
      <div className="w-full lg:w-[450px] bg-white rounded-[2.5rem] shadow-2xl border border-purple-heart-100 flex flex-col overflow-hidden animate-in slide-in-from-right-10 duration-500 shrink-0">
        <div className="p-8 bg-purple-heart-950 text-white">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-black italic flex items-center gap-3 tracking-tighter">
              <ShoppingCart className="text-purple-heart-400" /> TICKET
            </h2>
            <div className="text-right">
              <p className="text-[10px] font-black text-purple-heart-400 uppercase leading-none mb-1">
                Operador
              </p>
              <p className="text-sm font-bold truncate max-w-[120px]">
                {activeSession?.openedBy?.name || "Central"}
              </p>
            </div>
          </div>
          <button
            onClick={() => navigate("/finance/close")}
            className="mt-4 w-full text-[10px] font-black text-purple-heart-300 border border-purple-heart-800 px-3 py-2 rounded-xl hover:bg-red-500 hover:text-white transition-all uppercase tracking-widest"
          >
            Cerrar Jornada / Turno
          </button>
        </div>

        {/* Listado Carrito */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3 custom-scrollbar">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center opacity-20">
              <ShoppingCart size={40} className="mb-2" />
              <p className="font-black text-sm uppercase">Caja Vacía</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.productId}
                className="flex justify-between items-center p-4 rounded-2xl bg-slate-50 border border-slate-100 group"
              >
                <div className="flex-1">
                  <p className="font-bold text-slate-800 text-sm leading-none mb-1">
                    {item.name}
                  </p>
                  <p className="text-[10px] font-black text-purple-heart-400 uppercase">
                    {item.quantity} x ${item.priceAtSale}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <span className="font-black text-slate-800 text-md">
                    ${item.totalItem}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.productId)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Totales y Cobro */}
        <div className="p-10 bg-purple-heart-50 border-t border-purple-heart-100">
          <div className="flex justify-between text-4xl font-black text-purple-heart-950 mb-8 uppercase italic tracking-tighter">
            <span>Total</span>
            <span className="text-purple-heart-600">
              ${total.toLocaleString()}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <button
              disabled={cart.length === 0 || saleLoading}
              onClick={() => onConfirmSale("EFECTIVO")}
              className="h-20 bg-white border-2 border-purple-heart-100 rounded-2xl flex flex-col items-center justify-center font-black text-[10px] text-purple-heart-600 hover:border-emerald-500 hover:text-emerald-600 transition-all disabled:opacity-50 shadow-sm"
            >
              <Banknote size={24} className="mb-1" /> EFECTIVO
            </button>
            <button
              disabled={cart.length === 0 || saleLoading}
              onClick={() => onConfirmSale("TARJETA")}
              className="h-20 bg-white border-2 border-purple-heart-100 rounded-2xl flex flex-col items-center justify-center font-black text-[10px] text-purple-heart-600 hover:border-blue-500 hover:text-blue-600 transition-all disabled:opacity-50 shadow-sm"
            >
              <CreditCard size={24} className="mb-1" /> TARJETA
            </button>
          </div>

          <button
            disabled={cart.length === 0 || saleLoading}
            onClick={() => onConfirmSale("QR")}
            className="w-full py-5 bg-purple-heart-600 text-white rounded-[1.5rem] font-black text-lg tracking-widest hover:bg-purple-heart-700 shadow-xl shadow-purple-heart-200 transition-all active:scale-95 disabled:opacity-50 uppercase flex items-center justify-center"
          >
            {saleLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              "Confirmar Venta"
            )}
          </button>
        </div>
      </div>

      {/* Modal Éxito */}
      {showSuccess && (
        <div className="fixed inset-0 bg-purple-heart-950/80 backdrop-blur-md flex items-center justify-center z-[200] p-4">
          <div className="bg-white w-full max-w-md rounded-[3rem] p-10 text-center animate-in zoom-in-95">
            <CheckCircle size={60} className="mx-auto text-emerald-500 mb-6" />
            <h2 className="text-3xl font-black text-slate-800 tracking-tighter mb-2">
              Venta Realizada
            </h2>
            <p className="text-slate-400 font-medium mb-8">
              Stock actualizado en tiempo real.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="w-full py-5 bg-purple-heart-950 text-white rounded-2xl font-black uppercase"
            >
              Nueva Transacción
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const Plus = ({ className, size = 16, strokeWidth = 2 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M5 12h14m-7-7v14" />
  </svg>
);

export default POS;
