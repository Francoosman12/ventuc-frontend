export const StockBadge = ({ stock, threshold = 10 }) => {
  const isLow = stock <= threshold;
  const isOut = stock === 0;

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
        isOut
          ? "bg-red-100 text-red-600"
          : isLow
            ? "bg-amber-100 text-amber-600"
            : "bg-emerald-100 text-emerald-600"
      }`}
    >
      {isOut ? "Agotado" : isLow ? "Stock Bajo" : "Disponible"}: {stock}
    </span>
  );
};
