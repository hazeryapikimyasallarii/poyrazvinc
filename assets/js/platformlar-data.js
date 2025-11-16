// Poyraz Vinç Platformu - Vinç Platformları Veri Tabanı
// Kocaeli çevresinde satılık ve kiralık vinç platformları

// Kategoriler
const categories = [
    { id: 'construction', name: 'İnşaat Vinçleri', nameEn: 'Construction Cranes' },
    { id: 'industrial', name: 'Endüstriyel Kaldırma', nameEn: 'Industrial Lifting' },
    { id: 'mobile', name: 'Mobil Vinç Hizmetleri', nameEn: 'Mobile Crane Services' },
    { id: 'special', name: 'Özel Proje Çözümleri', nameEn: 'Special Project Solutions' }
];

// Vinç Platformları Veri Tabanı
const platformsData = [
    {
        id: 'platform-001',
        name: 'Liebherr LTM 1200-5.1',
        nameEn: 'Liebherr LTM 1200-5.1',
        category: 'construction',
        image: './assets/images/platforms/liebherr-ltm-1200.jpg',
        shortDescription: 'Yüksek bina inşaatı ve köprü projelerine uygun 200 ton kapasiteli mobil vinç',
        shortDescriptionEn: 'Mobile crane with 200-ton capacity suitable for high-rise construction and bridge projects',
        description: 'Liebherr LTM 1200-5.1, 200 ton kaldırma kapasitesi ile yüksek bina inşaatı, köprü ve altyapı projelerine ideal çözüm sunar. Kompakt tasarımı sayesinde dar alanlarda da kullanılabilir.',
        descriptionEn: 'The Liebherr LTM 1200-5.1 with 200-ton lifting capacity is an ideal solution for high-rise construction, bridge and infrastructure projects. Its compact design allows use in tight spaces.',
        capacity: '200 ton',
        capacityEn: '200 tons',
        maxHeight: '60 m',
        maxHeightEn: '60 m',
        year: 2022,
        condition: 'Satılık',
        conditionEn: 'For Sale',
        price: '₺2.500.000',
        priceEn: '$85,000',
        location: 'Kocaeli, Gebze',
        locationEn: 'Kocaeli, Gebze',
        features: [
            'Yüksek kaldırma kapasitesi',
            'Kompakt tasarım',
            'Otomatik stabilizasyon sistemi',
            'Düşük yakıt tüketimi',
            'Kolay taşınabilirlik'
        ],
        featuresEn: [
            'High lifting capacity',
            'Compact design',
            'Automatic stabilization system',
            'Low fuel consumption',
            'Easy transportability'
        ],
        applications: [
            'Yüksek bina inşaatı',
            'Köprü projeleri',
            'Altyapı çalışmaları',
            'Endüstriyel tesisler',
            'Enerji projeleri'
        ],
        applicationsEn: [
            'High-rise construction',
            'Bridge projects',
            'Infrastructure works',
            'Industrial facilities',
            'Energy projects'
        ],
        technicalSpecs: {
            engine: 'Diesel, 6 silindir',
            engineEn: 'Diesel, 6 cylinder',
            weight: '120 ton',
            weightEn: '120 tons',
            dimensions: '18m x 2.5m x 3.8m',
            dimensionsEn: '18m x 2.5m x 3.8m',
            maxSpeed: '80 km/h',
            maxSpeedEn: '80 km/h'
        },
        contact: {
            name: 'Poyraz Vinç Platformu',
            phone: '+90 262 XXX XXXX',
            email: 'info@poyrazvinc.com'
        }
    },
    {
        id: 'platform-002',
        name: 'Tadano GR-600XL',
        nameEn: 'Tadano GR-600XL',
        category: 'industrial',
        image: './assets/images/platforms/tadano-gr-600.jpg',
        shortDescription: 'Endüstriyel kaldırma işleri için 60 ton kapasiteli kompakt vinç',
        shortDescriptionEn: 'Compact crane with 60-ton capacity for industrial lifting operations',
        description: 'Tadano GR-600XL, 60 ton kaldırma kapasitesi ile fabrika, depo ve lojistik merkezlerinde ağır yük kaldırma işlerine uygun. Dar alanlarda maneuvrabilite sağlar.',
        descriptionEn: 'The Tadano GR-600XL with 60-ton capacity is suitable for heavy load lifting in factories, warehouses and logistics centers. Provides maneuverability in tight spaces.',
        capacity: '60 ton',
        capacityEn: '60 tons',
        maxHeight: '45 m',
        maxHeightEn: '45 m',
        year: 2021,
        condition: 'Kiralık',
        conditionEn: 'For Rent',
        price: '₺15.000/ay',
        priceEn: '$500/month',
        location: 'Kocaeli, İzmit',
        locationEn: 'Kocaeli, Izmit',
        features: [
            'Kompakt tasarım',
            'Yüksek stabilite',
            'Hızlı kurulum',
            'Düşük bakım maliyeti',
            'Çevre dostu motor'
        ],
        featuresEn: [
            'Compact design',
            'High stability',
            'Quick setup',
            'Low maintenance cost',
            'Eco-friendly engine'
        ],
        applications: [
            'Fabrika operasyonları',
            'Depo yönetimi',
            'Lojistik merkezleri',
            'Ağır makine kurulumu',
            'Endüstriyel bakım'
        ],
        applicationsEn: [
            'Factory operations',
            'Warehouse management',
            'Logistics centers',
            'Heavy machinery installation',
            'Industrial maintenance'
        ],
        technicalSpecs: {
            engine: 'Diesel, 4 silindir',
            engineEn: 'Diesel, 4 cylinder',
            weight: '45 ton',
            weightEn: '45 tons',
            dimensions: '12m x 2.8m x 3.2m',
            dimensionsEn: '12m x 2.8m x 3.2m',
            maxSpeed: '60 km/h',
            maxSpeedEn: '60 km/h'
        },
        contact: {
            name: 'Poyraz Vinç Platformu',
            phone: '+90 262 XXX XXXX',
            email: 'info@poyrazvinc.com'
        }
    },
    {
        id: 'platform-003',
        name: 'Zoomlion QY25V',
        nameEn: 'Zoomlion QY25V',
        category: 'mobile',
        image: './assets/images/platforms/zoomlion-qy25.jpg',
        shortDescription: 'Acil ve geçici kaldırma işleri için 25 ton kapasiteli mobil vinç',
        shortDescriptionEn: 'Mobile crane with 25-ton capacity for emergency and temporary lifting jobs',
        description: 'Zoomlion QY25V, 25 ton kaldırma kapasitesi ile acil durum müdahalesi ve geçici kaldırma işlerine hızlı çözüm sunar. Kolay taşınabilir ve hızlı kurulumu ile tercih edilir.',
        descriptionEn: 'The Zoomlion QY25V with 25-ton capacity provides quick solutions for emergency response and temporary lifting operations. Preferred for easy transportability and quick setup.',
        capacity: '25 ton',
        capacityEn: '25 tons',
        maxHeight: '35 m',
        maxHeightEn: '35 m',
        year: 2023,
        condition: 'Satılık',
        conditionEn: 'For Sale',
        price: '₺850.000',
        priceEn: '$28,500',
        location: 'Kocaeli, Körfez',
        locationEn: 'Kocaeli, Körfez',
        features: [
            'Hızlı kurulum',
            'Kolay taşınabilirlik',
            'Düşük işletme maliyeti',
            'Geniş görüş açısı',
            'Otomatik güvenlik sistemi'
        ],
        featuresEn: [
            'Quick setup',
            'Easy transportability',
            'Low operating cost',
            'Wide viewing angle',
            'Automatic safety system'
        ],
        applications: [
            'Acil müdahale',
            'Geçici kaldırma',
            'Küçük inşaat projeleri',
            'Bakım ve onarım',
            'Etkinlik kurulumu'
        ],
        applicationsEn: [
            'Emergency response',
            'Temporary lifting',
            'Small construction projects',
            'Maintenance and repair',
            'Event setup'
        ],
        technicalSpecs: {
            engine: 'Diesel, 4 silindir',
            engineEn: 'Diesel, 4 cylinder',
            weight: '18 ton',
            weightEn: '18 tons',
            dimensions: '10m x 2.5m x 3m',
            dimensionsEn: '10m x 2.5m x 3m',
            maxSpeed: '70 km/h',
            maxSpeedEn: '70 km/h'
        },
        contact: {
            name: 'Poyraz Vinç Platformu',
            phone: '+90 262 XXX XXXX',
            email: 'info@poyrazvinc.com'
        }
    },
    {
        id: 'platform-004',
        name: 'Manitowoc 18000',
        nameEn: 'Manitowoc 18000',
        category: 'special',
        image: './assets/images/platforms/manitowoc-18000.jpg',
        shortDescription: 'Kompleks projelere uygun 500 ton kapasiteli özel vinç sistemi',
        shortDescriptionEn: 'Special crane system with 500-ton capacity suitable for complex projects',
        description: 'Manitowoc 18000, 500 ton kaldırma kapasitesi ile en kompleks ve özel gereksinimleri olan projelere çözüm sunar. Modüler tasarımı sayesinde farklı konfigürasyonlara uyarlanabilir.',
        descriptionEn: 'The Manitowoc 18000 with 500-ton capacity provides solutions for the most complex and special requirement projects. Its modular design can be adapted to different configurations.',
        capacity: '500 ton',
        capacityEn: '500 tons',
        maxHeight: '100 m',
        maxHeightEn: '100 m',
        year: 2020,
        condition: 'Kiralık',
        conditionEn: 'For Rent',
        price: '₺50.000/ay',
        priceEn: '$1,700/month',
        location: 'Kocaeli, Dilovası',
        locationEn: 'Kocaeli, Dilovası',
        features: [
            'Yüksek kapasiteli',
            'Modüler tasarım',
            'Gelişmiş kontrol sistemi',
            'Maksimum güvenlik',
            'Profesyonel operatör desteği'
        ],
        featuresEn: [
            'High capacity',
            'Modular design',
            'Advanced control system',
            'Maximum safety',
            'Professional operator support'
        ],
        applications: [
            'Mega projeler',
            'Ağır endüstriyel kurulum',
            'Özel mühendislik çalışmaları',
            'Petro-kimya tesisleri',
            'Enerji üretim tesisleri'
        ],
        applicationsEn: [
            'Mega projects',
            'Heavy industrial installation',
            'Special engineering works',
            'Petrochemical facilities',
            'Power generation facilities'
        ],
        technicalSpecs: {
            engine: 'Diesel, 8 silindir',
            engineEn: 'Diesel, 8 cylinder',
            weight: '350 ton',
            weightEn: '350 tons',
            dimensions: '25m x 3.5m x 4.5m',
            dimensionsEn: '25m x 3.5m x 4.5m',
            maxSpeed: '50 km/h',
            maxSpeedEn: '50 km/h'
        },
        contact: {
            name: 'Poyraz Vinç Platformu',
            phone: '+90 262 XXX XXXX',
            email: 'info@poyrazvinc.com'
        }
    }
];

// Kategoriye göre platformları getir
function getPlatformsByCategory(categoryId) {
    if (categoryId === 'all') {
        return platformsData;
    }
    return platformsData.filter(platform => platform.category === categoryId);
}

// ID'ye göre platform getir
function getPlatformById(platformId) {
    return platformsData.find(platform => platform.id === platformId);
}

// İlgili platformları getir (aynı kategoride, belirtilen sayıda)
function getRelatedPlatforms(platformId, count = 6) {
    const currentPlatform = getPlatformById(platformId);
    if (!currentPlatform) return [];
    
    const related = platformsData.filter(p => 
        p.category === currentPlatform.category && p.id !== platformId
    );
    
    return related.slice(0, count);
}

