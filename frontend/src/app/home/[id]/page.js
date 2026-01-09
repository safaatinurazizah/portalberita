import Image from "next/image";
import Link from "next/link";

async function getBeritaDetail(id) {
  const res = await fetch(`http://localhost:5000/api/berita/${id}`);
  if (!res.ok) return null;
  const data = await res.json();
  return data.berita;
}

export default async function BeritaDetailPage({ params }) {
  const berita = await getBeritaDetail(params.id);
  if (!berita) {
    return (
      <div className="p-8 text-center text-red-500">
        <p>Berita tidak ditemukan.</p>
        <div className="mt-4">
          <Link
            href="/home"
            className="bg-[var(--accent)] text-white px-4 py-2 rounded hover:bg-blue-800 transition text-base"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col">
      <header className="bg-[var(--primary)] shadow sticky top-0 z-30 border-b border-[var(--border)]">
        <div className="max-w-4xl mx-auto flex items-center justify-between px-6 py-4">
          <span className="text-2xl font-bold text-[var(--accent)] tracking-tight">Detail Berita</span>
          <Link
            href="/home"
            className="bg-[var(--accent)] text-white px-4 py-2 rounded hover:bg-blue-800 transition text-base"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </header>
      <main className="flex-1 max-w-4xl w-full mx-auto py-8 px-4">
        <div className="bg-[var(--card)] rounded-xl shadow p-6 border border-[var(--border)]">
          {berita.image && (
            <div className="w-full h-64 relative mb-6">
              <Image src={berita.image.startsWith("http") ? berita.image : `http://localhost:5000/uploads/${berita.image}`} alt={berita.title} fill className="object-cover rounded-xl" unoptimized />
            </div>
          )}
          <h1 className="text-3xl font-bold text-[var(--accent)] mb-2">{berita.title}</h1>
          <div className="flex gap-4 text-sm text-[var(--muted)] mb-4">
            <span>{berita.date || "-"}</span>
            <span>Penulis: {berita.author || "-"}</span>
            <span>Kategori: {berita.category || "-"}</span>
          </div>
          <div className="text-[var(--foreground)] text-lg leading-relaxed whitespace-pre-line mb-4">
            {berita.content || berita.summary}
          </div>
        </div>
      </main>
      <footer className="bg-[var(--primary)] border-t border-[var(--border)] text-center py-4 text-sm text-[var(--muted)] mt-8">
        &copy; 2025 Portal Berita. All rights reserved.
      </footer>
    </div>
  );
}
