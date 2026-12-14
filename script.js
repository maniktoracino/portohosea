// Toggle Menu Mobile
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
    });
  });
}

// Filter Portofolio
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Data Detail Proyek, Sertifikat & Dokumentasi (2 Slide)
const projectDetails = {
  sibi: {
    title: 'Aplikasi Pengenalan Gestur Bahasa Isyarat Indonesia (SIBI)',
    desc: 'Proyek Tugas Akhir (Skripsi) S1 Informatika. Aplikasi dibangun untuk platform Android menggunakan TensorFlow Lite guna mendeteksi gestur tangan dari dataset SIBI secara real-time, lalu mengonversinya menjadi teks dan keluaran suara melalui fitur Text-to-Speech (TTS). Mencakup tahap prapemrosesan citra, pelatihan model, hingga pengujian akurasi.'
  },
  tokobuah: {
    title: 'Sistem Katalog & Pemesanan Toko Buah',
    desc: 'Proyek pengembangan aplikasi pemesanan produk toko buah yang mencakup tampilan katalog buah, pengelolaan data stok dan harga, keranjang belanja, serta alur pencatatan transaksi pemesanan. Source code tersimpan di GitHub (github.com/maniktoracino).'
  },
  konten: {
    title: 'Portofolio Konten Video & Promosi Digital (@jejuvolt)',
    desc: 'Bertanggung jawab penuh atas perencanaan ide konten harian, pengambilan video, penyuntingan menggunakan CapCut, desain grafis promosi di Canva, serta penulisan caption yang menarik minat audiens untuk akun TikTok bisnis @jejuvolt di JJ Makmur.'
  },
  bnsp: {
    title: 'Sertifikasi Kompetensi Junior Web Developer (VSGA)',
    images: [
      {
        src: 'sertifikat-bnsp-1.png',
        altSrc: 'sertifikat-bnsp.png',
        fallbackLabel: 'Simpan halaman depan sebagai sertifikat-bnsp-1.png'
      },
      {
        src: 'sertifikat-bnsp-2.png',
        fallbackLabel: 'Simpan halaman belakang sebagai sertifikat-bnsp-2.png'
      }
    ],
    desc: 'Diterbitkan oleh Badan Nasional Sertifikasi Profesi (BNSP) & LSP BPPTIK di Bekasi pada 27 Agustus 2024 (No. Sertifikat 62010 2513 4 0008234 2024 | No. Reg. J.1389.01648.2024). Kompetensi bidang Pemrograman dan Pengembangan Perangkat Lunak — Pengembang Web Pratama (Junior Web Developer), berlaku selama 3 tahun.'
  },
  organisasi: {
    title: 'Organisasi Kemahasiswaan — S1 Informatika UBL',
    images: [
      {
        src: 'dokumentasi-organisasi-1.jpg',
        altSrc: 'dokumentasi-organisasi.jpg',
        fallbackLabel: 'Simpan foto 1 sebagai dokumentasi-organisasi-1.jpg'
      },
      {
        src: 'dokumentasi-organisasi-2.jpg',
        fallbackLabel: 'Simpan foto 2 sebagai dokumentasi-organisasi-2.jpg'
      }
    ],
    desc: 'Aktif berpartisipasi selama masa studi (2022–2026) dalam perencanaan kegiatan, koordinasi tim, serta pelaksanaan berbagai program kerja kemahasiswaan di Universitas Bandar Lampung.'
  }
};

const projectModal = document.getElementById('projectModal');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalSliderWrap = document.getElementById('modalSliderWrap');
const modalSliderTrack = document.getElementById('modalSliderTrack');
const sliderPrev = document.getElementById('sliderPrev');
const sliderNext = document.getElementById('sliderNext');
const sliderDots = document.getElementById('sliderDots');

let currentSlides = [];
let activeSlideIndex = 0;

function updateSliderUI(index) {
  if (!currentSlides.length) return;
  activeSlideIndex = Math.max(0, Math.min(index, currentSlides.length - 1));

  sliderDots.querySelectorAll('.slider-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === activeSlideIndex);
  });

  if (currentSlides.length <= 1) {
    sliderPrev.classList.add('hidden');
    sliderNext.classList.add('hidden');
  } else {
    sliderPrev.classList.toggle('hidden', activeSlideIndex === 0);
    sliderNext.classList.toggle('hidden', activeSlideIndex === currentSlides.length - 1);
  }
}

function goToSlide(index) {
  const targetIndex = Math.max(0, Math.min(index, currentSlides.length - 1));
  modalSliderTrack.scrollTo({
    left: targetIndex * modalSliderTrack.clientWidth,
    behavior: 'smooth'
  });
  updateSliderUI(targetIndex);
}

function openModal(key) {
  const item = projectDetails[key];
  if (!item) return;

  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalBody').textContent = item.desc;

  modalSliderTrack.innerHTML = '';
  sliderDots.innerHTML = '';

  if (item.images && item.images.length > 0) {
    currentSlides = item.images;

    item.images.forEach((slide, idx) => {
      const slideDiv = document.createElement('div');
      slideDiv.className = 'modal-slide';

      const img = document.createElement('img');
      img.alt = `${item.title} (${idx + 1})`;
      img.src = slide.src;
      img.onerror = function () {
        if (slide.altSrc && this.dataset.triedAlt !== '1') {
          this.dataset.triedAlt = '1';
          this.src = slide.altSrc;
          return;
        }
        this.onerror = null;
        const label = encodeURIComponent(slide.fallbackLabel || 'Simpan file gambar di folder proyek');
        this.src = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340"><rect width="600" height="340" fill="%23E5F2FF"/><rect x="24" y="24" width="552" height="292" rx="14" fill="none" stroke="%230068C9" stroke-width="2" stroke-dasharray="8 6"/><text x="300" y="175" font-family="sans-serif" font-size="15" font-weight="600" fill="%230068C9" text-anchor="middle">${label}</text></svg>`;
      };

      slideDiv.appendChild(img);
      modalSliderTrack.appendChild(slideDiv);

      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot' + (idx === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Slide ${idx + 1}`);
      dot.addEventListener('click', () => goToSlide(idx));
      sliderDots.appendChild(dot);
    });

    modalSliderWrap.classList.add('show');
    modalSliderTrack.scrollLeft = 0;
    updateSliderUI(0);
  } else {
    currentSlides = [];
    modalSliderWrap.classList.remove('show');
  }

  projectModal.classList.add('open');
}

// Deteksi posisi slide saat digeser (swipe)
modalSliderTrack.addEventListener('scroll', () => {
  if (!currentSlides.length || !modalSliderTrack.clientWidth) return;
  const newIndex = Math.round(modalSliderTrack.scrollLeft / modalSliderTrack.clientWidth);
  if (newIndex !== activeSlideIndex) {
    updateSliderUI(newIndex);
  }
});

// Fitur geser (drag) pakai mouse di laptop/PC
let isDown = false;
let startX = 0;
let scrollStart = 0;

modalSliderTrack.addEventListener('mousedown', (e) => {
  isDown = true;
  modalSliderTrack.classList.add('dragging');
  startX = e.pageX - modalSliderTrack.offsetLeft;
  scrollStart = modalSliderTrack.scrollLeft;
});

window.addEventListener('mouseup', () => {
  if (!isDown) return;
  isDown = false;
  modalSliderTrack.classList.remove('dragging');
  const snappedIndex = Math.round(modalSliderTrack.scrollLeft / modalSliderTrack.clientWidth);
  goToSlide(snappedIndex);
});

modalSliderTrack.addEventListener('mousemove', (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - modalSliderTrack.offsetLeft;
  const walk = (x - startX) * 1.3;
  modalSliderTrack.scrollLeft = scrollStart - walk;
});

sliderPrev.addEventListener('click', () => goToSlide(activeSlideIndex - 1));
sliderNext.addEventListener('click', () => goToSlide(activeSlideIndex + 1));

function closeModal(e) {
  if (e.target.id === 'projectModal') {
    projectModal.classList.remove('open');
  }
}

if (modalCloseBtn) {
  modalCloseBtn.addEventListener('click', () => {
    projectModal.classList.remove('open');
  });
}