


document
        .getElementById("menu-toggle")
        .addEventListener("click", function () {
          const mobileMenu = document.getElementById("mobile-menu");
          mobileMenu.classList.toggle("hidden");
        });


      AOS.init({
        duration: 1100, // durasi animasi 1 detik
        once: true, // hanya animasi sekali
      });

      // Hero Slider
      const slides = document.querySelectorAll(".slide");
      const dots = document.querySelectorAll(".nav-dot");
      let currentSlide = 0;

      function showSlide(n) {
        slides.forEach((slide) => slide.classList.remove("active"));
        dots.forEach((dot) => dot.classList.remove("active"));

        currentSlide = (n + slides.length) % slides.length;
        slides[currentSlide].classList.add("active");
        dots[currentSlide].classList.add("active");
      }

      dots.forEach((dot, index) => {
        dot.addEventListener("click", () => showSlide(index));
      });

      // Auto slide change every 4 seconds
      setInterval(() => {
        showSlide(currentSlide + 1);
      }, 4000);

      // Back to Top Button
      const backToTopBtn = document.getElementById("backToTop");

      window.addEventListener("scroll", () => {
        if (window.pageYOffset > 300) {
          backToTopBtn.classList.remove("opacity-0", "invisible");
        } else {
          backToTopBtn.classList.add("opacity-0", "invisible");
        }
      });

      backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });

      // Smooth scrolling for navigation links
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();

          document.querySelector(this.getAttribute("href")).scrollIntoView({
            behavior: "smooth",
          });
        });
      });

    
      // Mobile menu toggle (placeholder - would need implementation)
      document
        .querySelector(".md\\:hidden")
        .addEventListener("click", function () {
          // Implement mobile menu toggle functionality here
          console.log("Mobile menu button clicked");
        }); 

        // ===============================
// ANIMASI FADE UP SAAT DISCROLL
// ===============================
const faders = document.querySelectorAll(".fade-up");

const appearOptions = {
  threshold: 0.3,
};

const appearOnScroll = new IntersectionObserver(function (entries, observer) {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("fade-show");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((el) => {
  appearOnScroll.observe(el);
});


// ===============================
// FILTER PRESTASI
// ===============================

const filterButtons = document.querySelectorAll("[data-filter]");
const prestasiItems = document.querySelectorAll(".prestasi-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");

    // aktifkan tombol yang diklik
    filterButtons.forEach((b) => b.classList.remove("active-filter"));
    btn.classList.add("active-filter");

    prestasiItems.forEach((item) => {
      if (filter === "all" || item.classList.contains(filter)) {
        item.style.display = "block";
        item.classList.add("fade-show");
      } else {
        item.style.display = "none";
      }
    });
  });
});


// ===============================
// OPTIONAL: HOVER SMOOTH SCALE
// ===============================

const cards = document.querySelectorAll(".prestasi-card");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-6px)";
    card.style.boxShadow = "0 10px 25px rgba(0,0,0,0.15)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "0 0 0 rgba(0,0,0,0)";
  });
});

// Data berita detail
const beritaDetail = {
  1: {
    title: "Peringatan Hari Guru Nasional dan PGRI ke-80",
    image: "hari guru.webp",
    text: `
      SMK Negeri 4 Pekanbaru menggelar rangkaian kegiatan dalam rangka memperingati Hari Guru Nasional dan PGRI (Persatuan Guru Republik Indonesia) yang ke- 80 Tahun dengan meriah dan penuh makna pada Selasa, 25 November 2025. 
      Kegiatan diawali dengan upacara bendera yang berlangsung khidmat di lapangan sekolah, 
      dan kepala sekolah yaitu Bapak Djunaidi, M.Pd., Memberikan amanat berupa pidato dari menteri pendidikan Indonesia yang bertemakan “Menghargai Jasa Guru, Membangun Generasi Unggul. Upacara diikuti oleh seluruh Guru, Staf, Siswa/i, serta Guru PLP (Pengenalan Lingkungan Persekolahan).
      `
  },
  2: {
    title: "Aksi Hijau SMK Negeri 4 Pekanbaru! Berkontribusi Pada Kelestarian Alam",
    image: "aksi hijau.webp",
    text: `
      Pada tanggal 21 November 2025, SMK Negeri 4 Pekanbaru berpartisipasi dalam kegiatan menanam pohon serentak yang diselenggarakan oleh Polri Daerah Riau Resor Kota Pekanbaru Sektor Binawidya di Danau Kayangan Rumbai. Kegiatan ini dihadiri oleh Walikota Pekanbaru Agung Nugroho, dan Bapak Heri Heryawan, yang mewakili Kapolda Riau.
      `
  },
  3: {
    title: " SMK Negeri 4 Pekanbaru Gelar Kegiatan Tes Psikologi di Laboratorium TJKT dan AKL",
    image: "10.webp",
    text: `
      SMK Negeri 4 Pekanbaru mengadakan kegiatan tes psikologi pada Jumat, 07 November 2025. Kegiatan ini dilaksanakan dilaboratorium TJKT (Teknik Jaringan Komputer dan Telekomunikasi) dan AKL (Akuntansi dan Keuangan Lembaga).

Kegiatan ini diikuti oleh anggota Pramuka SMK Negeri 4 Pekanbaru, yang dibagi dalam dua ruangan, masing-masing diisi oleh 25 siswa. Kegiatan ini juga dihadiri oleh guru pendamping yaitu Ibu Kencono Rukmi FM S.Pd.
      `
  },
   4: {
    title: "Yamaha Youth Community Got Talent 2025 di SMK Negeri 4 Pekanbaru",
    image: "11.webp",
    text: `
    Pada Jumat 7 November 2025, SMK Negeri 4 Pekanbaru mengadakan acara bersama Yamaha dalam rangka kegiatan Yamaha Youth Community Got Talent 2025 yang berlangsung di Pentas Seni SMKN 4 Pekanbaru dengan tema “Shine and Unstoppable: Bakat Terpendam? Saatnya Menyala!” Yamaha tidak hanya hadir di SMKN 4, tetapi juga sekolah yang terpilih di Kota Pekanbaru. Kegiatan ini bertujuan untuk menyalurkan serta mewadahi bakat-bakat terpendam para siswa/i.
      `
  },
   5: {
    title: "Pelaksanaan Ujian Tes Kemampuan Akademik (TKA) di SMK Negeri 4 Pekanbaru Tahun 2025",
    image: "12.webp",
    text: `
     Pada tanggal 24-30 oktober, SMK Negeri 4 Pekanbaru melaksanakan sebuah simulasi Tes Kemampuan Akademik (TKA) bagi siswa/i kelas XII. Kegiatan ini diadakan di ruang laboratorium setiap jurusan di SMKN 4 Pekanbaru.

Tanggal 3-6 November 2025, siswa/i melaksanakan ujian TKA secara resmi yang di awasi oleh pengawas pilihan. Ujian TKA ini dilaksanakan dalam tiga gelombang,sehingga para siswa mengikuti ujian secara bergantian.
      `
  },
   6: {
    title: "Meriahnya Sumpah Pemuda di SMKN 4 Pekanbaru!",
    image: "13.webp",
    text: `
      Pada 28 Oktober 2025, SMK Negeri 4 Pekanbaru mengadakan peringatan Hari Sumpah Pemuda yang ke 97, siswa/i turut serta mengenakan pakaian adat dari berbagai daerah untuk memeriahkan acara yang sedang berlangsung. Bapak Djunaidi M. Pd selaku kepala sekolah SMK Negeri 4 Pekanbaru, memberikan motivasi, mengingatkan siswa/i mengenai sejarah serta semangat Sumpah Pemuda, dan mengembangkan potensi diri, meningkatkan keterampilan, pengetahuan, serta memiliki karakter yang baik dan akhlak mulia.
      `
  }
};

// OPEN MODAL
document.querySelectorAll(".read-more").forEach(btn => {
  btn.addEventListener("click", function () {
    const id = this.getAttribute("data-id");
    const modal = document.getElementById("modalBerita");

    document.getElementById("modalTitle").innerText = beritaDetail[id].title;
    document.getElementById("modalImg").src = beritaDetail[id].image;
    document.getElementById("modalText").innerText = beritaDetail[id].text;

    modal.style.display = "flex";
  });
});

// CLOSE MODAL
document.querySelector(".close").addEventListener("click", () => {
  document.getElementById("modalBerita").style.display = "none";
});

// CLOSE WHEN CLICK OUTSIDE
window.addEventListener("click", (e) => {
  const modal = document.getElementById("modalBerita");
  if (e.target === modal) modal.style.display = "none";
});

// Efek ketika form dikirim
document.querySelector(".ppdb-form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Formulir berhasil dikirim. Terima kasih sudah mendaftar!");
});

// Contoh sederhana validasi form (bisa kamu kembangkan sendiri)
document.querySelector('.ppdb-form').addEventListener('submit', function (e) {
  // Bisa tambah validasi custom di sini kalau mau

  // Contoh: cek apakah jurusan dipilih
  const jurusan = this.jurusan.value;
  if (!jurusan) {
    alert('Silakan pilih jurusan terlebih dahulu!');
    e.preventDefault();
  }
});

document.getElementById("ppdbForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const form = e.target;
  let valid = true;

  // Clear previous errors
  const errors = form.querySelectorAll(".error-msg");
  errors.forEach((el) => (el.style.visibility = "hidden"));

  // Validate Nama
  const nama = form.nama;
  if (!nama.value.trim()) {
    showError(nama, "Nama lengkap wajib diisi");
    valid = false;
  }

  // Validate Email
  const email = form.email;
  if (!email.value.trim()) {
    showError(email, "Email wajib diisi");
    valid = false;
  } else if (!validateEmail(email.value)) {
    showError(email, "Format email tidak valid");
    valid = false;
  }

  // Validate Nomor HP
  const hp = form.hp;
  if (!hp.value.trim()) {
    showError(hp, "Nomor HP wajib diisi");
    valid = false;
  } else if (!/^\+?\d{9,15}$/.test(hp.value.trim())) {
    showError(hp, "Nomor HP tidak valid");
    valid = false;
  }

  // Validate Umur
  const umur = form.umur;
  const umurValue = Number(umur.value);
  if (!umur.value.trim()) {
    showError(umur, "Umur wajib diisi");
    valid = false;
  } else if (umurValue < 12 || umurValue > 25) {
    showError(umur, "Umur harus antara 12 sampai 25");
    valid = false;
  }

  // Validate Jurusan
  const jurusan = form.jurusan;
  if (!jurusan.value) {
    showError(jurusan, "Jurusan wajib dipilih");
    valid = false;
  }

  // Validate Dokumen upload
  const dokumen = form.dokumen;
  if (!dokumen.files.length) {
    showError(dokumen, "Harap unggah minimal satu dokumen");
    valid = false;
  } else {
    // Check file types
    for (let i = 0; i < dokumen.files.length; i++) {
      const file = dokumen.files[i];
      const allowedTypes = ["application/pdf", "image/jpeg", "image/png"];
      if (!allowedTypes.includes(file.type)) {
        showError(dokumen, "File harus PDF, JPG, atau PNG");
        valid = false;
        break;
      }
    }
  }

  if (!valid) return;

  // Jika valid, tampilkan alert sukses
  alert("Formulir berhasil dikirim! Terima kasih telah mendaftar.");

  form.reset();
});

function showError(input, message) {
  const errorMsg = input.parentElement.querySelector(".error-msg");
  if (errorMsg) {
    errorMsg.textContent = message;
    errorMsg.style.visibility = "visible";
  }
}

function validateEmail(email) {
  // Simple regex for email validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
