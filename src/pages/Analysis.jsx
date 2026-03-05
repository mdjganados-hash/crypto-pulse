import { useState } from "react";
import MarketChart from "../components/MarketChart";

const Analysis = () => {
  const [chartType, setChartType] = useState("line"); // default

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Market Analysis Dashboard
      </h2>

      {/* Toggle Buttons */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          className={`px-4 py-2 rounded ${
            chartType === "line"
              ? "bg-cyan-500 text-white"
              : "bg-gray-300 text-black"
          }`}
          onClick={() => setChartType("line")}
        >
          Line Chart
        </button>

        <button
          className={`px-4 py-2 rounded ${
            chartType === "bar"
              ? "bg-cyan-500 text-white"
              : "bg-gray-300 text-black"
          }`}
          onClick={() => setChartType("bar")}
        >
          Bar Chart
        </button>
      </div>

      {/* Chart */}
      <MarketChart chartType={chartType} />
    </div>
  );
};

export default Analysis;