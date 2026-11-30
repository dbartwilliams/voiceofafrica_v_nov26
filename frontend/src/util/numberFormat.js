// utils/numberFormat.js
export const formatNumber = (num) => {
    if (!num) return "0";
    return Intl.NumberFormat("en", {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(num);
  };