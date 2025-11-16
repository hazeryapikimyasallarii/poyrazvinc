// Hakkımızda Sayfası - Çok Dilli İçerik

class AboutPage {
    constructor() {
        this.currentLanguage = this.getInitialLang();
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
        this.setupEventListeners();
        this.updatePageContent(this.currentLanguage);
    }

    setupEventListeners() {
        // Dil değiştirici butonları
        const langTr = document.getElementById('lang-tr');
        const langEn = document.getElementById('lang-en');
        const mobileLangTr = document.getElementById('mobile-lang-tr');
        const mobileLangEn = document.getElementById('mobile-lang-en');

        if (langTr) langTr.addEventListener('click', () => this.changeLanguage('tr'));
        if (langEn) langEn.addEventListener('click', () => this.changeLanguage('en'));
        if (mobileLangTr) mobileLangTr.addEventListener('click', () => this.changeLanguage('tr'));
        if (mobileLangEn) mobileLangEn.addEventListener('click', () => this.changeLanguage('en'));

        // Mobil menü
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }
    }

    changeLanguage(lang) {
        this.currentLanguage = lang;
        this.updateLanguageButtons(lang);
        this.updatePageContent(lang);
        
        // HTML lang attribute'unu güncelle
        document.documentElement.lang = lang;
        try { localStorage.setItem('lang', lang); } catch (_) {}
    }

    updateLanguageButtons(lang) {
        const trBtn = document.getElementById('lang-tr');
        const enBtn = document.getElementById('lang-en');
        const mobileTrBtn = document.getElementById('mobile-lang-tr');
        const mobileEnBtn = document.getElementById('mobile-lang-en');

        if (lang === 'tr') {
            if (trBtn) trBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 bg-blue-600 text-white';
            if (enBtn) enBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 text-gray-600 hover:text-gray-900';
            if (mobileTrBtn) mobileTrBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 bg-blue-600 text-white';
            if (mobileEnBtn) mobileEnBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 text-gray-600 hover:text-gray-900';
        } else {
            if (trBtn) trBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 text-gray-600 hover:text-gray-900';
            if (enBtn) enBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 bg-blue-600 text-white';
            if (mobileTrBtn) mobileTrBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 text-gray-600 hover:text-gray-900';
            if (mobileEnBtn) mobileEnBtn.className = 'px-3 py-1 rounded-md text-sm font-medium transition-colors duration-200 bg-blue-600 text-white';
        }
    }

    updatePageContent(lang) {
        const isEnglish = lang === 'en';
        const t = (typeof content !== 'undefined') ? content[lang] : null;

        // Sayfa başlığı
        document.title = isEnglish ? 'About Us - Poyraz Crane Platform' : 'Hakkımızda - Poyraz Vinç Platformu';

        // Navbar text via shared layout if available
        if (t) {
            // Company name/tagline
            this.updateElement('company-name', t.companyName);
            this.updateElement('company-tagline', t.tagline);
        }

        // Hero Section
        this.updateElement('about-hero-title', isEnglish ? 'About Us' : 'Hakkımızda');
        this.updateElement('about-hero-subtitle', isEnglish ? 
            'Building the future of the construction industry with innovative adhesive solutions' : 
            'İnovatif yapıştırıcı çözümleriyle yapı sektörünün geleceğini inşa ediyoruz'
        );
        this.updateElement('about-company-chip', isEnglish ? 'Poyraz Crane Platform' : 'Poyraz Vinç Platformu');
        this.updateElement('cta-values-btn', isEnglish ? 'Our Values' : 'Değerlerimiz');
        this.updateElement('cta-contact-btn', isEnglish ? 'Contact' : 'İletişim');

        // Story Section
        this.updateElement('story-title', isEnglish ? 'Our Story' : 'Hikayemiz');
        this.updateElement('story-text', isEnglish ? 
            'Hazer Construction Chemicals started in 2005 with parquet flooring and a toolbox. Years of installation expertise were crowned with the idea of production starting from 2015. The journey that began with a small 80 m2 production center continues today with production in a 1000 m2 indoor area. Established in Kocaeli in 2015, Hazer Construction Chemicals provides innovative and environmentally friendly solutions to the construction sector. With our expertise in adhesives and professional glues for floor coverings such as PVC, LVT, and linoleum, we combine quality and trust; we develop sustainable products tailored to our customers\' needs. Each of our products is a reflection of our principles of innovation, environmental respect, and customer satisfaction.' :
            'Hazer Yapı Kimyasalları, 2005 yılında parke döşemeciliği ve bir takım çantasıyla başladı. Yıllara yayılan montaj ustalığını 2015 yılından itibaren üretim fikriyle taçlandırdı. Küçük 80 m2 bir üretim merkezi ile başlayan serüven bugün 1000 m2 kapalı alanda üretimle devam etmektedir. 2015 yılında Kocaeli’de kurulan Hazer Yapı Kimyasalları, yapı sektörüne yenilikçi ve çevre dostu çözümler sunmaktadır.Yapıştırıcılar ve PVC, LVT ve linolyum gibi zemin kaplamaları için profesyonel tutkallarla alanındaki uzmanlığımızla, kaliteyi ve güveni bir araya getiriyor; müşterilerimizin ihtiyaçlarına özel, sürdürülebilir ürünler geliştiriyoruz. Her ürünümüz, yenilik, çevreye saygı ve müşteri memnuniyeti ilkelerimizin bir yansımasıdır.'
        );

        // Mission Section
        this.updateElement('mission-title', isEnglish ? 'Our Mission' : 'Misyonumuz');
        this.updateElement('mission-text', isEnglish ? 
            'To provide the construction industry with the highest quality, most reliable, and environmentally friendly adhesive solutions. We aim to exceed our customers\' expectations with innovative products and excellent service.' :
            'Yapı sektörüne en kaliteli, en güvenilir ve çevre dostu yapıştırıcı çözümlerini sunmak. İnovatif ürünler ve mükemmel hizmet ile müşterilerimizin beklentilerini aşmayı hedefliyoruz.'
        );

        // Vision Section
        this.updateElement('vision-title', isEnglish ? 'Our Vision' : 'Vizyonumuz');
        this.updateElement('vision-text', isEnglish ? 
            'To be the leading adhesive solutions provider in the construction industry, recognized globally for innovation, quality, and sustainability. We strive to shape the future of construction with our cutting-edge products.' :
            'Yapı sektöründe lider yapıştırıcı çözümleri sağlayıcısı olmak, inovasyon, kalite ve sürdürülebilirlik ile küresel olarak tanınmak. Son teknoloji ürünlerimizle inşaatın geleceğini şekillendirmeye çalışıyoruz.'
        );

        // Values Section
        this.updateElement('values-title', isEnglish ? 'Our Values' : 'Değerlerimiz');
        
        this.updateElement('value-quality-title', isEnglish ? 'Quality' : 'Kalite');
        this.updateElement('value-quality-text', isEnglish ? 
            'From R&D to production, we consider quality not as a standard, but as a priority at every stage. In each of our products, we prioritize quality, environmental sensitivity, and long-lasting durability.' :
            "Ar-Ge'den üretime, her aşamada kaliteyi standart değil, öncelik kabul ediyoruz. Her ürünümüzde kaliteyi, çevreye duyarlılığı ve uzun ömürlü dayanıklılığı ön planda tutuyoruz."
        );

        this.updateElement('value-innovation-title', isEnglish ? 'Innovation' : 'İnovasyon');
        this.updateElement('value-innovation-text', isEnglish ? 
            'We continuously invest in R&D to develop cutting-edge solutions.' :
            'Son teknoloji çözümler geliştirmek için sürekli Ar-Ge\'ye yatırım yapıyoruz.'
        );

        this.updateElement('value-sustainability-title', isEnglish ? 'Sustainability Declaration' : 'Sürdürülebilirlik Beyanı'); 
        this.updateElement('value-sustainability-text', isEnglish ?     
            'Hazer Construction Chemicals operates its activities in accordance with sustainability principles and promotes sustainable growth as a fundamental value.' :
            'Hazer Yapı Kimyasalları faaliyetlerini sürdürülebilirlik ilkeleri doğrultusunda yürütür ve sürdürülebilir büyümeyi temel değer olarak benimser.'
        );

        this.updateElement('value-trust-title', isEnglish ? 'Trust' : 'Güven');
        this.updateElement('value-trust-text', isEnglish ? 
            'We unite not just surfaces but also trust with our high-performance adhesives. We found the formula of trust not in chemistry, but in sustainable business relationships.' :
            'Yüksek performanslı yapıştırıcılarımızla sadece yüzeyleri değil, güveni de birleştiriyoruz. Güvenin formülünü kimyada değil, sürdürülebilir iş ilişkisinde bulduk.'
        );

        // Stats Section
        this.updateElement('stats-title', isEnglish ? 'Our Achievements' : 'Başarılarımız');
        
        this.updateElement('stat-years-label', isEnglish ? 'Years of Experience' : 'Yıllık Deneyim');
        this.updateElement('stat-products-label', isEnglish ? 'Products' : 'Ürün');
        this.updateElement('stat-customers-label', isEnglish ? 'Happy Customers' : 'Mutlu Müşteri');
        this.updateElement('stat-countries-label', isEnglish ? 'Countries' : 'Ülke');

        // Team Section
        this.updateElement('team-title', isEnglish ? 'Our Expert Team' : 'Uzman Ekibimiz');
        this.updateElement('team-subtitle', isEnglish ? 
            'Professionals dedicated to providing you with the best solutions' :
            'Size en iyi çözümleri sunmaya adanmış profesyoneller'
        );

        // CTA Section
        this.updateElement('cta-title', isEnglish ? 'Ready to Work Together?' : 'Birlikte Çalışmaya Hazır mısınız?');
        this.updateElement('cta-subtitle', isEnglish ? 
            'Contact us to learn more about our products and services' :
            'Ürünlerimiz ve hizmetlerimiz hakkında daha fazla bilgi almak için bizimle iletişime geçin'
        );
        this.updateElement('cta-button', isEnglish ? 'Contact Us' : 'İletişime Geçin');

        // Footer
        if (t) {
            this.updateElement('footer-company-name', t.companyName);
            this.updateElement('footer-company-tagline', t.tagline);
            this.updateElement('footer-description', t.footer?.description || '');
            this.updateElement('footer-pages-title', t.footer?.pagesTitle || (isEnglish ? 'Pages' : 'Sayfalar'));
            this.updateElement('footer-contact-title', t.footer?.contactTitle || (isEnglish ? 'Contact' : 'İletişim'));
            this.updateElement('footer-address', t.locations?.address || '');
            this.updateElement('footer-phone', t.locations?.phone || '');
            this.updateElement('footer-email', t.locations?.email || '');
            this.updateElement('footer-copyright', `© 2024 ${t.companyName}. ${t.footer?.copyright || (isEnglish ? 'All rights reserved.' : 'Tüm hakları saklıdır.')}`);
        } else {
            this.updateElement('footer-copyright', isEnglish ?
                '© 2024 Poyraz Crane Platform. All rights reserved.' :
                '© 2024 Poyraz Vinç Platformu. Tüm hakları saklıdır.'
            );
        }

        // Timeline/History section
        this.updateElement('history-title', isEnglish ? 'Our Journey' : 'Yolculuğumuz');
        this.updateElement('history-1994', isEnglish ? 'Establishment and launch of the first product line.' : 'Kuruluş ve ilk ürün gamının pazara sunulması.');
        this.updateElement('history-2010', isEnglish ? 'Opening of the R&D center and international certifications.' : 'Ar-Ge merkezinin açılışı ve uluslararası sertifikasyonlar.');
        this.updateElement('history-2024', isEnglish ? 'Exports to 15+ countries and an expanded product family.' : '15+ ülkeye ihracat ve genişletilmiş ürün ailesi.');
    }

    updateElement(id, text) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = text;
        }
    }

    toggleMobileMenu() {
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenu) {
            mobileMenu.classList.toggle('hidden');
        }
    }
}

// Sayfa yüklendiğinde başlat
document.addEventListener('DOMContentLoaded', () => {
    new AboutPage();
});

