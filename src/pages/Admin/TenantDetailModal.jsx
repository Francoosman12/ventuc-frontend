import { useEffect, useState } from "react";
import { useMasterStore } from "../../store/useMasterStore";
import {
  X,
  Loader2,
  Building2,
  Users,
  Package,
  ShoppingCart,
  DollarSign,
  Crown,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Power,
  RotateCcw,
  Save,
} from "lucide-react";

const PLANS = ["TRIAL", "STARTER", "PRO", "ENTERPRISE"];

const TenantDetailModal = ({ tenantId, onClose }) => {
  const {
    selectedTenant,
    loadingDetail,
    fetchTenantDetail,
    clearSelectedTenant,
    changePlan,
    updateFeatures,
    extendTrial,
    suspendTenant,
    reactivateTenant,
    toggleMercadoPago,
  } = useMasterStore();

  const [activeTab, setActiveTab] = useState("overview");
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (tenantId) fetchTenantDetail(tenantId);
    return () => clearSelectedTenant();
  }, [tenantId, fetchTenantDetail, clearSelectedTenant]);

  const showFeedback = (msg, type = "success") => {
    setFeedback({ msg, type });
    setTimeout(() => setFeedback(null), 3000);
  };

  if (!tenantId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-purple-heart-100 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black text-purple-heart-950">
              {selectedTenant?.tenant?.name || "Cargando..."}
            </h2>
            <p className="text-xs text-purple-heart-400 mt-1">
              {selectedTenant?.tenant?._id}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-purple-heart-50 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feedback */}
        {feedback && (
          <div
            className={`px-6 py-2 text-sm font-medium ${
              feedback.type === "success"
                ? "bg-green-50 text-green-800"
                : "bg-red-50 text-red-800"
            }`}
          >
            {feedback.msg}
          </div>
        )}

        {/* Tabs */}
        <div className="px-6 border-b border-purple-heart-100 flex gap-1">
          {[
            { id: "overview", label: "Resumen" },
            { id: "plan", label: "Plan y features" },
            { id: "trial", label: "Trial" },
            { id: "integrations", label: "Integraciones" },
            { id: "danger", label: "Acciones críticas" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-bold transition-all ${
                activeTab === tab.id
                  ? "text-purple-heart-700 border-b-2 border-purple-heart-500"
                  : "text-purple-heart-400 hover:text-purple-heart-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {loadingDetail || !selectedTenant ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-purple-heart-500" />
            </div>
          ) : (
            <>
              {activeTab === "overview" && (
                <OverviewTab data={selectedTenant} />
              )}
              {activeTab === "plan" && (
                <PlanTab
                  data={selectedTenant}
                  onChangePlan={async (plan) => {
                    const r = await changePlan(tenantId, plan);
                    showFeedback(
                      r.success ? "Plan actualizado" : r.error,
                      r.success ? "success" : "error",
                    );
                  }}
                  onUpdateFeatures={async (features) => {
                    const r = await updateFeatures(tenantId, features);
                    showFeedback(
                      r.success ? "Features actualizadas" : r.error,
                      r.success ? "success" : "error",
                    );
                  }}
                />
              )}
              {activeTab === "trial" && (
                <TrialTab
                  data={selectedTenant}
                  onExtend={async (days) => {
                    const r = await extendTrial(tenantId, days);
                    showFeedback(
                      r.success ? `Trial extendido ${days} días` : r.error,
                      r.success ? "success" : "error",
                    );
                  }}
                />
              )}
              {activeTab === "integrations" && (
                <IntegrationsTab
                  data={selectedTenant}
                  onToggleMP={async (enabled) => {
                    const r = await toggleMercadoPago(tenantId, enabled);
                    showFeedback(
                      r.success
                        ? `MP ${enabled ? "habilitado" : "deshabilitado"}`
                        : r.error,
                      r.success ? "success" : "error",
                    );
                  }}
                />
              )}
              {activeTab === "danger" && (
                <DangerTab
                  data={selectedTenant}
                  onSuspend={async (reason) => {
                    const r = await suspendTenant(tenantId, reason);
                    showFeedback(
                      r.success ? "Tenant suspendido" : r.error,
                      r.success ? "success" : "error",
                    );
                  }}
                  onReactivate={async (plan) => {
                    const r = await reactivateTenant(tenantId, plan);
                    showFeedback(
                      r.success ? "Tenant reactivado" : r.error,
                      r.success ? "success" : "error",
                    );
                  }}
                />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// === Tab: Overview ===
const OverviewTab = ({ data }) => {
  const { tenant, staff, stats, salesBySeller } = data;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat icon={Package} label="Productos" value={stats.productsCount} />
        <Stat icon={ShoppingCart} label="Ventas" value={stats.salesCount} />
        <Stat icon={Users} label="Empleados" value={staff.length} />
        <Stat
          icon={DollarSign}
          label="Ingresos totales"
          value={`$${(stats.totalRevenue || 0).toLocaleString("es-AR")}`}
        />
      </div>

      <div>
        <h3 className="font-bold text-purple-heart-900 mb-3">Empleados</h3>
        <div className="bg-purple-heart-50 rounded-xl p-4 space-y-2">
          {staff.map((u) => (
            <div key={u._id} className="flex justify-between text-sm">
              <div>
                <div className="font-bold">{u.name}</div>
                <div className="text-xs text-purple-heart-400">{u.email}</div>
              </div>
              <span className="text-xs px-2 py-1 bg-white rounded-full font-bold">
                {u.role}
              </span>
            </div>
          ))}
        </div>
      </div>

      {salesBySeller.length > 0 && (
        <div>
          <h3 className="font-bold text-purple-heart-900 mb-3">
            Ventas por vendedor
          </h3>
          <div className="bg-purple-heart-50 rounded-xl p-4 space-y-2">
            {salesBySeller.map((s) => (
              <div key={s._id} className="flex justify-between text-sm">
                <span className="font-bold">{s.name || "Sin nombre"}</span>
                <span>
                  ${(s.total || 0).toLocaleString("es-AR")} ({s.count} ventas)
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const Stat = ({ icon: Icon, label, value }) => (
  <div className="bg-purple-heart-50 rounded-xl p-4">
    <Icon className="w-5 h-5 text-purple-heart-600 mb-2" />
    <div className="text-2xl font-black text-purple-heart-900">{value}</div>
    <div className="text-xs text-purple-heart-500">{label}</div>
  </div>
);

// === Tab: Plan ===
const PlanTab = ({ data, onChangePlan, onUpdateFeatures }) => {
  const { tenant } = data;
  const [features, setFeatures] = useState(tenant.features || {});
  const [dirty, setDirty] = useState(false);

  const toggleFeature = (key) => {
    setFeatures((prev) => ({ ...prev, [key]: !prev[key] }));
    setDirty(true);
  };

  const updateNumeric = (key, value) => {
    setFeatures((prev) => ({ ...prev, [key]: Number(value) }));
    setDirty(true);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-bold text-purple-heart-900 mb-3">
          Plan actual:{" "}
          <span className="text-purple-heart-700">{tenant.plan}</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {PLANS.map((plan) => (
            <button
              key={plan}
              onClick={() => onChangePlan(plan)}
              className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                tenant.plan === plan
                  ? "bg-purple-heart-600 text-white"
                  : "bg-purple-heart-50 text-purple-heart-700 hover:bg-purple-heart-100"
              }`}
            >
              Cambiar a {plan}
            </button>
          ))}
        </div>
        <p className="text-xs text-purple-heart-400 mt-2">
          Al cambiar de plan, las features se resetean a las default del nuevo
          plan.
        </p>
      </div>

      <div className="border-t border-purple-heart-100 pt-6">
        <h3 className="font-bold text-purple-heart-900 mb-3">
          Features individuales
        </h3>
        <p className="text-xs text-purple-heart-400 mb-4">
          Podés habilitar features sueltas para este cliente sin cambiarle el
          plan.
        </p>

        <div className="space-y-3">
          {/* Numéricos */}
          {["maxUsers", "maxCashSessionsPerDay"].map((key) => (
            <div
              key={key}
              className="flex items-center justify-between bg-purple-heart-50 rounded-xl p-3"
            >
              <span className="font-bold text-sm">{key}</span>
              <input
                type="number"
                value={features[key] ?? 0}
                onChange={(e) => updateNumeric(key, e.target.value)}
                className="w-24 px-3 py-1 rounded-lg bg-white border border-purple-heart-200 text-right"
              />
            </div>
          ))}

          {/* Booleanos */}
          {[
            "canBulkImport",
            "canUseMercadoPago",
            "canAccessAdvancedReports",
            "canExportData",
            "canHaveMultipleBranches",
            "apiAccess",
            "prioritySupport",
          ].map((key) => (
            <label
              key={key}
              className="flex items-center justify-between bg-purple-heart-50 rounded-xl p-3 cursor-pointer"
            >
              <span className="font-bold text-sm">{key}</span>
              <input
                type="checkbox"
                checked={features[key] || false}
                onChange={() => toggleFeature(key)}
                className="w-5 h-5 accent-purple-heart-600"
              />
            </label>
          ))}
        </div>

        {dirty && (
          <button
            onClick={async () => {
              await onUpdateFeatures(features);
              setDirty(false);
            }}
            className="mt-4 flex items-center gap-2 px-4 py-2 bg-purple-heart-600 text-white rounded-xl font-bold text-sm"
          >
            <Save className="w-4 h-4" />
            Guardar features
          </button>
        )}
      </div>
    </div>
  );
};

// === Tab: Trial ===
const TrialTab = ({ data, onExtend }) => {
  const { tenant } = data;
  const [days, setDays] = useState(15);

  const trialEnd = tenant.subscription?.trialEndsAt
    ? new Date(tenant.subscription.trialEndsAt)
    : null;
  const graceEnd = tenant.subscription?.graceEndsAt
    ? new Date(tenant.subscription.graceEndsAt)
    : null;

  return (
    <div className="space-y-6">
      <div className="bg-purple-heart-50 rounded-xl p-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-purple-heart-500">Trial termina:</span>
          <span className="font-bold">
            {trialEnd ? trialEnd.toLocaleDateString("es-AR") : "N/A"}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-purple-heart-500">Gracia termina:</span>
          <span className="font-bold">
            {graceEnd ? graceEnd.toLocaleDateString("es-AR") : "N/A"}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-purple-heart-500">Estado:</span>
          <span className="font-bold">{tenant.subscription?.status}</span>
        </div>
      </div>

      <div>
        <h3 className="font-bold text-purple-heart-900 mb-3">Extender trial</h3>
        <div className="flex gap-2">
          <input
            type="number"
            min="1"
            max="365"
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="w-24 px-3 py-2 rounded-xl bg-purple-heart-50 outline-none border-2 border-transparent focus:border-purple-heart-300"
          />
          <span className="self-center text-sm text-purple-heart-500">
            días
          </span>
          <button
            onClick={() => onExtend(days)}
            className="ml-auto px-4 py-2 bg-purple-heart-600 text-white rounded-xl font-bold text-sm"
          >
            Extender
          </button>
        </div>
      </div>
    </div>
  );
};

// === Tab: Integraciones ===
const IntegrationsTab = ({ data, onToggleMP }) => {
  const { tenant } = data;
  const mp = tenant.integrations?.mercadopago || {};

  return (
    <div className="space-y-4">
      <div className="bg-purple-heart-50 rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold">Mercado Pago</h3>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={mp.enabled || false}
              onChange={(e) => onToggleMP(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-purple-heart-600 peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
          </label>
        </div>
        <div className="text-xs text-purple-heart-500 space-y-1">
          <div>Habilitado: {mp.enabled ? "✅" : "❌"}</div>
          <div>Conectado por el comercio: {mp.connected ? "✅" : "❌"}</div>
          {mp.connectedAt && (
            <div>
              Conectado el:{" "}
              {new Date(mp.connectedAt).toLocaleDateString("es-AR")}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// === Tab: Danger ===
const DangerTab = ({ data, onSuspend, onReactivate }) => {
  const { tenant } = data;
  const [reason, setReason] = useState("");
  const [reactivatePlan, setReactivatePlan] = useState("TRIAL");

  const isSuspended = tenant.subscription?.status === "SUSPENDED";

  return (
    <div className="space-y-6">
      {!isSuspended ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="font-bold text-red-900">Suspender tenant</h3>
          </div>
          <p className="text-xs text-red-700 mb-3">
            El tenant no podrá operar (no podrá vender, crear productos, etc.).
            El admin del comercio sí puede loguear para gestionar su pago.
          </p>
          <textarea
            placeholder="Razón de la suspensión (opcional)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border border-red-200 text-sm mb-3"
            rows={2}
          />
          <button
            onClick={() => onSuspend(reason)}
            className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-xl font-bold text-sm hover:bg-red-700"
          >
            <Power className="w-4 h-4" />
            Suspender
          </button>
        </div>
      ) : (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-5 h-5 text-green-600" />
            <h3 className="font-bold text-green-900">Reactivar tenant</h3>
          </div>
          <p className="text-xs text-green-700 mb-3">
            Volver a habilitar al tenant para que pueda operar.
          </p>
          <select
            value={reactivatePlan}
            onChange={(e) => setReactivatePlan(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-white border border-green-200 text-sm mb-3"
          >
            {PLANS.map((p) => (
              <option key={p} value={p}>
                Reactivar como {p}
              </option>
            ))}
          </select>
          <button
            onClick={() => onReactivate(reactivatePlan)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-700"
          >
            <RotateCcw className="w-4 h-4" />
            Reactivar
          </button>
        </div>
      )}
    </div>
  );
};

export default TenantDetailModal;
