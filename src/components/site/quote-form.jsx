"use client";

import { useState } from "react";
import { LoaderCircle } from "lucide-react";

const initialState = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

export function QuoteForm() {
  const [form, setForm] = useState(initialState);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    const payload = new FormData();
    Object.entries(form).forEach(([key, value]) => payload.append(key, value));
    if (file) payload.append("file", file);

    const response = await fetch("/api/quote", {
      method: "POST",
      body: payload
    });

    const result = await response.json();
    setLoading(false);

    if (!response.ok) {
      setStatus({ type: "error", message: result.error || "Impossible d'envoyer votre demande." });
      return;
    }

    setForm(initialState);
    setFile(null);
    event.target.reset();
    setStatus({ type: "success", message: "Votre demande a bien été envoyée. RMS vous recontacte rapidement." });
  }

  return (
    <form onSubmit={handleSubmit} className="panel p-6 sm:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="text-sm text-black">
          Nom
          <input
            required
            className="mt-2 w-full border-2 border-black bg-white px-4 py-3 text-black outline-none transition focus:border-[#5d82a7]"
            value={form.name}
            onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
          />
        </label>
        <label className="text-sm text-black">
          Email
          <input
            type="email"
            required
            className="mt-2 w-full border-2 border-black bg-white px-4 py-3 text-black outline-none transition focus:border-[#5d82a7]"
            value={form.email}
            onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
          />
        </label>
        <label className="text-sm text-black md:col-span-2">
          Objet
          <input
            required
            className="mt-2 w-full border-2 border-black bg-white px-4 py-3 text-black outline-none transition focus:border-[#5d82a7]"
            value={form.subject}
            onChange={(event) => setForm((prev) => ({ ...prev, subject: event.target.value }))}
          />
        </label>
        <label className="text-sm text-black md:col-span-2">
          Message
          <textarea
            required
            rows={7}
            className="mt-2 w-full border-2 border-black bg-white px-4 py-3 text-black outline-none transition focus:border-[#5d82a7]"
            value={form.message}
            onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
          />
        </label>
        <label className="text-sm text-black md:col-span-2">
          Fichier joint
          <input
            type="file"
            className="mt-2 block w-full border-2 border-dashed border-black bg-white px-4 py-3 text-black file:mr-4 file:border-2 file:border-black file:bg-[#5d82a7] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
            onChange={(event) => setFile(event.target.files?.[0] || null)}
          />
        </label>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="mt-6 inline-flex items-center gap-2 border-2 border-black bg-[#5d82a7] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4f7396] disabled:opacity-70"
      >
        {loading && <LoaderCircle size={16} className="animate-spin" />}
        Envoyer la demande
      </button>
      {status.message && (
        <p className={`mt-4 text-sm ${status.type === "success" ? "text-emerald-700" : "text-rose-700"}`}>
          {status.message}
        </p>
      )}
    </form>
  );
}
