import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Home() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="rounded-2xl bg-slate-900 p-8 text-center">
        <h1 className="text-3xl font-bold text-white">
          Halo, {user.username} 👋
        </h1>
        <p className="text-slate-300">
          welkam bek egen, i hopp u hapi
        </p>

        <button
          onClick={handleLogout}
          className="mt-6 rounded-lg bg-red-500 px-6 py-3 text-white"
        >
          Logout
        </button>
      </div>
    </main>
  );
}

export default Home;
