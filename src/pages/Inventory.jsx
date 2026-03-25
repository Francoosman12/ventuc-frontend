import { useEffect, useState, useMemo } from "react";
import { useInventoryStore } from "../store/useInventoryStore";
import {
  Package,
  Search,
  Plus,
  Filter,
  Edit3,
  Trash2,
  ChevronLeft,
  ChevronRight,
  ArrowDownCircle,
  Hash,
  Eye,
  EyeOff,
  AlertCircle,
  Tag,
} from "lucide-react";
import { StockBadge } from "../components/ui/StockBadge";
import InventoryModal from "./InventoryModal";

const Inventory = () => {
  const { products, fetchProducts, loading, deleteProduct, updateProduct } =
    useInventoryStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // ESTADOS DE UI
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // 1. FILTRADO INTELIGENTE (Detecta si es objeto o string por compatibilidad)
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const categoryName =
        p.category?.name || (typeof p.category === "string" ? p.category : "");
      const search = searchTerm.toLowerCase();

      return (
        p.name.toLowerCase().includes(search) ||
        p.barcode?.includes(searchTerm) ||
        categoryName.toLowerCase().includes(search)
      );
    });
  }, [products, searchTerm]);

  // 2. LÓGICA DE PAGINACIÓN PARA VOLÚMENES MASIVOS
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const getPageNumbers = () => {
    let start = Math.max(1, currentPage - 4);
    let end = Math.min(totalPages, start + 9);
    if (end - start < 9) start = Math.max(1, end - 9);
    const pages = [];
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  };

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    document.querySelector("main").scrollTo({ top: 0, behavior: "smooth" });
  };

  // 3. ACCIONES
  const handleDelete = async (id, name) => {
    if (
      window.confirm(
        `¿Estás seguro de eliminar "${name}"? Esta acción es irreversible.`,
      )
    ) {
      await deleteProduct(id);
    }
  };

  const toggleStatus = async (product) => {
    const newStatus = !product.isActive;
    // IMPORTANTE: Aseguramos que pasamos los IDs para no corromper la DB
    await updateProduct(product._id, {
      ...product,
      isActive: newStatus,
      category: product.category?._id || product.category,
      subCategory: product.subCategory?._id || product.subCategory,
    });
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleAddNew = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 space-y-6 animate-in fade-in duration-500 pb-20">
      {/* HEADER */}
      <div className="flex justify-between items-center bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
        <div>
          <p className="text-[10px] font-black text-purple-heart-400 uppercase tracking-[0.2em] mb-1 italic">
            Warehouse Logistics Engine
          </p>
          <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">
            Inventory <span className="text-purple-heart-200">/</span> SKU Hub
          </h1>
        </div>

        <button
          onClick={handleAddNew}
          className="bg-purple-heart-950 text-white px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-purple-heart-900/40 hover:bg-black transition-all active:scale-95 flex items-center gap-3"
        >
          <Plus size={18} strokeWidth={3} /> Nuevo Producto
        </button>
      </div>

      {/* BARRA DE HERRAMIENTAS */}
      <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col xl:flex-row gap-6 items-center">
        <div className="flex-1 w-full relative group">
          <Search
            className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-purple-heart-500 transition-colors"
            size={20}
          />
          <input
            type="text"
            placeholder="Filtrar por nombre, categoría o código..."
            className="w-full pl-14 pr-6 py-4 bg-[#f4f7f9] border-none rounded-2xl text-sm font-bold text-slate-600 outline-none focus:ring-2 focus:ring-purple-heart-100 transition-all placeholder:text-slate-300"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="flex items-center gap-3 bg-[#f4f7f9] px-6 py-4 rounded-2xl border border-transparent">
            <Hash size={16} className="text-slate-400" />
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="bg-transparent border-none outline-none font-black text-slate-700 text-xs cursor-pointer"
            >
              <option value={10}>PÁGINAS DE 10</option>
              <option value={20}>PÁGINAS DE 20</option>
              <option value={50}>PÁGINAS DE 50</option>
            </select>
          </div>
          <button className="flex items-center gap-3 px-8 py-4 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase text-slate-400 hover:text-purple-heart-600 transition-all tracking-widest shadow-sm">
            <Filter size={16} /> Filters
          </button>
        </div>
      </div>

      {/* TABLA PRINCIPAL */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="px-10 py-6">Producto / Referencia</th>
                <th className="px-6 py-6">Categoria</th>
                <th className="px-6 py-6 text-purple-heart-600">P. Costo</th>
                <th className="px-6 py-6 text-slate-900 font-black italic">
                  Precio Venta
                </th>
                <th className="px-6 py-6 text-center">Existencias</th>
                <th className="px-6 py-6 text-center">Alert</th>
                <th className="px-6 py-6 text-center">Status</th>
                <th className="px-10 py-6 text-right w-44">Operaciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td
                    colSpan="8"
                    className="py-20 text-center text-slate-300 animate-pulse font-black uppercase italic tracking-widest"
                  >
                    Sincronizando Database Retail-GO...
                  </td>
                </tr>
              ) : (
                currentItems.map((product) => (
                  <tr
                    key={product._id}
                    className={`hover:bg-[#f4f7f9]/30 transition-all group ${!product.isActive ? "opacity-40 grayscale" : ""}`}
                  >
                    <td className="px-10 py-6">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800 text-sm tracking-tight leading-tight uppercase group-hover:text-purple-heart-600 transition-colors">
                          {product.name}
                        </span>
                        <span className="text-[10px] text-slate-300 font-mono font-bold mt-1 uppercase tracking-tighter">
                          Code: {product.barcode || "INTERNAL"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100 w-fit">
                        <Tag size={10} className="text-purple-heart-400" />
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter truncate max-w-[100px]">
                          {/* Solución al error de carga de categorías: name si existe objeto, sino el string directo */}
                          {product.category?.name ||
                            product.category ||
                            "SIN CATEGORÍA"}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="font-light text-slate-400 text-base italic tracking-tighter">
                        ${product.costPrice?.toLocaleString() || "0"}
                      </span>
                    </td>
                    <td className="px-6 py-6 font-black text-slate-900 text-lg">
                      ${product.salePrice?.toLocaleString()}
                    </td>
                    <td className="px-6 py-6 text-center">
                      <StockBadge
                        stock={product.stock}
                        threshold={product.lowStockThreshold}
                      />
                    </td>
                    <td className="px-6 py-6 text-center">
                      <div className="bg-slate-50 border border-slate-100 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-black text-slate-400">
                        <ArrowDownCircle
                          size={12}
                          className="text-orange-400"
                        />{" "}
                        {product.lowStockThreshold}
                      </div>
                    </td>

                    {/* BOTÓN TOGGLE HABILITAR / DESHABILITAR */}
                    <td className="px-6 py-6 text-center">
                      <button
                        onClick={() => toggleStatus(product)}
                        className={`p-3 rounded-2xl border-2 transition-all ${
                          product.isActive
                            ? "bg-emerald-50 border-emerald-100 text-emerald-600 shadow-sm"
                            : "bg-white border-slate-200 text-slate-300"
                        }`}
                        title={product.isActive ? "Desactivar" : "Activar"}
                      >
                        {product.isActive ? (
                          <Eye size={18} />
                        ) : (
                          <EyeOff size={18} />
                        )}
                      </button>
                    </td>

                    {/* ACCIONES SIEMPRE VISIBLES */}
                    <td className="px-10 py-6 text-right">
                      <div className="flex justify-end gap-2.5">
                        <button
                          onClick={() => handleEdit(product)}
                          className="p-3 bg-purple-heart-950 text-white hover:bg-black rounded-xl shadow-lg shadow-purple-heart-200 transition-all active:scale-90"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() =>
                            handleDelete(product._id, product.name)
                          }
                          className="p-3 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all border border-red-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINACIÓN DINÁMICA DE 10 EN 10 */}
        <div className="p-8 bg-[#f4f7f9]/50 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-white px-4 py-2 rounded-full border border-slate-200">
              Records{" "}
              <span className="text-slate-800 font-bold ml-1">
                {indexOfFirstItem + 1} to{" "}
                {Math.min(indexOfLastItem, filteredProducts.length)}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white p-2 rounded-[1.5rem] border border-slate-100 shadow-inner">
            <button
              disabled={currentPage === 1}
              onClick={() => paginate(currentPage - 1)}
              className="w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-slate-50 text-purple-heart-600 disabled:opacity-20 transition-all"
            >
              <ChevronLeft size={24} />
            </button>

            <div className="flex gap-1.5 px-4">
              {getPageNumbers().map((number) => (
                <button
                  key={number}
                  onClick={() => paginate(number)}
                  className={`w-10 h-10 rounded-xl text-xs font-black transition-all ${
                    currentPage === number
                      ? "bg-purple-heart-600 text-white shadow-xl shadow-purple-heart-300 scale-110"
                      : "bg-transparent text-slate-400 hover:text-purple-heart-600 hover:bg-slate-50"
                  }`}
                >
                  {number}
                </button>
              ))}
            </div>

            <button
              disabled={currentPage === totalPages}
              onClick={() => paginate(currentPage + 1)}
              className="w-12 h-12 flex items-center justify-center rounded-2xl hover:bg-slate-50 text-purple-heart-600 disabled:opacity-20 transition-all"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>

      {/* FOOTER INFO ISO 9001 */}
      <div className="flex items-center gap-3 p-6 bg-purple-heart-950 rounded-[2.5rem] text-white overflow-hidden relative group">
        <Package className="absolute -right-6 -top-6 w-32 h-32 opacity-10 group-hover:rotate-12 transition-transform duration-700" />
        <div className="bg-purple-heart-600 p-3 rounded-2xl shadow-xl">
          <AlertCircle size={24} />
        </div>
        <div>
          <h4 className="text-sm font-black uppercase italic leading-none mb-1">
            Auditoría Masiva Habilitada
          </h4>
          <p className="text-[10px] font-medium text-purple-heart-300 opacity-80 uppercase tracking-widest">
            Total en inventario: {products.length} productos detectados • Última
            Sincronización OK
          </p>
        </div>
      </div>

      <InventoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        editingProduct={editingProduct}
      />
    </div>
  );
};

export default Inventory;
