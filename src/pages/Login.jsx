import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    const validUsername = "majidalfath447@gmail.com";
    const validPassword = "majidalfath";

    if (username === validUsername && password === validPassword) {
      localStorage.setItem("isLoggedIn", "true"); 
      setError("");
      navigate("/welcomepage");
    } else {
      setError("Username atau Password salah !");
    }
  };

  return (
<motion.div
  className="h-screen w-screen bg-cover bg-center flex items-center justify-center"
  style={{
    backgroundImage: "url('/image.png')",
    backgroundAttachment: "fixed",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
  onTouchMove={(e) => e.preventDefault()} // cegah geser layar
>
      <motion.div
        className="backdrop-blur-md bg-white/10 p-6 rounded-3xl shadow-2xl w-85 border border-white/20"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h2
          className="text-3xl text-white font-semibold text-center mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          Login
        </motion.h2>

        <div className="flex flex-col gap-6">
          <label className="text-white text-sm">Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mt-1 p-2 rounded-lg bg-white/20 text-white border border-white/30 outline-none focus:border-blue-400"
          />

          <label className="text-white text-sm">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 p-2 rounded-lg bg-white/20 text-white border border-white/30 outline-none focus:border-blue-400"
          />

          {error && <p className="text-red-400 text-center">{error}</p>}

          <button
            onClick={handleLogin}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg mt-2 shadow-lg"
          >
            Login
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
