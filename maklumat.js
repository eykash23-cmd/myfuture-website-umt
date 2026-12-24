/*
  MAKLUMAT MYFUTURE — ubah fail ini sahaja untuk mengemas kini gambar utama,
  nama, gambar dan maklumat hubungan.

  Panduan ringkas:
  - Tukar teks di antara tanda petik "..." sahaja. Jangan padam tanda petik atau koma.
  - Muat naik gambar ke folder "images", kemudian tulis contohnya: "images/ahli1.jpg"
  - Biarkan "" jika maklumat belum ada. Website akan memaparkan "Akan dikemas kini".
*/

const MYFUTURE = {
  // Gambar utama bahagian "Selamat Datang ke MYFUTURE".
  // Gunakan gambar landskap (contoh 1200 x 900 piksel). Biarkan "" untuk guna ilustrasi asal.
  hero: {
    gambar: "images/hero-utama.png",
    alt: "Dua orang pelajar merancang masa depan bersama MYFUTURE"
  },

  // Lima orang kaunselor pelatih.
  // gambar: gunakan gambar segi empat sama (contoh 600 x 600 piksel) untuk hasil terbaik.
  kaunselor: [
    {
      nama: "Mil Syafiqah Binti D.H Mil Sharif",
      institusi: "Universiti Malaysia Terengganu",
      program: "Ijazah Sarjana Muda Kaunseling Dengan Kepujian",
      noHp: "60178022300",
      gambar: "images/ahli1.jpg"
    },
    {
      nama: "Nur Juwairiya Binti Abd Razak",
      institusi: "Universiti Malaysia Terengganu",
      program: "Ijazah Sarjana Muda Kaunseling Dengan Kepujian",
      noHp: "60163018647",
      gambar: "images/ahli2.jpg"
    },
    {
      nama: "Nuur Irsalina Aisya Binti Marhaddi",
      institusi: "Universiti Malaysia Terengganu",
      program: "Ijazah Sarjana Muda Kaunseling Dengan Kepujian",
      noHp: "601140242080",
      gambar: "images/ahli3.jpg"
    },
    {
      nama: "Nur Adibah Binti Azizi",
      institusi: "Universiti Malaysia Terengganu",
      program: "Ijazah Sarjana Muda Kaunseling Dengan Kepujian",
      noHp: "601121958917",
      gambar: "images/ahli4.jpg"
    },
    {
      nama: "Alya Natasya Binti Azahar",
      institusi: "Universiti Malaysia Terengganu",
      program: "Ijazah Sarjana Muda Kaunseling Dengan Kepujian",
      noHp: "60146333756",
      gambar: "images/ahli5.jpg"
    }
  ],

  // Saluran rasmi. Jangan masukkan nombor atau pautan yang tidak sah.
  hubungi: {
    emel: "myfuture.umt@gmail.com",
    telefon: "60163018647",
    whatsapp: "60163018647",
    lokasi: "Universiti Malaysia Terengganu",
    waktu: "Ahad-Khamis: 8.00 pagi hingga 5.00 petang · Jumaat-Sabtu: Cuti"
  }
};
