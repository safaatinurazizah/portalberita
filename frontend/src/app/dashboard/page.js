"use client";
import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
export default function DashboardBerita() {
  const [beritaList, setBeritaList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", content: "", image: null, category: "" });
  const [categories, setCategories] = useState([]);
  const fileInputRef = useRef();
  const [submitLoading, setSubmitLoading] = useState(false);
  const [editId, setEditId] = useState(null);
  const router = useRouter();

  const fetchBerita = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/berita");
      if (!res.ok) throw new Error("Gagal mengambil data berita");
      const data = await res.json();
      setBeritaList(data.berita || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/categories");
      if (!res.ok) throw new Error("Gagal mengambil kategori");
      const data = await res.json();
      setCategories(data.data || []);
    } catch (err) {
      setCategories([]);
    }
  };

  useEffect(() => {
    // Cek token, jika tidak ada redirect ke login
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (!token) {
        router.replace("/login");
        return;
      }
    }
    fetchBerita();
    fetchCategories();
  }, [router]);

  return (
    <div
      className={`min-h-screen bg-[var(--background)] flex flex-col relative ${
        showForm ? "overflow-hidden" : ""
      }`}
    >
      <header className="bg-[var(--primary)] text-[var(--accent)] py-4 flex items-center justify-between shadow pl-6 pr-6">
        <span className="font-bold text-2xl">Dashboard Berita</span>
        <div className="flex gap-2">
          <button
            className="bg-[var(--accent)] text-white px-4 py-2 rounded hover:bg-blue-800 transition text-base"
            onClick={() => router.push('/home')}
          >
            Kembali ke Beranda
          </button>
          <button
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-800 transition text-base"
            onClick={() => {
              localStorage.removeItem("token");
              router.replace("/login");
            }}
          >
            Logout
          </button>
        </div>
      </header>
      <main
        className={`flex-1 max-w-4xl w-full ml-8 py-8 px-4 transition-all duration-300`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-[var(--accent)]">
            Manajemen Berita
          </h2>
          <button
            className="bg-[var(--accent)] text-white px-4 py-2 rounded hover:bg-blue-800 transition"
            onClick={() => {
              setShowForm(true);
              setEditId(null);
              setForm({ title: "", content: "", image: "" });
            }}
          >
            + Tambah Berita
          </button>
          {/* Modal Form Tambah Berita */}
          {showForm && (
            <div className="fixed inset-0 flex items-center justify-center z-50 transition-all duration-500 ease-in-out bg-black/30 backdrop-blur-sm">
              {/* Overlay transparan untuk klik di luar modal */}
              {/* Overlay dihapus agar background tetap dashboard */}
              <div className="relative w-full max-w-sm flex justify-center items-start">
                <div className={`bg-[var(--card)] rounded shadow-lg p-6 w-full mt-10 border border-[var(--border)] relative z-10 max-w-sm transition-all duration-500 ease-in-out ${editId ? 'animate-[modalEdit_0.5s]' : 'animate-[modalPop_0.5s]'}`}
                  style={{ animationName: editId ? 'modalEdit' : 'modalPop' }}>
                  <button
                    className="absolute top-2 right-2 text-[var(--muted)] hover:text-white"
                    onClick={() => setShowForm(false)}
                  >
                    &times;
                  </button>
                  <h3 className="text-lg font-bold mb-4 text-[var(--accent)]">
                    {editId ? "Edit Berita" : "Tambah Berita"}
                  </h3>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setSubmitLoading(true);
                      setError("");
                      try {
                        const token = localStorage.getItem("token");
                        let res;
                        let formData = new FormData();
                        formData.append("title", form.title);
                        formData.append("content", form.content);
                        if (form.image) formData.append("image", form.image);
                        if (form.categoryId) formData.append("categoryId", form.categoryId);
                        if (form.date) formData.append("date", form.date);
                        if (form.author) formData.append("author", form.author);
                        formData.append("published", "true");
                        if (editId) {
                          // Edit mode
                          res = await fetch(
                            `http://localhost:5000/api/articles/${editId}`,
                            {
                              method: "PUT",
                              headers: {
                                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                              },
                              body: formData,
                            }
                          );
                          if (!res.ok) throw new Error("Gagal mengedit berita");
                        } else {
                          // Tambah mode
                          res = await fetch(
                            "http://localhost:5000/api/articles",
                            {
                              method: "POST",
                              headers: {
                                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                              },
                              body: formData,
                            }
                          );
                          if (!res.ok) throw new Error("Gagal menambah berita");
                        }
                        setShowForm(false);
                        setForm({ title: "", content: "", image: "", category: "" });
                        setEditId(null);
                        if (fileInputRef.current) fileInputRef.current.value = "";
                        await fetchBerita();
                      } catch (err) {
                        setError(err.message);
                      } finally {
                        setSubmitLoading(false);
                      }
                    }}>
                      <div className="mb-3">
                      <label className="block mb-1 font-medium text-[var(--foreground)]">Penulis</label>
                      <input
                        type="text"
                        className="w-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                        value={form.author || ""}
                        onChange={e => setForm(f => ({ ...f, author: e.target.value }))}
                      />
                        <label className="block mb-1 font-medium text-[var(--foreground)]">Judul</label>
                        <input
                          type="text"
                          className="w-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                          required
                          value={form.title}
                          onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                        />
                      </div>
                    <div className="mb-3">
                      <label className="block mb-1 font-medium text-[var(--foreground)]">Konten</label>
                      <textarea
                        className="w-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                        required
                        rows={4}
                        value={form.content}
                        onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="block mb-1 font-medium text-[var(--foreground)]">Gambar (opsional)</label>
                      <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        className="w-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                        onChange={e => setForm(f => ({ ...f, image: e.target.files[0] }))}
                      />
                      {form.image && typeof form.image === 'object' && (
                        <div className="mt-2 text-xs text-[var(--muted)]">{form.image.name}</div>
                      )}
                    </div>
                    <div className="mb-3">
                      <label className="block mb-1 font-medium text-[var(--foreground)]">Kategori (opsional)</label>
                      <input
                        type="text"
                        className="w-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                        value={form.category}
                        onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="block mb-1 font-medium text-[var(--foreground)]">Tanggal</label>
                      <input
                        type="date"
                        className="w-full border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                        value={form.date || ""}
                        onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                      />
                    </div>
                    <button
                      type="submit"
                      className="bg-[var(--accent)] text-white px-4 py-2 rounded hover:bg-blue-800 transition w-full"
                      disabled={submitLoading}
                    >
                      {submitLoading ? "Menyimpan..." : "Simpan"}
                    </button>
                    {error && (
                      <div className="text-red-500 text-sm mt-2">{error}</div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
        {loading ? (
          <div className="text-center text-[var(--muted)]">Loading...</div>
        ) : error ? (
          <div className="text-center text-red-500">{error}</div>
        ) : beritaList.length === 0 ? (
          <div className="text-center text-[var(--muted)]">Tidak ada berita.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-[var(--card)] rounded shadow">
              <thead>
                <tr className="bg-[var(--primary)]">
                  <th className="py-2 px-3 text-left">Judul</th>
                  <th className="py-2 px-3 text-left">Status</th>
                  <th className="py-2 px-3 text-left">Views</th>
                  <th className="py-2 px-3 text-left">Tanggal</th>
                  <th className="py-2 px-3 text-left">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {beritaList.map((berita) => (
                  <tr key={berita.id} className="border-b border-[var(--border)] hover:bg-[var(--secondary]">
                    <td className="py-2 px-3 font-semibold">
                      {berita.image && (
                        <Image
                          src={`http://localhost:5000/uploads/${berita.image}`}
                          alt={berita.title}
                          width={64}
                          height={64}
                          className="object-cover rounded mb-2"
                        />
                      )}
                      <a
                        href={`/dashboard/berita/${berita.id}`}
                        className="text-[var(--accent)] hover:underline cursor-pointer"
                        style={{ display: 'block', marginTop: berita.image ? '0.5rem' : 0 }}
                      >
                        {berita.title}
                      </a>
                    </td>
                    <td className="py-2 px-3 text-sm">
                      {berita.published ? (
                        <span className="bg-yellow-900 text-yellow-200 px-2 py-1 rounded text-xs">Draft</span>
                      ) : (
                        <span className="bg-green-900 text-green-200 px-2 py-1 rounded text-xs">Published</span>
                      )}
                    </td>
                    <td className="py-2 px-3 text-sm">{berita.views || 0}</td>
                    <td className="py-2 px-3 text-sm text-gray-500">{berita.date || "-"}</td>
                    <td className="py-2 px-3 text-left">
                      <button
                        className="bg-yellow-600 hover:bg-yellow-700 text-white px-2 py-1 rounded mr-2 text-xs"
                        onClick={() => {
                          setEditId(berita.id);
                          setForm({
                            title: berita.title || "",
                            content: berita.content || "",
                            image: berita.image || "",
                            category: berita.category || "",
                            date: berita.date || "",
                            author: berita.author || "",
                          });
                          setShowForm(true);
                        }}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-700 hover:bg-red-800 text-white px-2 py-1 rounded text-xs"
                        onClick={async () => {
                          if (window.confirm('Yakin ingin menghapus berita ini?')) {
                            try {
                              const token = localStorage.getItem('token');
                              const res = await fetch(`http://localhost:5000/api/articles/${berita.id}`, {
                                method: 'DELETE',
                                headers: {
                                  ...(token ? { Authorization: `Bearer ${token}` } : {}),
                                },
                              });
                              if (!res.ok) throw new Error('Gagal menghapus berita');
                              await fetchBerita();
                            } catch (err) {
                              alert(err.message);
                            }
                          }
                        }}
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      <footer className="bg-[var(--primary)] text-[var(--muted)] text-center py-2 text-sm mt-8">
        &copy; 2025 Portal Berita
      </footer>
    </div>
  );
}
