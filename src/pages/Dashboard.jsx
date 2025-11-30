import React, { useState, useEffect } from "react";
import { Card, CardContent } from "../components/ui/card.jsx";
import { Thermometer, Droplets, Server } from "lucide-react";

//iMPORT TABEL
import TableDataIOT from "../components/charts/TableDataIOT.jsx";

export default function Dashboard() {
  const [data, setData] = useState({
    temperature: "--",
    humidity: "--",
    deviceStatus: "Offline"
  });

  useEffect(() => {
    const fetchData = () => {
      fetch("http://192.168.1.7:3001/api/data")
        .then((res) => res.json())
        .then((json) => setData(json));
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);
  }, []);

  return (    
  <div className="min-h-screen p-6 overflow-hidden bg-white flex flex-col">
      <h1 className="text-2xl font-extrabold text-center text-blue-500 drop-shadow mt-4 mb-10">
        Monitoring <br /><span className="text-gray-800">
          Suhu & Kelembapan Ruang Server
        </span><br />
      </h1>

      {/* CARD CONTAINER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto w-full">

        {/* STATUS PERANGKAT */}
        <Card className="rounded-3xl shadow-xl bg-white/50 backdrop-blur-md border border-white/40 hover:scale-105 transition-all duration-300">
          <CardContent className="p-8 text-center">
            <div className="flex justify-center mb-3">
              <Server className="w-12 h-12 text-blue-700 drop-shadow" />
            </div>

            <h2 className="text-ms font-bold text-gray-800">Status IoT</h2>

            <p className="text-sm font-semibold mt-2">
              {data.deviceStatus === "Online" ? (
                <span className="px-5 py-1 rounded-full bg-green-100 text-green-700 font-semibold shadow">
                  Online
                </span>
              ) : (
                <span className="px-4 py-1 rounded-full bg-red-100 text-red-600 font-semibold shadow">
                  Offline
                </span>
              )}
            </p>
          </CardContent>
        </Card>

        {/* SUHU */}
        <Card className="rounded-3xl shadow-xl bg-white/50 backdrop-blur-md border border-white/40 hover:scale-105 transition-all duration-300">
          <CardContent className="p-8 text-center">
            <div className="flex justify-center mb-3">
              <Thermometer className="w-12 h-12 text-red-500 drop-shadow" />
            </div>

            <h2 className="text-ms font-bold text-gray-800">Suhu Ruangan</h2>

            <p className="text-2xl font-extrabold text-gray-900 drop-shadow mt-2">
              {data.temperature}°C
            </p>
          </CardContent>
        </Card>

        {/* KELEMBAPAN */}
        <Card className="rounded-3xl shadow-xl bg-white/50 backdrop-blur-md border border-white/40 hover:scale-105 transition-all duration-300">
          <CardContent className="p-8 text-center">
            <div className="flex justify-center mb-3">
              <Droplets className="w-12 h-12 text-blue-500 drop-shadow" />
            </div>

            <h2 className="text-ms font-bold text-gray-800">Kelembapan</h2>

            <p className="text-2xl font-extrabold text-gray-900 drop-shadow mt-2">
              {data.humidity}%
            </p>
          </CardContent>
        </Card>

      </div>
      <div className="mt-10">
        <TableDataIOT />
      </div>

    </div>
  );
}
