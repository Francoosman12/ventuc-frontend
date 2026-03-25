import { useState } from "react";
import {
  Building2,
  Save,
  MapPin,
  Phone,
  Globe,
  Image as ImageIcon,
} from "lucide-react";

const Settings = () => {
  return (
    <div className="max-w-[1400px] mx-auto p-4 space-y-10 animate-in fade-in duration-700">
      <div className="flex justify-between items-center bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
        <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase italic">
          CONFIGURACION DEL COMERCIO
        </h1>
        <button className="bg-purple-heart-600 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-purple-heart-700 shadow-lg shadow-purple-heart-100">
          <Save size={18} /> Guardar Cambios
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Columna Logo */}
        <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm flex flex-col items-center justify-center text-center">
          <div className="w-32 h-32 bg-slate-50 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 mb-4 hover:bg-purple-heart-50 transition-colors cursor-pointer group">
            <ImageIcon
              size={32}
              className="group-hover:text-purple-heart-600 mb-2"
            />
            <span className="text-[10px] font-black uppercase">Subir Logo</span>
          </div>
          <p className="text-xs text-slate-400 font-medium italic">
            Sugerido: PNG transparente 512x512px
          </p>
        </div>

        {/* Columna Datos Fiscales */}
        <div className="md:col-span-2 bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Nombre de Fantasía
              </label>
              <input
                className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-purple-heart-100"
                placeholder="Ej: Mi Tienda Smart"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Identificación Fiscal / RUT / CUIT
              </label>
              <input
                className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-purple-heart-100"
                placeholder="30-XXXXX-0"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Dirección Física
              </label>
              <div className="relative">
                <MapPin
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  size={16}
                />
                <input
                  className="w-full pl-10 p-4 bg-slate-50 rounded-2xl border-none outline-none"
                  placeholder="Av. Principal 123"
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-slate-400 uppercase ml-1">
                Teléfono Público
              </label>
              <div className="relative">
                <Phone
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300"
                  size={16}
                />
                <input
                  className="w-full pl-10 p-4 bg-slate-50 rounded-2xl border-none outline-none"
                  placeholder="+54 9 11 ..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Preferencias del Sistema */}
      <div className="bg-purple-heart-950 p-8 rounded-[2.5rem] text-white">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
          <Globe className="text-purple-heart-400" /> Preferencias Regionales
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-purple-heart-400 uppercase">
              Moneda Local
            </label>
            <select className="w-full bg-purple-heart-900 border-none p-4 rounded-xl font-bold text-white outline-none">
              <option value="USD">USD - Dólares</option>
              <option value="ARS">ARS - Pesos Argentinos</option>
              <option value="MXN">MXN - Pesos Mexicanos</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black text-purple-heart-400 uppercase">
              Impuesto (%)
            </label>
            <input
              type="number"
              className="w-full bg-purple-heart-900 border-none p-4 rounded-xl font-bold text-white outline-none"
              placeholder="21"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
