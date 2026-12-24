/*
  MAKLUMAT MYFUTURE — ubah fail ini sahaja untuk mengemas kini nama, gambar,
  poster, galeri, maklumat hubungan dan media sosial.

  Panduan ringkas:
  - Tukar teks di antara tanda petik "..." sahaja. Jangan padam tanda petik atau koma.
  - Muat naik gambar ke folder "images", kemudian tulis contohnya: "images/ahli1.jpg"
  - Biarkan "" jika maklumat belum ada. Website akan memaparkan "Akan dikemas kini".
*/

const MYFUTURE = {
  // Lima orang kaunselor pelatih.
  // gambar: gunakan gambar segi empat sama (contoh 600 x 600 piksel) untuk hasil terbaik.
  kaunselor: [
    {
      nama: "Mil Syafiqah Binti D.H Mil Sharif",
      institusi: "[Nama Institusi Pengajian]",
      program: "[Nama Program Pengajian]",
      pengenalan: "[Pengenalan ringkas: minat, kekuatan atau harapan anda sebagai kaunselor pelatih.]",
      peranan: "[Peranan dalam projek MYFUTURE]",
      gambar: "images/ahli1.jpg"
    },
    {
      nama: "[Nama Kaunselor Pelatih 2]",
      institusi: "[Nama Institusi Pengajian]",
      program: "[Nama Program Pengajian]",
      pengenalan: "[Pengenalan ringkas: minat, kekuatan atau harapan anda sebagai kaunselor pelatih.]",
      peranan: "[Peranan dalam projek MYFUTURE]",
      gambar: "images/ahli2.jpg"
    },
    {
      nama: "[Nama Kaunselor Pelatih 3]",
      institusi: "[Nama Institusi Pengajian]",
      program: "[Nama Program Pengajian]",
      pengenalan: "Sedia mendengar dan membimbing pelajar Tingkatan 4 dan 5 meneroka minat, potensi diri serta pilihan kerjaya.",
      peranan: "Membantu menyampaikan maklumat penerokaan kerjaya dan perkhidmatan MYFUTURE kepada pelajar.",
      gambar: "images/ahli3.jpg"
    },
    {
      nama: "[Nama Kaunselor Pelatih 4]",
      institusi: "[Nama Institusi Pengajian]",
      program: "[Nama Program Pengajian]",
      pengenalan: "[Pengenalan ringkas: minat, kekuatan atau harapan anda sebagai kaunselor pelatih.]",
      peranan: "[Peranan dalam projek MYFUTURE]",
      gambar: "images/ahli4.jpg"
    },
    {
      nama: "[Nama Kaunselor Pelatih 5]",
      institusi: "[Nama Institusi Pengajian]",
      program: "[Nama Program Pengajian]",
      pengenalan: "[Pengenalan ringkas: minat, kekuatan atau harapan anda sebagai kaunselor pelatih.]",
      peranan: "[Peranan dalam projek MYFUTURE]",
      gambar: ""
    }
  ],

  // Poster utama. Gantikan dengan poster sebenar program (nisbah 4:5 paling sesuai).
  poster: "images/poster-utama.png",

  // Galeri. Tambah atau buang baris mengikut keperluan. gambar: "" memaparkan ruang kosong.
  galeri: [
    { gambar: "images/poster-utama.png", tajuk: "Poster utama MYFUTURE", huraian: "Poster kempen: Kenali Diri, Terokai Kerjaya, Cipta Masa Depan." },
    { gambar: "images/poster-mesej.png", tajuk: "Poster mesej sokongan", huraian: "Poster mesej: setiap individu mempunyai potensi dan laluan kejayaan yang berbeza." },
    { gambar: "images/poster-langkah.png", tajuk: "Poster lima langkah", huraian: "Poster lima langkah mendapatkan perkhidmatan MYFUTURE." },
    { gambar: "", tajuk: "Gambar aktiviti program", huraian: "" }
  ],

  // Saluran rasmi. Jangan masukkan nombor atau pautan yang tidak sah.
  hubungi: {
    emel: "",            // contoh: "nama@institusi.edu.my"
    telefon: "",         // contoh: "09-123 4567"
    whatsapp: "",        // nombor dengan kod negara tanpa + atau -, contoh: "60123456789"
    lokasi: "",          // contoh: "Bilik Kaunseling, Aras 2, ..."
    waktu: "",           // contoh: "Isnin - Khamis, 9 pagi - 4 petang"
    borangPertanyaan: "", // pautan penuh, contoh: "https://forms.gle/..."
    borangMaklumBalas: "" // pautan penuh borang maklum balas
  },

  // Pautan penuh bermula dengan https://
  sosial: {
    Instagram: "",
    Facebook: "",
    TikTok: "",
    YouTube: ""
  }
};
