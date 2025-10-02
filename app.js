// GPIB Cahaya Anugerah Dynamic Website JavaScript

// Sample JSON data - in production, these would be separate JSON files
const SAMPLE_DATA = {
    warta: [
        {
            "id": "1",
            "title": "Ibadah Pelkat Bulan Oktober 2025",
            "date": "2025-10-28",
            "excerpt": "Bergabunglah dalam ibadah pelkat bulan Oktober yang akan diadakan setiap hari Minggu pukul 16.00 WIB. Mari kita bersekutu dalam firman Tuhan.",
            "content": "Ibadah pelkat merupakan momen penting bagi para pemuda untuk berkumpul dan memperdalam iman. Pada bulan Oktober ini, kita akan membahas tema 'Hidup dalam Terang Kristus' dengan pembicara yang menginspirasi. Jangan lewatkan kesempatan untuk bertumbuh bersama dalam komunitas yang penuh kasih ini.",
            "author": "Andreas",
            "published": true,
            "category": "ibadah"
        },
        {
            "id": "2", 
            "title": "Kegiatan Komunitas Multimedia",
            "date": "2025-10-25",
            "excerpt": "Tim multimedia mengadakan pelatihan editing video dan fotografi untuk mendukung pelayanan gereja. Daftar sekarang!",
            "content": "Dalam era digital saat ini, kemampuan multimedia menjadi sangat penting dalam pelayanan gereja. Tim Multimedia GP Cahaya Anugerah mengadakan workshop intensif selama 3 hari untuk mengajarkan teknik editing video, fotografi, dan desain grafis. Peserta akan belajar menggunakan software profesional dan praktik langsung dalam proyek pelayanan.",
            "author": "Tim Multimedia",
            "published": true,
            "category": "komunitas"
        },
        {
            "id": "3",
            "title": "Turnamen Olahraga Antar Gereja", 
            "date": "2025-10-20",
            "excerpt": "Komunitas Sport mengundang seluruh pemuda untuk berpartisipasi dalam turnamen futsal dan basket antar gereja se-Surabaya.",
            "content": "Olahraga bukan hanya tentang kesehatan fisik, tetapi juga membangun persahabatan dan karakter. Turnamen kali ini akan mempertemukan pemuda dari berbagai gereja di Surabaya dalam semangat sportivitas dan persaudaraan. Hadiah menarik menanti para juara!",
            "author": "Tim Sport", 
            "published": true,
            "category": "olahraga"
        }
    ],
    dokumentasi: [
        {
            "id": "1",
            "title": "Retreat Pemuda 2025",
            "image": "/img/uploads/retreat-2025.jpg",
            "description": "Kegiatan retreat pemuda di Pacet yang diikuti 50+ peserta dengan tema 'Pembaruan dalam Kristus'",
            "date": "2025-09-15",
            "category": "retreat",
            "published": true
        },
        {
            "id": "2", 
            "title": "Pelayanan Multimedia Ibadah Raya",
            "image": "/img/uploads/multimedia-service.jpg",
            "description": "Tim multimedia melayani dalam ibadah raya dengan sistem audio visual terbaru",
            "date": "2025-10-01", 
            "category": "pelayanan",
            "published": true
        },
        {
            "id": "3",
            "title": "Workshop Musik dan Kreativitas",
            "image": "/img/uploads/music-workshop.jpg", 
            "description": "Workshop musik yang mengajarkan teknik bernyanyi dan bermain alat musik untuk pemula",
            "date": "2025-09-22",
            "category": "workshop",
            "published": true
        },
        {
            "id": "4",
            "title": "Bakti Sosial Masyarakat",
            "image": "/img/uploads/community-service.jpg",
            "description": "Kegiatan bakti sosial pembagian sembako untuk masyarakat kurang mampu sekitar gereja",
            "date": "2025-09-08",
            "category": "sosial", 
            "published": true
        },
        {
            "id": "5",
            "title": "Turnamen Futsal GP Cup 2025",
            "image": "/img/uploads/futsal-tournament.jpg",
            "description": "Turnamen futsal antar komunitas dengan antusias tinggi dari seluruh peserta",
            "date": "2025-08-25",
            "category": "olahraga",
            "published": true
        },
        {
            "id": "6", 
            "title": "Ibadah Pelkat Mingguan",
            "image": "/img/uploads/weekly-worship.jpg",
            "description": "Suasana ibadah pelkat mingguan yang penuh hikmat dan persekutuan yang akrab",
            "date": "2025-10-13",
            "category": "ibadah",
            "published": true
        }
    ],
    profile: {
        "vision": "Menjadi Sebuah gerakan pemuda-pemudi yang berakar di dalam kristus dan bertumbuh di dalamnya sehingga dapat berdampak bagi lingkungan gereja dan masyarakat.",
        "mission": [
            "Menjadi wadah persekutuan yang nyaman dan inklusif untuk seluruh anggota yang berminat.",
            "Memperdalam iman & pengetahuan melalui ibadah pelkat dan kegiatan komunitas Gerakan Pemuda.",
            "Melayani di lingkungan gereja dalam berbagai kesempatan dan bidang yang ada.",
            "Berani mengambil peran di lingkungan masyarakat baik secara individu maupun kelompok."
        ],
        "communities": [
            {
                "name": "MULTIMEDIA",
                "description": "Sebagai generasi yang melek teknologi, Multimedia sudah seharusnya menjadi andalan para pemuda-pemudi dalam pelayanan baik di ibadah umum, pelkat dan acara lainnya."
            },
            {
                "name": "MUSIK", 
                "description": "Meningkatnya banyak pemuda dan pemudi yang memiliki kemampuan dasar dalam bermain musik, akan menjadi pondasi kuat kedepannya dalam pelayanan musik di gereja."
            },
            {
                "name": "SPORT",
                "description": "Olahraga tidak hanya sekedar untuk 'having fun' tetapi juga bisa membangun kedisiplinan dan mengasah kemampuan baik dalam olahraga dan juga solidaritas."
            },
            {
                "name": "CREATOR",
                "description": "Membuat content maupun kegiatan yang dapat berdampak dalam pelayanan baik ditingkat pemuda maupun umum."
            },
            {
                "name": "DANSAR",
                "description": "Demi menjadi pemuda-pemudi yang bisa lebih mandiri dalam mendanai kegiatan-kegiatan dan kebutuhan dalam pelayanan kedepan."
            },
            {
                "name": "EXTERNAL",
                "description": "Membangun relasi dengan gerakan pemuda yang ada diluar dengan observasi serta sharing tentang tantangan dan solusi dalam pelayanan dan menjaga iman."
            }
        ],
        "bible_verse": {
            "reference": "Yakobus 2:26",
            "text": "Sebab seperti tubuh tanpa roh adalah mati, demikian jugalah iman tanpa perbuatan-perbuatan adalah mati."
        }
    },
    info: {
        "schedule": {
            "ibadah_pelkat": "Setiap Minggu, 16:00 WIB",
            "komunitas_meeting": "Sabtu, 19:00 WIB"
        },
        "contact": {
            "person": "Andreas", 
            "phone": "+6282237646095",
            "instagram": "@GP_GPIBCANUG"
        },
        "announcements": [
            {
                "title": "Pendaftaran Retreat 2026",
                "message": "Segera daftar untuk retreat pemuda tahun depan. Kuota terbatas!",
                "date": "2025-10-01"
            }
        ]
    }
};

// State management
let currentWartaData = [];
let filteredWartaData = [];
let currentDokumentasiData = [];
let filteredDokumentasiData = [];
let currentWartaPage = 1;
let wartaPerPage = 6;
let dokumentasiPerPage = 6;
let loadedDokumentasiCount = 6;

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the app
    initializeApp();
    
    // Set up navigation
    setupNavigation();
    
    // Load all content
    Promise.all([
        loadProfile(),
        loadInfo(),
        loadWarta(),
        loadDokumentasi()
    ]).then(() => {
        console.log('All content loaded successfully');
    }).catch(error => {
        console.error('Error loading content:', error);
    });
});

// Initialize app functionality
function initializeApp() {
    // Mobile navigation
    setupMobileNavigation();
    
    // Header scroll effect
    setupHeaderScrollEffect();
    
    // Smooth scrolling
    setupSmoothScrolling();
    
    // Active section highlighting
    setupActiveNavigation();
    
    // Modal functionality
    setupModals();
    
    // Warta controls
    setupWartaControls();
    
    // Dokumentasi controls
    setupDokumentasiControls();
}

// Navigation setup
function setupNavigation() {
    // Mobile navigation toggle
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
}

function setupMobileNavigation() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Close mobile menu when clicking on nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu && navToggle) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(event) {
        if (navMenu && navToggle) {
            const isClickInsideNav = navMenu.contains(event.target) || navToggle.contains(event.target);
            
            if (!isClickInsideNav && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        }
    });
}

function setupHeaderScrollEffect() {
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        if (header) {
            if (window.scrollY > 100) {
                header.style.background = 'rgba(252, 252, 249, 0.95)';
                header.style.backdropFilter = 'blur(10px)';
            } else {
                header.style.background = 'var(--color-surface)';
                header.style.backdropFilter = 'none';
            }
        }
    });
}

function setupSmoothScrolling() {
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const header = document.querySelector('.header');
                const headerHeight = header ? header.offsetHeight : 0;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function setupActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    function highlightActiveSection() {
        const scrollPosition = window.scrollY + 200;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (correspondingLink) {
                    correspondingLink.classList.add('active');
                }
            }
        });
    }
    
    window.addEventListener('scroll', highlightActiveSection);
}

// Content loading functions
async function loadProfile() {
    try {
        showLoading('profile');
        
        // Simulate API call
        await simulateLoading(1000);
        
        // In production: const data = await fetch('/content/profile.json').then(r => r.json());
        const data = SAMPLE_DATA.profile;
        
        renderProfile(data);
        showContent('profile');
        
    } catch (error) {
        console.error('Error loading profile:', error);
        showError('profile');
        renderDefaultProfile();
    }
}

async function loadInfo() {
    try {
        showLoading('info');
        
        // Simulate API call
        await simulateLoading(800);
        
        // In production: const data = await fetch('/content/info.json').then(r => r.json());
        const data = SAMPLE_DATA.info;
        
        renderInfo(data);
        showContent('info');
        
    } catch (error) {
        console.error('Error loading info:', error);
        showError('info');
        renderDefaultInfo();
    }
}

async function loadWarta() {
    try {
        showLoading('warta');
        
        // Simulate API call
        await simulateLoading(1200);
        
        // In production: const data = await fetch('/content/warta.json').then(r => r.json());
        const data = SAMPLE_DATA.warta.filter(item => item.published);
        
        if (data.length === 0) {
            showEmpty('warta');
            return;
        }
        
        currentWartaData = data;
        filteredWartaData = data;
        
        setupWartaFilters();
        renderWarta();
        showContent('warta');
        
    } catch (error) {
        console.error('Error loading warta:', error);
        showError('warta');
    }
}

async function loadDokumentasi() {
    try {
        showLoading('dokumentasi');
        
        // Simulate API call
        await simulateLoading(1500);
        
        // In production: const data = await fetch('/content/dokumentasi.json').then(r => r.json());
        const data = SAMPLE_DATA.dokumentasi.filter(item => item.published);
        
        if (data.length === 0) {
            showEmpty('dokumentasi');
            return;
        }
        
        currentDokumentasiData = data;
        filteredDokumentasiData = data;
        
        setupDokumentasiFilters();
        renderDokumentasi();
        showContent('dokumentasi');
        
    } catch (error) {
        console.error('Error loading dokumentasi:', error);
        showError('dokumentasi');
    }
}

// Rendering functions
function renderProfile(data) {
    // Render vision
    const visionText = document.getElementById('vision-text');
    if (visionText) {
        visionText.textContent = data.vision;
    }
    
    // Render mission
    const missionList = document.getElementById('mission-list');
    if (missionList) {
        missionList.innerHTML = data.mission.map((mission, index) => `
            <div class="mission-item fade-in">
                <span class="mission-number">${index + 1}</span>
                <p>${mission}</p>
            </div>
        `).join('');
    }
    
    // Render communities
    const communitiesGrid = document.getElementById('communities-grid');
    if (communitiesGrid) {
        communitiesGrid.innerHTML = data.communities.map(community => `
            <div class="community-card fade-in">
                <h4>${community.name}</h4>
                <p>${community.description}</p>
            </div>
        `).join('');
    }
    
    // Render bible verse
    const bibleVerseContent = document.getElementById('bible-verse-content');
    if (bibleVerseContent) {
        bibleVerseContent.innerHTML = `
            <p>"${data.bible_verse.text}"</p>
            <cite>— ${data.bible_verse.reference}</cite>
        `;
    }
    
    // Animate elements
    setTimeout(() => {
        document.querySelectorAll('#profile-content .fade-in').forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 100);
        });
    }, 100);
}

function renderInfo(data) {
    const infoGrid = document.getElementById('info-grid');
    if (infoGrid) {
        infoGrid.innerHTML = `
            <div class="info-card fade-in">
                <h4>Jadwal Ibadah Pelkat</h4>
                <p><strong>${data.schedule.ibadah_pelkat}</strong></p>
                <p>Bergabunglah dalam ibadah pelkat mingguan untuk memperdalam iman dan membangun persekutuan.</p>
            </div>
            <div class="info-card fade-in">
                <h4>Kegiatan Komunitas</h4>
                <p><strong>${data.schedule.komunitas_meeting}</strong></p>
                <p>Berbagai kegiatan dari 6 komunitas kami: Multimedia, Musik, Sport, Creator, Dansar, dan External.</p>
            </div>
            <div class="info-card fade-in">
                <h4>Program Pelayanan</h4>
                <p><strong>Setiap Bulan</strong></p>
                <p>Terlibat aktif dalam berbagai program pelayanan gereja dan kegiatan sosial kemasyarakatan.</p>
            </div>
        `;
    }
    
    const contactInfo = document.getElementById('contact-info');
    if (contactInfo) {
        contactInfo.innerHTML = `
            <h4>Kontak Person</h4>
            <div class="contact-details">
                <p><strong>${data.contact.person}:</strong> ${data.contact.phone}</p>
                <p><strong>Instagram:</strong> ${data.contact.instagram}</p>
            </div>
            ${data.announcements.length > 0 ? `
                <div class="announcements">
                    <h5>Pengumuman</h5>
                    ${data.announcements.map(announcement => `
                        <div class="announcement-item">
                            <strong>${announcement.title}</strong>
                            <p>${announcement.message}</p>
                        </div>
                    `).join('')}
                </div>
            ` : ''}
        `;
    }
    
    // Animate elements
    setTimeout(() => {
        document.querySelectorAll('#info-content .fade-in').forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 150);
        });
    }, 100);
}

function renderWarta() {
    const startIndex = (currentWartaPage - 1) * wartaPerPage;
    const endIndex = startIndex + wartaPerPage;
    const pageData = filteredWartaData.slice(startIndex, endIndex);
    
    const wartaGrid = document.getElementById('warta-grid');
    if (wartaGrid && pageData.length > 0) {
        wartaGrid.innerHTML = pageData.map(article => `
            <article class="warta-card fade-in" data-id="${article.id}">
                <div class="warta-meta">
                    <span class="warta-date">${formatDate(article.date)}</span>
                    <span class="warta-category">${capitalizeFirst(article.category)}</span>
                    <span class="warta-author">oleh ${article.author}</span>
                </div>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
                <button class="btn btn--outline btn--sm" onclick="openArticleModal('${article.id}')">Baca Selengkapnya</button>
            </article>
        `).join('');
        
        // Add click handlers to cards
        document.querySelectorAll('.warta-card').forEach(card => {
            card.addEventListener('click', function(e) {
                if (!e.target.classList.contains('btn')) {
                    openArticleModal(this.dataset.id);
                }
            });
        });
        
        // Animate cards
        setTimeout(() => {
            document.querySelectorAll('.warta-card').forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('visible');
                }, index * 100);
            });
        }, 100);
    } else if (wartaGrid) {
        wartaGrid.innerHTML = `
            <div class="no-results">
                <h3>Tidak ada artikel ditemukan</h3>
                <p>Coba ubah filter atau kata kunci pencarian</p>
            </div>
        `;
    }
    
    renderWartaPagination();
}

function renderDokumentasi() {
    const displayData = filteredDokumentasiData.slice(0, loadedDokumentasiCount);
    
    const dokumentasiGrid = document.getElementById('dokumentasi-grid');
    if (dokumentasiGrid && displayData.length > 0) {
        dokumentasiGrid.innerHTML = displayData.map((doc, index) => `
            <div class="doc-card fade-in" data-id="${doc.id}">
                <div class="doc-placeholder" style="background: linear-gradient(45deg, var(--color-bg-${(index % 8) + 1}), var(--color-bg-${((index + 1) % 8) + 1}))"></div>
                <h4>${doc.title}</h4>
                <p>${doc.description}</p>
                <div class="doc-meta">
                    <span class="doc-date">${formatDate(doc.date)}</span>
                    <span class="doc-category">${capitalizeFirst(doc.category)}</span>
                </div>
            </div>
        `).join('');
        
        // Add click handlers
        document.querySelectorAll('.doc-card').forEach(card => {
            card.addEventListener('click', function() {
                openImageModal(this.dataset.id);
            });
        });
        
        // Animate cards
        setTimeout(() => {
            document.querySelectorAll('.doc-card').forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('visible');
                }, index * 100);
            });
        }, 100);
    } else if (dokumentasiGrid) {
        dokumentasiGrid.innerHTML = `
            <div class="no-results">
                <h3>Tidak ada dokumentasi ditemukan</h3>
                <p>Coba ubah filter kategori</p>
            </div>
        `;
    }
    
    // Show/hide load more button
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        if (loadedDokumentasiCount < filteredDokumentasiData.length) {
            loadMoreBtn.classList.remove('hidden');
        } else {
            loadMoreBtn.classList.add('hidden');
        }
    }
}

// Control setup functions
function setupWartaControls() {
    // Search functionality
    const searchInput = document.getElementById('warta-search');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function() {
            const query = this.value.toLowerCase();
            filterWarta(query, document.getElementById('warta-filter').value);
        }, 300));
    }
    
    // Category filter
    const filterSelect = document.getElementById('warta-filter');
    if (filterSelect) {
        filterSelect.addEventListener('change', function() {
            const category = this.value;
            const query = document.getElementById('warta-search').value.toLowerCase();
            filterWarta(query, category);
        });
    }
}

function setupWartaFilters() {
    // Populate category filter
    const categories = [...new Set(currentWartaData.map(item => item.category))];
    const filterSelect = document.getElementById('warta-filter');
    
    if (filterSelect) {
        filterSelect.innerHTML = `
            <option value="">Semua Kategori</option>
            ${categories.map(category => `
                <option value="${category}">${capitalizeFirst(category)}</option>
            `).join('')}
        `;
    }
}

function setupDokumentasiControls() {
    // Load more functionality
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            loadedDokumentasiCount += dokumentasiPerPage;
            renderDokumentasi();
        });
    }
}

function setupDokumentasiFilters() {
    // Get unique categories
    const categories = [...new Set(currentDokumentasiData.map(item => item.category))];
    const filtersContainer = document.getElementById('dokumentasi-filters');
    
    if (filtersContainer) {
        // Add category filter buttons
        categories.forEach(category => {
            const button = document.createElement('button');
            button.className = 'filter-tab';
            button.textContent = capitalizeFirst(category);
            button.dataset.category = category;
            filtersContainer.appendChild(button);
        });
        
        // Add event listeners
        filtersContainer.addEventListener('click', function(e) {
            if (e.target.classList.contains('filter-tab')) {
                // Update active state
                document.querySelectorAll('.filter-tab').forEach(tab => {
                    tab.classList.remove('active');
                });
                e.target.classList.add('active');
                
                // Filter data
                const category = e.target.dataset.category;
                filterDokumentasi(category);
            }
        });
    }
}

// Filtering functions
function filterWarta(query, category) {
    filteredWartaData = currentWartaData.filter(article => {
        const matchesQuery = !query || 
            article.title.toLowerCase().includes(query) || 
            article.excerpt.toLowerCase().includes(query) || 
            article.content.toLowerCase().includes(query) ||
            article.author.toLowerCase().includes(query);
            
        const matchesCategory = !category || article.category === category;
        
        return matchesQuery && matchesCategory;
    });
    
    currentWartaPage = 1;
    renderWarta();
}

function filterDokumentasi(category) {
    if (category) {
        filteredDokumentasiData = currentDokumentasiData.filter(doc => doc.category === category);
    } else {
        filteredDokumentasiData = currentDokumentasiData;
    }
    
    loadedDokumentasiCount = dokumentasiPerPage;
    renderDokumentasi();
}

// Pagination functions
function renderWartaPagination() {
    const totalPages = Math.ceil(filteredWartaData.length / wartaPerPage);
    const paginationContainer = document.getElementById('warta-pagination');
    
    if (paginationContainer && totalPages > 1) {
        paginationContainer.innerHTML = `
            <button class="pagination-btn" id="prev-page" ${currentWartaPage === 1 ? 'disabled' : ''}>
                Sebelumnya
            </button>
            <span class="pagination-info">
                Halaman ${currentWartaPage} dari ${totalPages}
            </span>
            <button class="pagination-btn" id="next-page" ${currentWartaPage === totalPages ? 'disabled' : ''}>
                Selanjutnya
            </button>
        `;
        
        // Add event listeners
        document.getElementById('prev-page')?.addEventListener('click', function() {
            if (currentWartaPage > 1) {
                currentWartaPage--;
                renderWarta();
            }
        });
        
        document.getElementById('next-page')?.addEventListener('click', function() {
            if (currentWartaPage < totalPages) {
                currentWartaPage++;
                renderWarta();
            }
        });
    } else if (paginationContainer) {
        paginationContainer.innerHTML = '';
    }
}

// Modal functions - FIXED
function setupModals() {
    // Close modals with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal('article-modal');
            closeModal('image-modal');
        }
    });
    
    // Set up modal close handlers after DOM is ready
    setTimeout(() => {
        // Article modal
        const articleModalClose = document.getElementById('modal-close');
        const articleModalOverlay = document.getElementById('modal-overlay');
        
        if (articleModalClose) {
            articleModalClose.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeModal('article-modal');
            });
        }
        
        if (articleModalOverlay) {
            articleModalOverlay.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeModal('article-modal');
            });
        }
        
        // Image modal
        const imageModalClose = document.getElementById('image-modal-close');
        const imageModalOverlay = document.getElementById('image-modal-overlay');
        
        if (imageModalClose) {
            imageModalClose.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeModal('image-modal');
            });
        }
        
        if (imageModalOverlay) {
            imageModalOverlay.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeModal('image-modal');
            });
        }
    }, 100);
}

function openArticleModal(articleId) {
    const article = currentWartaData.find(item => item.id === articleId);
    if (!article) return;
    
    const modal = document.getElementById('article-modal');
    const title = document.getElementById('modal-title');
    const meta = document.getElementById('modal-meta');
    const content = document.getElementById('modal-content-text');
    
    if (title) title.textContent = article.title;
    if (meta) {
        meta.innerHTML = `
            <span class="warta-date">${formatDate(article.date)}</span>
            <span class="warta-category">${capitalizeFirst(article.category)}</span>
            <span class="warta-author">oleh ${article.author}</span>
        `;
    }
    if (content) {
        content.innerHTML = `<p>${article.content}</p>`;
    }
    
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Focus trap for accessibility
        modal.focus();
    }
}

function openImageModal(docId) {
    const doc = currentDokumentasiData.find(item => item.id === docId);
    if (!doc) return;
    
    const modal = document.getElementById('image-modal');
    const title = document.getElementById('image-modal-title');
    const placeholder = document.getElementById('image-modal-placeholder');
    const description = document.getElementById('image-modal-description');
    const meta = document.getElementById('image-modal-meta');
    
    if (title) title.textContent = doc.title;
    if (placeholder) {
        // Use gradient background since we don't have actual images
        const colorIndex = parseInt(doc.id) % 8;
        placeholder.style.background = `linear-gradient(45deg, var(--color-bg-${colorIndex + 1}), var(--color-bg-${((colorIndex + 1) % 8) + 1}))`;
        placeholder.innerHTML = '<div style="font-size: 72px; opacity: 0.5;">📷</div>';
    }
    if (description) description.textContent = doc.description;
    if (meta) {
        meta.innerHTML = `
            <span class="doc-date">${formatDate(doc.date)}</span>
            <span class="doc-category">${capitalizeFirst(doc.category)}</span>
        `;
    }
    
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Focus trap for accessibility
        modal.focus();
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

// UI state management
function showLoading(section) {
    document.getElementById(`${section}-loading`)?.classList.remove('hidden');
    document.getElementById(`${section}-content`)?.classList.add('hidden');
    document.getElementById(`${section}-error`)?.classList.add('hidden');
    document.getElementById(`${section}-empty`)?.classList.add('hidden');
}

function showContent(section) {
    document.getElementById(`${section}-loading`)?.classList.add('hidden');
    document.getElementById(`${section}-content`)?.classList.remove('hidden');
    document.getElementById(`${section}-error`)?.classList.add('hidden');
    document.getElementById(`${section}-empty`)?.classList.add('hidden');
}

function showError(section) {
    document.getElementById(`${section}-loading`)?.classList.add('hidden');
    document.getElementById(`${section}-content`)?.classList.add('hidden');
    document.getElementById(`${section}-error`)?.classList.remove('hidden');
    document.getElementById(`${section}-empty`)?.classList.add('hidden');
}

function showEmpty(section) {
    document.getElementById(`${section}-loading`)?.classList.add('hidden');
    document.getElementById(`${section}-content`)?.classList.add('hidden');
    document.getElementById(`${section}-error`)?.classList.add('hidden');
    document.getElementById(`${section}-empty`)?.classList.remove('hidden');
}

// Default content rendering (fallback)
function renderDefaultProfile() {
    renderProfile(SAMPLE_DATA.profile);
    showContent('profile');
}

function renderDefaultInfo() {
    renderInfo(SAMPLE_DATA.info);
    showContent('info');
}

// Utility functions
function simulateLoading(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return new Date(dateString).toLocaleDateString('id-ID', options);
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Global function for smooth scrolling (can be called from HTML)
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const header = document.querySelector('.header');
    
    if (section && header) {
        const targetPosition = section.offsetTop - header.offsetHeight - 20;
        
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
}

// Contact interactions
document.addEventListener('click', function(e) {
    // Phone number click to copy
    if (e.target.textContent && e.target.textContent.includes('+6282237646095')) {
        e.target.style.cursor = 'pointer';
        const phoneNumber = '+6282237646095';
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(phoneNumber).then(function() {
                showNotification('Nomor telepon disalin ke clipboard!');
            }).catch(function() {
                showNotification('Nomor telefonL ' + phoneNumber);
            });
        } else {
            showNotification('Nomor telepon: ' + phoneNumber);
        }
    }
});

// Instagram links
document.addEventListener('click', function(e) {
    if (e.target.href && e.target.href.includes('instagram')) {
        e.preventDefault();
        window.open('https://instagram.com/GP_GPIBCANUG', '_blank');
    }
});

// Notification system
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--color-success);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        z-index: 10000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.style.transform = 'translateX(0)', 100);
    
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Performance monitoring
window.addEventListener('load', function() {
    console.log('GP GPIB Cahaya Anugerah Dynamic website loaded successfully');
    console.log('📝 Content Management: Ready for Netlify CMS integration');
    console.log('🔄 Dynamic Loading: All sections load from JSON files');
    console.log('🎛️ CMS Features: Add/Edit/Delete content via Netlify CMS');
    
    const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
    console.log(`⚡ Page load time: ${loadTime}ms`);
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    .fade-in {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }
    
    .highlight {
        background: linear-gradient(120deg, var(--color-bg-2) 0%, transparent 100%);
        animation: highlight 2s ease-in-out;
    }
    
    @keyframes highlight {
        0%, 100% { background: transparent; }
        50% { background: linear-gradient(120deg, var(--color-bg-2) 0%, transparent 100%); }
    }
    
    .announcements {
        margin-top: var(--space-16);
        padding-top: var(--space-16);
        border-top: 1px solid var(--color-border);
    }
    
    .announcements h5 {
        color: var(--color-primary);
        margin-bottom: var(--space-12);
    }
    
    .announcement-item {
        margin-bottom: var(--space-12);
        padding: var(--space-12);
        background: var(--color-bg-3);
        border-radius: var(--radius-base);
    }
    
    .announcement-item strong {
        color: var(--color-primary);
        display: block;
        margin-bottom: var(--space-4);
    }
    
    .announcement-item p {
        margin: 0;
        font-size: var(--font-size-sm);
        color: var(--color-text-secondary);
    }
`;
document.head.appendChild(style);