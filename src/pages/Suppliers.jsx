import { useEffect, useState } from "react";
import { useSupplierStore } from "../store/useSupplierStore";
import {
  Users,
  Plus,
  Phone,
  Mail,
  MapPin,
  Edit3,
  Trash2,
  Search,
  Filter,
  Hash,
  ArrowUpRight,
  AlertCircle,
  FileText,
} from "lucide-react";
import SupplierModal from "./SupplierModal";

const Suppliers = () => {
  const { suppliers, fetchSuppliers, loading, deleteSupplier } =
    useSupplierStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchSuppliers();
  }, [fetchSuppliers]);

  // Filtrado de proveedores
  const filteredSuppliers = suppliers.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const handleEdit = (supplier) => {
    setEditingSupplier(supplier);
    setIsModalOpen(true);
  };

  const handleDelete = async (id, name) => {
    if (
      window.confirm(
        `¿Remover a "${name}" del directorio de proveedores bajo norma ISO?`,
      )
    ) {
      await deleteSupplier(id);
    }
  };

  const handleAddNew = () => {
    setEditingSupplier(null);
    setIsModalOpen(true);
  };

  const totalDebt = suppliers.reduce(
    (acc, s) => acc + (s.currentBalance || 0),
    0,
  );

  return (
    <div className="max-w-[1400px] mx-auto p-4 space-y-10 animate-in fade-in duration-700">
      {/* HEADER INTEGRADO */}
      <div className="flex justify-between items-center bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">
            Suppliers <span className="text-purple-heart-200">/</span> Registry
          </h1>
        </div>
        <button
          onClick={handleAddNew}
          className="bg-purple-heart-950 text-white px-8 py-3 rounded-lg font-black text-[10px] uppercase tracking-widest shadow-lg shadow-purple-heart-950/20 hover:bg-black transition-all flex items-center gap-2"
        >
          <Plus size={14} /> Registrar Socio Comercial
        </button>
      </div>

      {/* KPI SUMARIO FLAT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-heart-50 rounded-xl flex items-center justify-center text-purple-heart-600">
              <Users size={24} />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
                Activos
              </p>
              <h3 className="text-2xl font-light text-slate-800 tracking-tight">
                {suppliers.length} Proveedores
              </h3>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between group">
          <div className="flex items-center gap-4">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center ${totalDebt > 0 ? "bg-orange-50 text-orange-500" : "bg-emerald-50 text-emerald-500"}`}
            >
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
                Saldo Pendiente Global
              </p>
              <h3 className="text-2xl font-light text-slate-800 tracking-tighter">
                $ {totalDebt.toLocaleString()}
              </h3>
            </div>
          </div>
          <ArrowUpRight className="text-slate-200 group-hover:text-purple-heart-400 transition-colors" />
        </div>
      </div>

      {/* FILTROS */}
      <div className="flex flex-col lg:flex-row gap-4 bg-white p-6 rounded-xl border border-slate-100 shadow-sm items-center">
        <div className="flex-1 w-full relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
            size={18}
          />
          <input
            type="text"
            placeholder="Buscar por Nombre de Empresa o Email..."
            className="w-full pl-12 pr-4 py-3 bg-[#f4f7f9] border-none rounded-lg text-sm outline-none font-medium text-slate-600 focus:ring-1 focus:ring-purple-heart-100 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center justify-center gap-2 py-3 px-6 bg-white border border-slate-200 rounded-lg text-[10px] font-black uppercase text-slate-400 hover:text-purple-heart-600 tracking-widest transition-all">
          <Filter size={14} /> Filtros
        </button>
      </div>

      {/* TABLA DE PROVEEDORES */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden relative">
        {loading && (
          <div className="absolute inset-0 bg-white/50 backdrop-blur-[1px] z-10 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-purple-heart-100 border-t-purple-heart-600 rounded-full animate-spin" />
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 uppercase text-[9px] font-black tracking-widest border-b border-slate-100">
                <th className="px-8 py-5">Partner / Empresa</th>
                <th className="px-8 py-5">Contacto Principal</th>
                <th className="px-8 py-5">Locación</th>
                <th className="px-8 py-5">Cta Corriente</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-sm font-medium">
              {filteredSuppliers.length > 0 ? (
                filteredSuppliers.map((supplier) => (
                  <tr
                    key={supplier._id}
                    className="hover:bg-[#f4f7f9]/30 transition-all group"
                  >
                    {/* IDENTIDAD */}
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-9 h-9 bg-purple-heart-950 text-white rounded-lg flex items-center justify-center font-black text-xs shadow-md">
                          {supplier.name.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-700 tracking-tight">
                            {supplier.name}
                          </span>
                          <span className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">
                            B2B SKU Provider
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* CONTACTO */}
                    <td className="px-8 py-5">
                      <div className="flex flex-col space-y-1">
                        <div className="flex items-center gap-2 text-slate-500 font-bold text-xs italic">
                          <Phone size={12} className="text-purple-heart-300" />{" "}
                          {supplier.phone || "---"}
                        </div>
                        <div className="flex items-center gap-2 text-slate-400 text-[11px]">
                          <Mail size={12} /> {supplier.email || "---"}
                        </div>
                      </div>
                    </td>

                    {/* DIRECCION */}
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2 text-slate-400 text-xs">
                        <MapPin size={12} className="text-purple-heart-200" />
                        <span className="truncate max-w-[150px]">
                          {supplier.address || "No especificada"}
                        </span>
                      </div>
                    </td>

                    {/* SALDO CUENTA CORRIENTE */}
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span
                          className={`text-xl font-light tracking-tighter ${supplier.currentBalance > 0 ? "text-orange-500" : "text-emerald-500"}`}
                        >
                          $ {supplier.currentBalance?.toLocaleString() || 0}
                        </span>
                        {supplier.currentBalance > 0 && (
                          <span className="text-[8px] font-black text-orange-300 uppercase tracking-tighter mt-0.5">
                            Saldo pendiente
                          </span>
                        )}
                      </div>
                    </td>

                    {/* ACCIONES */}
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                        <button
                          className="p-2.5 bg-white border border-slate-100 text-slate-300 hover:text-purple-heart-600 rounded-lg hover:shadow-sm transition-all"
                          title="Resumen Movimientos"
                        >
                          <FileText size={15} />
                        </button>
                        <button
                          onClick={() => handleEdit(supplier)}
                          className="p-2.5 bg-white border border-slate-100 text-slate-300 hover:text-purple-heart-600 rounded-lg hover:shadow-sm transition-all"
                        >
                          <Edit3 size={15} />
                        </button>
                        <button
                          onClick={() =>
                            handleDelete(supplier._id, supplier.name)
                          }
                          className="p-2.5 bg-white border border-slate-100 text-slate-300 hover:text-red-500 rounded-lg hover:shadow-sm transition-all"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="py-20 text-center text-slate-300 text-xs font-black uppercase tracking-widest"
                  >
                    Sin socios registrados
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER ESTADISTICO */}
        <div className="px-8 py-4 bg-slate-50/50 text-[10px] font-black text-slate-300 uppercase tracking-widest flex justify-between items-center border-t border-slate-100">
          <span>Mostrando {filteredSuppliers.length} Proveedores</span>
          <span>Sistema RETAIL-GO V.1</span>
        </div>
      </div>

      <SupplierModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingSupplier={editingSupplier}
      />
    </div>
  );
};

export default Suppliers;
