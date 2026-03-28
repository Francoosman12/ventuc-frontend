import { useState, useEffect } from "react";
import { useSupplierStore } from "../store/useSupplierStore";
import {
  X,
  CheckCircle2,
  Truck,
} from "lucide-react";
import { showError } from "../utils/messages";

const SupplierModal = ({ isOpen, onClose, editingSupplier }) => {
  const { addSupplier, updateSupplier } = useSupplierStore();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    taxId: "",
  });

  useEffect(() => {
    if (editingSupplier && isOpen) {
      setFormData({
        name: editingSupplier.name || "",
        phone: editingSupplier.phone || "",
        email: editingSupplier.email || "",
        address: editingSupplier.address || "",
        taxId: editingSupplier.taxId || "",
      });
    } else {
      setFormData({ name: "", phone: "", email: "", address: "", taxId: "" });
    }
  }, [editingSupplier, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let res;
    if (editingSupplier) {
      res = await updateSupplier(editingSupplier._id, formData);
    } else {
      res = await addSupplier(formData);
    }
    if (res.success) onClose();
    else showError(res.error || "Error al procesar proveedor");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-purple-heart-950/40 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden border border-white">
        {/* HEADER */}
        <div className="bg-purple-heart-950 p-8 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="bg-purple-heart-600 p-2 rounded-xl shadow-lg">
              <Truck size={20} />
            </div>
            <div>
              <h2 className="text-[10px] font-black text-purple-heart-400 uppercase tracking-[0.2em] leading-none mb-1">
                Logística Suministro
              </h2>
              <p className="text-xl font-black italic tracking-tighter uppercase">
                {editingSupplier ? "Editar Proveedor" : "Nuevo Proveedor"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-white/5 hover:bg-white/20 p-2 rounded-full border border-white/10"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          <div className="space-y-4">
            <div className="relative group">
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Razón Social
              </label>
              <input
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full mt-1 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-bold text-slate-700 transition-all"
                placeholder="Nombre de la empresa"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  Teléfono
                </label>
                <input
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full mt-1 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-medium"
                  placeholder="Contacto"
                />
              </div>
              <div>
                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">
                  Tax ID / RUT / CUIT
                </label>
                <input
                  value={formData.taxId}
                  onChange={(e) =>
                    setFormData({ ...formData, taxId: e.target.value })
                  }
                  className="w-full mt-1 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-mono"
                  placeholder="Identificación"
                />
              </div>
            </div>

            <div>
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Email Corporativo
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full mt-1 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-medium"
                placeholder="proveedor@empresa.com"
              />
            </div>

            <div>
              <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Dirección / Centro Logístico
              </label>
              <input
                value={formData.address}
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
                className="w-full mt-1 p-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-medium"
                placeholder="Ubicación física"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-purple-heart-950 text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-black shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            <CheckCircle2 size={18} />{" "}
            {editingSupplier ? "Guardar Cambios" : "Finalizar Registro"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default SupplierModal;
