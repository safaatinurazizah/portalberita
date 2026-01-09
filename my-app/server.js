const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

// tampilkan halaman login
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "login.html"));
});

// proses login
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // cek login sederhana
  if (username === "admin" && password === "123") {
    res.sendFile(path.join(__dirname, "home.html"));
  } else {
    res.send("<h2>Login gagal! <a href='/'>Coba lagi</a></h2>");
  }
});

// logout
app.post("/logout", (req, res) => {
  res.redirect("/");
});

// jalankan server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
