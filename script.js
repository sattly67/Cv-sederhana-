/* ===== VARIABEL ===== */
/* document.getElementById() "mencari" elemen HTML berdasarkan id-nya */
const tombolToggle = document.getElementById('toggleTheme');
const bodyHalaman = document.body;

/* ===== EVENT LISTENER ===== */
/* "Dengarkan" event klik pada tombol, lalu jalankan fungsi di dalamnya */
tombolToggle.addEventListener('click', function () {

  /* classList.toggle: kalau body BELUM punya class 'dark', tambahkan.
     Kalau SUDAH punya, hapus. Ini namanya kondisi otomatis. */
  bodyHalaman.classList.toggle('dark');

  /* ===== KONDISI (if/else) ===== */
  /* classList.contains() mengecek apakah class 'dark' sedang aktif */
  if (bodyHalaman.classList.contains('dark')) {
    tombolToggle.textContent = '☀️ Mode Terang';
  } else {
    tombolToggle.textContent = '🌙 Mode Gelap';
  }

});

/* ===== BONUS: FUNGSI SEDERHANA ===== */
/* Fungsi ini menampilkan sapaan otomatis sesuai jam saat ini */
function sapaanOtomatis() {
  const jamSekarang = new Date().getHours(); // angka 0-23

  if (jamSekarang < 11) {
    return 'Selamat pagi';
  } else if (jamSekarang < 15) {
    return 'Selamat siang';
  } else if (jamSekarang < 18) {
    return 'Selamat sore';
  } else {
    return 'Selamat malam';
  }
}

/* Cari elemen <p> pertama di dalam header, lalu tambahkan sapaan di depannya */
const teksHeader = document.querySelector('header p');
teksHeader.textContent = sapaanOtomatis() + '! ' + teksHeader.textContent;


/* ===== TAHAP 4: AMBIL DATA DARI INTERNET (API) ===== */

/* Open-Meteo: API cuaca gratis, tidak perlu API key.
   Koordinat di bawah ini adalah lokasi kota Bandung. */
const LATITUDE = -6.9175;
const LONGITUDE = 107.6191;
const URL_API = `https://api.open-meteo.com/v1/forecast?latitude=${LATITUDE}&longitude=${LONGITUDE}&current_weather=true`;

/* Elemen tempat hasil cuaca akan ditampilkan */
const elemenHasilCuaca = document.getElementById('hasilCuaca');

/* async function = fungsi yang boleh "menunggu" (await) proses yang lama,
   seperti mengambil data dari internet, tanpa membuat halaman freeze */
async function ambilDataCuaca() {
  try {
    /* fetch() mengirim permintaan ke alamat API */
    const response = await fetch(URL_API);

    /* .json() mengubah balasan mentah jadi objek JavaScript yang bisa dibaca */
    const data = await response.json();

    /* Lihat di console browser (klik kanan > Inspect > Console) untuk
       melihat seluruh isi data yang dikirim API */
    console.log(data);

    const suhu = data.current_weather.temperature;
    const anginKmj = data.current_weather.windspeed;

    /* Tampilkan hasilnya ke halaman */
    elemenHasilCuaca.textContent =
      `${suhu}°C, kecepatan angin ${anginKmj} km/jam`;

  } catch (error) {
    /* Kalau ada error (misal tidak ada internet), tampilkan pesan ini
       daripada halaman jadi rusak/diam saja */
    elemenHasilCuaca.textContent = 'Gagal memuat data cuaca.';
    console.error(error);
  }
}

/* Panggil fungsinya begitu halaman dibuka */
ambilDataCuaca();
