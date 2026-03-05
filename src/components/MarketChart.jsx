import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { useCrypto } from "../context/CryptoContext";

const MarketChart = ({ chartType = "line" }) => {
  const { coins } = useCrypto();

  const chartData = coins.map((coin) => ({
    name: coin.symbol.toUpperCase(),
    price: coin.current_price,
  }));

  return (
    <div className="h-80 w-full p-4 bg-gray-800 rounded-xl mt-6">
      <h2 className="text-white mb-4">
        {chartType === "line" ? "Market Price Trend" : "Price Comparison"}
      </h2>

      <ResponsiveContainer>
        {chartType === "line" ? (
          <LineChart data={chartData}>
            <CartesianGrid stroke="#334155" strokeDasharray="3 3" />
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Line type="monotone" dataKey="price" stroke="#22d3ee" strokeWidth={3} />
          </LineChart>
        ) : (
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Bar dataKey="price" fill="#22d3ee" />
          </BarChart>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default MarketChart;