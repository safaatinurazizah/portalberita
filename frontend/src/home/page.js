import Image from "next/image";

const dummyNews = [
  {
    id: 1,
    title: "Teknologi AI Semakin Berkembang di Indonesia",
    summary: "Perkembangan teknologi AI di Indonesia semakin pesat dengan banyaknya startup baru.",
    image: "/file.svg",
    date: "25 Juli 2025",
  },
  {
    id: 2,
    title: "Pemerintah Luncurkan Program Digitalisasi Sekolah",
    summary: "Program ini bertujuan meningkatkan literasi digital di kalangan pelajar.",
    image: "/window.svg",
    date: "24 Juli 2025",
  },
  {
    id: 3,
    title: "Startup Lokal Raih Pendanaan Internasional",
    summary: "Salah satu startup lokal berhasil mendapatkan pendanaan dari investor luar negeri.",
    image: "/globe.svg",
    date: "23 Juli 2025",
  },
];

export default function HomeBerita() {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900">
      {/* Header */}
      <header className="bg-blue-700 text-white py-6 shadow-md">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Portal Berita</h1>
          <nav>
            <a href="#" className="mr-4 hover:underline">Home</a>
            <a href="#" className="hover:underline">Tentang</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <h2 className="text-xl font-semibold mb-6">Berita Terbaru</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {dummyNews.map((news) => (
            <article key={news.id} className="border rounded-lg shadow hover:shadow-lg transition bg-white dark:bg-gray-800">
              <Image
                src={news.image}
                alt={news.title}
                width={80}
                height={80}
                className="w-full h-40 object-cover rounded-t-lg"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{news.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{news.summary}</p>
                <span className="text-xs text-gray-400">{news.date}</span>
              </div>
            </article>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-blue-700 text-white py-4 mt-8 text-center">
        <span>&copy; 2025 Portal Berita. All rights reserved.</span>
      </footer>
    </div>
  );
}