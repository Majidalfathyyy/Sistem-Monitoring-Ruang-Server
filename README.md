# Selamat Datang di Web Monitoring Suhu, Kelembapan, dan Kontrol Perangkat Jaringan Ruang Server Berbasis SNMP, IoT, dan Transmisi LoRa

## Deskripsi Proyek
Proyek ini adalah **sistem monitoring dan kontrol real-time** untuk ruang server yang memantau:

- **Suhu dan kelembapan** menggunakan sensor IoT.
- **Status dan kontrol perangkat jaringan** menggunakan protokol SNMP dan ssh.
- **Transmisi data jarak jauh** melalui LoRa (Long Range).

Sistem ini memungkinkan administrator:

- Memastikan kondisi ruang server tetap stabil.
- Memantau dan mengontrol perangkat jaringan secara real-time.
- Mengambil tindakan cepat jika terjadi gangguan.

---

## Fitur Utama

1. **Dashboard Real-time**
   - Menampilkan suhu, kelembapan, dan status perangkat jaringan.
   - Update data otomatis setiap beberapa detik.
   - Visualisasi data dalam bentuk **card** serta tabel.

2. **Kontrol Perangkat Jaringan**
   - Menampilkan data CPU Usage, RAM, dan juga Traffic setiap ethernet.
   - Kirim perintah seperti **Restart Router** via ssh API.
   - Menampilkan status online/offline setiap perangkat.

3. **Sensor IoT**
   - Sensor suhu dan kelembapan yang terhubung ke NodeMCU/ESP8266.
   - Data dikirim melalui **LoRa** untuk transmisi jarak jauh.

4. **Tabel Data Historis**
   - Menyimpan data suhu, kelembapan, dan status perangkat.
   - Memudahkan analisis tren dan troubleshooting.

5. **Login Authentication**
   - Halaman login untuk keamanan dashboard.
   - Username dan password dapat dikonfigurasi.

---

## Teknologi yang Digunakan

- **Frontend:** React.js, TailwindCSS, Framer Motion
- **Backend/API:** Node.js, Express.js
- **Database:** -
- **IoT:** NodeMCU/ESP8266, sensor DHT11
- **Transmisi:** LoRa SX1278 R-02
- **Monitoring & Kontrol Jaringan:** SNMP, ssh
- **Visualisasi Data:** Card, tabel, grafik (Recharts / Chart.js)

---

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
