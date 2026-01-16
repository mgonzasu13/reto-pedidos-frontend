import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../../shared/api/auth.api";
import { useAuth } from "../../../app/providers/AuthProvider";

export default function LoginPage() {
  const nav = useNavigate();
  const { loginWithToken } = useAuth();

  const [email, setEmail] = useState("admin@admin.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);


async function onSubmit(e: React.FormEvent) {
  e.preventDefault();
  setError(null);
  setLoading(true);

  try {
    const res = await login({ email, password });
    loginWithToken(res.token);
    nav("/pedidos");
  } catch (err: any) {
    if (err.response?.status === 429) {
      setError(
        "Demasiados intentos de inicio de sesión. Por seguridad, espera un minuto e inténtalo nuevamente."
      );
    } else if (err.response?.status === 401) {
      setError("Email o contraseña incorrectos.");
    } else {
      setError("No se pudo conectar al servidor. Intenta más tarde.");
    }
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 text-center">
          Iniciar sesión
        </h1>
        <p className="text-gray-500 text-center mt-2">
          Accede para gestionar tus pedidos
        </p>

        <form onSubmit={onSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="user@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          {error && (
            <div className="rounded bg-red-50 text-red-700 px-3 py-2 text-sm">
              {error}
            </div>
          )}

          <button
            disabled={loading}
            className="w-full rounded bg-blue-600 text-white py-2 font-medium hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed"
            type="submit"
          >
            {loading ? "Ingresando..." : "Entrar"}
          </button>

          <div className="text-xs text-gray-500 text-center">
            Demo: <span className="font-medium">admin@admin.com</span> /{" "}
            <span className="font-medium">123456</span>
          </div>
        </form>
      </div>
    </div>
  );
}
