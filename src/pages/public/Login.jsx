import { useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../features/auth/authSlice.js";
import { useLoginMutation } from "../../features/auth/authApiSlice.js";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [login, { isLoading }] = useLoginMutation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const data = await login(form).unwrap();
      dispatch(setCredentials(data));

      const defaultPath = data.user?.role === "LIVREUR" ? "/livreur" : "/admin";
      const from = location.state?.from?.pathname;
      // Only honor the pre-login target if it belongs to this user's own
      // role space — otherwise a stale redirect (e.g. bounced out of /admin
      // on logout) can send a livreur into the admin area and back out again.
      const isOwnRoleSpace = from && (from.startsWith("/admin") || from.startsWith("/livreur")) ? from.startsWith(defaultPath) : true;
      navigate((isOwnRoleSpace && from) || defaultPath, { replace: true });
    } catch (err) {
      setError(err?.data?.message || "Email ou mot de passe incorrect.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md">
        <Link to="/" className="flex flex-col items-center gap-2 mb-6">
          <img src="/logo.png" alt="Achat Group" className="h-16 w-16 object-contain" />
          <span className="text-xl font-bold text-green-700">Achat Group</span>
        </Link>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h1 className="text-2xl font-bold mb-1 text-center">Connexion</h1>
          <p className="text-sm text-gray-500 text-center mb-6">Espace réservé à l'équipe Achat Group</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>

            {error && <p className="text-red-600 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-green-700 text-white py-3 rounded-lg font-semibold hover:bg-green-800 transition disabled:opacity-60"
            >
              {isLoading ? "Connexion…" : "Se connecter"}
            </button>
          </form>
        </div>

        <p className="text-center text-sm text-gray-500 mt-6">
          <Link to="/" className="text-green-700 hover:underline font-medium">
            ← Retour à l'accueil
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
