var inputGram = document.getElementById("emas-gram")
var tombol = document.getElementById("hitung")
var hasil = document.getElementById("hasil")
var historyList = document.getElementById("history")

var hargaEmasRupiah = 1100000
var list = []

function muatHistory() {
    var zakatHistory = localStorage.getItem("zakatHistory")
    if (zakatHistory !== null) {
        list = JSON.parse(zakatHistory)
    }
    tampilkan()
}

function tampilkan() {
    historyList.innerHTML = "";

    for (var i = 0; i < list.length; i++) {
        var li = document.createElement("li");
        li.className = "item-tugas";
        li.innerHTML =
            "<span>" + list[i] + '</span><button onclick="hapus(' + i + ')">Hapus</button>'
        historyList.appendChild(li)
    }


}

function hapus(index) {
    list.splice(index, 1);
    localStorage.setItem("zakatHistory", JSON.stringify(list))
    tampilkan()
}


function simpanHistory(teks) {
    var list = JSON.parse(localStorage.getItem("zakatHistory")) || []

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
        hasil.textContent = `Wajib zakat ${zakat} gram`;

        simpanHistory(`Emas ${emas}g → Zakat ${zakat}g`);
    }

    // Kosongkan input setelah proses
    inputGram.value = "";
});

// 6. Jalankan fungsi menampilkan riwayat saat halaman dibuka
muatHistory();