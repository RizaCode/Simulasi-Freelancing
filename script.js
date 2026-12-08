
// 1. MOBILE NAVIGATION
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuButton.setAttribute('aria-expanded', isOpen);
        menuButton.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
        menuButton.textContent = isOpen ? '×' : '☰';
    });

    // Menutup navigasi saat link diklik
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.setAttribute('aria-label', 'Buka navigasi');
            menuButton.textContent = '☰';
        });
    });

    // Menutup navigasi dengan tombol Escape
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            navLinks.classList.remove('open');
            menuButton.setAttribute('aria-expanded', 'false');
            menuButton.setAttribute('aria-label', 'Buka navigasi');
            menuButton.textContent = '☰';
        }
    });
}

// 2. DYNAMIC COPYRIGHT YEAR
const yearElement = document.getElementById('year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// 3. CONTACT FORM
const contactForm = document.getElementById('contact-form');
const formStatus = document.querySelector('.form-status');

if (contactForm && formStatus) {
    contactForm.addEventListener('submit', event => {
        event.preventDefault();
        formStatus.textContent = 'Terima kasih! Form berhasil divalidasi. Pengiriman pesan belum aktif.';
        contactForm.reset();
    });
}
