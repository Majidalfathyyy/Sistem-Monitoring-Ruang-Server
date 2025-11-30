import React, { useState, useEffect, useMemo } from "react";
import DataTable from "react-data-table-component";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

export default function TabelDataIOT() {
  const [iotData, setIotData] = useState([]);
  const [searchGlobal, setSearchGlobal] = useState("");

  //Fecth Real-Time data tiap 3 detik
  useEffect(() => {
    const fetchData = () => {
      fetch("http://192.168.1.7:3001/api/data")
        .then((res) => res.json())
        .then((json) => {
          const formatted = {
            id: iotData.length + 1,
            waktu: new Date().toLocaleString(),
            suhu: json.temperature,
            kelembaban: json.humidity,
            status: json.deviceStatus,
          };

          // simpan history tanpa trigger useEffect
          setIotData((prev) => [formatted, ...prev]);
        });
    };

    fetchData(); // panggil awal
    const interval = setInterval(fetchData, 10000); // === 3 DETIK ===

    return () => clearInterval(interval);
  }, []); //array

  //Search Global
  const filteredData = useMemo(() => {
    return iotData.filter((item) =>
      Object.values(item)
        .join(" ")
        .toLowerCase()
        .includes(searchGlobal.toLowerCase())
    );
  }, [iotData, searchGlobal]);

  //Export data ke file Excel
  const exportExcel = () => {
    const sheet = XLSX.utils.json_to_sheet(filteredData);
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, "Data Sensor");

    const excelBuffer = XLSX.write(book, {
      bookType: "xlsx",
      type: "array",
    });

    saveAs(
      new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
      "data-monitoring-iot.xlsx"
    );
  };

  //Definisi Kolom data
  const columns = [
    { name: "ID", selector: (row) => row.id, width: "60px", sortable: true },
    { name: "Waktu", selector: (row) => row.waktu, sortable: true, grow: 2 },
    { name: "Suhu (°C)", selector: (row) => row.suhu, sortable: true },
    { name: "Kelembaban (%)", selector: (row) => row.kelembaban, sortable: true },
    {
      name: "Status",
      cell: (row) => (
        <span
          className={`px-3 py-1 rounded-full text-ms font-semibold ${
            row.status === "Online"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {row.status}
        </span>
      ),
      sortable: true,
    },
  ];

  //Styling
  const tableStyle = {
    headCells: {
      style: {
        backgroundColor: "#e8f1ff",
        fontWeight: "bold",
        fontSize: "12px",
      },
    },
    rows: {
      style: {
        fontSize: "12px",
        minHeight: "40px",
      },
    },
  };

  return (
    <div className="mt-5 bg-white/60 backdrop-blur-md shadow-xl rounded-3xl p-6 border border-white/40">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-7">
        <h2 className="text-xl font-bold text-gray-800 mr-4">
          Riwayat   
        </h2>

        <div className="flex gap-5">
          <input
            type="text"
            placeholder="Search..."
            value={searchGlobal}
            onChange={(e) => setSearchGlobal(e.target.value)}
            className="px-3 py-2 border pr-1 border-gray-300 rounded-lg shadow-sm focus:ring-blue-400 focus:outline-none"
          />

          <button
            onClick={exportExcel}
            className="px-2 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
          >
            Export Excel
          </button>
        </div>
      </div>

      {/* Tabel */}
      <div className="border border-gray-200 rounded-2xl overflow-hidden">
        <DataTable
          columns={columns}
          data={filteredData}
          customStyles={tableStyle}
          pagination
          highlightOnHover
          striped
        />
      </div>
    </div>
  );
}
