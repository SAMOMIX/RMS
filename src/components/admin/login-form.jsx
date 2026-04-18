"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { RMSLogo } from "@/components/site/rms-branding";

export function LoginForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    const data = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(data.error || "Connexion impossible.");
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="panel mx-auto mt-24 max-w-md p-8">
      <RMSLogo className="h-auto w-[190px]" priority />
      <p className="text-xs uppercase tracking-[0.35em] text-[#5d82a7]">Administration</p>
      <h1 className="mt-4 text-4xl font-bold text-black">Connexion RMS</h1>
      <label className="mt-8 block text-sm text-black">
        Mot de passe
        <input
          type="password"
          required
          className="mt-2 w-full border-2 border-black bg-white px-4 py-3 text-black"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
      </label>
      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full border-2 border-black bg-[#5d82a7] px-5 py-3 font-semibold text-white"
      >
        {loading ? "Connexion..." : "Se connecter"}
      </button>
      {error && <p className="mt-4 text-sm text-rose-700">{error}</p>}
    </form>
  );
}
