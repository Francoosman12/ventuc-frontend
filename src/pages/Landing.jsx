import { useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  Package,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Users,
  Globe,
  Clock,
  Layers,
  Star,
} from "lucide-react";

const FeatureCard = ({ icon: Icon, title, desc }) => (
  <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
    <div className="w-14 h-14 bg-purple-heart-50 rounded-2xl flex items-center justify-center text-purple-heart-600 mb-6 group-hover:scale-110 transition-transform">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter mb-3">
      {title}
    </h3>
    <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
  </div>
);

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f4f7f9] min-h-screen font-sans selection:bg-purple-heart-200">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-[100] bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-heart-600 rounded-lg shadow-lg flex items-center justify-center text-white font-black italic">
              V
            </div>
            <span className="text-xl font-black italic text-purple-heart-950 tracking-tighter">
              VENTUC
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <a
              href="#features"
              className="hover:text-purple-heart-600 transition-colors"
            >
              Funciones
            </a>
            <a
              href="#iso"
              className="hover:text-purple-heart-600 transition-colors"
            >
              Normativa ISO
            </a>
            <a
              href="#pricing"
              className="hover:text-purple-heart-600 transition-colors"
            >
              Precios
            </a>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/login")}
              className="px-6 py-2 text-xs font-black uppercase tracking-widest text-purple-heart-600"
            >
              Entrar
            </button>
            <button
              onClick={() => navigate("/register")}
              className="bg-purple-heart-950 text-white px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-xl shadow-purple-heart-200 hover:bg-black transition-all active:scale-95"
            >
              Comenzar
            </button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="pt-32 pb-20 px-6 text-center overflow-hidden relative">
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-heart-100/50 rounded-full blur-[120px] -z-10" />

        <div className="max-w-4xl mx-auto space-y-10">
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] italic">
            Domina tu negocio con{" "}
            <span className="text-purple-heart-600">Precisión</span> absoluta.
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto font-medium">
            El ecosistema MERN diseñado para gestionar comercios minoristas y
            mayoristas bajo normas internacionales de calidad.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/register")}
              className="px-10 py-5 bg-purple-heart-600 text-white rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] shadow-2xl shadow-purple-heart-200 hover:bg-purple-heart-700 transition-all flex items-center justify-center gap-3"
            >
              Crear mi instancia SaaS <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* KPI DUMMY SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-slate-100 mb-20">
        {[
          { val: "24/7", label: "Uptime Sistema" },
          { val: "Valor", label: "Estandar de Calidad" },
          { val: "1ms", label: "Respuesta POS" },
          { val: "5k+", label: "Productos" },
        ].map((stat, i) => (
          <div key={i} className="text-center">
            <p className="text-3xl font-black text-slate-800 tracking-tighter italic uppercase">
              {stat.val}
            </p>
            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* FEATURES SECTION */}
      <section
        id="features"
        className="max-w-7xl mx-auto px-6 space-y-12 mb-32"
      >
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter">
            Todo bajo un mismo techo.
          </h2>
          <div className="w-20 h-1.5 bg-purple-heart-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <FeatureCard
            icon={ShoppingCart}
            title="Smart POS"
            desc="Interfaz ultra rápida para cajeros. Buscador predictivo y compatibilidad total con lectores láser industriales."
          />
          <FeatureCard
            icon={Package}
            title="Control Stock"
            desc="Gestión avanzada de inventarios por SKU, avisos de stock crítico y categorización jerárquica masiva."
          />
          <FeatureCard
            icon={ShieldCheck}
            title="ISO 9001"
            desc="Registro inalterable de cada operación (Audit Log). Cumple con protocolos internacionales de control comercial."
          />
          <FeatureCard
            icon={BarChart3}
            title="BI & Analytics"
            desc="Transmuta tus ventas en conocimiento. Gráficos en tiempo real del flujo de ingresos y ticket promedio."
          />
          <FeatureCard
            icon={Users}
            title="Gestión Staff"
            desc="RBAC (Control basado en roles). Administra accesos diferenciados para gerencia y personal operativo."
          />
          <FeatureCard
            icon={Layers}
            title="Multi-Nicho"
            desc="Válido para Supermercados, Ferreterías o Boutiques. El sistema se auto-configura según tu rubro."
          />
        </div>
      </section>

      {/* SECCIÓN ISO 9001 (BRANDING FUERTE) */}
      <section
        id="iso"
        className="bg-purple-heart-950 py-32 px-6 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20 relative">
          <div className="absolute top-0 right-0 p-20 opacity-5">
            <ShieldCheck size={400} className="text-white" />
          </div>
          <div className="flex-1 space-y-8 relative">
            <span className="text-purple-heart-400 font-black uppercase text-[10px] tracking-widest italic border-l-2 border-purple-heart-500 pl-4">
              Garantía de Procesos
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-white italic tracking-tighter leading-none">
              Tu Negocio <br /> Sin Fisuras.
            </h2>
            <p className="text-purple-heart-200 text-lg leading-relaxed max-w-lg">
              Utilizamos un núcleo de auditoría masivo. Cada cambio de precio,
              cada ajuste de stock y cada dólar que entra es trazado bajo
              protocolos de seguridad SaaS de nivel industrial.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 w-full lg:w-[400px]">
            {[
              "Audit Log Inalterable",
              "Detección de Anomalías en Caja",
              "Histórico de Movimientos SKU",
              "Sincronización por Cloud MongoDB",
            ].map((txt) => (
              <div
                key={txt}
                className="bg-white/5 border border-white/10 p-6 rounded-3xl flex items-center gap-4 text-white"
              >
                <CheckCircle2 className="text-purple-heart-500 shrink-0" />
                <span className="font-bold text-sm tracking-tight">{txt}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section
        id="pricing"
        className="max-w-5xl mx-auto px-6 py-32 text-center"
      >
        <div className="space-y-6 mb-16">
          <h2 className="text-4xl font-black text-slate-900 uppercase italic">
            Elige tu Plan
          </h2>
          <p className="text-slate-400">
            Escala a medida que tu negocio crece.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          {/* BASIC */}
          <div className="bg-white p-10 rounded-[3rem] border border-slate-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <CheckCircle2 className="text-slate-100" size={100} />
            </div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-300">
              Basic Edition
            </h4>
            <p className="text-5xl font-black text-slate-800 my-4">
              $ 25{" "}
              <span className="text-lg text-slate-300 tracking-normal font-medium">
                /mes
              </span>
            </p>
            <ul className="space-y-4 mb-10 text-slate-500 text-sm font-medium">
              <li className="flex items-center gap-2 font-black">
                <CheckCircle2 size={16} className="text-purple-heart-400" /> 1
                Punto de Venta
              </li>
              <li className="flex items-center gap-2 font-black">
                <CheckCircle2 size={16} className="text-purple-heart-400" />{" "}
                Catálogo de 5.000 Items
              </li>
              <li className="flex items-center gap-2 font-black">
                <CheckCircle2 size={16} className="text-purple-heart-400" />{" "}
                Reportes Básicos
              </li>
            </ul>
            <button className="w-full py-4 bg-slate-50 text-slate-800 font-black rounded-2xl hover:bg-slate-900 hover:text-white transition-all">
              Suscripción Simple
            </button>
          </div>

          {/* ENTERPRISE */}
          <div className="bg-purple-heart-950 p-10 rounded-[3rem] text-white shadow-2xl relative">
            <div className="absolute top-0 right-0 p-6 bg-purple-heart-600 rounded-bl-[2rem] font-black text-[10px] uppercase italic">
              Pistola Scan Incluida
            </div>
            <h4 className="text-xs font-black uppercase tracking-widest text-purple-heart-400">
              Gold Professional
            </h4>
            <p className="text-5xl font-black my-4 text-white">
              $ 65{" "}
              <span className="text-lg text-purple-heart-600 tracking-normal font-medium">
                /mes
              </span>
            </p>
            <ul className="space-y-4 mb-10 text-purple-heart-100 text-sm font-medium">
              <li className="flex items-center gap-2">
                <Star
                  size={16}
                  fill="white"
                  className="text-purple-heart-400"
                />{" "}
                Multicaja (Sin límite)
              </li>
              <li className="flex items-center gap-2">
                <Star
                  size={16}
                  fill="white"
                  className="text-purple-heart-400"
                />{" "}
                Integración de Inventario Externo
              </li>
              <li className="flex items-center gap-2">
                <Star
                  size={16}
                  fill="white"
                  className="text-purple-heart-400"
                />{" "}
                Dashboard Admin Master
              </li>
            </ul>
            <button
              onClick={() => navigate("/register")}
              className="w-full py-5 bg-purple-heart-600 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-purple-heart-500/20 hover:brightness-110 active:scale-95 transition-all"
            >
              Dominar el Mercado
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-100 py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-10">
          <div>
            <span className="text-2xl font-black italic tracking-tighter text-slate-900">
              RETAIL-GO
            </span>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">
              Building local markets worldwide.
            </p>
          </div>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-tighter">
            © 2026 Ventuc Core. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
