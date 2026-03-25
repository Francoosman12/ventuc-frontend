import { useEffect, useState } from "react";
import { useUserStore } from "../store/useUserStore";
import {
  ShieldCheck,
  UserPlus,
  Trash2,
  ShieldAlert,
  Key,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  User as UserIcon,
  Fingerprint,
} from "lucide-react";
import UserModal from "./UserModal"; // Necesitaremos este componente

const Staff = () => {
  const { users, fetchUsers, deleteUser, loading } = useUserStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage] = useState(10);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Lógica de Filtrado
  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Lógica de Paginación
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const handleAddNew = () => {
    setEditingUser(null);
    setIsModalOpen(true);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDelete = async (id, name) => {
    if (
      window.confirm(
        `¿Remover a ${name} de la nómina del comercio? Se revocará el acceso inmediatamente.`,
      )
    ) {
      await deleteUser(id);
    }
  };

  return (
    <div className="max-w-[1400px] mx-auto p-4 space-y-10 animate-in fade-in duration-700">
      {/* HEADER DINÁMICO */}
      <div className="flex justify-between items-center bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">
            PERSONAL
          </h1>
        </div>
        <button
          onClick={handleAddNew}
          className="bg-purple-heart-950 text-white px-8 py-3 rounded-lg font-black text-[10px] uppercase tracking-widest shadow-lg hover:bg-black transition-all flex items-center gap-2"
        >
          <UserPlus size={14} /> Dar de Alta Operador
        </button>
      </div>

      {/* KPI RESUMEN DE NÓMINA */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-[#f4f7f9] rounded-xl flex items-center justify-center text-purple-heart-600">
            <UserIcon size={24} />
          </div>
          <div>
            <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
              Colaboradores
            </p>
            <h3 className="text-2xl font-light text-slate-800 tracking-tight">
              {users.length} Registrados
            </h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-heart-50 rounded-xl flex items-center justify-center text-purple-heart-900">
            <ShieldCheck size={24} />
          </div>
          <div>
            <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">
              Administradores
            </p>
            <h3 className="text-2xl font-light text-slate-800 tracking-tight">
              {users.filter((u) => u.role === "ADMIN").length}
            </h3>
          </div>
        </div>
      </div>

      {/* FILTROS FLAT */}
      <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
            size={18}
          />
          <input
            type="text"
            placeholder="Buscar por nombre o email de staff..."
            className="w-full pl-12 pr-4 py-3 bg-[#f4f7f9] border-none rounded-lg text-sm outline-none font-medium text-slate-600 focus:ring-1 focus:ring-purple-heart-100"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="flex items-center justify-center gap-2 py-3 px-8 bg-white border border-slate-200 rounded-lg text-[10px] font-black uppercase text-slate-400 tracking-widest hover:bg-[#f4f7f9]">
          <Filter size={14} /> Sort By
        </button>
      </div>

      {/* TABLA DE PERSONAL */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden relative">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-400 uppercase text-[9px] font-black tracking-widest border-b border-slate-100">
                <th className="px-8 py-5">Colaborador / Identidad</th>
                <th className="px-8 py-5">Nivel de Acceso</th>
                <th className="px-8 py-5 text-center">Alta en Sistema</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {currentUsers.length > 0 ? (
                currentUsers.map((user) => (
                  <tr
                    key={user._id}
                    className="hover:bg-[#f4f7f9]/30 transition-all group"
                  >
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center text-purple-heart-900 font-black text-sm">
                          {user.name.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-700 text-sm tracking-tight">
                            {user.name}
                          </span>
                          <span className="text-[11px] text-slate-400 italic lowercase font-medium">
                            {user.email}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        {user.role === "ADMIN" ? (
                          <span className="flex items-center gap-1.5 bg-purple-heart-950 text-purple-heart-200 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter">
                            <ShieldCheck size={12} /> Control Total
                          </span>
                        ) : (
                          <span className="flex items-center gap-1.5 bg-slate-100 text-slate-500 px-3 py-1 rounded-md text-[10px] font-black uppercase tracking-tighter">
                            <Fingerprint size={12} /> Operador Terminal
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <span className="font-black text-slate-300 text-xs font-mono tracking-tighter uppercase">
                        {new Date(user.createdAt).toLocaleDateString("es-AR", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">
                        <button
                          className="p-2.5 bg-white border border-slate-100 text-slate-400 hover:text-purple-heart-600 rounded-lg shadow-sm"
                          title="Reset Pass"
                        >
                          <Key size={15} />
                        </button>
                        <button
                          onClick={() => handleDelete(user._id, user.name)}
                          className="p-2.5 bg-white border border-slate-100 text-slate-400 hover:text-red-500 rounded-lg shadow-sm"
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
                    colSpan="4"
                    className="py-20 text-center text-slate-300 font-bold uppercase tracking-widest text-xs animate-pulse italic"
                  >
                    Sin personal activo en esta sucursal
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINACIÓN FLAT */}
        <div className="px-8 py-5 bg-slate-50/50 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest italic">
            Compliance: ISO 9001 Identity Records
          </p>
          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="p-2 text-slate-400 hover:text-purple-heart-600 disabled:opacity-20 transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-1 mx-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 rounded text-[10px] font-black transition-all ${currentPage === i + 1 ? "bg-purple-heart-950 text-white shadow-lg" : "bg-white border border-slate-100 text-slate-400"}`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="p-2 text-slate-400 hover:text-purple-heart-600 disabled:opacity-20 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <UserModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingUser={editingUser}
      />
    </div>
  );
};

export default Staff;
