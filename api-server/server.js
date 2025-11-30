//API Monitoring Ruang Server dan SSH Express.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const snmp = require("net-snmp");
const { Client } = require("ssh2");

const app = express();
const PORT = 3001;

//Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

//API NodeMCU
let sensorData = {
  temperature: null,
  humidity: null,
  time: null,
  deviceStatus: "Offline"
};

app.post("/api/data", (req, res) => {
  const { temperature, humidity } = req.body;

  if (temperature === undefined || humidity === undefined) {
    return res.status(400).json({ message: "Data tidak lengkap" });
  }

  sensorData.temperature = temperature;
  sensorData.humidity = humidity;
  sensorData.time = new Date().toISOString();
  sensorData.deviceStatus = "Online";

  return res.json({ message: "Data diterima", data: sensorData });
});

app.get("/api/data", (req, res) => {
  sensorData.deviceStatus = sensorData.time ? "Online" : "Offline";
  res.json(sensorData);
});

//Connect SNMP Mikrotik RB751U-2HnD
const routerIP = "192.168.1.100";
const community = "public";

const options = {
  port: 161,
  retries: 3,
  timeout: 3000,
  transport: "udp4",
  version: snmp.Version1
};

const session = snmp.createSession(routerIP, community, options);

session.on("error", (err) => console.log("SNMP SESSION ERROR:", err.message));
session.on("close", () => console.log("SNMP SESSION CLOSED"));

session.get(["1.3.6.1.2.1.1.5.0"], (err, vb) => {
  if (!err) console.log("Test SNMP Terhubung:", vb[0].value.toString());
});

function safeVarbind(vb) {
  return vb && vb.oid && vb.value !== undefined && vb.value !== null;
}

const ifaceMap = {
  ether1: "ether1",
  ether2: "ether2",
  ether3: "ether3",
  ether4: "ether4",
  ether5: "ether5",
  wlan1: "wlan1"
};

app.get("/api/mikrotik/interfaces", (req, res) => {
  const oid = "1.3.6.1.2.1.2.2.1.2";
  let list = [];

  session.subtree(
    oid,
    (varbinds) => {
      varbinds.forEach((vb) => {
        if (!safeVarbind(vb)) return;
        const index = vb.oid.split(".").pop();
        list.push({ index, name: vb.value.toString() });
      });
    },
    (err) => {
      if (err) return res.json({ error: true, detail: err.message });
      return res.json(list);
    }
  );
});

function getInterfaceIndex(name, callback) {
  const realName = ifaceMap[name] || name;
  const oid = "1.3.6.1.2.1.2.2.1.2";
  let result = null;

  session.subtree(
    oid,
    (varbinds) => {
      varbinds.forEach((vb) => {
        if (safeVarbind(vb) && vb.value.toString() === realName) {
          result = vb.oid.split(".").pop();
        }
      });
    },
    () => callback(result)
  );
}

app.get("/api/mikrotik/resource", (req, res) => {
  const cpuOID = "1.3.6.1.2.1.25.3.3.1.2.1";

  session.get([cpuOID], (err, vb) => {
    if (err || !safeVarbind(vb[0])) {
      return res.json({ "cpu-load": null });
    }
    res.json({ "cpu-load": vb[0].value });
  });
});

app.get("/api/mikrotik/traffic/:iface", (req, res) => {
  const iface = req.params.iface;

  getInterfaceIndex(iface, (idx) => {
    if (!idx) return res.json({ rx: 0, tx: 0 });

    const rx = `1.3.6.1.2.1.2.2.1.10.${idx}`;
    const tx = `1.3.6.1.2.1.2.2.1.16.${idx}`;

    session.get([rx, tx], (err, vb) => {
      if (err || !safeVarbind(vb[0]) || !safeVarbind(vb[1])) {
        return res.json({ rx: 0, tx: 0 });
      }
      res.json({ rx: vb[0].value, tx: vb[1].value });
    });
  });
});

app.get("/api/mikrotik/ram", (req, res) => {
  const base = "1.3.6.1.2.1.25.2.3.1";

  const oids = [`${base}.4.65536`, `${base}.5.65536`, `${base}.6.65536`];

  session.get(oids, (err, vb) => {
    if (err || vb.some((v) => !safeVarbind(v))) {
      return res.json({ total: 0, used: 0, free: 0 });
    }

    const alloc = vb[0].value;
    const size = vb[1].value;
    const used = vb[2].value;

    const totalKB = (size * alloc) / 1024;
    const usedKB = (used * alloc) / 1024;
    const freeKB = totalKB - usedKB;

    res.json({ total: Math.round(totalKB), used: Math.round(usedKB), free: Math.round(freeKB) });
  });
});

app.get("/api/mikrotik/uptime", (req, res) => {
  const uptimeOID = "1.3.6.1.2.1.1.3.0";

  session.get([uptimeOID], (err, vb) => {
    if (err || !safeVarbind(vb[0])) {
      return res.json({ uptime: null });
    }

    const ticks = vb[0].value;
    const seconds = Math.floor(ticks / 100);

    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;

    res.json({ uptime_raw: ticks, uptime_seconds: seconds, uptime_format: `${hours}h ${minutes}m ${secs}s` });
  });
});

//Reboot Router Mikrotik RB751-u2HnD
app.post("/api/mikrotik/reboot", (req, res) => {
  const conn = new Client();

  conn.on("ready", () => {
    conn.exec("system reboot", (err, stream) => {
      if (err) return res.status(500).json({ message: "Gagal mengeksekusi reboot" });

      stream.on("close", () => conn.end());
      res.json({ message: "Router sedang direstart..." });
    });
  });

  conn.on("error", () => res.status(500).json({ message: "Gagal koneksi SSH" }));

  conn.connect({ host: "192.168.1.100", port: 22, username: "admin", password: "majid" });
});

app.listen(PORT, () => console.log(`API berjalan di port ${PORT}`));



