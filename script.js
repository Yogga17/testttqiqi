
// Data Portfolio Dummy (Ganti dengan data asli dari server atau JSON)
const portfolioData = [
    {
        title: "Desain Poster Acara Perusahaan",
        description: "Poster promosi untuk acara perusahaan dengan tema modern dan elemen grafis kreatif. Dibuat menggunakan Adobe Illustrator.",
        image: "DOKUM 3.jpg",
        link: "https://www.instagram.com/p/DPcGeKbgSSB/?igsh=dmIzYjB4eTF5ZTVm"  // Ganti dengan link proyek, atau "#" jika tidak ada
    },
    {
        title: "Fotografi Dokumentasi Event",
        description: "Dokumentasi fotografi untuk event komunitas, termasuk editing cahaya dan warna menggunakan Photoshop.",
        image: "assets/images/foto-event.jpg",
        link: "#"
    },
    {
        title: "Setup Multimedia Seminar Online",
        description: "Konfigurasi audio-visual untuk seminar online dengan lebih dari 100 peserta, menggunakan proyektor dan software streaming.",
        image: "assets/images/setup-seminar.jpg",
        link: "https://github.com/yourusername/proyek-seminar"  // Contoh link ke GitHub
    },
    // Tambahkan item baru di sini, misalnya:
    {
        title: "Banner Promosi Sosial Media",
        description: "Desain banner untuk kampanye sosial media, fokus pada branding dan engagement.",
        image: "assets/images/banner-sosmed.jpg",
        link: "#"
    },
];

// Fungsi untuk Mengisi Portfolio Grid
function loadPortfolio() {
    const grid = document.getElementById('portfolio-grid');
    portfolioData.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'portfolio-card';
        card.innerHTML = `
            <a href="${item.image}" data-lightbox="portfolio" data-title="${item.title}">
                <img src="${item.image}" alt="${item.title}" loading="lazy">
            </a>
            <div class="card-content">
                <h3 class="card-title">${item.title}</h3>
                <p class="card-desc">${item.description}</p>
                <a href="${item.link}" class="card-link">Lihat Detail</a>
            </div>
        `;
        grid.appendChild(card);

        // Animasi Fade-in
        setTimeout(() => card.classList.add('visible'), index * 100);
    });
}

// Fungsi untuk Modal Gambar (Custom, jika Lightbox gagal)
function openModal(imageSrc, caption) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const modalCaption = document.getElementById('modalCaption');
    modal.style.display = 'flex';
    modalImg.src = imageSrc;
    modalCaption.textContent = caption;
}

function closeModal() {
    document.getElementById('imageModal').style.display = 'none';
}

// Event Listener untuk Modal
document.addEventListener('DOMContentLoaded', () => {
    loadPortfolio();

    // Tutup Modal
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === document.getElementById('imageModal')) closeModal();
    });

    // Hamburger Menu
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Scroll Animation untuk Navbar
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // WHATSAPP FORM
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('userName').value.trim();
            const email = document.getElementById('userEmail').value.trim();
            const message = document.getElementById('userMessage').value.trim();

            if (!name || !message) {
                formFeedback.textContent = 'Mohon isi nama dan pesan.';
                formFeedback.className = 'form-feedback error';
                formFeedback.style.display = 'block';
                return;
            }

            let waMessage = `Halo! Nama saya ${name}.`;
            if (email) waMessage += ` Email: ${email}.`;
            waMessage += ` Pesan: ${message}`;

            const encodedMessage = encodeURIComponent(waMessage);
            const whatsappNumber = '628873434754';
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

            formFeedback.textContent = 'Pesan siap dikirim! WhatsApp akan terbuka...';
            formFeedback.className = 'form-feedback success';
            formFeedback.style.display = 'block';

            contactForm.reset();

            window.open(whatsappUrl, '_blank');

            setTimeout(() => {
                formFeedback.style.display = 'none';
            }, 3000);
        });
    }
});
