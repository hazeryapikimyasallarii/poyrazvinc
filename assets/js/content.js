// Tüm çok dilli içerik (Türkçe ve İngilizce) bu dosyada tutulacaktır.

const content = {
    tr: {
        companyName: "Poyraz Vinç Platformu",
        tagline: "Güçle Kaldırır, Geleceği İnşa Eder.",
        navigation: [
            { name: "Anasayfa", href: "index.html" },
            { name: "Hakkımızda", href: "hakkimizda.html" },
            { name: "Vinç Platformları", href: "platformlar.html" },
            { name: "İletişim", href: "iletisim.html" },
        ],
        hero: {
            title: "Yüksek Performanslı Vinç ve Kaldırma Çözümleri",
            subtitle: "Güvenilirlik, inovasyon ve kalite, her hizmetimizin temelini oluşturur. İnşaat ve endüstriyel projeleriniz için en güvenli kaldırma gücünü sunuyoruz.",
            cta: "Hizmetlerimizi Keşfet",
            ctaSecondary: "Hakkımızda",
            ctaLink: "#services"
        },
        about: {
            title: "Poyraz Vinç Hakkında",
            missionTitle: "Misyonumuz",
            mission: "İnşaat sektörünün geleceğini, yüksek performanslı ve güvenli vinç çözümlerimizle şekillendiriyoruz. Güvenilirlik, inovasyon ve kalite, her hizmetimizin temelini oluşturur.",
            expertiseTitle: "Uzmanlığımız",
            expertise: "20 yılı aşkın tecrübemizle, inşaat, endüstri ve lojistik sektörleri için özel olarak tasarlanmış geniş bir vinç ve kaldırma çözümleri yelpazesi sunuyoruz. Her bir hizmetimiz, en zorlu koşullarda bile üstün performans sağlamak üzere tasarlanmıştır.",
            visionTitle: "Vizyonumuz",
            vision: "Global pazarda lider, güvenli ve yenilikçi vinç çözümleri sunan bir platform olmak.",
            features: {
                eco: { title: "Çevre Dostu", desc: "Sürdürülebilir teknolojiler" },
                quality: { title: "Kalite Güvencesi", desc: "ISO sertifikalı" },
                delivery: { title: "Hızlı Hizmet", desc: "7/24 destek" },
                support: { title: "Teknik Destek", desc: "Uzman ekip desteği" }
            }
        },
        statistics: {
            title: "Rakamlarla Poyraz Vinç",
            subtitle: "Güvenilir Ortağınız, Güvenli Çözümleriniz",
            description: "Poyraz Vinç olarak, sektörde edindiğimiz deneyim ve müşterilerimizin güveniyle, vinç ve kaldırma hizmetleri alanında lider konumumuzu sürdürüyoruz. Her projede güvenlik ve güvenilirlik sunuyoruz.",
            items: [
                { value: "500+", label: "Tamamlanan Proje" },
                { value: "99%", label: "Müşteri Memnuniyeti" },
                { value: "25+", label: "Hizmet Bölgesi" },
                { value: "20+", label: "Sektörde Yıl" }
            ]
        },
        team: {
            title: "Uzman Ekibimiz",
            subtitle: "Başarımızın arkasındaki güç: Adanmış ve deneyimli profesyonellerden oluşan ekibimiz.",
            members: [
                { name: "Mehmet Poyraz", role: "Genel Müdür", bio: "20 yıllık sektör tecrübesiyle şirketin stratejik yönünü belirliyor." },
                { name: "Ayşe Kaya", role: "Operasyon Direktörü", bio: "Tüm vinç operasyonlarının güvenli ve verimli yürütülmesine liderlik ediyor." },
                { name: "İbrahim Demir", role: "Satış ve Pazarlama Müdürü", bio: "Global pazarda müşteri ilişkilerini ve hizmet stratejilerini yönetiyor." },
                { name: "Zeynep Yıldız", role: "Güvenlik ve Kalite Yöneticisi", bio: "Tüm operasyonlarda güvenlik standartlarının uygulanmasını sağlıyor." }
            ],
            values: {
                innovation: { title: "İnovasyon", desc: "Sürekli teknoloji geliştirme ile sektörde öncü çözümler sunuyoruz." },
                quality: { title: "Kalite", desc: "Her hizmette en yüksek kalite standartlarını koruyarak müşteri memnuniyetini sağlıyoruz." },
                teamwork: { title: "Takım Çalışması", desc: "Güçlü ekip ruhumuzla birlikte çalışarak en iyi sonuçları elde ediyoruz." }
            }
        },
        services: {
            title: "Vinç Platformları",
            subtitle: "Kocaeli çevresinde satılık ve kiralık vinç platformları.",
            viewAllProducts: "Tüm Platformları Görüntüle",
            categories: [
                { name: "İnşaat Vinçleri", description: "Yüksek bina inşaatı, köprü ve altyapı projeleri için güçlü vinç çözümleri." },
                { name: "Endüstriyel Kaldırma", description: "Fabrika, depo ve lojistik merkezleri için ağır yük kaldırma hizmetleri." },
                { name: "Mobil Vinç Hizmetleri", description: "Acil ve geçici kaldırma işleri için hızlı ve esnek mobil vinç çözümleri." },
                { name: "Özel Proje Çözümleri", description: "Kompleks ve özel gereksinimleri olan projeler için özelleştirilmiş vinç hizmetleri." }
            ]
        },
        testimonials: {
            title: "Müşteri Görüşleri",
            subtitle: "Müşterilerimiz Poyraz Vinç kalitesini anlatıyor.",
            items: [
                { quote: "Poyraz Vinç'in hizmetleri, projelerimizde bize zaman ve maliyet tasarrufu sağladı. Güvenlik ve kalite gerçekten beklentilerimizin üzerinde.", name: "Ali Can", company: "Can İnşaat A.Ş." },
                { quote: "Endüstriyel kaldırma hizmetleri inanılmaz derecede profesyonel. Üretim hattımızda verimliliği artırdı ve hiç sorun yaşamadık.", name: "Deniz Akın", company: "Akın Endüstri" },
                { quote: "Mobil vinç hizmetleriyle acil projelerimizi başarıyla tamamladık. Ekip çok deneyimli ve güvenilir.", name: "Ece Yılmaz", company: "Yılmaz Lojistik" }
            ],
            trust: {
                quality: { title: "Kalite Garantisi", desc: "ISO sertifikalı hizmetler" },
                support: { title: "Teknik Destek", desc: "Uzman ekip desteği" },
                delivery: { title: "Hızlı Hizmet", desc: "7/24 hizmet" },
                satisfaction: { title: "Müşteri Memnuniyeti", desc: "%99 memnuniyet oranı" }
            }
        },
        locations: {
            title: "Hizmet Ağımız",
            subtitle: "Türkiye'nin her yerinde size yakınız.",
            address: "Merkez Ofis: İstanbul, Türkiye",
            phone: "+90 555 870 47 59",
            email: "info@poyrazvinc.com.tr",
            mapLink: "https://maps.app.goo.gl/example",
            form: {
                title: "Bizimle İletişime Geçin",
                nameLabel: "Ad Soyad",
                namePlaceholder: "Adınızı girin",
                emailLabel: "E-posta",
                emailPlaceholder: "E-posta adresinizi girin",
                subjectLabel: "Konu",
                subjectPlaceholder: "Mesaj konusu",
                messageLabel: "Mesaj",
                messagePlaceholder: "Mesajınızı yazın...",
                submit: "Mesaj Gönder"
            },
            global: {
                title: "Hizmet Varlığımız",
                countries: "Bölge",
                distributors: "Hizmet Noktası",
                support: "Destek",
                satisfaction: "Memnuniyet"
            }
        },
        footer: {
            description: "İnşaat sektörünün geleceğini, yüksek performanslı ve güvenli vinç çözümlerimizle şekillendiriyoruz.",
            pagesTitle: "Sayfalar",
            contactTitle: "İletişim",
            copyright: "Tüm hakları saklıdır.",
            links: [
                { name: "Gizlilik Politikası", href: "#" },
                { name: "Kullanım Şartları", href: "#" },
                { name: "Kariyer", href: "#" }
            ]
        }
    },
    en: {
        companyName: "Poyraz Crane Platform",
        tagline: "Lifting Strength, Building the Future.",
        navigation: [
            { name: "Home", href: "index.html#hero" },
            { name: "About", href: "hakkimizda.html" },
            { name: "Crane Platforms", href: "platformlar.html" },
            { name: "Contact", href: "iletisim.html" },
        ],
        hero: {
            title: "High-Performance Crane and Lifting Solutions",
            subtitle: "Reliability, innovation, and safety form the foundation of every service we provide. We offer the best lifting strength for your construction and industrial projects.",
            cta: "Discover Our Services",
            ctaSecondary: "About Us",
            ctaLink: "#services"
        },
        about: {
            title: "About Poyraz Crane",
            missionTitle: "Our Mission",
            mission: "Shaping the future of the construction industry with our high-performance and safe crane solutions. Reliability, innovation, and safety form the foundation of every service we provide.",
            expertiseTitle: "Our Expertise",
            expertise: "With over 20 years of experience, we offer a wide range of crane and lifting solutions specially designed for construction, industrial, and logistics sectors. Each of our services is designed to deliver superior performance even in the most demanding conditions.",
            visionTitle: "Our Vision",
            vision: "To be a leading, safe, and innovative crane solutions platform in the global market.",
            features: {
                eco: { title: "Eco-Friendly", desc: "Sustainable technologies" },
                quality: { title: "Quality Assurance", desc: "ISO certified" },
                delivery: { title: "Fast Service", desc: "24/7 support" },
                support: { title: "Technical Support", desc: "Expert team support" }
            }
        },
        statistics: {
            title: "Poyraz Crane by the Numbers",
            subtitle: "Your Trusted Partner, Safe Solutions",
            description: "As Poyraz Crane, we maintain our leading position in crane services with our industry experience and our customers' trust. We offer safety and reliability in every project.",
            items: [
                { value: "500+", label: "Completed Projects" },
                { value: "99%", label: "Customer Satisfaction" },
                { value: "25+", label: "Service Regions" },
                { value: "20+", label: "Years in Industry" }
            ]
        },
        team: {
            title: "Our Expert Team",
            subtitle: "The power behind our success: Our dedicated and experienced team of professionals.",
            members: [
                { name: "Mehmet Poyraz", role: "General Manager", bio: "Determines the company's strategic direction with 20 years of industry experience." },
                { name: "Ayşe Kaya", role: "Operations Director", bio: "Leads all crane operations ensuring safety and efficiency." },
                { name: "Ibrahim Demir", role: "Sales and Marketing Manager", bio: "Manages customer relations and service strategies in the global market." },
                { name: "Zeynep Yildiz", role: "Safety and Quality Manager", bio: "Ensures safety standards are applied in all operations." }
            ],
            values: {
                innovation: { title: "Innovation", desc: "We offer pioneering solutions in the industry through continuous technology development." },
                quality: { title: "Quality", desc: "We ensure customer satisfaction by maintaining the highest quality standards in every service." },
                teamwork: { title: "Teamwork", desc: "We achieve the best results by working together with our strong team spirit." }
            }
        },
        services: {
            title: "Crane Platforms",
            subtitle: "Buy and rent crane platforms in the Kocaeli region.",
            viewAllProducts: "View All Platforms",
            categories: [
                { name: "Construction Cranes", description: "Powerful crane solutions for high-rise buildings, bridges, and infrastructure projects." },
                { name: "Industrial Lifting", description: "Heavy load lifting services for factories, warehouses, and logistics centers." },
                { name: "Mobile Crane Services", description: "Fast and flexible mobile crane solutions for emergency and temporary lifting jobs." },
                { name: "Special Project Solutions", description: "Customized crane services for complex and special requirement projects." }
            ]
        },
        testimonials: {
            title: "Customer Testimonials",
            subtitle: "Our customers talk about Poyraz Crane quality.",
            items: [
                { quote: "Poyraz Crane's services saved us time and cost in our projects. Safety and quality truly exceeded our expectations.", name: "Ali Can", company: "Can Construction Inc." },
                { quote: "Their industrial lifting services are incredibly professional. It increased efficiency on our production line and we had no issues.", name: "Deniz Akin", company: "Akin Industry" },
                { quote: "We successfully completed our emergency projects with their mobile crane services. The team is very experienced and reliable.", name: "Ece Yilmaz", company: "Yilmaz Logistics" }
            ],
            trust: {
                quality: { title: "Quality Guarantee", desc: "ISO certified services" },
                support: { title: "Technical Support", desc: "Expert team support" },
                delivery: { title: "Fast Service", desc: "24/7 service" },
                satisfaction: { title: "Customer Satisfaction", desc: "99% satisfaction rate" }
            }
        },
        locations: {
            title: "Our Service Network",
            subtitle: "We are close to you throughout Turkey.",
            address: "Head Office: Istanbul, Turkey",
            phone: "+90 555 870 47 59",
            email: "info@poyrazvinc.com.tr",
            mapLink: "https://maps.app.goo.gl/example",
            form: {
                title: "Get in Touch",
                nameLabel: "Full Name",
                namePlaceholder: "Enter your name",
                emailLabel: "Email",
                emailPlaceholder: "Enter your email",
                subjectLabel: "Subject",
                subjectPlaceholder: "Message subject",
                messageLabel: "Message",
                messagePlaceholder: "Write your message...",
                submit: "Send Message"
            },
            global: {
                title: "Our Service Presence",
                countries: "Region",
                distributors: "Service Point",
                support: "Support",
                satisfaction: "Satisfaction"
            }
        },
        footer: {
            description: "Shaping the future of the construction industry with our high-performance and safe crane solutions.",
            pagesTitle: "Pages",
            contactTitle: "Contact",
            copyright: "All rights reserved.",
            links: [
                { name: "Privacy Policy", href: "#" },
                { name: "Terms of Use", href: "#" },
                { name: "Careers", href: "#" }
            ]
        }
    }
};

// Başlangıç dili: URL (?lang=tr|en) -> tarayıcı dili -> TR
function getInitialLanguage() {
    try {
        const params = new URLSearchParams(window.location.search);
        const urlLang = params.get('lang');
        if (urlLang === 'tr' || urlLang === 'en') return urlLang;
        const browserLang = (navigator.language || navigator.userLanguage || 'tr').toLowerCase();
        return browserLang.startsWith('tr') ? 'tr' : 'en';
    } catch (_) {
        return 'en';
    }
}

const initialLanguage = getInitialLanguage();
