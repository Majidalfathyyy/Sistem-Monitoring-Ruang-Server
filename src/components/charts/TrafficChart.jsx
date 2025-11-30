import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function TrafficChart({ rxHistory = [], txHistory = [] }) {
  const data = rxHistory.map((rx, i) => ({
    id: i,
    rx: rx / 1000,
    tx: (txHistory[i] || 0) / 1000,
  }));

  return (
<div className="w-full max-w-[600px] mx-auto bg-white rounded-xl shadow border border-gray-200 pt-2 pr-2 pl-4 pb-17 h-76">
  <h2 className="text-lg font-bold text-center">WLAN1 Traffic (Kbps)</h2>

  {/* RX / TX Info */}
  <p className="text-center text-sm mb-1">
    <span className="text-blue-600 font-semibold">RX:</span> {data[data.length - 1]?.rx} kbps&nbsp; | &nbsp;
    <span className="text-pink-600 font-semibold">TX:</span> {data[data.length - 1]?.tx} kbps
  </p>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="rxColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="txColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#db2777" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#db2777" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" />
          <XAxis hide dataKey="id" />
          <YAxis unit=" kbps" />
          <Tooltip formatter={(v) => `${v} kbps`} />

          <Area
            type="monotone"
            dataKey="rx"
            name="RX"
            stroke="#1d4ed8"
            fill="url(#rxColor)"
            strokeWidth={2}
          />

          <Area
            type="monotone"
            dataKey="tx"
            name="TX"
            stroke="#db2777"
            fill="url(#txColor)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default TrafficChart;
