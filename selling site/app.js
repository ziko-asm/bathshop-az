const products = [
    {
        id: 1,
        name: "Cemsan Elektrik Ani Su Qızdırıcısı – C3300",
        category: "heater",
        price: 100.00,
        image: "mehsul1.jpeg",
        phone: "077-611-02-33",
        specs: [
            "Növ: Elektrik ani su qızdırıcısı",
            "Marka/Model: Cemsan C3300",
            "Korpus: Kompakt divara quraşdırılan dizayn, ağ rəng",
            "İdarəetmə: Ön paneldə iki fırlanan düymə (temperatur və axın/sürət tənzimlənməsi)",
            "Göstəricilər: İstilik səviyyəsi üçün çoxpilləli LED işıqlar",
            "Qoşulma: Aşağı hissədən iki su xətti çıxışı üçün giriş/çıxış",
            "İstifadə sahəsi: Hamam, mətbəx və ya isti suya ehtiyac olan nöqtələrdə ani qızdırma",
            "Üstünlüklər: Suyu dərhal qızdırır, yerə qənaət edən quruluş, sadə və intuitiv idarəetmə"
        ]
    },
    {
        id: 2,
        name: "Termal İki Konturlu Qaz Kombisi",
        category: "kombi",
        price: 550.00,
        image: "mehsul2.jpeg",
        phone: "077-611-02-33",
        specs: [
            "Növ: Divardan asılan iki konturlu qaz qazanı (Kombi)",
            "Marka: Termal",
            "Funksiyalar: İsitmə və məişət isti su təminatı (iki ayrı kontur)",
            "İdarəetmə Paneli: Qara rəngli mərkəzi panel, mexaniki tənzimləmə üçün 2 fırladıcı düymə",
            "Göstəricilər: Sistem təzyiqini göstərən analoq manometr və işıqlı status indikatorları",
            "Dizayn: Ağ korpus, kompakt və şkafa/divara uyğun səliqəli görünüş",
            "Uyğunluq: Mərkəzi isitmə radiator sistemləri, mənzillər və ofislər üçün fasiləsiz isti su"
        ]
    },
    {
        id: 3,
        name: "CARDINAL Qazla İşləyən Su Qızdırıcısı – 36 kW",
        category: "heater",
        price: 115.00,
        image: "mehsul3.jpeg",
        phone: "077-611-02-33",
        specs: [
            "Növ: Qazla işləyən su qızdırıcısı (Kalonka)",
            "Marka: CARDINAL",
            "Güc: 36 kW – mənzil və fərdi evlərdə sürətli və sabit isti su təminatı",
            "İdarəetmə Paneli: İki fırlanma düyməsi (alov/istilik tənzimləməsi və su axını)",
            "Göstəricilər: Ortada rəqəmsal LED göstərici",
            "Mexaniki tənzimləmə: İsti-soyuq dərəcə və alov gücünü dəqiq seçmək imkanı",
            "Dizayn: Qapalı, kompakt təkqapılı korpus, divara asma üçün uyğun",
            "İstifadə sahəsi: Məişətdə davamlı isti su ehtiyacı olan mətbəx və hamamlar"
        ]
    },
    {
        id: 4,
        name: "ECOTHERM Divar Tipli Su Qızdırıcısı – 36L",
        category: "heater",
        price: 155.00,
        image: "mehsul4.jpeg",
        phone: "077-611-02-33",
        specs: [
            "Növ: Divar tipli su qızdırıcısı",
            "Marka: ECOTHERM",
            "Tutum: 36 litr",
            "İdarəetmə: Rəqəmsal LED displey və toxunma düymələri (On/Off, temperaturu artır/azalt)",
            "Rejimlər: “Keep warm / heating” göstəriciləri ilə iş rejimləri",
            "Üstünlüklər: Enerji effektivliyi etiketi (yüksək sinif), təhlükəsiz və davamlı iş prinsipi",
            "Texniki xüsusiyyət: Mis/bronz boru sistemi",
            "İstifadə sahəsi: Mətbəx və ya hamamda sabit isti su təminatı"
        ]
    },
    {
        id: 5,
        name: "DemirDöküm Qazla İşləyən Su Qızdırıcısı – 32L",
        category: "heater",
        price: 100.00,
        image: "mehsul5.jpeg",
        phone: "077-611-02-33",
        description: "Hamam, mətbəx və kottec tipli məkanlarda fasiləsiz isti su ehtiyacı üçün praktik həll. DemirDöküm brendinin etibarlı performansı və klassik ağ dizayn.",
        specs: [
            "Yüksək tutum: 32 litr/dəqiqəyə qədər axın",
            "Qış / Yay rejimi seçimi",
            "Qaz alovu və su temperaturu tənzimlənməsi",
            "Rəqəmsal °C göstərici ekranı",
            "Aşağı su təzyiqində işləmə mexanizmi"
        ]
    },
    {
        id: 6,
        name: "NEOterm Divar Tipli Qaz Kombi Qazanı",
        category: "kombi",
        price: 620.00,
        phone: "077-611-02-33",
        image: "mehsul6.jpeg",
        description: "Məişətdə mənzil və ofislərin mərkəzi istilik və isti su təminatı üçün uyğun, səmərəli və rahat idarə olunan kombi.",
        specs: [
            "İki konturlu sistem (istilik və isti su)",
            "Rəqəmsal LCD ekran və fırladıcı tənzimləyicilər",
            "Wi-Fi dəstəyi ilə uzaqdan idarəetmə imkanı",
            "Təhlükəsizlik sistemləri və diaqnostika",
            "Qapalı yanma kamerası və yığcam korpus"
        ]
    },
    {
        id: 13,
        name: "GÜVEN Qazla İşləyən Su Qızdırıcısı – 32L",
        category: "heater",
        price: 120.00,
        image: "mehsul13.jpeg",
        phone: "077-611-02-33",
        description: "GÜVEN markalı şaquli, divar tipli ani su qızdırıcısı: 32L göstəricisi, mexaniki nizamlayıcılar və rəqəmsal displey.",
        specs: [
            "Güclü 32 litr/dəq axın performansı",
            "Qara metal korpus, ön paneldə LED temperatur göstəricisi (°C)",
            "Qaz alovu tənzimləyicisi (Min–Max)",
            "Su temperaturu tənzimləyicisi (Low–High)",
            "Fəsil rejimi seçimi: Winter / Summer (Qış / Yay)",
            "Stabil və sürətli qızdırma üçün ani tip su qızdırma sistemi",
            "Enerji etiketli model",
            "Qaz, su və baca qoşulmaları üçün alt hissədə standart giriş-çıxışlar",
            "Mətbəx və hamam xətləri üçün davamlı isti su təminatı",
            "Səssiz işləmə və dəqiq temperatur nəzarəti"
        ]
    },
    {
        id: 14,
        name: "DemirDöküm Qazla İşləyən Su Qızdırıcısı – 24L",
        category: "heater",
        price: 145.00,
        image: "mehsul14.jpeg",
        phone: "077-611-02-33",
        description: "Məişətdə gündəlik isti su tələbatı üçün praktik həll. Mətbəx və vanna otaqları üçün uyğundur, istifadəsi sadədir, temperaturu paneldən tez tənzimləməyə imkan verir.",
        specs: [
            "24L – eyni anda bir neçə nöqtədə isti su tələbatını qarşılayır",
            "Rəqəmsal idarəetmə paneli və LED göstərici – temperaturun dəqiq tənzimlənməsi",
            "“Smart Thermostat” funksiyası – sabit su temperaturu üçün avtomatik nəzarət",
            "Tüstü borusu və çıxış sistemi komplektdə – effektiv havalandırma",
            "Qaz, soyuq və isti su giriş/çıxışları üçün rənglənmiş birləşmələr – quraşdırmanı asanlaşdırır",
            "Elektrik qoşulması üçün hazır şnur",
            "Enerji etiketli dizayn – qənaətli işləmə",
            "Sakit işləmə üçün fanlı konstruksiya"
        ]
    },
    {
        id: 15,
        name: "Y.A.Ş. Qazla İşləyən Su Qızdırıcısı – 32L",
        category: "heater",
        price: 150.00,
        image: "mehsul15.jpeg",
        phone: "077-611-02-33",
        description: "Kompakt korpusda ağıllı termostat və elektron idarəetmə ilə sabit temperaturda isti su təmin edən 32 litrlik qaz su qızdırıcısı. Enerji səmərəli və təhlükəsiz işləmə.",
        specs: [
            "32L",
            "Enerji etiketi: yüksək səmərəlilik sinfi",
            "Rəqəmsal idarəetmə paneli: LED göstərici, Up/Down düymələri, ON/OFF",
            "Smart Thermostat: suyun temperaturunu dəqiq tənzimləmə",
            "Təhlükəsiz iş rejimi",
            "Davamlı konstruksiya: bərk korpus, bronza boru",
            "Quraşdırma: yuxarı baca çıxışı ilə divardan asılan dizayn",
            "İstifadə sahəsi: mənzil, ofis və kiçik obyektlərdə fasiləsiz isti su tələbatı üçün"
        ]
    },
    {
        id: 8,
        name: "Su Nasosu – Təzyiq Avtomatı və Manometrli",
        category: "nasos",
        price: 65.00,
        image: "mehsul8.jpeg",
        phone: "077-611-02-33",
        description: "Məişət və kiçik təsərrüfatlarda sabit su təzyiqi üçün praktik həll.",
        specs: [
            "Tip: Mərkəzdənqaçma (centrifugal) su nasosu",
            "Komplektasiya: Üstündə avtomatik təzyiq nəzarət bloku (press-control) və analoq manometr",
            "Tətbiq sahələri: Həyət evi və bağ su təchizatı, quyudan/xətdən su qaldırma, hidrofor sistemi, suvarma, kiçik emalatxana və servis xətləri",
            "Avtomatik start/stop: Krandan su açıldıqda işə düşür, bağlandıqda sönür",
            "Quru işdən qorunma (dry-run protection)",
            "İnteqrə manometr ilə təzyiqin vizual nəzarəti",
            "Üstünlüklər: Sakit və səmərəli işləmə, sabit təzyiqdə su verilişi",
            "Korpus: Metal korpus, möhkəm flanş ayaqları ilə sabit quraşdırma",
            "Qoşulma: Standart elektrik şəbəkəsi (1 faza); nasos gövdəsində giriş/çıxış yivli birləşmələr",
            "Quraşdırma məsləhətləri: Giriş xəttinə geri dönməyən klapan və qabaq filtr qoyun; nasosu ilk işə salmadan əvvəl su ilə doldurun (priming); donmadan və birbaşa yağışdan qorunan yerdə yerləşdirin"
        ]
    },
    {
        id: 9,
        name: "Markus Avtomatik Nasos İdarəetmə Bloku (Press-kontrol) – Manometrlə",
        category: "nasos",
        price: 25.00,
        image: "mehsul9.jpeg",
        phone: "077-611-02-33",
        description: "Nasosu suyun təzyiqinə və axınına görə avtomatik işə salır və dayandırır. Komplektə avtomatik idarəetmə bloku və inteqrə olunmuş manometr daxildir.",
        specs: [
            "Brend: Markus",
            "Avtomatik start/stop: suyun təzyiqi və axınına görə nasosu avtomatik işə salır və dayandırır",
            "Üzərində analoq manometr: təzyiqi real vaxtda izləmə imkanı (0–10 bar şkalalı)",
            "Giriş/çıxış birləşmələri: standart yivli qoşulma",
            "Qoruma funksiyaları: quru işləməyə qarşı müdafiə, geri axının qarşısını alma",
            "CE nişanlaması",
            "Korpus: möhkəm plastik və metal birləşmələr, üst hissə mavi qoruyucu başlıqla",
            "Tətbiq sahəsi: məişət su təchizatı, bağ suvarma sistemləri, artezian və quyudibi nasoslarının idarə edilməsi",
            "Montaj: şaquli xəttə asan inteqrasiya, elektrik qoşulması üçün yan konnektor",
            "Üstünlüklər: sabit təzyiq və fasiləsiz su axını, nasosun ömrünü uzadan qoruma mexanizmləri, manometrlə rahat nəzarət"
        ]
    },
    {
        id: 10,
        name: "Mərkəzdənqaçma Tipli Elektrik Su Nasosu",
        category: "nasos",
        price: 120.00,
        image: "mehsul10.jpeg",
        phone: "077-611-02-33",
        description: "Fərdi evlər, bağlar və kiçik emalatxanalar üçün etibarlı, sabit təzyiqli su nasosu.",
        specs: [
            "Tətbiq sahələri: suvarma, su təchizatı, quyudan su qaldırma, hidrofor sistemləri, çən və hovuzların doldurulması/boşaldılması, kiçik sənaye ehtiyacları",
            "Korpus: möhkəm metal gövdə, korroziyaya davamlı rəngləmə",
            "Mühərrik: hava ilə soyudulan elektrik mühərriki; səssiz və sabit işləmə üçün ventilyasiya kanatlı quruluş",
            "Hidravlik hissə: önda giriş (sorma), yuxarıda çıxış (tullama); hava buraxma üçün yuxarı tıxac, aşağıda drenaj tıxacı",
            "Montaj: sabit alt dayaqlar sayəsində üfüqi quraşdırma; elektrik qoşulması üçün yuxarı qoruyucu qutu",
            "Üstünlüklər: sabit təzyiq, uzunmüddətli dayanıqlılıq, asan servis, standart ölçülü ehtiyat hissələri",
            "Uyğun mayelər: təmiz və zəif çirklənmiş soyuq/ilıq su; kimyəvi aqressiv olmayan məhlullar",
            "İstifadə tövsiyələri: ilk işə salmada nasosu su ilə doldurun; quru işlətməyin; filtr və klapan performansı artırır"
        ]
    },
    {
        id: 11,
        name: "Su Nasosu 5M 53-31 (Sarı) – 1100 W",
        category: "nasos",
        price: 320.00,
        image: "mehsul11.jpeg",
        phone: "077-611-02-33",
        specs: [
            "Model: 5M 53-31",
            "Güc: 1100 Vt",
            "Material: Metal"
        ]
    },
    {
        id: 12,
        name: "Markuces MKP62 Su Nasosu",
        category: "nasos",
        price: 40.00,
        image: "mehsul12.jpeg",
        phone: "077-611-02-33",
        description: "Həyət və bağların suvarılması, quyudan və ya su çənindən suyun qaldırılması, ev təsərrüfatında təmiz suyun dövriyyəsi üçün. Kompakt korpus, aşağı enerji sərfiyyatı və sabit təzyiq.",
        specs: [
            "Brend: Markuces",
            "Model: MKP62",
            "Güc: 0.37 kW (0.5 HP)",
            "Maks. hündürlük (lift): 40 m",
            "Maks. su sərfi: 40 L/dəq",
            "Sürət: 2850 dövr/dəq",
            "Gərginlik/Frekans: 220V / 50Hz",
            "Mühafizə sinfi: IP44",
            "Davamlı rejimdə işləmə üçün nəzərdə tutulub",
            "Kondensator: 10 μF, 450V",
            "Cərəyan: In 2.5 A, 650 W max",
            "İzolyasiya sinfi: B",
            "CE sertifikatlı",
            "İstehsal: P.R.C"
        ]
    }
];

// ---------- Yaddaş (gizli rejimdə localStorage xəta verə bilər) ----------
function readStore(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}
function writeStore(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* səbət yalnız bu səhifədə qalır */ }
}

// Səbət localStorage-dan oxunur; qiymətlər həmişə cari məhsul siyahısından yenilənir
let cart = (() => {
    try {
        const saved = JSON.parse(readStore('bathshop_cart')) || [];
        return saved
            .map(item => {
                const fresh = item && products.find(p => p.id === item.id);
                const qty = Math.min(99, Math.max(1, Math.floor(Number(item && item.qty)) || 1));
                return fresh ? { ...fresh, qty } : null;
            })
            .filter(Boolean);
    } catch (e) {
        return [];
    }
})();
let currentCategory = 'all';
let currentLang = 'az';

const BACKEND_URL = "https://bathshop-api.onrender.com";
const SHOP_WHATSAPP = "994776110233";

// Tərcümələr lüğəti (AZ, EN, RU)
const translations = {
    az: {
        pageTitle: "bathshop.az - Hamam və Banyo Məhsulları",
        heroTitle: "Eviniz üçün Ən Keyfiyyətli Banyo Məhsulları",
        heroSub: "Bakı daxili sürətli çatdırılma və rəsmi zəmanət | Əlaqə: 077 611 02 33",
        badge1: "Sürətli Çatdırılma",
        badge2: "Rəsmi Zəmanət",
        badge3: "Orijinal Məhsullar",
        productsTitle: "Məhsullarımız",
        filterAll: "Hamısı",
        filterHeater: "Qızdırıcılar",
        filterKombi: "Kombilər",
        filterNasos: "Su nasosları",
        detailsBtn: "Ətraflı",
        addToCart: "Səbətə at",
        cartTitle: "Səbətiniz",
        cartEmpty: "Səbətiniz hazırda boşdur.",
        totalLabel: "Cəmi məbləğ:",
        nameLabel: "Ad və Soyadınız:",
        namePlaceholder: "Məs: Əli Əliyev",
        phoneLabel: "Əlaqə nömrəniz:",
        phoneHint: n => `Nömrəni kodsuz daxil edin (${n} rəqəm)`,
        completeBtn: "Sifarişi Təsdiq Et",
        sendingBtn: "Göndərilir...",
        locationText: "Bakı, Azərbaycan",
        toastAdded: "Məhsul səbətə əlavə edildi!",
        contactPhone: "Əlaqə nömrəsi:",
        specsTitle: "Texniki xüsusiyyətlər və üstünlüklər:",
        errEmpty: "Səbətiniz boşdur!",
        errName: "Lütfən ad və soyadınızı düzgün daxil edin!",
        errPhone: n => `Nömrə dəqiq ${n} rəqəmdən ibarət olmalıdır!`,
        errServer: "Sifarişi saytdan göndərmək alınmadı. Eyni sifarişi bir toxunuşla WhatsApp-dan göndərə bilərsiniz:",
        waOrderBtn: "Sifarişi WhatsApp-dan göndər",
        successTitle: "Sifarişiniz uğurla qəbul edildi!",
        successDesc: "Tezliklə nümayəndəmiz sizinlə əlaqə saxlayacaq.",
        closeBtn: "Bağla",
        removeBtn: "Sil",
        lessBtn: "Azalt",
        moreBtn: "Artır",
        langLabel: "Dil",
        codeLabel: "Ölkə kodu",
        waTitle: "WhatsApp ilə əlaqə",
        footerRights: "Bütün hüquqlar qorunur.",
        footerContact: "Əlaqə:",
        footerCredit: "Sayt sifarişi və digər sayt nümunələrini görmək üçün:"
    },
    en: {
        pageTitle: "bathshop.az - Bathroom and Heating Products",
        heroTitle: "Best Quality Bathroom Products for Your Home",
        heroSub: "Fast delivery within Baku & official warranty | Contact: 077 611 02 33",
        badge1: "Fast Delivery",
        badge2: "Official Warranty",
        badge3: "Original Products",
        productsTitle: "Our Products",
        filterAll: "All",
        filterHeater: "Heaters",
        filterKombi: "Boilers",
        filterNasos: "Water pumps",
        detailsBtn: "Details",
        addToCart: "Add to Cart",
        cartTitle: "Your Cart",
        cartEmpty: "Your cart is currently empty.",
        totalLabel: "Total amount:",
        nameLabel: "Full Name:",
        namePlaceholder: "Ex: Ali Aliyev",
        phoneLabel: "Your Phone Number:",
        phoneHint: n => `Enter the number without the code (${n} digits)`,
        completeBtn: "Confirm Order",
        sendingBtn: "Sending...",
        locationText: "Baku, Azerbaijan",
        toastAdded: "Added to cart!",
        contactPhone: "Phone:",
        specsTitle: "Specifications and advantages:",
        errEmpty: "Your cart is empty!",
        errName: "Please enter your full name!",
        errPhone: n => `The number must have exactly ${n} digits!`,
        errServer: "The order could not be sent from the site. You can send the same order on WhatsApp with one tap:",
        waOrderBtn: "Send the order on WhatsApp",
        successTitle: "Your order has been received!",
        successDesc: "Our representative will contact you shortly.",
        closeBtn: "Close",
        removeBtn: "Remove",
        lessBtn: "Decrease",
        moreBtn: "Increase",
        langLabel: "Language",
        codeLabel: "Country code",
        waTitle: "Contact us on WhatsApp",
        footerRights: "All rights reserved.",
        footerContact: "Contact:",
        footerCredit: "To order a website and see more examples:"
    },
    ru: {
        pageTitle: "bathshop.az - Товары для ванной и отопления",
        heroTitle: "Лучшие товары для ванной для вашего дома",
        heroSub: "Быстрая доставка по Баку и официальная гарантия | Контакты: 077 611 02 33",
        badge1: "Быстрая доставка",
        badge2: "Официальная гарантия",
        badge3: "Оригинальные товары",
        productsTitle: "Наши товары",
        filterAll: "Все",
        filterHeater: "Водонагреватели",
        filterKombi: "Котлы (Комби)",
        filterNasos: "Водяные насосы",
        detailsBtn: "Подробнее",
        addToCart: "В корзину",
        cartTitle: "Ваша корзина",
        cartEmpty: "Ваша корзина пуста.",
        totalLabel: "Итого:",
        nameLabel: "Имя и Фамилия:",
        namePlaceholder: "Пример: Али Алиев",
        phoneLabel: "Номер телефона:",
        phoneHint: n => `Введите номер без кода (цифр: ${n})`,
        completeBtn: "Подтвердить заказ",
        sendingBtn: "Отправляется...",
        locationText: "Баку, Азербайджан",
        toastAdded: "Товар добавлен в корзину!",
        contactPhone: "Телефон:",
        specsTitle: "Технические характеристики и преимущества:",
        errEmpty: "Ваша корзина пуста!",
        errName: "Пожалуйста, введите имя и фамилию!",
        errPhone: n => `Номер должен содержать ровно ${n} цифр!`,
        errServer: "Не удалось отправить заказ с сайта. Этот же заказ можно отправить в WhatsApp одним нажатием:",
        waOrderBtn: "Отправить заказ в WhatsApp",
        successTitle: "Ваш заказ успешно принят!",
        successDesc: "Наш представитель скоро свяжется с вами.",
        closeBtn: "Закрыть",
        removeBtn: "Удалить",
        lessBtn: "Уменьшить",
        moreBtn: "Увеличить",
        langLabel: "Язык",
        codeLabel: "Код страны",
        waTitle: "Связаться в WhatsApp",
        footerRights: "Все права защищены.",
        footerContact: "Контакты:",
        footerCredit: "Заказать сайт и посмотреть другие примеры:"
    }
};

const byId = id => document.getElementById(id);
const productsContainer = byId('products-container');
const cartModal = byId('cart-modal');
const productModal = byId('product-modal');
const successModal = byId('success-modal');
const modalProductDetails = byId('modal-product-details');
const cartItemsContainer = byId('cart-items');
const cartCount = byId('cart-count');
const cartTotal = byId('cart-total');

// Məhsulun seçilmiş dildəki mətni (tərcümə yoxdursa, AZ)
function localized(product) {
    const tr = productTranslations[product.id] && productTranslations[product.id][currentLang];
    return {
        name: (tr && tr.name) || product.name,
        description: (tr && tr.description) || product.description || '',
        specs: (tr && tr.specs) || product.specs || []
    };
}

// Şəkillər kiçik WebP kimi verilir (img/mehsul1.webp), orijinal JPEG ehtiyatdır
function imgTag(product, alt, lazy) {
    const webp = 'img/' + product.image.replace('.jpeg', '.webp');
    return `<img src="${webp}" alt="${alt}" decoding="async"${lazy ? ' loading="lazy"' : ''} onerror="this.onerror=null;this.src='${product.image}'">`;
}

// Kateqoriya üzrə filtrləmə
function filterProducts(category) {
    currentCategory = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        const active = btn.id === `btn-${category}`;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active);
    });
    renderProducts();
}

// Dil dəyişdirmə funksiyası
let openProductId = null;
function changeLanguage(lang) {
    if (!translations[lang]) lang = 'az';
    currentLang = lang;
    writeStore('bathshop_lang', lang);
    const t = translations[lang];

    document.documentElement.lang = lang;
    document.title = t.pageTitle;

    const setText = (id, text) => {
        const el = byId(id);
        if (el) el.textContent = text;
    };
    const setLabel = (selector, text) => {
        document.querySelectorAll(selector).forEach(el => el.setAttribute('aria-label', text));
    };

    setText('hero-title', t.heroTitle);
    setText('hero-sub', t.heroSub);
    setText('badge-1', t.badge1);
    setText('badge-2', t.badge2);
    setText('badge-3', t.badge3);
    setText('products-title', t.productsTitle);
    setText('text-all', t.filterAll);
    setText('text-heater', t.filterHeater);
    setText('text-kombi', t.filterKombi);
    setText('text-nasos', t.filterNasos);
    setText('location-text', t.locationText);
    setText('cart-modal-title', t.cartTitle);
    setText('total-label', t.totalLabel);
    setText('name-label', t.nameLabel);
    setText('phone-label', t.phoneLabel);
    setText('phone-hint', t.phoneHint(phoneLength()));
    setText('complete-btn-text', t.completeBtn);
    setText('success-title', t.successTitle);
    setText('success-desc', t.successDesc);
    setText('success-close', t.closeBtn);
    setText('footer-rights', t.footerRights);
    setText('footer-contact', t.footerContact);
    setText('footer-credit', t.footerCredit);
    setLabel('.close-btn, .modal-close-btn', t.closeBtn);
    setLabel('#language-select', t.langLabel);
    setLabel('#country-code', t.codeLabel);
    setLabel('.whatsapp-float', t.waTitle);
    document.querySelector('.whatsapp-float').title = t.waTitle;

    byId('customer-name').placeholder = t.namePlaceholder;
    byId('language-select').value = lang;

    hideCheckoutError();
    renderProducts();
    updateCart();
}

// Məhsulları ekrana düz
function renderProducts() {
    if (!productsContainer) return;

    const filteredProducts = currentCategory === 'all'
        ? products
        : products.filter(p => p.category === currentCategory);

    const t = translations[currentLang];

    productsContainer.innerHTML = filteredProducts.map((product, index) => {
        const { name } = localized(product);
        const catBadge = { kombi: t.filterKombi, nasos: t.filterNasos }[product.category] || t.filterHeater;
        return `
        <div class="product-card">
            <span class="card-badge">${catBadge}</span>
            <div class="img-wrapper" onclick="openProductModal(${product.id})">
                ${imgTag(product, name, index > 3)}
            </div>
            <div class="product-info">
                <h3 class="product-title" onclick="openProductModal(${product.id})" title="${name}">${name}</h3>
                <div class="product-price">${product.price.toFixed(2)} ₼</div>
                <div class="product-actions">
                    <button type="button" class="details-btn" onclick="openProductModal(${product.id})" aria-label="${t.detailsBtn}: ${name}">
                        <i class="fas fa-info-circle" aria-hidden="true"></i> ${t.detailsBtn}
                    </button>
                    <button type="button" class="add-to-cart" onclick="addToCart(${product.id})" aria-label="${t.addToCart}: ${name}">
                        <i class="fas fa-cart-plus" aria-hidden="true"></i> ${t.addToCart}
                    </button>
                </div>
            </div>
        </div>
        `;
    }).join('');
}

// ---------- Pəncərələr: fokus, Esc, arxa fonun sürüşməməsi ----------
let lastFocused = null;
function openLayer(layer) {
    if (!layer || layer.classList.contains('active')) return;
    if (!document.querySelector('.modal.active, .cart-modal.active')) lastFocused = document.activeElement;
    layer.classList.add('active');
    document.body.classList.add('no-scroll');
    const first = layer.querySelector('button');
    if (first) first.focus({ preventScroll: true });
}

function closeLayer(layer) {
    if (!layer || !layer.classList.contains('active')) return;
    layer.classList.remove('active');
    if (document.querySelector('.modal.active, .cart-modal.active')) return;
    document.body.classList.remove('no-scroll');
    if (lastFocused && document.contains(lastFocused)) lastFocused.focus({ preventScroll: true });
    lastFocused = null;
}

document.addEventListener('keydown', event => {
    const layer = document.querySelector('.modal.active, .cart-modal.active');
    if (!layer) return;
    if (event.key === 'Escape') {
        closeLayer(layer);
    } else if (event.key === 'Tab') {
        const items = [...layer.querySelectorAll('a[href], button, input, select')]
            .filter(el => !el.disabled && el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});

// Məhsul detallarını modalda göstər
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const t = translations[currentLang];
    const { name, description, specs } = localized(product);

    modalProductDetails.innerHTML = `
        <div class="detail-grid">
            ${imgTag(product, name, false)}
            <h2 id="product-modal-title">${name}</h2>
            <div class="product-price detail-price">${product.price.toFixed(2)} ₼</div>
            ${description ? `<p class="detail-desc">${description}</p>` : ''}
            <div class="contact-info">
                <i class="fas fa-phone-alt" aria-hidden="true"></i> ${t.contactPhone} <a href="tel:+${SHOP_WHATSAPP}">${product.phone}</a>
            </div>
            <div class="detail-specs">
                <strong>${t.specsTitle}</strong>
                <ul>${specs.map(spec => `<li>${spec}</li>`).join('')}</ul>
            </div>
            <button type="button" class="add-to-cart detail-add" onclick="addToCart(${product.id}); closeProductModal();">
                <i class="fas fa-cart-plus" aria-hidden="true"></i> ${t.addToCart}
            </button>
        </div>
    `;
    openLayer(productModal);
    productModal.querySelector('.modal-content').scrollTop = 0;
}

function closeProductModal() {
    closeLayer(productModal);
}

function closeSuccessModal() {
    closeLayer(successModal);
}

// Kənara kliklədikdə modalı bağla
function closeOnOverlay(event, modalId) {
    if (event.target.id === modalId) closeLayer(byId(modalId));
}

// Bildiriş göstər
let toastTimer = null;
function showToast(msg) {
    const toast = byId('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// Səbətə əlavə et
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty = Math.min(99, existing.qty + 1);
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveAndSyncCart();
    showToast(translations[currentLang].toastAdded);
}

// Miqdarı dəyişdir
function changeQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    if (item.qty + delta <= 0) {
        removeFromCart(productId);
        return;
    }
    item.qty = Math.min(99, item.qty + delta);
    saveAndSyncCart();
    // siyahı yenidən çəkildiyi üçün fokusu eyni düyməyə qaytar
    const btn = cartItemsContainer.querySelector(`[data-qty="${productId}:${delta}"]`);
    if (btn) btn.focus({ preventScroll: true });
}

// Səbətdən sil
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveAndSyncCart();
    const closeBtn = cartModal.querySelector('.close-btn');
    if (cartModal.classList.contains('active') && closeBtn) closeBtn.focus({ preventScroll: true });
}

function saveAndSyncCart() {
    writeStore('bathshop_cart', JSON.stringify(cart.map(({ id, qty }) => ({ id, qty }))));
    hideCheckoutError();
    updateCart();
}

function cartSum() {
    return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

// Səbəti yenilə
function updateCart() {
    const t = translations[currentLang];
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCount) cartCount.textContent = totalItems;
    document.querySelector('.cart-btn').setAttribute('aria-label', `${t.cartTitle}: ${totalItems}`);
    if (cartTotal) cartTotal.textContent = cartSum().toFixed(2);
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart-box">
                <i class="fas fa-shopping-basket" aria-hidden="true"></i>
                <p>${t.cartEmpty}</p>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => {
        const { name } = localized(item);
        return `
        <div class="cart-item">
            <div class="cart-item-img">
                ${imgTag(item, '', false)}
            </div>
            <div class="cart-item-info">
                <h4>${name}</h4>
                <small>${(item.price * item.qty).toFixed(2)} ₼ (${item.price.toFixed(2)} ₼ × ${item.qty})</small>
                <div class="qty-controls">
                    <button type="button" class="qty-btn" data-qty="${item.id}:-1" onclick="changeQty(${item.id}, -1)" aria-label="${t.lessBtn}: ${name}">−</button>
                    <span>${item.qty}</span>
                    <button type="button" class="qty-btn" data-qty="${item.id}:1" onclick="changeQty(${item.id}, 1)" aria-label="${t.moreBtn}: ${name}">+</button>
                </div>
            </div>
            <button type="button" class="remove-btn" onclick="removeFromCart(${item.id})" title="${t.removeBtn}" aria-label="${t.removeBtn}: ${name}">
                <i class="fas fa-trash" aria-hidden="true"></i>
            </button>
        </div>
        `;
    }).join('');
}

// Səbət pəncərəsini aç/bağla
function toggleCart() {
    if (cartModal.classList.contains('active')) {
        closeLayer(cartModal);
    } else {
        openLayer(cartModal);
    }
}

// ---------- Telefon nömrəsi ----------
function phoneLength() {
    const select = byId('country-code');
    return parseInt(select.options[select.selectedIndex].getAttribute('data-length'), 10);
}

// "070 123 45 67", "+994701234567", "994701234567" -> "701234567"
function cleanPhone(value) {
    const code = byId('country-code').value.replace('+', '');
    const length = phoneLength();
    let digits = value.replace(/\D/g, '').replace(/^00/, '');
    if (digits.length > length && digits.startsWith(code)) digits = digits.slice(code.length);
    if (code === '7' && digits.length === length + 1 && digits.startsWith('8')) digits = digits.slice(1);
    return digits.replace(/^0+/, '');
}

// Ölkə dəyişəndə göstərişi yenilə (yazılmış nömrə silinmir)
function updatePhoneMask() {
    byId('phone-hint').textContent = translations[currentLang].phoneHint(phoneLength());
    hideCheckoutError();
}

// ---------- Sifariş ----------
function hideCheckoutError() {
    const box = byId('checkout-error');
    box.style.display = 'none';
    box.textContent = '';
}

function showCheckoutError(text, focusEl) {
    const box = byId('checkout-error');
    box.textContent = text;
    box.style.display = 'block';
    if (focusEl) focusEl.focus();
    box.scrollIntoView({ block: 'nearest' });
}

// Server işləmirsə, sifariş itməsin: hazır mətnlə WhatsApp linki
function whatsappOrderLink(order) {
    const lines = order.items.map(item => `• ${item.name} — ${item.price.toFixed(2)} ₼`);
    const text = `Salam, bathshop.az saytından sifariş vermək istəyirəm.\n\nAd: ${order.name}\nTelefon: ${order.phone}\n\n${lines.join('\n')}\n\nCəmi: ${order.total.toFixed(2)} ₼`;
    return `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

function offerWhatsappOrder(order) {
    const t = translations[currentLang];
    showCheckoutError(t.errServer);
    const link = document.createElement('a');
    link.className = 'wa-order-btn';
    link.href = whatsappOrderLink(order);
    link.target = '_blank';
    link.rel = 'noopener';
    link.innerHTML = '<i class="fab fa-whatsapp" aria-hidden="true"></i> ';
    link.append(t.waOrderBtn);
    const box = byId('checkout-error');
    box.append(link);
    box.scrollIntoView({ block: 'nearest' });
}

let sending = false;
async function checkoutOrder() {
    if (sending) return;
    const t = translations[currentLang];
    const nameInput = byId('customer-name');
    const phoneInput = byId('customer-phone');
    const submitBtn = byId('checkout-submit-btn');
    hideCheckoutError();

    if (cart.length === 0) {
        showCheckoutError(t.errEmpty);
        return;
    }

    const customerName = nameInput.value.trim();
    if (customerName.length < 2) {
        showCheckoutError(t.errName, nameInput);
        return;
    }

    const customerPhone = cleanPhone(phoneInput.value);
    if (customerPhone.length !== phoneLength()) {
        showCheckoutError(t.errPhone(phoneLength()), phoneInput);
        return;
    }
    phoneInput.value = customerPhone;

    // Mağaza sahibi üçün məhsul adları həmişə AZ göndərilir
    const orderData = {
        name: customerName,
        phone: byId('country-code').value + customerPhone,
        items: cart.map(item => ({
            name: `${item.name} (x${item.qty})`,
            price: parseFloat((item.price * item.qty).toFixed(2))
        })),
        total: parseFloat(cartSum().toFixed(2))
    };

    sending = true;
    submitBtn.disabled = true;
    byId('complete-btn-text').textContent = t.sendingBtn;

    try {
        const response = await fetch(`${BACKEND_URL}/api/checkout`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(orderData)
        });
        if (!response.ok) throw new Error(`Server error ${response.status}`);

        cart = [];
        saveAndSyncCart();
        nameInput.value = '';
        phoneInput.value = '';
        closeLayer(cartModal);
        openLayer(successModal);
    } catch (error) {
        console.error("Xəta:", error);
        offerWhatsappOrder(orderData);
    } finally {
        sending = false;
        submitBtn.disabled = false;
        byId('complete-btn-text').textContent = translations[currentLang].completeBtn;
    }
}

// İlkin işə düşmə
changeLanguage(readStore('bathshop_lang') || 'az');
