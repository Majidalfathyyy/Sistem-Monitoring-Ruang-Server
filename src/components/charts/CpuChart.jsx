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

function CpuChart({ cpuHistory = [] }) {
  const data = cpuHistory.map((v, i) => ({
    id: i,
    cpu: v,
  }));

  return (
    <div className="max-w-[600px] w-full mx-auto h-76 p-10 bg-white rounded-lg shadow border border-gray-300 pt-2 pr-2 pl-0">
      <h2 className="text-lg font-bold text-center mb-2">
        CPU Usage
      </h2>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="cpuColor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#ef4444" stopOpacity={0.8} />
              <stop offset="90%" stopColor="#ef4444" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="id" hide />
          <YAxis domain={[0, 100]} />
          <Tooltip formatter={(v) => `${v}%`} />

          <Area
            type="monotone"
            dataKey="cpu"
            stroke="#ef4444"
            fill="url(#cpuColor)"
            strokeWidth={2}
            animationDuration={250}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CpuChart;
