// --- 1. INISIALISASI DOM ELEMENTS (Sekali Saja) ---
const navbar = document.getElementById('navbar');
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
const closeMobile = document.getElementById('closeMobile');

// Modal Elements
const modal = document.getElementById('demoModal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');

// Live Preview Elements
const liveImg = document.getElementById('liveImg');
const liveTitle = document.getElementById('liveTitle');
const liveLink = document.getElementById('liveLink');

// --- 2. ANIMASI CONTENT REVEAL ---
const contentBoxes = document.querySelectorAll('.content-box');

// Pastikan elemen muncul saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    reveal(); 
    setTimeout(reveal, 100);
});

const reveal = () => {
    contentBoxes.forEach(box => {
        const boxTop = box.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        // Trigger lebih mudah agar teks cepat muncul
        const triggerPoint = windowHeight * 0.9; 

        if (boxTop < triggerPoint) {
            box.classList.add('visible');
        }
    });
};

window.addEventListener('load', reveal);
window.addEventListener('scroll', reveal);

// --- 3. LOGIKA NAVBAR (SCROLL & HAMBURGER) ---
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- 4. MOBILE MENU ---
hamburgerBtn.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

closeMobile.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
});

// Fungsi helper untuk menutup menu dari link
function closeMenu() {
    mobileMenu.classList.remove('active');
}

// --- 5. FUNGSI UPDATE LIVE PREVIEW (FITUR BARU) ---
function updateLivePreview(title, imgSrc, link) {
    if(!liveImg || !liveTitle || !liveLink) return; // Cek elemen ada

    liveImg.src = imgSrc;
    liveTitle.textContent = title;
    liveLink.href = link;

    // Efek animasi sederhana saat ganti gambar
    liveImg.style.opacity = 0;
    setTimeout(() => {
        liveImg.style.opacity = 1;
    }, 300);
}

// --- 6. FUNGSI MODAL & SCROLL KE STATISTIK ---
function openModal(title, desc, imgSrc, link) {
    // 1. Isi Data Modal
    if(modalTitle && modalDesc && modal) {
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modal.classList.add('active');
    }

    // 2. Update Live Preview di Halaman Statistik
    updateLivePreview(title, imgSrc, link);

    // 3. Scroll Otomatis ke Halaman Statistik
    const statsSection = document.getElementById('porto-detail');
    if (statsSection) {
        statsSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function closeModal() {
    if (modal) {
        modal.classList.remove('active');
    }
}

// Tutup modal jika klik luar kotak
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// --- 7. FUNGSI TOAST (BELI SEKARANG) ---
function buyNow(productName) {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = `Anda telah memilih ${productName}`;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// --- 8. ACTIVE LINK HIGHLIGHT (Intersection Observer) ---
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links-wrapper a');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => link.classList.remove('active'));
            const id = entry.target.getAttribute('id');
            // Cari link yang sesuai id
            const activeLink = document.querySelector(`.nav-links-wrapper a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add('active');
        }
    });
}, { threshold: 0.5 });

sections.forEach(section => observer.observe(section));
// --- 9. REALTIME VIEW SIMULATION ---
const viewCounterEl = document.getElementById('realtimeViews');
let currentViews = 24500; // Angka dasar Anda

// Fungsi Format Angka (Contoh: 24500 menjadi 24.5K)
function formatNumber(num) {
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num;
}

// Fungsi Update Tampilan
function updateViews(newValue) {
    currentViews = newValue;
    viewCounterEl.innerText = formatNumber(currentViews);
    
    // Efek Animasi "Blink" agar terlihat berubah
    viewCounterEl.style.color = "var(--accent-gold)"; // Jadi Emas sesaat
    viewCounterEl.style.transform = "scale(1.2)";
    
    setTimeout(() => {
        viewCounterEl.style.color = "var(--text-main)"; // Kembali Hitam
        viewCounterEl.style.transform = "scale(1)";
    }, 300);
}

// 1. Simulasi Orang Lain Membuka Link (Random Timer)
function startRealtimeSimulation() {
    // Loop setiap 3-6 detik, tambah 1-2 view
    const randomTime = Math.floor(Math.random() * 3000) + 3000;
    const randomAdd = Math.floor(Math.random() * 2) + 1;

    setTimeout(() => {
        updateViews(currentViews + randomAdd);
        startRealtimeSimulation(); // Panggil lagi (Looping)
    }, randomTime);
}

// Jalankan simulasi saat halaman load
startRealtimeSimulation();

// 2. Update Saat User Klik Tombol "Buka Link Portfolio"
// Cari tombol link di live preview
const liveLinkBtn = document.getElementById('liveLink');

if(liveLinkBtn) {
    liveLinkBtn.addEventListener('click', () => {
        updateViews(currentViews + 1);
    });
}
// --- 10. TYPING ANIMATION (EFEK MENGETIK) ---

// Fungsi Mengetik
function typeWriter(elementId, text, speed, callback) {
    let i = 0;
    const element = document.getElementById(elementId);
    
    // Bersihkan elemen
    element.innerHTML = "";
    
    // Buat elemen kursor
    const cursor = document.createElement("span");
    cursor.className = "typing-cursor";
    element.appendChild(cursor);

    function type() {
        if (i < text.length) {
            // Masukkan karakter sebelum kursor
            element.insertBefore(document.createTextNode(text.charAt(i)), cursor);
            i++;
            setTimeout(type, speed);
        } else {
            // Jika sudah selesai mengetik
            // Hapus kursor setelah 2 detik agar bersih (opsional)
            setTimeout(() => {
                cursor.style.display = 'none';
            }, 2000);
            
            // Jalankan fungsi berikutnya (jika ada)
            if (callback) callback();
        }
    }
    type();
}

// Jalankan Animasi Saat Halaman Dimuat
window.addEventListener('load', () => {
    // 1. Ketik Nama Alex Pratama (Kecepatan 100ms)
    typeWriter("typing-name", "Syahrul M.R", 100, () => {
        
        // 2. Setelah nama selesai, ketik profesi (Jeda 500ms lalu ketik)
        setTimeout(() => {
            typeWriter("typing-prof", "Web Developer & Desain Graphic & Live Broadcast ", 80, null);
        }, 100);
    });
});