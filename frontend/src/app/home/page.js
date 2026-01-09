
"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function HomeBerita() {
  const [beritaList, setBeritaList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBerita() {
      try {
        const res = await fetch("http://localhost:5000/api/berita?user_id=pub_6485538c4c0d43d3ad83c92e18a86351");
        if (!res.ok) {
          setBeritaList([]);
        } else {
          const data = await res.json();
          setBeritaList(data.berita || []);
        }
      } catch (err) {
        setBeritaList([]);
      } finally {
        setLoading(false);
      }
    }
    fetchBerita();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--background)] flex flex-col">
  <header className="bg-[#64b5f6] shadow sticky top-0 z-30 border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <Image src="/Logo-SMK-Vektor.png" alt="Logo SMK" width={48} height={48} className="w-12 h-12 mr-4" />
            <span className="text-2xl font-bold text-[var(--accent)] tracking-tight">SMK NEGERI 8 JEMBER</span>
          </div>
          <nav className="hidden md:flex gap-6 text-[var(--accent)] font-semibold">
            <Link href="/home" className="text-white hover:text-[#1976d2] transition">Beranda</Link>
            <Link href="/home" className="text-white hover:text-[#1976d2] transition">Jurusan</Link>
            <Link href="/home" className="text-white hover:text-[#1976d2] transition">login</Link>
            <Link
              href="/login"
              className="bg-[#1976d2] text-white px-4 py-2 rounded hover:bg-white hover:text-[#1976d2] transition text-base border border-white"
            >
              Dashboard
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-6xl w-full mx-auto py-8 px-4">
        <h2 className="text-2xl font-bold text-[var(--accent)] mb-6">Berita Terbaru</h2>
        {loading ? (
          <div className="text-center text-[var(--muted)]">Loading...</div>
        ) : beritaList.length === 0 ? (
          <div className="text-center text-[var(--muted)]">Tidak ada berita tersedia.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {beritaList.map((berita, i) => (
              <Link
                key={berita.id}
                href={`/home/${berita.id}`}
                className="group block bg-[var(--card)] rounded-xl shadow hover:shadow-lg transition overflow-hidden border border-[var(--border)]"
              >
                <div className="h-48 w-full relative">
                  <Image src={berita.image ? `http://localhost:5000/uploads/${berita.image}` : "/file.svg"} alt={berita.title} fill className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4 flex flex-col h-full">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs text-[var(--muted)]">{berita.date || '-'}</span>
                  </div>
                  <h3 className="font-bold text-lg text-[var(--accent)] mb-2 line-clamp-2 group-hover:text-white">{berita.title}</h3>
                  <p className="text-[var(--foreground)] text-sm mb-4 line-clamp-3 flex-1">{berita.summary || berita.content}</p>
                  <span className="text-xs text-[var(--accent)] font-semibold group-hover:underline mt-auto">Baca Selengkapnya &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
      <footer className="bg-[var(--primary)] border-t border-[var(--border)] text-center py-4 text-sm text-[var(--muted)] mt-8">
        &copy; 2025 Portal Berita. All rights reserved.
      </footer>
    </div>
  );
}