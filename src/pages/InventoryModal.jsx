import { useState, useEffect } from "react";
import { useInventoryStore } from "../store/useInventoryStore";
import { useCategoryStore } from "../store/useCategoryStore"; // Importado para categorías dinámicas
import { X, CheckCircle2, ShoppingBag, BarChart2, Layers } from "lucide-react";
import { showError } from "../utils/messages";

const InventoryModal = ({ isOpen, onClose, editingProduct }) => {
  const { addProduct, updateProduct } = useInventoryStore();
  const { categories, fetchCategories } = useCategoryStore(); // Extraemos del store

  const [formData, setFormData] = useState({
    name: "",
    barcode: "",
    salePrice: "",
    costPrice: "",
    stock: "",
    category: "", // Guardará el ID de la categoría principal
    subCategory: "", // Guardará el ID de la subcategoría
    lowStockThreshold: 10,
  });

  // 1. Cargar categorías al abrir el modal
  useEffect(() => {
    if (isOpen) {
      fetchCategories();
    }
  }, [isOpen, fetchCategories]);

  // 2. Efecto para cargar los datos si estamos editando
  useEffect(() => {
    if (editingProduct && isOpen) {
      setFormData({
        name: editingProduct.name || "",
        barcode: editingProduct.barcode || "",
        salePrice: editingProduct.salePrice || "",
        costPrice: editingProduct.costPrice || "",
        stock: editingProduct.stock || "",
        category: editingProduct.category?._id || editingProduct.category || "",
        subCategory:
          editingProduct.subCategory?._id || editingProduct.subCategory || "",
        lowStockThreshold: editingProduct.lowStockThreshold || 10,
      });
    } else {
      setFormData({
        name: "",
        barcode: "",
        salePrice: "",
        costPrice: "",
        stock: "",
        category: "",
        subCategory: "",
        lowStockThreshold: 10,
      });
    }
  }, [editingProduct, isOpen]);

  // 3. Filtrado de categorías para los selectores
  const mainCategories = categories.filter(
    (c) => !c.parent || c.parent === null,
  );

  // Las subcategorías se filtran basándose en la categoría principal seleccionada
  const availableSubCategories = categories.filter((c) => {
    const parentId = c.parent?._id || c.parent;
    return parentId === formData.category;
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    let res;

    if (editingProduct) {
      res = await updateProduct(editingProduct._id, formData);
    } else {
      res = await addProduct(formData);
    }

    if (res.success) {
      onClose();
    } else {
      showError(res.error || "Ocurrió un error al procesar la solicitud");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-purple-heart-950/40 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] w-full max-w-2xl shadow-2xl animate-in zoom-in-95 duration-300 overflow-hidden border border-white">
        {/* HEADER */}
        <div className="bg-purple-heart-950 p-8 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="bg-purple-heart-600 p-2 rounded-xl shadow-lg shadow-purple-heart-800">
              <ShoppingBag size={20} />
            </div>
            <div>
              <h2 className="text-[10px] font-black text-purple-heart-400 uppercase tracking-[0.2em] leading-none mb-1">
                Gestión de SKU
              </h2>
              <p className="text-xl font-black italic tracking-tighter">
                {editingProduct
                  ? `EDITANDO: ${editingProduct.name.toUpperCase()}`
                  : "REGISTRAR PRODUCTO"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-white/5 hover:bg-white/20 p-2 rounded-full transition-colors border border-white/10"
          >
            <X size={24} />
          </button>
        </div>

        {/* FORMULARIO */}
        <form
          onSubmit={handleSubmit}
          className="p-10 space-y-8 bg-white max-h-[80vh] overflow-y-auto custom-scrollbar"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {/* NOMBRE */}
            <div className="md:col-span-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
                Nombre del Producto
              </label>
              <input
                required
                value={formData.name}
                className="w-full mt-2 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 focus:bg-white rounded-2xl outline-none font-bold text-slate-700 transition-all"
                placeholder="Ej: Coca Cola 2.25L Sabor Original"
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
            </div>

            {/* CÓDIGO */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
                Código de Barras / EAN
              </label>
              <input
                value={formData.barcode}
                className="w-full mt-2 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-mono text-slate-600 transition-all"
                placeholder="779XXXXXXXX"
                onChange={(e) =>
                  setFormData({ ...formData, barcode: e.target.value })
                }
              />
            </div>

            {/* CATEGORÍA PRINCIPAL (SELECTOR DINÁMICO) */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
                Categoría Principal
              </label>
              <select
                required
                value={formData.category}
                className="w-full mt-2 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-bold text-slate-700 transition-all"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    category: e.target.value,
                    subCategory: "",
                  })
                }
              >
                <option value="">Seleccionar...</option>
                {mainCategories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* SUBCATEGORÍA (SELECTOR DINÁMICO) */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
                Subcategoría
              </label>
              <select
                value={formData.subCategory}
                disabled={!formData.category}
                className="w-full mt-2 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-bold text-slate-700 transition-all disabled:opacity-50"
                onChange={(e) =>
                  setFormData({ ...formData, subCategory: e.target.value })
                }
              >
                <option value="">
                  {formData.category
                    ? "Ninguna / Otra"
                    : "Selecciona una categoría primero"}
                </option>
                {availableSubCategories.map((sc) => (
                  <option key={sc._id} value={sc._id}>
                    {sc.name}
                  </option>
                ))}
              </select>
            </div>

            {/* PRECIO COSTO */}
            <div className="bg-purple-heart-50/30 p-4 rounded-3xl border border-purple-heart-100">
              <label className="text-[10px] font-black text-purple-heart-400 uppercase tracking-[0.2em]">
                Costo (Inversión)
              </label>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-black text-purple-heart-200 text-lg">
                  $
                </span>
                <input
                  required
                  type="number"
                  step="0.01"
                  value={formData.costPrice}
                  className="w-full bg-transparent border-none outline-none font-black text-purple-heart-900 text-2xl"
                  placeholder="0.00"
                  onChange={(e) =>
                    setFormData({ ...formData, costPrice: e.target.value })
                  }
                />
              </div>
            </div>

            {/* PRECIO VENTA */}
            <div className="bg-amber-50/30 p-4 rounded-3xl border border-amber-100">
              <label className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em]">
                PVP (Público)
              </label>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-black text-amber-200 text-lg">$</span>
                <input
                  required
                  type="number"
                  step="0.01"
                  value={formData.salePrice}
                  className="w-full bg-transparent border-none outline-none font-black text-slate-800 text-2xl"
                  placeholder="0.00"
                  onChange={(e) =>
                    setFormData({ ...formData, salePrice: e.target.value })
                  }
                />
              </div>
            </div>

            {/* STOCK */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
                Existencias Reales
              </label>
              <input
                required
                type="number"
                value={formData.stock}
                className="w-full mt-2 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-black text-slate-700 transition-all"
                placeholder="0"
                onChange={(e) =>
                  setFormData({ ...formData, stock: e.target.value })
                }
              />
            </div>

            {/* UMBRAL DE STOCK */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">
                Mínimo para Alerta
              </label>
              <div className="flex items-center gap-4 mt-2">
                <input
                  required
                  type="number"
                  className="flex-1 p-4 bg-slate-50 border-2 border-transparent focus:border-red-100 rounded-2xl outline-none font-bold text-slate-500 transition-all"
                  value={formData.lowStockThreshold}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      lowStockThreshold: e.target.value,
                    })
                  }
                />
                <div className="bg-red-50 p-4 rounded-2xl text-red-400">
                  <BarChart2 size={20} />
                </div>
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-purple-heart-950 text-white py-6 rounded-3xl font-black text-lg hover:bg-black shadow-2xl shadow-purple-heart-200 transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest"
          >
            {editingProduct ? (
              <>Guardar Cambios</>
            ) : (
              <>
                <CheckCircle2 size={24} className="text-purple-heart-400" />
                Registrar SKU
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default InventoryModal;
