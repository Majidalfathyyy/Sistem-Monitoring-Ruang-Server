import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function WelcomePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col items-center p-4 md:p-10"
      style={{ backgroundImage: "url('/bg-welcome.jpg')" }}
    >
      {/* CARD UTAMA */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="
        bg-white/60 backdrop-blur-md 
        w-full max-w-6xl 
        rounded-3xl shadow-xl 
        p-6 md:p-12 
        flex flex-col md:flex-row 
        items-center gap-10 
        overflow-hidden">

        {/* BUTTON LOGOUT */}
        <button>
        <motion.button
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={handleLogout}
          className="
            fixed top-4 right-4 
            px-4 py-2 
            bg-red-500 hover:bg-red-600 
            text-white rounded-xl shadow-lg 
            text-sm md:text-base 
            active:scale-95 transition">Logout
        </motion.button>
        </button>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 space-y-6 relative z-10 text-center md:text-left"
        >
          <h1 className="text-2xl md:text-3xl font-extrabold leading-tight pt-5 text-gray-800 text-left">
            <span className=" text-blue-500">
                Selamat Datang
            </span> 
            <br />
            di Web Monitoring Suhu, Kelembapan dan Kontrol Perangkat Jaringan Ruang
            Server berbasis SNMP, IoT dan Transmisi LoRa
          </h1>

          <p className="text-gray-700 text-lg md:text-xl text-left">
            Tugas Rancangan Proyek Telekomunikasi <br />
            Dibuat oleh : <br /> <b>Kelompok 5 TE-2D</b> <br />
            <span className="text-sm text-gray-700 text-lg md:text-x1 text-left">
            1. Arphia Fatimah Azzahra (4.31.24.3.04)<br />
            2. Lira Khoirunnisa Azzahra (4.31.24.3.10)<br />
            3. Majid Moh. Malik Alfath (4.31.24.3.11)<br />
            3. Radhit Mafrido Khalifah Putra (4.31.24.3.15)<br />
            </span>
          </p>

          <p className="text-gray-700 text-base md:text-lg text-justify">
            Sistem ini berfungsi untuk memantau suhu, kelembapan, dan kontrol
            perangkat jaringan di ruang server berbasis SNMP, IoT dan LoRa.
          </p>

          {/* BUTTON ANIMATION */}
          <div className="flex flex-col gap-4 pt-4 w-full md:w-3/4 mx-auto md:mx-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <Link to="/monitoring-suhu">
                <button
                  className="
                    w-full px-6 py-3 
                    rounded-xl 
                    bg-blue-500 hover:bg-blue-800 
                    text-white font-semibold 
                    shadow-md 
                    transition-all 
                    text-base md:text-lg
                    active:scale-95
                  "
                >
                  Monitoring Suhu & Kelembapan
                </button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.0 }}
            >
              <Link to="/monitoring-jaringan">
                <button
                  className="
                    w-full px-6 py-3 
                    rounded-xl 
                    bg-blue-500 hover:bg-blue-800 
                    text-white font-semibold 
                    shadow-md 
                    transition-all 
                    text-base md:text-lg
                    active:scale-95
                  "
                >
                  Monitoring Perangkat Jaringan
                </button>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* GAMBAR ANIMASI */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 flex justify-center items-center"
        >
          <img
            src="/logo.jpeg"
            alt="Logo"
            className="w-64 h-64 md:w-80 md:h-80 object-contain rounded-2xl shadow-lg"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
