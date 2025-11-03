2.Tentukan harga emas per gram
// TODO: Isi dengan nilai harga emas/gram rumahan (misal: 1100000)
var hargaEmasRupiah = ...;

3.Fungsi menampilkan history dari localStorage
function muatHistory() {
 // TODO:
 // Ambil data dari localStorage key 'zakatHistory'
 // Parsing ke array, tampilkan list ke historyList.innerHTML
}

4.Fungsi menyimpan history ke localStorage
function simpanHistory(text) {
 // TODO:
 // Ambil daftar lama dari localStorage,
 // tambah item baru, batasi max 10 data terakhir,
 // simpan ulang, lalu tampilkan ulang riwayat!
}

5.Eventlogic tombol Hitung
tombol.addEventListener('click', function() {
 // TODO: ambil nilai input emas, parsing ke number, nisab = 85
 var emas = ...;
 var nisab = ...;
 // TODO: Jika input tidak valid, tampilkan pesan error dan return
 if (...) {
 // hasil.textContent = ...
 return;
 }
 // TODO: Jika emas < nisab, tampilkan "Belum wajib zakat" dan simpan ke
riwayat
 if (...) {
 // hasil.textContent = ...
 // simpanHistory(...)
 } else {
 // TODO: Hitung zakat = emas * 0.025, rupiah = zakat * hargaEmasRupiah
 // hasil.textContent = ...
 // simpanHistory(...)
 }
 // TODO: Kosongkan inputGram setelah proses
});

6.Jalankan fungsi menampilkan riwayat saat halaman
dibuka
// TODO: Panggil muatHistory() agar riwayat langsung tampil