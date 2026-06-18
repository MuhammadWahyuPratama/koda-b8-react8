import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { CiLogin } from "react-icons/ci";
import { useNavigate } from "react-router-dom";


function LoginPage() {
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  

  function handleSubmit(e) {
    e.preventDefault();

    const success = login(username, password);

    if (success) {
      navigate("/home");
    } else {
      alert("Username atau password salah");
    }
  }

  return (
    <main className="flex min-h-screen">
      <section className="hidden md:flex w-1/2 bg-gradient-to-br from-orange-500 via-orange-700 to-black items-center justify-center p-10">
        <div className="text-center">
          <img
            src="/saitama.gif"
            alt="Saitama"
            className="mx-auto h-72 w-72 rounded-full border-4 border-white/20 object-cover"
          />

          <h1 className="mt-8 text-5xl font-bold text-white">DEPOK FAMILY</h1>

        </div>
          <p className="mt-4 max-w-md text-lg text-slate-300">Batch 8</p>
      </section>

      <section className="flex w-full items-center justify-center bg-gradient-to-br from-black via-orange-600 to-orange-500 px-6 md:w-1/2">
        <div className="w-full max-w-md">
          <h2 className="mb-2 text-4xl font-bold text-white">
            Welkam bek maprenn 👋
          </h2>

          <p className="mb-8 text-slate-400">Login untuk melanjutkan.</p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Username
              </label>

              <input
                type="text"
                placeholder="Masukkan username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">
                Password
              </label>

              <input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-xl flex items-center justify-center gap-4 bg-blue-600 py-3 cursor-pointer font-semibold text-white hover:bg-blue-700"
            >
              <CiLogin className="w-5 h-5" /> Login
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default LoginPage;
