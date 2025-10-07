import { axiosInstance } from ".";

export default function getTopTrendingTokens() {
  const params = {
    vs_currency: "usd",
    order: "market_cap_desc",
    per_page: 10,
    page: 1,
    sparkline: true,
  };

  return axiosInstance.get("api/v3/coins/markets", { params }).then(r => r.data);
}
