import React, { useEffect, useState } from "react";
import CardItem from "../components/CardItem.jsx";

import { FaMicrochip, FaServer } from "react-icons/fa";
import { FaWifi } from "react-icons/fa6";

import CpuChart from "../components/charts/CpuChart.jsx";
import TrafficChart from "../components/charts/TrafficChart.jsx";
import BandwidthChart from "../components/charts/BandwidthChart.jsx";

function DashboardMikrotik() {
  const [resource, setResource] = useState({});
  const [traffic, setTraffic] = useState({});
  const [cpuHistory, setCpuHistory] = useState([]);

  const [rxHistory, setRxHistory] = useState([]);
  const [txHistory, setTxHistory] = useState([]);

  const [etherStats, setEtherStats] = useState({
    ether1: { rx: 0, tx: 0 },
    ether2: { rx: 0, tx: 0 },
    ether3: { rx: 0, tx: 0 },
    ether4: { rx: 0, tx: 0 },
    ether5: { rx: 0, tx: 0 },
  });

  const [ram, setRam] = useState({ total: 0, used: 0, free: 0 });

  const [routerStatus, setRouterStatus] = useState("Checking...");
  const [routerUptime, setRouterUptime] = useState("--");
  
  function formatUptime(cs) {
    if (!cs) return "--";

    const totalSec = Math.floor(cs / 100);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;

    return `${h}h ${m}m ${s}s`;
  }

  //Cek Status Router Mikrotik RB-751U-2HnD
  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://localhost:3001/api/mikrotik/uptime")
        .then((res) => {
          if (!res.ok) throw new Error("Offline");
          return res.json();
        })
        .then((data) => {
          if (data.uptime_raw != null) {
            setRouterStatus("Online");
            setRouterUptime(data.uptime_format);
          } else {
            setRouterStatus("Offline");
            setRouterUptime("--");
          }
        })
        .catch(() => {
          setRouterStatus("Offline");
          setRouterUptime("--");
        });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  //CPU
  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://localhost:3001/api/mikrotik/resource")
        .then((res) => res.json())
        .then((data) => {
          setResource(data);
          setCpuHistory((prev) => [...prev.slice(-29), data["cpu-load"] || 0]);
        });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  //RAM
  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://localhost:3001/api/mikrotik/ram")
        .then((res) => res.json())
        .then((data) => setRam(data))
        .catch(() => {});
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  //Traffic Wlan1 to Traffic Chart
  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://localhost:3001/api/mikrotik/traffic/wlan1")
        .then((res) => res.json())
        .then((data) => {
          setTraffic(data);
          setRxHistory((prev) => [...prev.slice(-29), data.rx || 0]);
          setTxHistory((prev) => [...prev.slice(-29), data.tx || 0]);
        });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  //Traffic Ethernet
  useEffect(() => {
    const interval = setInterval(async () => {
      const ports = ["ether1", "ether2", "ether3", "ether4", "ether5"];
      let result = {};

      for (let p of ports) {
        const res = await fetch(
          `http://localhost:3001/api/mikrotik/traffic/${p}`
        );
        result[p] = await res.json();
      }

      setEtherStats(result);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  //Render Tabel
  return (
    
    <div className="min-h-screen p-8 bg-white flex flex-col overflow-hidden">
      <h1 className="text-center text-3xl font-bold mb-5 text-blue-500">
        Monitoring <br /><span className="text-gray-800">
          Router Mikrotik
        </span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10 pt-5">
        <CardItem
          icon={
            <FaWifi
              className={
                routerStatus === "Online" ? "text-green-500" : "text-red-500"
              }
            />
          }
          title="Router Status"
        >
          <span
            className={
              routerStatus === "Online"
                ? "text-green-600 font-bold"
                : "text-red-600 font-bold"
            }
          >
            {routerStatus}
          </span>
          {routerStatus === "Online" && (
            <p className="text-sm text-gray-700 mt-1">
              Uptime: <span className="font-semibold">{routerUptime}</span>
            </p>
          )}
        </CardItem>

        <CardItem icon={<FaMicrochip className="text-red-500" />} title="CPU Usage">
          {resource["cpu-load"] || "--"}%
        </CardItem>

        <CardItem icon={<FaServer className="text-orange-500" />} title="Free RAM">
          {ram.free || "--"} KB
        </CardItem>
      </div>

      <div className="flex justify-center items-center w-full mt-1">
        <button
          onClick={() => {
            fetch("http://localhost:3001/api/mikrotik/reboot", { method: "POST" });
          }}
          className="py-1 px-4 bg-blue-500 text-white rounded-lg shadow-md hover:bg-green-700"
        >
          Restart Router
        </button>
      </div>
      {/* Wlan Line Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
        <CpuChart cpuHistory={cpuHistory} />
        <TrafficChart
          title="Traffic WLAN1"
          rxHistory={rxHistory}
          txHistory={txHistory}
        />
      </div>

      {/* Real-Time Bandwidth */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-10">
        <BandwidthChart rx={traffic.rx} tx={traffic.tx} title="Realtime WLAN1" />

        {Object.keys(etherStats).map((port) => (
          <BandwidthChart
            key={port}
            rx={etherStats[port].rx}
            tx={etherStats[port].tx}
            title={`Realtime ${port}`}
          />
        ))}
      </div>
    </div>
  );
}

export default DashboardMikrotik;
