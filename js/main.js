// GameZone - interaksi ringan (filter katalog, isi modal, submit form)
document.addEventListener("DOMContentLoaded", function () {

  // 1. Filter katalog berdasarkan kategori
  var tombolFilter = document.querySelectorAll(".btn-gz-filter");
  var itemKatalog = document.querySelectorAll(".item-katalog");

  tombolFilter.forEach(function (btn) {
    btn.addEventListener("click", function () {
      tombolFilter.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var kategori = btn.getAttribute("data-filter");
      itemKatalog.forEach(function (item) {
        var cocok = kategori === "semua" || item.getAttribute("data-kategori") === kategori;
        item.classList.toggle("d-none-gz", !cocok);
      });
    });
  });

  // 2. Isi modal detail dari atribut data-* pada tombol
  var modalDetail = document.getElementById("modalDetail");
  modalDetail.addEventListener("show.bs.modal", function (event) {
    var d = event.relatedTarget.dataset;
    document.getElementById("modalDetailLabel").textContent = d.judul;
    var gambar = document.getElementById("mdGambar");
    gambar.src = d.gambar;
    gambar.alt = "Gambar " + d.judul;
    document.getElementById("mdDeskripsi").textContent = d.deskripsi;
    document.getElementById("mdGame").textContent = d.game;
    document.getElementById("mdFormat").textContent = d.format;
    document.getElementById("mdHadiah").textContent = d.hadiah;
    document.getElementById("mdBiaya").textContent = d.biaya;
    document.getElementById("mdJadwal").textContent = d.jadwal;
  });

  // 3. Form: validasi HTML5 + tampilkan alert sukses
  var form = document.getElementById("formDaftar");
  var alertSukses = document.getElementById("alertSukses");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.checkValidity()) {
      alertSukses.classList.remove("d-none");
      alertSukses.scrollIntoView({ behavior: "smooth", block: "center" });
      form.reset();
    } else {
      form.reportValidity();
    }
  });
});
