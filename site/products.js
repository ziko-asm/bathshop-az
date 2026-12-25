// Məhsul siyahısı: həm sayt, həm də api/checkout.js (qiymətlər) buradan oxuyur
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

if (typeof module !== 'undefined') module.exports = products;
