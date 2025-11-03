var inputGram = document.getElementById("emas-gram")
var tombol = document.getElementById("hitung")
var hasil = document.getElementById("hasil")
var historyList = document.getElementById("history")

var hargaEmasRupiah = 1100000
var list = []

function muatHistory() {
    var zakatHistory = localStorage.getItem("list")
    if (zakatHistory !== null) {
        list = JSON.parse(zakatHistory)
    }
    tampilkan()
}

function tampilkan() {
    historyList.innerHTML = "";

    for (var i = 0; i < tugas.length; i++) {
        var li = document.createElement("li");
        li.className = "item-tugas";
        li.innerHTML =
            "<span>" + tugas[i] + '</span><button onclick="hapus(' + i + ')">Hapus</button>'
        historyList.appendChild(li)
    }


}

function tambah() {
    var teks = input.value.trim()

    list.push(teks);//masukkan ke array
    localStorage.setItem("tugas", JSON.stringify(list)); //simpan ke lokal storage

    input.value = ""; //kosongkan input
    tampilkan(); //tsmpilksn ulsng
}

function simpanHistory(text) {
    const zakat = document.getElementsByClassName("zakatHistory")
    var list = DataTransfer.JSON.parse(data) //ngubah string ke array

    list.unshift(teks); //nambah data
    if (list.length > 10)
        list = list.slice(0, 10)
    // Simpan ulang ke localStorage
    localStorage.setItem("zakatHistory", JSON.stringify(list));

    // Tampilkan ulang riwayat di halaman
    muatHistory();
}

tombol.addEventListener('click', function () {
    var emas = parseFloat(inputGram.value);
    var nisab = 85; // nisab zakat emas = 85 gram

    // Validasi input
    if (isNaN(emas) || emas <= 0) {
        hasil.textContent = "Masukkan jumlah emas yang valid!";
        return;
    }

    if (emas < nisab) {
        hasil.textContent = "Belum wajib zakat (emas kurang dari 85 gram)";
        simpanHistory(`Emas ${emas} gram - Belum wajib zakat`);
    } else {
        var zakat = emas * 0.025; // 2.5% zakat
        var rupiah = zakat * hargaEmasRupiah;
        hasil.textContent = `Wajib zakat ${zakat.toFixed(2)} gram`;

        simpanHistory(`Emas ${emas}g → Zakat ${zakat.toFixed(2)}g (Rp ${rupiah})`);
    }

    // Kosongkan input setelah proses
    inputGram.value = "";
});

// 6. Jalankan fungsi menampilkan riwayat saat halaman dibuka
muatHistory();