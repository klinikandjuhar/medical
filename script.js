
// =============================
// FITUR 1: HAMBURGER MENU
// =============================

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");

hamburger.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    hamburger.textContent = isOpen ? "✕" : "☰";
    hamburger.setAttribute("aria-expanded", isOpen);
    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
});

// Tutup menu setelah link diklik

document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        hamburger.textContent = "☰";
        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Buka menu navigasi");
    });
});


// =============================
// FITUR 2: FORM PENDAFTARAN
// =============================

const registrationForm =
    document.getElementById("registrationForm");

const formMessage =
    document.getElementById("formMessage");

const tanggalInput =
    document.getElementById("tanggal");

// Mencegah pemilihan tanggal yang sudah lewat

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

tanggalInput.min = localDate;


// Proses submit formulir

registrationForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const layanan = document.getElementById("layananPasien").value;
    const tanggal = tanggalInput.value;

    if (!nama || !telepon || !layanan || !tanggal) {
        formMessage.textContent =
            "Mohon lengkapi semua data terlebih dahulu.";

        formMessage.className = "form-message error";
        return;
    }

    if (new Date(tanggal + "T00:00:00") < new Date(localDate + "T00:00:00")) {
        formMessage.textContent =
            "Tanggal pemeriksaan tidak boleh di masa lalu.";

        formMessage.className = "form-message error";
        return;
    }

    formMessage.textContent =
        "Pendaftaran berhasil disiapkan! Terima kasih, " +
        nama + ". Silakan hubungi klinik untuk konfirmasi jadwal.";

    formMessage.className = "form-message success";

    registrationForm.reset();
    tanggalInput.min = localDate;

});
