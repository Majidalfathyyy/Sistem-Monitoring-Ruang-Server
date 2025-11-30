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

function BandwidthChart({ rx = 0, tx = 0, title }) {
  // SNMP → bytes/second → ubah ke Mbps
  const data = [
    {
      id: 0,
      rx: (rx / 1000) / 1000,   // kbps → Mbps
      tx: (tx / 1000) / 1000,
    },
  ];

  return (
    <div className="w-full max-w-[600px] mx-auto bg-white rounded-xl shadow border border-gray-200 p-4 h-80">

      <h2 className="text-lg font-bold text-center mb-1">
        {title} (Mbps)
      </h2>

      {/* RX / TX live info */}
      {data.length > 0 && (
        <p className="text-center text-sm mb-2 -mt-1">
          <span className="text-blue-600 font-semibold">RX:</span> {data[0].rx.toFixed(2)} Mbps&nbsp; | &nbsp;
          <span className="text-pink-600 font-semibold">TX:</span> {data[0].tx.toFixed(2)} Mbps
        </p>
      )}

      <div className="w-full h-[85%]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="rxColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="10%" stopColor="#1d4ed8" stopOpacity={0.7} />
                <stop offset="90%" stopColor="#1d4ed8" stopOpacity={0} />
              </linearGradient>

              <linearGradient id="txColor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="10%" stopColor="#db2777" stopOpacity={0.7} />
                <stop offset="90%" stopColor="#db2777" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" />
            <XAxis hide dataKey="id" />
            <YAxis unit=" Mbps" />
            <Tooltip formatter={(v) => `${v.toFixed(2)} Mbps`} />

            <Area
              type="monotone"
              dataKey="rx"
              stroke="#1d4ed8"
              strokeWidth={2}
              fill="url(#rxColor)"
            />

            <Area
              type="monotone"
              dataKey="tx"
              stroke="#db2777"
              strokeWidth={2}
              fill="url(#txColor)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default BandwidthChart;
