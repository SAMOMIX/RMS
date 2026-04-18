"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { RMSLogo } from "@/components/site/rms-branding";

function TextField({ label, value, onChange, multiline = false }) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <label className="block text-sm text-black">
      {label}
      <Tag
        rows={multiline ? 5 : undefined}
        value={value || ""}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full border-2 border-black bg-white px-4 py-3 text-black outline-none"
      />
    </label>
  );
}

export function AdminDashboard({ initialContent, initialPosts }) {
  const router = useRouter();
  const [content, setContent] = useState(initialContent);
  const [posts, setPosts] = useState(initialPosts);
  const [status, setStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadUrl, setUploadUrl] = useState("");

  const homepageFeatured = useMemo(() => content.featuredServices || [], [content.featuredServices]);

  function patchContent(path, value) {
    setContent((prev) => {
      const next = structuredClone(prev);
      const keys = path.split(".");
      let cursor = next;
      for (let i = 0; i < keys.length - 1; i += 1) cursor = cursor[keys[i]];
      cursor[keys[keys.length - 1]] = value;
      return next;
    });
  }

  async function saveContent() {
    setSaving(true);
    const response = await fetch("/api/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(content)
    });
    setSaving(false);
    setStatus(response.ok ? "Contenu enregistré." : "Erreur lors de l'enregistrement.");
  }

  async function savePost(post, index) {
    const isNew = !post._id;
    const response = await fetch(isNew ? "/api/posts" : `/api/posts/${post._id}`, {
      method: isNew ? "POST" : "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(post)
    });
    const data = await response.json();
    if (response.ok) {
      setPosts((prev) => {
        if (isNew) {
          return prev.map((entry, i) => (i === index ? data.post : entry));
        }
        return prev.map((entry) => (entry._id === data.post._id ? data.post : entry));
      });
      setStatus("Actualité enregistrée.");
    } else {
      setStatus(data.error || "Impossible d'enregistrer l'actualité.");
    }
  }

  async function deletePost(id) {
    const response = await fetch(`/api/posts/${id}`, { method: "DELETE" });
    if (response.ok) {
      setPosts((prev) => prev.filter((post) => post._id !== id));
      setStatus("Actualité supprimée.");
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  function addPost() {
    setPosts((prev) => [
      {
        title: "Nouvelle actualité",
        excerpt: "Résumé court",
        body: "Contenu détaillé",
        image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
        publishedAt: new Date().toISOString().slice(0, 10)
      },
      ...prev
    ]);
  }

  async function handleUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData
    });
    const data = await response.json();
    setUploading(false);

    if (response.ok) {
      setUploadUrl(data.url);
      setStatus("Image envoyée avec succès.");
    } else {
      setStatus(data.error || "Upload impossible.");
    }
  }

  return (
    <div className="section-shell py-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <RMSLogo className="h-auto w-[190px]" />
          <p className="text-xs uppercase tracking-[0.35em] text-[#5d82a7]">Dashboard</p>
          <h1 className="mt-3 text-5xl font-bold text-black">Pilotage RMS</h1>
        </div>
        <button type="button" onClick={handleLogout} className="border-2 border-black bg-white px-5 py-3 text-sm text-black">
          Déconnexion
        </button>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="panel p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold text-black">Textes & sections</h2>
            <button
              type="button"
              onClick={saveContent}
              disabled={saving}
              className="border-2 border-black bg-[#5d82a7] px-5 py-3 text-sm font-semibold text-white"
            >
              {saving ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
          <div className="mt-8 grid gap-5">
            <TextField label="Nom entreprise" value={content.company.name} onChange={(value) => patchContent("company.name", value)} />
            <TextField label="Téléphone" value={content.company.phone} onChange={(value) => patchContent("company.phone", value)} />
            <TextField label="Email" value={content.company.email} onChange={(value) => patchContent("company.email", value)} />
            <TextField label="Adresse" value={content.company.address} onChange={(value) => patchContent("company.address", value)} />
            <TextField label="Titre hero" value={content.hero.title} onChange={(value) => patchContent("hero.title", value)} multiline />
            <TextField label="Sous-titre hero" value={content.hero.subtitle} onChange={(value) => patchContent("hero.subtitle", value)} multiline />
            {homepageFeatured.map((service, index) => (
              <div key={service.slug} className="border-2 border-black p-4">
                <p className="text-sm font-semibold text-black">Service mis en avant {index + 1}</p>
                <div className="mt-4 grid gap-4">
                  <TextField
                    label="Titre"
                    value={service.title}
                    onChange={(value) => patchContent(`featuredServices.${index}.title`, value)}
                  />
                  <TextField
                    label="Description"
                    value={service.description}
                    onChange={(value) => patchContent(`featuredServices.${index}.description`, value)}
                    multiline
                  />
                  <TextField
                    label="Image"
                    value={service.image}
                    onChange={(value) => patchContent(`featuredServices.${index}.image`, value)}
                  />
                </div>
              </div>
            ))}
            {content.services.map((service, index) => (
              <div key={`${service.title}-${index}`} className="border-2 border-black p-4">
                <p className="text-sm font-semibold text-black">Service {index + 1}</p>
                <div className="mt-4 grid gap-4">
                  <TextField
                    label="Titre"
                    value={service.title}
                    onChange={(value) => patchContent(`services.${index}.title`, value)}
                  />
                  <TextField
                    label="Description"
                    value={service.description}
                    onChange={(value) => patchContent(`services.${index}.description`, value)}
                    multiline
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-8">
          <div className="panel p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-black">Actus</h2>
              <button type="button" onClick={addPost} className="border-2 border-black bg-white px-4 py-2 text-sm text-black">
                Ajouter
              </button>
            </div>
            <div className="mt-6 space-y-5">
              {posts.map((post, index) => (
                <div key={post._id || index} className="border-2 border-black p-4">
                  <div className="grid gap-3">
                    <TextField
                      label="Titre"
                      value={post.title}
                      onChange={(value) => setPosts((prev) => prev.map((entry, i) => (i === index ? { ...entry, title: value } : entry)))}
                    />
                    <TextField
                      label="Résumé"
                      value={post.excerpt}
                      onChange={(value) => setPosts((prev) => prev.map((entry, i) => (i === index ? { ...entry, excerpt: value } : entry)))}
                      multiline
                    />
                    <TextField
                      label="Contenu"
                      value={post.body}
                      onChange={(value) => setPosts((prev) => prev.map((entry, i) => (i === index ? { ...entry, body: value } : entry)))}
                      multiline
                    />
                    <TextField
                      label="Image"
                      value={post.image}
                      onChange={(value) => setPosts((prev) => prev.map((entry, i) => (i === index ? { ...entry, image: value } : entry)))}
                    />
                    <TextField
                      label="Date"
                      value={post.publishedAt}
                      onChange={(value) => setPosts((prev) => prev.map((entry, i) => (i === index ? { ...entry, publishedAt: value } : entry)))}
                    />
                  </div>
                  <div className="mt-4 flex gap-3">
                    <button type="button" onClick={() => savePost(post, index)} className="border-2 border-black bg-[#5d82a7] px-4 py-2 text-sm font-semibold text-white">
                      Sauvegarder
                    </button>
                    {post._id && (
                      <button type="button" onClick={() => deletePost(post._id)} className="border-2 border-black bg-white px-4 py-2 text-sm text-black">
                        Supprimer
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="panel p-6">
            <h2 className="text-2xl font-semibold text-black">Médias</h2>
            <p className="mt-3 text-sm leading-7 text-black">
              Téléversez une image pour récupérer son URL locale puis réutilisez-la dans les contenus du site.
            </p>
            <label className="mt-5 block text-sm text-black">
              Envoyer une image
              <input
                type="file"
                onChange={handleUpload}
                className="mt-2 block w-full border-2 border-dashed border-black bg-white px-4 py-3 text-black file:mr-4 file:border-2 file:border-black file:bg-[#5d82a7] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
              />
            </label>
            <p className="mt-4 text-sm text-black">
              {uploading ? "Upload en cours..." : uploadUrl ? `URL: ${uploadUrl}` : "Aucune image envoyée pour le moment."}
            </p>
          </div>
          {status && <p className="text-sm text-emerald-700">{status}</p>}
        </section>
      </div>
    </div>
  );
}
