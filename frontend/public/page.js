// page.js
document.addEventListener("DOMContentLoaded", () => {
  // Tombol untuk ubah tema (dark/light)
  const toggleBtn = document.createElement("button");
  toggleBtn.textContent = "🌙 Ganti Tema";
  toggleBtn.style.margin = "20px";
  toggleBtn.style.padding = "10px 15px";
  toggleBtn.style.cursor = "pointer";
  document.body.prepend(toggleBtn);

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      toggleBtn.textContent = "☀️ Ganti Tema";
      document.body.style.background = "#222";
      document.body.style.color = "white";
    } else {
      toggleBtn.textContent = "🌙 Ganti Tema";
      document.body.style.background = "white";
      document.body.style.color = "black";
    }
  });

  // Contoh daftar berita sederhana
  const news = [
    "Presiden resmikan proyek baru 🚀",
    "Timnas Indonesia raih kemenangan 🏆",
    "Teknologi AI makin berkembang 🤖",
    "Film terbaru pecahkan rekor penonton 🎬",
  ];

  const newsSection = document.createElement("section");
  newsSection.innerHTML = "<h2>Berita Hari Ini</h2>";
  const ul = document.createElement("ul");

  news.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    ul.appendChild(li);
  });

  newsSection.appendChild(ul);
  document.body.appendChild(newsSection);
});
