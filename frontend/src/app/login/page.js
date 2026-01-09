"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login gagal");
      localStorage.setItem("token", data.token);
      router.push("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
      <form
        onSubmit={handleLogin}
        className="bg-[var(--card)] p-8 rounded shadow w-full max-w-sm border border-[var(--border)]"
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-[var(--accent)]">
          Login
        </h2>
        <div className="mb-4">
          <label className="block mb-1 font-medium text-[var(--foreground)]">
            Username
          </label>
          <input
            type="text"
            className="w-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-medium text-[var(--foreground)]">
            Password
          </label>
          <input
            type="password"
            className="w-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button
          type="submit"
          className="bg-[var(--accent)] text-white px-4 py-2 rounded w-full hover:bg-blue-800 transition"
          disabled={loading}
        >
          {loading ? "Memproses..." : "Login"}
        </button>
        {error && (
          <div className="text-red-500 text-sm mt-3 text-center">{error}</div>
        )}
      </form>
    </div>
  );
}
