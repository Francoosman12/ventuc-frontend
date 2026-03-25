import { useEffect, useState } from "react";
import { useCategoryStore } from "../store/useCategoryStore";
import {
  Layers,
  Plus,
  Trash2,
  ChevronRight,
  RefreshCw,
  Edit3,
  X,
  Save,
  CheckSquare,
  Square,
  FolderInput,
  Check,
} from "lucide-react";

const Categories = () => {
  const {
    categories,
    fetchCategories,
    addCategory,
    updateCategory,
    deleteCategory,
    bulkDeleteCategories,
    bulkUpdateParent,
    syncCategories,
    loading,
  } = useCategoryStore();

  const [formData, setFormData] = useState({ name: "", parent: "" });
  const [editingCategory, setEditingCategory] = useState(null);
  const [selectedIds, setSelectedIds] = useState([]);

  // NUEVO: Estados para el menú de cambio de padre masivo
  const [showMoveMenu, setShowMoveMenu] = useState(false);

  useEffect(() => {
    fetchCategories();
  }, []);

  const rootCategories = categories.filter(
    (c) => !c.parent || c.parent === null,
  );

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const handleBulkMoveAction = async (targetParentId) => {
    const res = await bulkUpdateParent(selectedIds, targetParentId);
    if (res.success) {
      setSelectedIds([]);
      setShowMoveMenu(false);
    }
  };

  const handleStartEdit = (cat) => {
    setEditingCategory(cat);
    setFormData({
      name: cat.name,
      parent: cat.parent?._id || cat.parent || "",
    });
  };

  return (
    <div className="max-w-[1400px] mx-auto p-4 lg:p-8 space-y-8 animate-in fade-in duration-500 pb-40">
      {/* HEADER (Igual que antes) */}
      <div className="flex justify-between items-center bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <p className="text-[10px] font-black text-purple-heart-400 uppercase tracking-widest mb-1">
            Estructura SaaS
          </p>
          <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase italic">
            Categorización Masiva
          </h1>
        </div>
        <button
          onClick={syncCategories}
          className="flex items-center gap-2 px-6 py-3 bg-purple-heart-50 text-purple-heart-600 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-purple-heart-100 transition-all"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />{" "}
          Re-Sincronizar Inventario
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* PANEL LATERAL DE EDICIÓN / CREACIÓN */}
        <div
          className={`lg:col-span-4 p-8 rounded-[2rem] border transition-all duration-500 sticky top-10 h-fit ${editingCategory ? "bg-purple-heart-50 border-purple-heart-200" : "bg-white border-slate-100 shadow-sm"}`}
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
              {editingCategory ? (
                <Edit3 size={14} className="text-purple-heart-600" />
              ) : (
                <Plus size={14} />
              )}
              {editingCategory ? "Modificar Registro" : "Nueva Relación"}
            </h2>
            {editingCategory && (
              <button
                onClick={() => {
                  setEditingCategory(null);
                  setFormData({ name: "", parent: "" });
                }}
                className="text-slate-400 hover:text-red-500"
              >
                <X size={18} />
              </button>
            )}
          </div>
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              let res = editingCategory
                ? await updateCategory(editingCategory._id, formData)
                : await addCategory(formData);
              if (res.success) {
                setEditingCategory(null);
                setFormData({ name: "", parent: "" });
              }
            }}
            className="space-y-6"
          >
            <input
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full p-4 bg-white border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-bold text-slate-700 shadow-inner"
              placeholder="Nombre..."
            />
            <select
              value={formData.parent}
              onChange={(e) =>
                setFormData({ ...formData, parent: e.target.value })
              }
              className="w-full p-4 bg-white border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-bold text-slate-600 cursor-pointer shadow-inner"
            >
              <option value="">-- Sin Padre (Raíz) --</option>
              {rootCategories
                .filter((c) => c._id !== editingCategory?._id)
                .map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name}
                  </option>
                ))}
            </select>
            <button className="w-full bg-purple-heart-950 text-white py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl hover:bg-black transition-all">
              Guardar Datos
            </button>
          </form>
        </div>

        {/* LISTADO CON CHECKBOXES */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {rootCategories.map((root) => (
            <div
              key={root._id}
              className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden group"
            >
              <div className="p-5 flex justify-between items-center bg-slate-50/50 border-b border-slate-100">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleSelect(root._id)}
                    className="transition-transform active:scale-90"
                  >
                    {selectedIds.includes(root._id) ? (
                      <CheckSquare
                        size={20}
                        className="text-purple-heart-600 shadow-sm"
                      />
                    ) : (
                      <Square
                        size={20}
                        className="text-slate-200 hover:text-purple-heart-300"
                      />
                    )}
                  </button>
                  <span className="font-black text-slate-800 text-sm uppercase">
                    {root.name}
                  </span>
                </div>
                <button
                  onClick={() => handleStartEdit(root)}
                  className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-purple-heart-600 transition-all"
                >
                  <Edit3 size={14} />
                </button>
              </div>
              <div className="p-4 space-y-2">
                {categories
                  .filter((c) => (c.parent?._id || c.parent) === root._id)
                  .map((sub) => (
                    <div
                      key={sub._id}
                      className="flex justify-between items-center py-3 px-4 bg-white rounded-xl hover:bg-[#f4f7f9] border border-slate-50 transition-all group/sub"
                    >
                      <div className="flex items-center gap-3">
                        <button onClick={() => toggleSelect(sub._id)}>
                          {selectedIds.includes(sub._id) ? (
                            <CheckSquare
                              size={18}
                              className="text-purple-heart-600"
                            />
                          ) : (
                            <Square
                              size={18}
                              className="text-slate-100 hover:text-purple-heart-200"
                            />
                          )}
                        </button>
                        <span className="text-xs font-bold text-slate-500">
                          {sub.name}
                        </span>
                      </div>
                      <button
                        onClick={() => handleStartEdit(sub)}
                        className="opacity-0 group-hover/sub:opacity-100 text-slate-300 hover:text-purple-heart-600 transition-all"
                      >
                        <Edit3 size={12} />
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* BARRA DE ACCIONES MASIVAS - CON SELECTOR DE OPCIONES INCORPORADO */}
      {selectedIds.length > 0 && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-[200]">
          {/* Sub-menú de opciones de destino (Se abre al pulsar 'Cambiar Padre') */}
          {showMoveMenu && (
            <div className="bg-white border border-slate-200 mb-4 p-4 rounded-[2rem] shadow-2xl animate-in slide-in-from-bottom-5 duration-300">
              <div className="flex justify-between items-center mb-4 px-4 pt-2">
                <p className="text-[10px] font-black text-purple-heart-400 uppercase tracking-widest">
                  Seleccionar Categoría Destino
                </p>
                <button
                  onClick={() => setShowMoveMenu(false)}
                  className="text-slate-300 hover:text-red-500"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-2 custom-scrollbar">
                <button
                  onClick={() => handleBulkMoveAction(null)}
                  className="flex items-center gap-2 p-3 text-left bg-slate-50 rounded-xl hover:bg-purple-heart-600 hover:text-white transition-all text-xs font-bold text-slate-500"
                >
                  <Layers size={14} /> Convertir en Principal
                </button>
                {rootCategories
                  .filter((rc) => !selectedIds.includes(rc._id))
                  .map((rc) => (
                    <button
                      key={rc._id}
                      onClick={() => handleBulkMoveAction(rc._id)}
                      className="flex items-center gap-2 p-3 text-left bg-slate-50 rounded-xl hover:bg-purple-heart-600 hover:text-white transition-all text-xs font-bold text-slate-500"
                    >
                      <ChevronRight size={14} /> {rc.name}
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* BARRA PRINCIPAL */}
          <div className="bg-purple-heart-950 text-white p-6 rounded-[2.5rem] shadow-2xl border border-white/10 flex items-center justify-between shadow-purple-heart-950/40 relative">
            <div className="flex items-center gap-6 ml-4">
              <div className="text-center border-r border-white/10 pr-6">
                <p className="text-[9px] font-black text-purple-heart-400 uppercase tracking-tighter">
                  Selección
                </p>
                <p className="text-2xl font-light leading-none">
                  {selectedIds.length}
                </p>
              </div>

              <button
                onClick={() => setShowMoveMenu(!showMoveMenu)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all ${showMoveMenu ? "bg-purple-heart-600 text-white" : "bg-white/10 text-white hover:bg-white/20"}`}
              >
                <FolderInput size={14} /> Cambiar Padre
              </button>

              <button
                onClick={async () => {
                  if (
                    window.confirm("¿Borrar definitivamente estas categorías?")
                  ) {
                    await bulkDeleteCategories(selectedIds);
                    setSelectedIds([]);
                  }
                }}
                className="flex items-center gap-2 px-6 py-3 bg-red-500/10 text-red-400 border border-red-500/20 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all"
              >
                <Trash2 size={14} /> Eliminar
              </button>
            </div>

            <button
              onClick={() => {
                setSelectedIds([]);
                setShowMoveMenu(false);
              }}
              className="mr-4 text-purple-heart-300 hover:text-white text-[10px] font-black uppercase tracking-widest"
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;
