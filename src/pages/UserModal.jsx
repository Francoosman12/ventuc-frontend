import { useState, useEffect } from "react";
import { useUserStore } from "../store/useUserStore";
import {
  X,
  CheckCircle2,
  Fingerprint,
  User,
  Mail,
  Lock,
  Shield,
} from "lucide-react";
import { showError } from "../utils/messages";

const UserModal = ({ isOpen, onClose, editingUser }) => {
  const { createUser, updateUser } = useUserStore();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "SELLER", // Valor por defecto bajo norma de seguridad
  });

  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (editingUser && isOpen) {
      setFormData({
        name: editingUser.name || "",
        email: editingUser.email || "",
        password: "", // Nunca mostramos la contraseña actual por seguridad
        role: editingUser.role || "SELLER",
      });
    } else {
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "SELLER",
      });
    }
  }, [editingUser, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    let res;
    if (editingUser) {
      res = await updateUser(editingUser._id, formData);
    } else {
      res = await createUser(formData);
    }

    if (res.success) {
      onClose();
    } else {
      showError(res.error || "Ocurrió un error en el registro de identidad.");
    }
    setIsSaving(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-purple-heart-950/40 backdrop-blur-md flex items-center justify-center p-4 z-[100] animate-in fade-in duration-300">
      <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden border border-white">
        {/* HEADER TÉCNICO */}
        <div className="bg-purple-heart-950 p-8 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="bg-purple-heart-600 p-2 rounded-xl shadow-lg">
              <Fingerprint size={20} />
            </div>
            <div>
              <h2 className="text-[10px] font-black text-purple-heart-400 uppercase tracking-[0.2em] mb-1 leading-none">
                Security Access Control
              </h2>
              <p className="text-xl font-black italic tracking-tighter uppercase">
                {editingUser ? "Modificar Perfil" : "Alta de Operador"}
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
        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          <div className="space-y-5">
            {/* NOMBRE COMPLETO */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Identidad Legal
              </label>
              <div className="relative mt-2">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
                  <User size={16} />
                </div>
                <input
                  required
                  value={formData.name}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 focus:bg-white rounded-2xl outline-none font-bold text-slate-700 transition-all placeholder:opacity-30"
                  placeholder="Nombre completo del operador"
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
            </div>

            {/* EMAIL ACCESO */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Email de Ingreso
              </label>
              <div className="relative mt-2">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
                  <Mail size={16} />
                </div>
                <input
                  required
                  type="email"
                  value={formData.email}
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-medium text-slate-600 transition-all placeholder:opacity-30"
                  placeholder="operador@retailgo.com"
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            {/* CONTRASEÑA */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                {editingUser ? "Nueva Clave (Opcional)" : "Clave Temporal"}
              </label>
              <div className="relative mt-2">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300">
                  <Lock size={16} />
                </div>
                <input
                  required={!editingUser}
                  type="password"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-transparent focus:border-purple-heart-100 rounded-2xl outline-none font-mono text-slate-600 transition-all"
                  placeholder="••••••••"
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
              </div>
            </div>

            {/* SELECCIÓN DE ROL (RBAC) */}
            <div className="pt-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Nivel de Autorización
              </label>
              <div className="grid grid-cols-2 gap-4 mt-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: "SELLER" })}
                  className={`flex items-center justify-center gap-2 p-4 rounded-2xl font-bold text-xs uppercase tracking-tighter transition-all border ${
                    formData.role === "SELLER"
                      ? "bg-slate-900 text-white border-slate-900 shadow-lg shadow-slate-200 scale-105"
                      : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50"
                  }`}
                >
                  <Fingerprint size={16} /> Vendedor
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: "ADMIN" })}
                  className={`flex items-center justify-center gap-2 p-4 rounded-2xl font-bold text-xs uppercase tracking-tighter transition-all border ${
                    formData.role === "ADMIN"
                      ? "bg-purple-heart-600 text-white border-purple-heart-600 shadow-lg shadow-purple-heart-200 scale-105"
                      : "bg-white text-slate-400 border-slate-100 hover:bg-slate-50"
                  }`}
                >
                  <Shield size={16} /> Admin
                </button>
              </div>
            </div>
          </div>

          {/* ACCIÓN FINAL */}
          <button
            type="submit"
            disabled={isSaving}
            className="w-full mt-4 bg-purple-heart-950 text-white py-5 rounded-3xl font-black text-xs uppercase tracking-[0.2em] hover:bg-black shadow-xl transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {isSaving ? (
              "Sincronizando..."
            ) : (
              <>
                <CheckCircle2 size={18} className="text-purple-heart-400" />
                {editingUser ? "Actualizar Identidad" : "Validar Operador"}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UserModal;
