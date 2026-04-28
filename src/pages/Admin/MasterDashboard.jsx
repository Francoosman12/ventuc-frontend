import { useEffect, useState } from "react";
import { useMasterStore } from "../../store/useMasterStore";
import {
  Building2,
  Users,
  DollarSign,
  TrendingUp,
  Search,
  Filter,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Clock,
} from "lucide-react";
import TenantDetailModal from "./TenantDetailModal";

const PLAN_COLORS = {
  TRIAL: "bg-blue-100 text-blue-700",
  STARTER: "bg-green-100 text-green-700",
  PRO: "bg-purple-100 text-purple-700",
  ENTERPRISE: "bg-amber-100 text-amber-700",
  SUSPENDED: "bg-red-100 text-red-700",
};

const STATUS_COLORS = {
  ACTIVE: "bg-green-100 text-green-700",
  GRACE_PERIOD: "bg-amber-100 text-amber-700",
  SUSPENDED: "bg-red-100 text-red-700",
  CANCELLED: "bg-gray-100 text-gray-700",
};

const MasterDashboard = () => {
  const {
    overview,
    tenants,
    pagination,
    loading,
    fetchOverview,
    fetchTenants,
  } = useMasterStore();

  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedTenantId, setSelectedTenantId] = useState(null);

  useEffect(() => {
    fetchOverview();
    fetchTenants();
  }, [fetchOverview, fetchTenants]);

  const handleSearch = () => {
    const params = {};
    if (search.trim()) params.search = search.trim();
    if (planFilter) params.plan = planFilter;
    if (statusFilter) params.status = statusFilter;
    fetchTenants(params);
  };

  const handleClear = () => {
    setSearch("");
    setPlanFilter("");
    setStatusFilter("");
    fetchTenants();
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  const daysUntilTrialEnd = (tenant) => {
    if (!tenant.subscription?.trialEndsAt) return null;
    const ms = new Date(tenant.subscription.trialEndsAt) - new Date();
    return Math.ceil(ms / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-purple-heart-950">
          Panel de Control SaaS
        </h1>
        <p className="text-purple-heart-400 mt-1">
          Gestión de comercios, planes y métricas
        </p>
      </div>

      {/* === MÉTRICAS === */}
      {loading && !overview ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-purple-heart-500" />
        </div>
      ) : (
        overview && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <MetricCard
              icon={Building2}
              label="Comercios totales"
              value={overview.tenantsCount}
              sub={`${overview.activeTenants} activos`}
              color="purple"
            />
            <MetricCard
              icon={Users}
              label="Usuarios totales"
              value={overview.usersCount}
              color="blue"
            />
            <MetricCard
              icon={DollarSign}
              label="MRR"
              value={formatCurrency(overview.mrr)}
              sub={`${overview.payingTenants} pagando`}
              color="green"
            />
            <MetricCard
              icon={TrendingUp}
              label="GMV total"
              value={formatCurrency(overview.totalGMV)}
              sub="Volumen procesado"
              color="amber"
            />
          </div>
        )
      )}

      {/* === DISTRIBUCIÓN DE PLANES === */}
      {overview && (
        <div className="bg-white rounded-2xl shadow-md border border-purple-heart-100 p-6 mb-8">
          <h2 className="text-lg font-bold text-purple-heart-900 mb-4">
            Distribución de planes
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {Object.entries(overview.planDistribution || {}).map(
              ([plan, count]) => (
                <div key={plan} className="text-center">
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${PLAN_COLORS[plan] || "bg-gray-100 text-gray-700"}`}
                  >
                    {plan}
                  </div>
                  <div className="text-3xl font-black text-purple-heart-900 mt-2">
                    {count}
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      )}

      {/* === FILTROS === */}
      <div className="bg-white rounded-2xl shadow-md border border-purple-heart-100 p-4 mb-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-heart-400" />
          <input
            type="text"
            placeholder="Buscar por nombre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            className="w-full pl-10 pr-4 py-2 bg-purple-heart-50 rounded-xl text-sm outline-none focus:bg-white border-2 border-transparent focus:border-purple-heart-300"
          />
        </div>

        <select
          value={planFilter}
          onChange={(e) => setPlanFilter(e.target.value)}
          className="px-4 py-2 bg-purple-heart-50 rounded-xl text-sm outline-none border-2 border-transparent focus:border-purple-heart-300"
        >
          <option value="">Todos los planes</option>
          <option value="TRIAL">TRIAL</option>
          <option value="STARTER">STARTER</option>
          <option value="PRO">PRO</option>
          <option value="ENTERPRISE">ENTERPRISE</option>
          <option value="SUSPENDED">SUSPENDED</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-4 py-2 bg-purple-heart-50 rounded-xl text-sm outline-none border-2 border-transparent focus:border-purple-heart-300"
        >
          <option value="">Todos los estados</option>
          <option value="ACTIVE">Activo</option>
          <option value="GRACE_PERIOD">En gracia</option>
          <option value="SUSPENDED">Suspendido</option>
          <option value="CANCELLED">Cancelado</option>
        </select>

        <button
          onClick={handleSearch}
          className="px-4 py-2 bg-purple-heart-600 text-white rounded-xl font-bold text-sm hover:bg-purple-heart-700"
        >
          Buscar
        </button>
        <button
          onClick={handleClear}
          className="px-4 py-2 text-purple-heart-600 hover:bg-purple-heart-50 rounded-xl font-bold text-sm"
        >
          Limpiar
        </button>
      </div>

      {/* === TABLA DE TENANTS === */}
      <div className="bg-white rounded-2xl shadow-md border border-purple-heart-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-purple-heart-50 border-b border-purple-heart-100">
              <tr>
                <th className="px-4 py-3 text-left font-bold text-purple-heart-700 uppercase text-xs tracking-wider">
                  Comercio
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-heart-700 uppercase text-xs tracking-wider">
                  Plan
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-heart-700 uppercase text-xs tracking-wider">
                  Estado
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-heart-700 uppercase text-xs tracking-wider">
                  Trial
                </th>
                <th className="px-4 py-3 text-left font-bold text-purple-heart-700 uppercase text-xs tracking-wider">
                  Creado
                </th>
                <th className="px-4 py-3 text-right font-bold text-purple-heart-700 uppercase text-xs tracking-wider"></th>
              </tr>
            </thead>
            <tbody>
              {tenants.map((tenant) => {
                const days = daysUntilTrialEnd(tenant);
                return (
                  <tr
                    key={tenant._id}
                    className="border-b border-purple-heart-100 hover:bg-purple-heart-50/50 cursor-pointer transition-colors"
                    onClick={() => setSelectedTenantId(tenant._id)}
                  >
                    <td className="px-4 py-3">
                      <div className="font-bold text-purple-heart-900">
                        {tenant.name}
                      </div>
                      <div className="text-xs text-purple-heart-400">
                        {tenant.businessType}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-bold ${PLAN_COLORS[tenant.plan]}`}
                      >
                        {tenant.plan}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-bold ${STATUS_COLORS[tenant.subscription?.status]}`}
                      >
                        {tenant.subscription?.status || "N/A"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {tenant.plan === "TRIAL" && days !== null && (
                        <span
                          className={`text-xs font-bold ${days <= 0 ? "text-red-600" : days <= 7 ? "text-amber-600" : "text-purple-heart-600"}`}
                        >
                          {days <= 0 ? "Vencido" : `${days} días`}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-purple-heart-500 text-xs">
                      {new Date(tenant.createdAt).toLocaleDateString("es-AR")}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="text-purple-heart-600 hover:text-purple-heart-800 font-bold text-xs">
                        Ver detalle →
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {tenants.length === 0 && !loading && (
          <div className="p-12 text-center text-purple-heart-400">
            No hay comercios que coincidan con los filtros
          </div>
        )}
        {pagination && (
          <div className="px-4 py-3 border-t border-purple-heart-100 text-xs text-purple-heart-500">
            Mostrando {tenants.length} de {pagination.total} comercios
          </div>
        )}
      </div>

      {/* === MODAL DE DETALLE === */}
      {selectedTenantId && (
        <TenantDetailModal
          tenantId={selectedTenantId}
          onClose={() => setSelectedTenantId(null)}
        />
      )}
    </div>
  );
};

// === Card de métrica ===
const MetricCard = ({ icon: Icon, label, value, sub, color }) => {
  const colorClasses = {
    purple: "bg-purple-100 text-purple-700",
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    amber: "bg-amber-100 text-amber-700",
  };

  return (
    <div className="bg-white rounded-2xl shadow-md border border-purple-heart-100 p-5">
      <div className={`inline-flex p-2 rounded-xl ${colorClasses[color]} mb-3`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="text-2xl font-black text-purple-heart-900">{value}</div>
      <div className="text-xs text-purple-heart-500 font-bold uppercase tracking-wider mt-1">
        {label}
      </div>
      {sub && <div className="text-xs text-purple-heart-400 mt-1">{sub}</div>}
    </div>
  );
};

export default MasterDashboard;
