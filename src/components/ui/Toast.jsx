import { CheckCircle2, AlertCircle, X } from "lucide-react";

export const Toast = ({ message, type = "success", onClose }) => {
  return (
    <div className="fixed bottom-10 right-10 z-[100] animate-in slide-in-from-right-10 duration-500">
      <div
        className={`flex items-center gap-4 p-4 rounded-2xl shadow-2xl border ${
          type === "success"
            ? "bg-white border-emerald-100 text-emerald-600"
            : "bg-white border-red-100 text-red-600"
        }`}
      >
        {type === "success" ? <CheckCircle2 /> : <AlertCircle />}
        <p className="text-sm font-bold pr-8 uppercase tracking-widest">
          {message}
        </p>
        <button
          onClick={onClose}
          className="hover:opacity-50 transition-opacity"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
};
