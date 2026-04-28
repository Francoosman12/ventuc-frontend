import { useEffect, useState } from "react";
import { useSettingsStore } from "../store/useSettingsStore";
import { useAuthStore } from "../store/useAuthStore";
import {
  Building2,
  Receipt,
  ShoppingCart,
  Package,
  FileText,
  Save,
  Loader2,
  Lock,
} from "lucide-react";

const TABS = [
  { id: "business", label: "Negocio", icon: Building2 },
  { id: "fiscal", label: "Fiscal", icon: Receipt },
  { id: "sales", label: "Ventas", icon: ShoppingCart },
  { id: "inventory", label: "Inventario", icon: Package },
  { id: "receipt", label: "Ticket", icon: FileText },
];

const Settings = () => {
  const { settings, tenantInfo, fetchSettings, loading } = useSettingsStore();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState("business");

  const isAdmin = user?.role === "ADMIN" || user?.role === "SUPER_ADMIN";

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  if (loading || !settings) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-heart-500" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-purple-heart-950">
          Configuración
        </h1>
        <p className="text-purple-heart-400 mt-1">
          Personalizá tu comercio en Ventuc
        </p>
      </div>

      {!isAdmin && (
        <div className="mb-6 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg flex items-center gap-3">
          <Lock className="w-5 h-5 text-amber-600 flex-shrink-0" />
          <p className="text-amber-800 text-sm">
            Solo los administradores pueden modificar la configuración. Estás en
            modo lectura.
          </p>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-2xl shadow-md border border-purple-heart-100 overflow-hidden">
        <div className="flex border-b border-purple-heart-100 overflow-x-auto">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-4 font-semibold text-sm whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? "bg-purple-heart-50 text-purple-heart-700 border-b-2 border-purple-heart-500"
                    : "text-purple-heart-400 hover:text-purple-heart-600 hover:bg-purple-heart-50/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-8">
          {activeTab === "business" && <BusinessTab disabled={!isAdmin} />}
          {activeTab === "fiscal" && <FiscalTab disabled={!isAdmin} />}
          {activeTab === "sales" && <SalesTab disabled={!isAdmin} />}
          {activeTab === "inventory" && <InventoryTab disabled={!isAdmin} />}
          {activeTab === "receipt" && <ReceiptTab disabled={!isAdmin} />}
        </div>
      </div>
    </div>
  );
};

// === Componente reutilizable de campo ===
const Field = ({ label, children, hint }) => (
  <div className="space-y-1">
    <label className="text-sm font-bold text-purple-heart-900 uppercase tracking-wider">
      {label}
    </label>
    {children}
    {hint && <p className="text-xs text-purple-heart-400">{hint}</p>}
  </div>
);

const inputClass =
  "w-full px-4 py-3 bg-purple-heart-50 border-2 border-transparent focus:border-purple-heart-300 focus:bg-white rounded-xl text-purple-heart-900 transition-all outline-none disabled:opacity-50 disabled:cursor-not-allowed";

// === Botón de guardar reutilizable ===
const SaveButton = ({ onClick, saving, disabled }) => (
  <button
    onClick={onClick}
    disabled={saving || disabled}
    className="flex items-center gap-2 px-6 py-3 bg-purple-heart-600 text-white rounded-xl font-bold hover:bg-purple-heart-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
  >
    {saving ? (
      <Loader2 className="w-4 h-4 animate-spin" />
    ) : (
      <Save className="w-4 h-4" />
    )}
    Guardar cambios
  </button>
);

// === Tab 1: Negocio ===
const BusinessTab = ({ disabled }) => {
  const { tenantInfo, settings, updateBusinessInfo, updateBlock } =
    useSettingsStore();
  const [name, setName] = useState(tenantInfo?.name || "");
  const [businessType, setBusinessType] = useState(
    tenantInfo?.businessType || "RETAIL_GENERICO",
  );
  const [taxInfo, setTaxInfo] = useState(settings?.taxInfo || {});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSave = async () => {
    setSaving(true);
    setFeedback(null);
    const r1 = await updateBusinessInfo({ name, businessType });
    const r2 = await updateBlock("tax-info", taxInfo);
    setSaving(false);
    if (r1.success && r2.success) {
      setFeedback({ type: "success", msg: "Datos guardados" });
    } else {
      setFeedback({ type: "error", msg: r1.error || r2.error || "Error" });
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Nombre del comercio">
          <input
            className={inputClass}
            value={name}
            disabled={disabled}
            onChange={(e) => setName(e.target.value)}
          />
        </Field>

        <Field label="Rubro">
          <select
            className={inputClass}
            value={businessType}
            disabled={disabled}
            onChange={(e) => setBusinessType(e.target.value)}
          >
            <option value="SUPERMERCADO">Supermercado</option>
            <option value="FERRETERIA">Ferretería</option>
            <option value="INDUMENTARIA">Indumentaria</option>
            <option value="ELECTRO_Y_TECH">Electro y Tech</option>
            <option value="GASTRONOMIA">Gastronomía</option>
            <option value="RETAIL_GENERICO">Retail genérico</option>
          </select>
        </Field>

        <Field label="Razón social">
          <input
            className={inputClass}
            value={taxInfo.legalName || ""}
            disabled={disabled}
            onChange={(e) =>
              setTaxInfo({ ...taxInfo, legalName: e.target.value })
            }
          />
        </Field>

        <Field label="CUIT / Tax ID">
          <input
            className={inputClass}
            value={taxInfo.taxId || ""}
            disabled={disabled}
            onChange={(e) => setTaxInfo({ ...taxInfo, taxId: e.target.value })}
          />
        </Field>

        <Field label="Dirección">
          <input
            className={inputClass}
            value={taxInfo.address || ""}
            disabled={disabled}
            onChange={(e) =>
              setTaxInfo({ ...taxInfo, address: e.target.value })
            }
          />
        </Field>

        <Field label="Teléfono">
          <input
            className={inputClass}
            value={taxInfo.phone || ""}
            disabled={disabled}
            onChange={(e) => setTaxInfo({ ...taxInfo, phone: e.target.value })}
          />
        </Field>

        <Field label="Email de contacto">
          <input
            type="email"
            className={inputClass}
            value={taxInfo.contactEmail || ""}
            disabled={disabled}
            onChange={(e) =>
              setTaxInfo({ ...taxInfo, contactEmail: e.target.value })
            }
          />
        </Field>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-lg text-sm font-medium ${
            feedback.type === "success"
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {feedback.msg}
        </div>
      )}

      <div className="flex justify-end pt-4 border-t border-purple-heart-100">
        <SaveButton onClick={handleSave} saving={saving} disabled={disabled} />
      </div>
    </div>
  );
};

// === Tab 2: Fiscal ===
const FiscalTab = ({ disabled }) => {
  const { settings, updateBlock } = useSettingsStore();
  const [data, setData] = useState(settings?.fiscal || {});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSave = async () => {
    setSaving(true);
    const r = await updateBlock("fiscal", data);
    setSaving(false);
    setFeedback(
      r.success
        ? { type: "success", msg: "Configuración fiscal guardada" }
        : { type: "error", msg: r.error },
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Moneda" hint="La moneda en la que operás">
          <select
            className={inputClass}
            value={data.currency || "ARS"}
            disabled={disabled}
            onChange={(e) => setData({ ...data, currency: e.target.value })}
          >
            <option value="ARS">Peso Argentino (ARS)</option>
            <option value="USD">Dólar (USD)</option>
            <option value="UYU">Peso Uruguayo (UYU)</option>
            <option value="CLP">Peso Chileno (CLP)</option>
            <option value="BRL">Real Brasileño (BRL)</option>
          </select>
        </Field>

        <Field
          label="IVA por defecto (%)"
          hint="Se aplica a productos sin IVA específico"
        >
          <input
            type="number"
            className={inputClass}
            value={data.defaultVAT ?? 21}
            disabled={disabled}
            onChange={(e) =>
              setData({ ...data, defaultVAT: Number(e.target.value) })
            }
          />
        </Field>

        <Field label="¿Emite factura?">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={data.invoicing || false}
              disabled={disabled}
              onChange={(e) =>
                setData({ ...data, invoicing: e.target.checked })
              }
              className="w-5 h-5 accent-purple-heart-600"
            />
            <span className="text-purple-heart-700">
              Habilitar emisión de facturas
            </span>
          </label>
        </Field>

        {data.invoicing && (
          <Field label="Próximo número de factura">
            <input
              type="number"
              className={inputClass}
              value={data.nextInvoiceNumber ?? 1}
              disabled={disabled}
              onChange={(e) =>
                setData({ ...data, nextInvoiceNumber: Number(e.target.value) })
              }
            />
          </Field>
        )}
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-lg text-sm font-medium ${
            feedback.type === "success"
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {feedback.msg}
        </div>
      )}

      <div className="flex justify-end pt-4 border-t border-purple-heart-100">
        <SaveButton onClick={handleSave} saving={saving} disabled={disabled} />
      </div>
    </div>
  );
};

// === Tab 3: Ventas ===
const SalesTab = ({ disabled }) => {
  const { settings, updateBlock, integrations } = useSettingsStore();
  const [data, setData] = useState(
    settings?.sales || { enabledPaymentMethods: ["EFECTIVO"] },
  );
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const togglePaymentMethod = (method) => {
    const current = data.enabledPaymentMethods || [];
    const next = current.includes(method)
      ? current.filter((m) => m !== method)
      : [...current, method];
    setData({ ...data, enabledPaymentMethods: next });
  };

  const handleSave = async () => {
    setSaving(true);
    const r = await updateBlock("sales", data);
    setSaving(false);
    setFeedback(
      r.success
        ? { type: "success", msg: "Configuración de ventas guardada" }
        : { type: "error", msg: r.error },
    );
  };

  const PAYMENT_METHODS = [
    { id: "EFECTIVO", label: "Efectivo" },
    { id: "TARJETA", label: "Tarjeta" },
    { id: "TRANSFERENCIA", label: "Transferencia" },
    { id: "QR", label: "QR" },
    { id: "MERCADOPAGO", label: "Mercado Pago", requiresIntegration: true },
  ];

  return (
    <div className="space-y-6">
      <Field
        label="Métodos de pago habilitados"
        hint="Solo los seleccionados aparecen en el POS"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
          {PAYMENT_METHODS.map(({ id, label, requiresIntegration }) => {
            const isEnabled = (data.enabledPaymentMethods || []).includes(id);
            const isMpReady = integrations?.mercadopago?.connected;
            const blocked = requiresIntegration && !isMpReady;

            return (
              <button
                key={id}
                type="button"
                disabled={disabled || blocked}
                onClick={() => togglePaymentMethod(id)}
                className={`p-4 rounded-xl border-2 font-medium transition-all ${
                  isEnabled
                    ? "bg-purple-heart-100 border-purple-heart-500 text-purple-heart-900"
                    : "bg-white border-purple-heart-100 text-purple-heart-500 hover:border-purple-heart-300"
                } ${disabled || blocked ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {label}
                {blocked && (
                  <div className="text-xs mt-1">Conectá MP primero</div>
                )}
              </button>
            );
          })}
        </div>
      </Field>

      <div className="grid md:grid-cols-2 gap-6 pt-4">
        <Field
          label="¿Permitir vender con stock 0?"
          hint="Útil si manejás backorders"
        >
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={data.allowZeroStockSale || false}
              disabled={disabled}
              onChange={(e) =>
                setData({ ...data, allowZeroStockSale: e.target.checked })
              }
              className="w-5 h-5 accent-purple-heart-600"
            />
            <span className="text-purple-heart-700">Permitir</span>
          </label>
        </Field>

        <Field label="¿Permitir descuentos en el ticket?">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={data.allowDiscounts !== false}
              disabled={disabled}
              onChange={(e) =>
                setData({ ...data, allowDiscounts: e.target.checked })
              }
              className="w-5 h-5 accent-purple-heart-600"
            />
            <span className="text-purple-heart-700">Permitir</span>
          </label>
        </Field>

        {data.allowDiscounts !== false && (
          <Field label="Descuento máximo permitido (%)">
            <input
              type="number"
              min="0"
              max="100"
              className={inputClass}
              value={data.maxDiscountPercent ?? 20}
              disabled={disabled}
              onChange={(e) =>
                setData({ ...data, maxDiscountPercent: Number(e.target.value) })
              }
            />
          </Field>
        )}
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-lg text-sm font-medium ${
            feedback.type === "success"
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {feedback.msg}
        </div>
      )}

      <div className="flex justify-end pt-4 border-t border-purple-heart-100">
        <SaveButton onClick={handleSave} saving={saving} disabled={disabled} />
      </div>
    </div>
  );
};

// === Tab 4: Inventario ===
const InventoryTab = ({ disabled }) => {
  const { settings, updateBlock } = useSettingsStore();
  const [data, setData] = useState(settings?.inventory || {});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSave = async () => {
    setSaving(true);
    const r = await updateBlock("inventory", data);
    setSaving(false);
    setFeedback(
      r.success
        ? { type: "success", msg: "Configuración de inventario guardada" }
        : { type: "error", msg: r.error },
    );
  };

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Field
          label="Threshold global de stock bajo"
          hint="Productos con stock <= este valor aparecen como 'stock bajo'"
        >
          <input
            type="number"
            min="0"
            className={inputClass}
            value={data.defaultLowStockThreshold ?? 10}
            disabled={disabled}
            onChange={(e) =>
              setData({
                ...data,
                defaultLowStockThreshold: Number(e.target.value),
              })
            }
          />
        </Field>

        <Field
          label="¿Permitir stock negativo?"
          hint="Si está activado, podés vender sin stock"
        >
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={data.allowNegativeStock || false}
              disabled={disabled}
              onChange={(e) =>
                setData({ ...data, allowNegativeStock: e.target.checked })
              }
              className="w-5 h-5 accent-purple-heart-600"
            />
            <span className="text-purple-heart-700">Permitir</span>
          </label>
        </Field>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-lg text-sm font-medium ${
            feedback.type === "success"
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {feedback.msg}
        </div>
      )}

      <div className="flex justify-end pt-4 border-t border-purple-heart-100">
        <SaveButton onClick={handleSave} saving={saving} disabled={disabled} />
      </div>
    </div>
  );
};

// === Tab 5: Ticket ===
const ReceiptTab = ({ disabled }) => {
  const { settings, updateBlock } = useSettingsStore();
  const [data, setData] = useState(settings?.receipt || {});
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSave = async () => {
    setSaving(true);
    const r = await updateBlock("receipt", data);
    setSaving(false);
    setFeedback(
      r.success
        ? { type: "success", msg: "Configuración del ticket guardada" }
        : { type: "error", msg: r.error },
    );
  };

  return (
    <div className="space-y-6">
      <Field label="Mensaje al pie del ticket">
        <input
          className={inputClass}
          value={data.footerMessage || ""}
          disabled={disabled}
          onChange={(e) => setData({ ...data, footerMessage: e.target.value })}
          placeholder="Gracias por su compra"
        />
      </Field>

      <Field label="¿Mostrar dirección y teléfono en el ticket?">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={data.showAddress !== false}
            disabled={disabled}
            onChange={(e) =>
              setData({ ...data, showAddress: e.target.checked })
            }
            className="w-5 h-5 accent-purple-heart-600"
          />
          <span className="text-purple-heart-700">Mostrar</span>
        </label>
      </Field>

      <Field
        label="URL del logo"
        hint="Imagen que aparece arriba del ticket (HTTP/HTTPS)"
      >
        <input
          type="url"
          className={inputClass}
          value={data.logoUrl || ""}
          disabled={disabled}
          onChange={(e) => setData({ ...data, logoUrl: e.target.value })}
          placeholder="https://..."
        />
      </Field>

      {feedback && (
        <div
          className={`p-3 rounded-lg text-sm font-medium ${
            feedback.type === "success"
              ? "bg-green-50 text-green-800"
              : "bg-red-50 text-red-800"
          }`}
        >
          {feedback.msg}
        </div>
      )}

      <div className="flex justify-end pt-4 border-t border-purple-heart-100">
        <SaveButton onClick={handleSave} saving={saving} disabled={disabled} />
      </div>
    </div>
  );
};

export default Settings;
