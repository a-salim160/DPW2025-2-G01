document.addEventListener("DOMContentLoaded", function () {

    // Mengambil referensi ke elemen form berdasarkan ID
    var form = document.getElementById("formPendaftaran");

        // Menambahkan event listener untuk event submit pada form.
        // Ketika user menekan tombol submit, fungsi validasi akan
        // dijalankan terlebih dahulu sebelum data dikirim.
    form.addEventListener("submit", function (event) {

        //* Menghentikan perilaku default form (mengirim data ke server)
        //* karena ini hanya simulasi validasi client-side
        event.preventDefault();

        //* Membersihkan pesan sukses sebelumnya jika ada
        hideSuccessMessage();

        //* Melakukan validasi semua field dalam form 
        var isFormValid = validateAllFields();

        //* Jika semua validasi lolos, tampilkan pesan sukses 
        if (isFormValid) {
            showSuccessMessage();
            //* Pada implementasi nyata, form.submit() akan dipanggil di sini 
        }
    });

        // Menambahkan event listener untuk tombol reset.
        // Ketika user menekan tombol reset, semua pesan error
        // dan pesan sukses akan dihapus.
    form.addEventListener("reset", function () {
        clearAllErrors();
        hideSuccessMessage();
    });

        // REAL-TIME VALIDATION
        // Menambahkan event listener 'input' pada setiap field
        // untuk menghapus pesan error secara otomatis ketika
        // user mulai mengetik ulang. Ini meningkatkan UX.
    var inputFields = form.querySelectorAll("input, select, textarea");
    for (var i = 0; i < inputFields.length; i++) {
        inputFields[i].addEventListener("input", function () {
            var errorElement = document.getElementById("error-" + this.name);
            if (errorElement) {
                errorElement.textContent = "";
            }
            this.classList.remove("input-error");
        });
    }
});
    
    // FUNGSI VALIDASI UTAMA
    
    // Memvalidasi semua field dalam form secara berurutan.
    // Mengembalikan true jika semua valid lolos, false jika ada
    // yang gagal.
function validateAllFields() {
    var isValid = true;

    
    // Jenis validasi: wajib diisi + format alfabet
    if (!validateNamaLengkap()) {
        isValid = false;
    }

    
    // Jenis validasi: wajib diisi + format alfanumerik
    if (!validateUsername()) {
        isValid = false;
    }

    
    // Jenis validasi: wajib memilih (dropdown tidak boleh kosong)
    if (!validatePlatform()) {
        isValid = false;
    }

    
    // Jenis validasi: wajib diisi + format numerik
    if (!validateFollowers()) {
        isValid = false;
    }

    
    // Jenis validasi: wajib memilih (radio button harus dipilih)
    if (!validateKategori()) {
        isValid = false;
    }

    
    // Jenis validasi: wajib diisi + format email
    if (!validateEmail()) {
        isValid = false;
    }

    
    //Jenis validasi: wajib diisi + panjang digit tertentu
    if (!validateNoWa()) {
        isValid = false;
    }

    //
    // Jenis validasi: wajib diisi + kesesuaian tanggal
    if (!validateTanggalGabung()) {
        isValid = false;
    }

    
    // Jenis validasi: wajib diisi + panjang karakter tertentu
    if (!validateBiografi()) {
        isValid = false;
    }

    // diwajibkan centang

    if (!validatePersetujuan()) {
        isValid = false;
    }

    return isValid;
}


function validateNamaLengkap() {
    var field = document.getElementById("namaLengkap");
    var errorElement = document.getElementById("error-namaLengkap");
    var nilai = field.value.trim();

    // Validasi 1: Memeriksa apakah field kosong
    if (nilai === "") {
        tampilkanError(field, errorElement, "Nama lengkap wajib diisi.");
        return false;
    }

    // Validasi 2: Memeriksa format alfabet (hanya huruf dan spasi) 
    // Regex: ^[a-zA-Z\s]+$ berarti hanya huruf besar, huruf kecil, dan spasi 
    var polaAlfabet = /^[a-zA-Z\s]+$/;
    if (!polaAlfabet.test(nilai)) {
        tampilkanError(field, errorElement, "Nama lengkap hanya boleh mengandung huruf dan spasi.");
        return false;
    }

    // Jika lolos semua validasi, hapus error
    hapusError(field, errorElement);
    return true;
}

    // ===== VALIDASI USERNAME =====
    // - Wajib diisi (tidak boleh kosong)
    // - Hanya boleh huruf, angka, underscore (_), dan titik (.)
function validateUsername() {
    var field = document.getElementById("username");
    var errorElement = document.getElementById("error-username");
    var nilai = field.value.trim();

    // Validasi 1: Memeriksa apakah field kosong
    if (nilai === "") {
        tampilkanError(field, errorElement, "Username media sosial wajib diisi.");
        return false;
    }

    // Validasi 2: Memeriksa format alfanumerik dengan karakter khusus
    // Regex: ^[a-zA-Z0-9_.]+$ berarti huruf, angka, underscore, titik
    var polaAlfanumerik = /^[a-zA-Z0-9_.]+$/;
    if (!polaAlfanumerik.test(nilai)) {
        tampilkanError(field, errorElement, "Username hanya boleh huruf, angka, underscore (_) dan titik (.).");
        return false;
    }

    // Jika lolos semua validasi, hapus error
    hapusError(field, errorElement);
    return true;
}

    // VALIDASI PLATFORM 
    // - Wajib memilih salah satu opsi dari dropdown
    // - Nilai default "" (kosong) tidak diperbolehkan
function validatePlatform() {
    var field = document.getElementById("platform");
    var errorElement = document.getElementById("error-platform");
    var nilai = field.value;

    // Validasi: Memeriksa apakah user memilih opsi selain default
    if (nilai === "" || nilai === null) {
        tampilkanError(field, errorElement, "Silakan pilih platform utama Anda.");
        return false;
    }

    // Jika lolos validasi, hapus error
    hapusError(field, errorElement);
    return true;
}

    //  VALIDASI JUMLAH FOLLOWERS 
    // - Wajib diisi (tidak boleh kosong)
    // - Hanya boleh berisi angka (0-9)
function validateFollowers() {
    var field = document.getElementById("followers");
    var errorElement = document.getElementById("error-followers");
    var nilai = field.value.trim();

    // Validasi 1: Memeriksa apakah field kosong
    if (nilai === "") {
        tampilkanError(field, errorElement, "Jumlah followers wajib diisi.");
        return false;
    }

    // Validasi 2: Memeriksa format numerik (hanya angka)
    // Regex: ^[0-9]+$ berarti hanya digit 0 sampai 9
    var polaNumerik = /^[0-9]+$/;
    if (!polaNumerik.test(nilai)) {
        tampilkanError(field, errorElement, "Jumlah followers hanya boleh berisi angka.");
        return false;
    }

    // Validasi tambahan: followers harus lebih dari 0
    if (parseInt(nilai) <= 0) {
        tampilkanError(field, errorElement, "Jumlah followers harus lebih dari 0.");
        return false;
    }

    // Jika lolos semua validasi, hapus error
    hapusError(field, errorElement);
    return true;
}

    //   VALIDASI KATEGORI KONTEN
    // - Wajib memilih salah satu radio button
    // - Minimal satu opsi harus terpilih
function validateKategori() {
    var errorElement = document.getElementById("error-kategori");

    // Mengambil semua radio button dengan name="kategori"
    var radioButtons = document.getElementsByName("kategori");
    var sudahDipilih = false;

    // Memeriksa apakah ada radio button yang terpilih
    for (var i = 0; i < radioButtons.length; i++) {
        if (radioButtons[i].checked) {
            sudahDipilih = true;
            break;
        }
    }

    // Validasi: Memeriksa apakah salah satu radio button dipilih
    if (!sudahDipilih) {
        errorElement.textContent = "Silakan pilih salah satu kategori konten.";
        return false;
    }

    // Jika lolos validasi, hapus error
    errorElement.textContent = "";
    return true;
}

    // VALIDASI EMAIL 
    // - Wajib diisi (tidak boleh kosong)
    // - Format harus sesuai standar email (user@domain.tld)
function validateEmail() {
    var field = document.getElementById("email");
    var errorElement = document.getElementById("error-email");
    var nilai = field.value.trim();

    // Validasi 1: Memeriksa apakah field kosong
    if (nilai === "") {
        tampilkanError(field, errorElement, "Alamat email wajib diisi.");
        return false;
    }

     // Validasi 2: Memeriksa format email 
     // Regex: memeriksa pola username@domain.extensi 
     // Format: karakter@karakter.karakter (minimal)
    var polaEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!polaEmail.test(nilai)) {
        tampilkanError(field, errorElement, "Format email tidak valid. Contoh: nama@email.com");
        return false;
    }

    // Jika lolos semua validasi, hapus error
    hapusError(field, errorElement);
    return true;
}


    // VALIDASI NOMOR WHATSAPP
    // - Wajib diisi (tidak boleh kosong)
    // - Hanya boleh angka
    // - Panjang harus 10-13 digit
function validateNoWa() {
    var field = document.getElementById("noWa");
    var errorElement = document.getElementById("error-noWa");
    var nilai = field.value.trim();

    // Validasi 1: Memeriksa apakah field kosong
    if (nilai === "") {
        tampilkanError(field, errorElement, "Nomor WhatsApp wajib diisi.");
        return false;
    }

    // Validasi 2: Memeriksa format numerik
    var polaNumerik = /^[0-9]+$/;
    if (!polaNumerik.test(nilai)) {
        tampilkanError(field, errorElement, "Nomor WhatsApp hanya boleh berisi angka tanpa spasi atau tanda baca.");
        return false;
    }

    // Validasi 3: Memeriksa panjang digit (10-13 digit)
    if (nilai.length < 10) {
        tampilkanError(field, errorElement, "Nomor WhatsApp minimal 10 digit.");
        return false;
    }
    if (nilai.length > 13) {
        tampilkanError(field, errorElement, "Nomor WhatsApp maksimal 13 digit.");
        return false;
    }

    // Validasi tambahan: harus diawali dengan 08
    if (nilai.substring(0, 2) !== "08") {
        tampilkanError(field, errorElement, "Nomor WhatsApp harus diawali dengan 08.");
        return false;
    }

    // Jika lolos semua validasi, hapus error
    hapusError(field, errorElement);
    return true;
}

      //  VALIDASI TANGGAL BERGABUNG
      // - Wajib diisi (tidak boleh kosong)
      // - Format harus DD/MM/YYYY
      // - Tanggal harus valid (misal: tidak ada 31 Februari)
      // - Tanggal harus di masa depan (setelah hari ini)
function validateTanggalGabung() {
    var field = document.getElementById("tglGabung");
    var errorElement = document.getElementById("error-tglGabung");
    var nilai = field.value.trim();

    // Validasi 1: Memeriksa apakah field kosong
    if (nilai === "") {
        tampilkanError(field, errorElement, "Tanggal mulai aktif wajib diisi.");
        return false;
    }

    // Validasi 2: Memeriksa format tanggal DD/MM/YYYY
    // Regex: ^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/[0-9]{4}$
    var polaTanggal = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;
    if (!polaTanggal.test(nilai)) {
        tampilkanError(field, errorElement, "Format tanggal tidak valid. Gunakan format DD/MM/YYYY.");
        return false;
    }

    // Memisahkan komponen tanggal
    var bagian = nilai.split("/");
    var tanggal = parseInt(bagian[0], 10);
    var bulan = parseInt(bagian[1], 10);
    var tahun = parseInt(bagian[2], 10);

    // Validasi 3: Memeriksa kevalidan tanggal (misal: 31/02/2026 tidak valid)
    var objekTanggal = new Date(tahun, bulan - 1, tanggal);
    if (
        objekTanggal.getDate() !== tanggal ||
        objekTanggal.getMonth() !== bulan - 1 ||
        objekTanggal.getFullYear() !== tahun
    ) {
        tampilkanError(field, errorElement, "Tanggal yang dimasukkan tidak valid (misal: 31/02 tidak ada).");
        return false;
    }

    // Validasi 4: Memeriksa apakah tanggal di masa depan
    var hariIni = new Date();
    // Mengatur waktu ke 00:00:00 untuk perbandingan yang akurat
    hariIni.setHours(0, 0, 0, 0);

    if (objekTanggal <= hariIni) {
        tampilkanError(field, errorElement, "Tanggal mulai aktif harus di masa depan (setelah hari ini).");
        return false;
    }

    // Validasi tambahan: tanggal tidak boleh lebih dari 2 tahun ke depan
    var duaTahunKeDepan = new Date();
    duaTahunKeDepan.setFullYear(duaTahunKeDepan.getFullYear() + 2);
    if (objekTanggal > duaTahunKeDepan) {
        tampilkanError(field, errorElement, "Tanggal tidak boleh lebih dari 2 tahun dari sekarang.");
        return false;
    }

    // Jika lolos semua validasi, hapus error
    hapusError(field, errorElement);
    return true;
}

    //  VALIDASI BIOGRAFI 
    // - Wajib diisi (tidak boleh kosong)
    // - Minimal 50 karakter
    // - Maksimal 500 karakter
function validateBiografi() {
    var field = document.getElementById("biografi");
    var errorElement = document.getElementById("error-biografi");
    var nilai = field.value.trim();

    // Validasi 1: Memeriksa apakah field kosong
    if (nilai === "") {
        tampilkanError(field, errorElement, "Biografi singkat wajib diisi.");
        return false;
    }

    // Validasi 2: Memeriksa panjang karakter minimum (50 karakter)
    if (nilai.length < 50) {
        tampilkanError(field, errorElement, "Biografi minimal 50 karakter. Saat ini: " + nilai.length + " karakter.");
        return false;
    }

    // Validasi 3: Memeriksa panjang karakter maksimum (500 karakter)
    if (nilai.length > 500) {
        tampilkanError(field, errorElement, "Biografi maksimal 500 karakter. Saat ini: " + nilai.length + " karakter.");
        return false;
    }

    // Jika lolos semua validasi, hapus error
    hapusError(field, errorElement);
    return true;
}


    //  VALIDASI PERSETUJUAN 
    // - Checkbox persetujuan wajib dicentang
    // - User harus menyetujui syarat dan ketentuan
function validatePersetujuan() {
    var field = document.getElementById("persetujuan");
    var errorElement = document.getElementById("error-persetujuan");

    // Validasi: Memeriksa apakah checkbox dicentang
    if (!field.checked) {
        errorElement.textContent = "Anda harus menyetujui syarat dan ketentuan untuk melanjutkan.";
        return false;
    }

    //
    Jika lolos validasi, hapus error
    errorElement.textContent = "";
    return true;
}

    // Fungsi untuk menampilkan pesan error pada field tertentu.
    // Parameter:
    // - field: elemen input yang error
    // - errorElement: elemen span untuk menampilkan pesan
    // - pesan: teks pesan error yang akan ditampilkan

function tampilkanError(field, errorElement, pesan) {
    errorElement.textContent = pesan;
    field.classList.add("input-error");
}


// Fungsi untuk menghapus pesan error pada field tertentu.
// Parameter:
// field: elemen input yang akan dihapus error-nya
//  errorElement: elemen span pesan error
function hapusError(field, errorElement) {
    errorElement.textContent = "";
    field.classList.remove("input-error");
}

    // Fungsi untuk menghapus semua pesan error di form.
    // Digunakan saat tombol reset ditekan.
function clearAllErrors() {
    // Mengambil semua elemen dengan class error-msg dan mengosongkannya */
    var errorMessages = document.getElementsByClassName("error-msg");
    for (var i = 0; i < errorMessages.length; i++) {
        errorMessages[i].textContent = "";
    }

    // Menghapus class input-error dari semua input
    var inputs = document.querySelectorAll(".input-error");
    for (var j = 0; j < inputs.length; j++) {
        inputs[j].classList.remove("input-error");
    }
}


    // Fungsi untuk menampilkan pesan sukses setelah validasi berhasil.
    // Menampilkan ringkasan data yang telah diisi.

function showSuccessMessage() {
    var successDiv = document.getElementById("successMessage");

    // Mengambil nilai dari semua field untuk ditampilkan ringkasan
    var nama = document.getElementById("namaLengkap").value.trim();
    var username = document.getElementById("username").value.trim();
    var platform = document.getElementById("platform");
    var platformText = platform.options[platform.selectedIndex].text;
    var followers = document.getElementById("followers").value.trim();

    // Mengambil nilai radio button yang terpilih
    var kategori = "";
    var radioButtons = document.getElementsByName("kategori");
    for (var i = 0; i < radioButtons.length; i++) {
        if (radioButtons[i].checked) {
            kategori = radioButtons[i].nextElementSibling.textContent;
            break;
        }
    }

    var email = document.getElementById("email").value.trim();
    var noWa = document.getElementById("noWa").value.trim();
    var tglGabung = document.getElementById("tglGabung").value.trim();

    // Membuat pesan sukses dengan ringkasan data
    var pesan = "<strong>Pendaftaran Berhasil!</strong><br><br>";
    pesan += "Terima kasih, <strong>" + nama + "</strong>! Data Anda telah berhasil divalidasi.<br><br>";
    pesan += "<strong>Ringkasan Data:</strong><br>";
    pesan += "Username: @" + username + "<br>";
    pesan += "Platform: " + platformText + "<br>";
    pesan += "Followers: " + followers + "<br>";
    pesan += "Kategori: " + kategori + "<br>";
    pesan += "Email: " + email + "<br>";
    pesan += "WhatsApp: " + noWa + "<br>";
    pesan += "Tanggal Mulai Aktif: " + tglGabung + "<br><br>";
    pesan += "Tim kami akan menghubungi Anda melalui email untuk langkah selanjutnya.";

    successDiv.innerHTML = pesan;
    successDiv.classList.add("show");
}

//     Fungsi untuk menyembunyikan pesan sukses.
//     Digunakan saat form akan divalidasi ulang.
function hideSuccessMessage() {
    var successDiv = document.getElementById("successMessage");
    successDiv.classList.remove("show");
    successDiv.innerHTML = "";
}
