// Poyraz Vinç Platformu - Vinç Platformları Sayfası JavaScript

class PlatformsPage {
    constructor() {
        this.currentLanguage = this.getInitialLang();
        this.currentCategory = 'all';
        this.filteredPlatforms = platformsData;
        this.init();
    }

    getInitialLang() {
        try {
            const p = new URLSearchParams(window.location.search);
            const l = p.get('lang');
            if (l === 'tr' || l === 'en') return l;
            const stored = localStorage.getItem('lang');
            if (stored === 'tr' || stored === 'en') return stored;
            const browser = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
            return browser.startsWith('tr') ? 'tr' : 'en';
        } catch (_) {
            return 'en';
        }
    }

    init() {
        // URL'den kategori parametresini oku ve başlangıç filtresini uygula
        try {
            const params = new URLSearchParams(window.location.search);
            const urlCategory = params.get('category');
            if (urlCategory) {
                this.currentCategory = urlCategory;
                this.filteredPlatforms = getPlatformsByCategory(urlCategory);
            }
        } catch (_) {}

        this.setupEventListeners();
        this.renderCategoryFilters();
        this.renderPlatforms();
        this.setupLanguageSupport();
    }

    setupEventListeners() {
        // Dil değiştirici butonları
        document.getElementById('lang-tr')?.addEventListener('click', () => this.changeLanguage('tr'));
        document.getElementById('lang-en')?.addEventListener('click', () => this.changeLanguage('en'));
        document.getElementById('mobile-lang-tr')?.addEventListener('click', () => this.changeLanguage('tr'));
        document.getElementById('mobile-lang-en')?.addEventListener('click', () => this.changeLanguage('en'));

        // Mobil menü
        document.getElementById('mobile-menu-btn')?.addEventListener('click', this.toggleMobileMenu);
    }

    changeLanguage(lang) {
        this.currentLanguage = lang;
        this.updateLanguageButtons(lang);
        this.updatePageContent(lang);
        this.renderCategoryFilters();
        this.renderPlatforms();
        
        // HTML lang attribute'unu güncelle
        document.documentElement.lang = lang;
        
        // Meta description'ı güncelle
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            if (lang === 'tr') {
                metaDesc.content = "Poyraz Vinç Platformu - Kocaeli çevresinde satılık ve kiralık vinç platformları. Yüksek kalite, güvenilir hizmetler.";
            } else {
                metaDesc.content = "Poyraz Crane Platform - Buy and rent crane platforms in the Kocaeli region. High quality, reliable services.";
            }
        }
        try { localStorage.setItem('lang', lang); } catch (_) {}
    }

    updateLanguageButtons(lang) {
        const trBtn = document.getElementById('lang-tr');
        const enBtn = document.getElementById('lang-en');
        const mobileTrBtn = document.getElementById('mobile-lang-tr');
        const mobileEnBtn = document.getElementById('mobile-lang-en');

        if (lang === 'tr') {
            trBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 bg-blue-600 text-white';
            enBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 text-gray-600 hover:text-gray-900';
            mobileTrBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 bg-blue-600 text-white';
            mobileEnBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 text-gray-600 hover:text-gray-900';
        } else {
            trBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 text-gray-600 hover:text-gray-900';
            enBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 bg-blue-600 text-white';
            mobileTrBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 text-gray-600 hover:text-gray-900';
            mobileEnBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 bg-blue-600 text-white';
        }
    }

    updatePageContent(lang) {
        const isEnglish = lang === 'en';
        
        // Sayfa başlığı
        document.title = isEnglish ?
            'Crane Platforms - Poyraz Crane Platform' :
            'Vinç Platformları - Poyraz Vinç Platformu';

        // Şirket bilgileri
        this.updateElement('company-name', isEnglish ? 'Poyraz Crane Platform' : 'Poyraz Vinç Platformu');
        this.updateElement('company-tagline', isEnglish ? 'Lifting with Strength, Building the Future.' : 'Güçle Kaldırır, Geleceği İnşa Eder.');

        // Sayfa içeriği
        this.updateElement('page-breadcrumb', isEnglish ? 'Home / Crane Platforms' : 'Anasayfa / Vinç Platformları');
        this.updateElement('page-title', isEnglish ? 'Our Crane Platforms' : 'Vinç Platformlarımız');
        this.updateElement('page-subtitle', isEnglish ?
            'Buy and rent crane platforms in the Kocaeli region. Professional and reliable service.' :
            'Kocaeli çevresinde vinç platformu alım-satım ve kiralama hizmetleri. Profesyonel ve güvenilir hizmet.');

        // Filtre bölümü
        this.updateElement('filter-title', isEnglish ? 'Select Category' : 'Kategori Seçin');
        this.updateElement('filter-subtitle', isEnglish ?
            'You can filter by selecting the platform category that suits your needs' :
            'İhtiyacınıza uygun platform kategorisini seçerek filtreleyebilirsiniz');

        // Platformlar bölümü
        this.updateElement('products-title', isEnglish ? 'Our Platforms' : 'Platformlarımız');

        // Loading ve No Platforms durumları
        this.updateElement('no-products-title', isEnglish ? 'No Platforms Found' : 'Platform Bulunamadı');
        this.updateElement('no-products-text', isEnglish ?
            'No platforms found in the selected category. Please select a different category.' :
            'Seçilen kategoride platform bulunmamaktadır. Lütfen farklı bir kategori seçin.');
        this.updateElement('loading-text', isEnglish ? 'Loading platforms...' : 'Platformlar yükleniyor...');

        // Özellikler bölümü
        this.updateElement('features-title', isEnglish ? 'Platform Features' : 'Platform Özellikleri');
        this.updateElement('features-subtitle', isEnglish ?
            'Key features of our quality and performance-oriented crane platforms' :
            'Kalite ve performans odaklı vinç platformlarımızın temel özellikleri');

        this.updateElement('feature-quality-title', isEnglish ? 'Safety Certificates' : 'Güvenlik Sertifikaları');
        this.updateElement('feature-quality-desc', isEnglish ?
            'Certified and regularly inspected platforms. Maintenance in accordance with international safety standards.' :
            'Sertifikalı ve düzenli muayene edilen platformlar. Uluslararası güvenlik standartlarına uygun bakım.');

        this.updateElement('feature-eco-title', isEnglish ? 'Modern Technology' : 'Modern Teknoloji');
        this.updateElement('feature-eco-desc', isEnglish ?
            'Fuel-efficient engines and low emission technology. Environmentally friendly operations.' :
            'Yakıt tasarruflu motorlar ve düşük emisyon teknolojisi. Çevre dostu operasyonlar.');

        this.updateElement('feature-rd-title', isEnglish ? 'Professional Team' : 'Profesyonel Ekip');
        this.updateElement('feature-rd-desc', isEnglish ?
            'Experienced operators and maintenance specialists. Trained and certified professionals.' :
            'Deneyimli operatörler ve bakım uzmanları. Eğitimli ve sertifikalı profesyoneller.');

        this.updateElement('feature-delivery-title', isEnglish ? 'Fast Service' : 'Hızlı Hizmet');
        this.updateElement('feature-delivery-desc', isEnglish ?
            'Quick delivery and setup throughout Kocaeli region. 24/7 emergency support available.' :
            'Kocaeli bölgesinde hızlı teslimat ve kurulum. 24/7 acil destek mevcuttur.');

        // Teknik destek bölümü
        this.updateElement('support-title', isEnglish ? 'Professional Support and Consultancy' : 'Profesyonel Destek ve Danışmanlık');
        this.updateElement('support-subtitle', isEnglish ?
            'Our expert team is ready to help you with the right platform selection and rental options.' :
            'Uzman ekibimiz, doğru platform seçimi ve kiralama seçenekleri konularında size yardımcı olmaya hazır.');

        // Destek özellikleri
        const supportFeatures = document.getElementById('support-features');
        if (supportFeatures) {
            supportFeatures.innerHTML = `
                <li class="flex items-center space-x-3">
                    <svg class="w-6 h-6 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span class="text-lg">${isEnglish ? 'Free technical consultancy' : 'Ücretsiz teknik danışmanlık'}</span>
                </li>
                <li class="flex items-center space-x-3">
                    <svg class="w-6 h-6 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span class="text-lg">${isEnglish ? 'Pre-application test support' : 'Uygulama öncesi test desteği'}</span>
                </li>
                <li class="flex items-center space-x-3">
                    <svg class="w-6 h-6 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span class="text-lg">${isEnglish ? 'Custom formulation development' : 'Özel formülasyon geliştirme'}</span>
                </li>
                <li class="flex items-center space-x-3">
                    <svg class="w-6 h-6 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span class="text-lg">${isEnglish ? 'Training and application seminars' : 'Eğitim ve uygulama seminerleri'}</span>
                </li>
            `;
        }

        this.updateElement('support-cta', isEnglish ? 'Get Technical Support' : 'Teknik Destek Al');

        // Footer
        this.updateElement('footer-company-name', isEnglish ? 'Poyraz Crane Platform' : 'Poyraz Vinç Platformu');
        this.updateElement('footer-company-tagline', isEnglish ? 'Lifting with Strength, Building the Future.' : 'Güçle Kaldırır, Geleceği İnşa Eder.');
        this.updateElement('footer-description', isEnglish ?
            'Providing reliable and professional crane platform solutions for construction and industrial projects in the Kocaeli region.' :
            'Kocaeli bölgesinde inşaat ve endüstriyel projeler için güvenilir ve profesyonel vinç platformu çözümleri sunuyoruz.');
        this.updateElement('footer-pages-title', isEnglish ? 'Pages' : 'Sayfalar');
        this.updateElement('footer-contact-title', isEnglish ? 'Contact' : 'İletişim');
        this.updateElement('footer-address', isEnglish ? 'Head Office: Kocaeli, Turkey' : 'Merkez Ofis: Kocaeli, Türkiye');
        this.updateElement('footer-copyright', isEnglish ?
            '© 2024 Poyraz Crane Platform. All rights reserved.' :
            '© 2024 Poyraz Vinç Platformu. Tüm hakları saklıdır.');
    }

    updateElement(id, text) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    }

    setupLanguageSupport() {
        // Sayfa yüklendiğinde varsayılan dili ayarla
        this.updatePageContent(this.currentLanguage);
    }

    renderCategoryFilters() {
        const filtersContainer = document.getElementById('categoryFilters');
        if (!filtersContainer) return;

        const isEnglish = this.currentLanguage === 'en';
        
        filtersContainer.innerHTML = categories.map(category => {
            const isActive = this.currentCategory === category.id;
            const categoryName = isEnglish ? category.nameEn : category.name;
            
            return `
                <button 
                    class="px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                        isActive 
                            ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105' 
                            : 'bg-white text-gray-700 hover:bg-blue-50 hover:text-blue-600 border border-gray-200 hover:border-blue-300'
                    }"
                    onclick="platformsPageInstance.filterByCategory('${category.id}')"
                >
                    ${categoryName}
                </button>
            `;
        }).join('');
    }

    filterByCategory(categoryId) {
        this.currentCategory = categoryId;
        this.filteredPlatforms = getPlatformsByCategory(categoryId);
        this.renderCategoryFilters();
        this.renderPlatforms();
    }

    renderPlatforms() {
        const platformsContainer = document.getElementById('productsGrid');
        const loadingState = document.getElementById('loading-state');
        const noPlatformsState = document.getElementById('no-products-state');

        if (!platformsContainer) return;

        // Loading state göster
        if (loadingState) loadingState.classList.remove('hidden');
        if (noPlatformsState) noPlatformsState.classList.add('hidden');
        platformsContainer.innerHTML = '';

        // Simulated loading delay
        setTimeout(() => {
            if (loadingState) loadingState.classList.add('hidden');

            if (this.filteredPlatforms.length === 0) {
                if (noPlatformsState) noPlatformsState.classList.remove('hidden');
                return;
            }

            const isEnglish = this.currentLanguage === 'en';

            const getLocalized = (obj, field) => {
                if (isEnglish && obj[`${field}En`]) return obj[`${field}En`];
                return obj[field];
            };
            
            platformsContainer.innerHTML = this.filteredPlatforms.map(platform => {
                const categoryName = isEnglish ?
                    categories.find(cat => cat.id === platform.category)?.nameEn || platform.category :
                    platform.category;
                const name = getLocalized(platform, 'name');
                const shortDescription = getLocalized(platform, 'shortDescription');
                const features = (isEnglish && platform.featuresEn) ? platform.featuresEn : platform.features;
                const applications = (isEnglish && platform.applicationsEn) ? platform.applicationsEn : platform.applications;

                return `
                    <div class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group transform hover:-translate-y-2">
                        <!-- Platform Image -->
                        <div class="relative h-64 bg-white overflow-hidden flex items-center justify-center p-4">
                            <img
                                src="${platform.image}"
                                alt="${name}"
                                class="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                onerror="this.src='./assets/images/platforms/placeholder.png'"
                            />

                            <!-- Category Badge -->
                            <div class="absolute top-4 left-4 px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded-full">
                                ${categoryName}
                            </div>

                            <!-- Hover Overlay -->
                            <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                                <a
                                    href="platform-detay.html?id=${platform.id}"
                                    class="px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors duration-200"
                                >
                                    ${isEnglish ? 'View Details' : 'Detayları Gör'}
                                </a>
                            </div>
                        </div>

                        <!-- Platform Content -->
                        <div class="p-6">
                            <h3 class="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                                ${name}
                            </h3>
                            
                            <p class="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3">
                                ${shortDescription}
                            </p>
                            
                            <!-- Features -->
                            <div class="mb-6">
                                <h4 class="text-sm font-semibold text-gray-900 mb-2">
                                    ${isEnglish ? 'Key Features:' : 'Temel Özellikler:'}
                                </h4>
                                <ul class="space-y-1">
                                    ${features.slice(0, 3).map(feature => `
                                        <li class="flex items-center text-sm text-gray-600">
                                            <svg class="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
                                            </svg>
                                            ${feature}
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                            
                            <!-- Applications -->
                            <div class="mb-6">
                                <h4 class="text-sm font-semibold text-gray-900 mb-2">
                                    ${isEnglish ? 'Applications:' : 'Uygulama Alanları:'}
                                </h4>
                                <div class="flex flex-wrap gap-2">
                                    ${applications.slice(0, 3).map(app => `
                                        <span class="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-md">
                                            ${app}
                                        </span>
                                    `).join('')}
                                </div>
                            </div>
                            
                            <!-- Action Button -->
                            <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                                <a
                                    href="platform-detay.html?id=${platform.id}"
                                    class="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
                                >
                                    <span>${isEnglish ? 'Learn More' : 'Detaylar'}</span>
                                    <svg class="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                                    </svg>
                                </a>

                                <button
                                    onclick="platformsPageInstance.showQuickInfo('${platform.id}')"
                                    class="p-2 text-gray-400 hover:text-blue-600 transition-colors duration-200"
                                    title="${isEnglish ? 'Quick Info' : 'Hızlı Bilgi'}"
                                >
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        }, 500);
    }

    showQuickInfo(platformId) {
        const platform = getPlatformById(platformId);
        if (!platform) return;

        const isEnglish = this.currentLanguage === 'en';

        // Modal oluştur
        const modal = document.createElement('div');
        modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4';
        modal.innerHTML = `
            <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div class="p-6">
                    <div class="flex items-center justify-between mb-6">
                        <h3 class="text-2xl font-bold text-gray-900">${platform.name}</h3>
                        <button onclick="this.closest('.fixed').remove()" class="p-2 text-gray-400 hover:text-gray-600">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <img src="${platform.image}" alt="${platform.name}" class="w-full h-48 object-cover rounded-lg">
                        </div>
                        <div>
                            <p class="text-gray-600 mb-4">${platform.shortDescription}</p>
                            <div class="space-y-3">
                                <div>
                                    <h4 class="font-semibold text-gray-900">${isEnglish ? 'Category:' : 'Kategori:'}</h4>
                                    <p class="text-gray-600">${platform.category}</p>
                                </div>
                                <div>
                                    <h4 class="font-semibold text-gray-900">${isEnglish ? 'Applications:' : 'Uygulama Alanları:'}</h4>
                                    <p class="text-gray-600">${platform.applications.join(', ')}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="mt-6 flex justify-end space-x-4">
                        <button onclick="this.closest('.fixed').remove()" class="px-4 py-2 text-gray-600 hover:text-gray-800">
                            ${isEnglish ? 'Close' : 'Kapat'}
                        </button>
                        <a href="platform-detay.html?id=${platform.id}" class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                            ${isEnglish ? 'View Details' : 'Detayları Gör'}
                        </a>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
    }

    toggleMobileMenu() {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu) {
            mobileMenu.classList.toggle('hidden');
        }
    }
}

// Sayfa yüklendiğinde uygulamayı başlat
let platformsPageInstance;
document.addEventListener('DOMContentLoaded', () => {
    platformsPageInstance = new PlatformsPage();
});

// Smooth scrolling için
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Navbar scroll efekti
document.addEventListener('DOMContentLoaded', () => {
    let lastScrollTop = 0;
    const navbar = document.getElementById('navigation');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        if (scrollTop > 50) {
            navbar.classList.add('shadow-lg');
        } else {
            navbar.classList.remove('shadow-lg');
        }
        
        lastScrollTop = scrollTop;
    });
});
