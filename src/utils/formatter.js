  export const formatPrice = (price) => {
  if (price < 0.01) return price.toFixed(8);

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
};

export const formatMarketCap = (marketCap) => {
  if (marketCap >= 1e12) return `$${(marketCap / 1e12).toFixed(2)}T`;
  if (marketCap >= 1e9) return `$${(marketCap / 1e9).toFixed(2)}B`;
  if (marketCap >= 1e6) return `$${(marketCap / 1e6).toFixed(2)}M`;

  return marketCap.toLocaleString();
};

export const formatPercentage = (value) => {
  if (value === null || value === undefined) return "";

  const formatted = Math.abs(value).toFixed(2); // 2 decimal

  if (value > 0) {
    return `↑ ${formatted}%`;
  } else if (value < 0) {
    return `↓ ${formatted}%`;
  } else {
    return `0.00%`;
  }
};