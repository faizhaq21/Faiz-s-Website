import { CredlyBadge, AwardItem, ProjectItem, ExperienceItem, SkillCategory, PublicationItem, ReferenceItem, RecommendationItem } from '../types/portfolio';
import projectDiabetesImg from '../assets/images/project_diabetes_helper_1794297067196.jpg';
import projectMarinePatrolImg from '../assets/images/project_marine_patrol_boat_1794297067839.jpg';
import projectPowerBiImg from '../assets/images/project_powerbi_dashboard_1794297069020.jpg';
import projectSubmarineImg from '../assets/images/autonomous_submarine_sonar_1796982254887.jpg';
import projectAi4ImpactImg from '../assets/images/ai4impact_commerce_assistant_1796982254984.jpg';
import projectNatorImg from '../assets/images/nator_emergency_telemetry_1796982255569.jpg';
import projectFishubImg from '../assets/images/fishub_satellite_oceanography_1796982255175.jpg';
import projectDiabetesVisionImg from '../assets/images/diabetes_vision_nutrition_1796982255983.jpg';

export { PERSONAL_INFO, TRANSITION_STORY } from './homeData';

export const PROJECTS: ProjectItem[] = [
  {
    id: "diabetes-helper-app",
    title: {
      en: "Diabetes Helper & Glycemic Risk Prediction Engine",
      id: "Aplikasi Diabetes Helper & Prediksi Risiko Glikemik",
      tr: "Diabetes Helper ve Glisemik Risk Tahmin Motoru"
    },
    subtitle: {
      en: "Gold Medal Award-Winning Health Tech Algorithm",
      id: "Inovasi Health Tech Peraih Medali Emas Nasional",
      tr: "Altın Madalya Ödüllü Sağlık Teknolojisi Algoritması"
    },
    category: "data-bi",
    analyticsCategories: ["machine-learning", "data-visualization"],
    industry: "healthcare",
    industryLabel: {
      en: "Healthcare",
      id: "Kesehatan",
      tr: "Sağlık"
    },
    categoryLabel: {
      en: "Data Science & Healthcare",
      id: "Sains Data & Kesehatan",
      tr: "Veri Bilimi ve Sağlık"
    },
    awardBadge: {
      en: "Gold Medal · UNS Export 2022",
      id: "Medali Emas · UNS Export 2022",
      tr: "Altın Madalya · UNS Export 2022",
      type: "gold"
    },
    image: projectDiabetesImg,
    summary: {
      en: "An intelligent glycemic management and glucose-level predictive platform designed to assist diabetic patients in calculating real-time body sugar impacts and meal responses.",
      id: "Platform manajemen glikemik pintar dan prediksi lonjakan gula darah untuk membantu penderita diabetes menghitung estimasi kadar gula tubuh secara akurat.",
      tr: "Diyabet hastalarının gerçek zamanlı kan şekeri etkilerini ve öğün tepkilerini hesaplamasına yardımcı olan akıllı glisemik yönetim ve tahmin platformu."
    },
    problem: {
      en: "Diabetic patients struggle with dietary compliance and unexpected blood glucose spikes due to complex carbohydrate-to-insulin ratios and lack of intuitive predictive tooling.",
      id: "Penderita diabetes sering kesulitan memantau risiko lonjakan kadar gula darah akibat kompleksnya perhitungan asupan karbohidrat dan ketiadaan alat prediksi intuitif.",
      tr: "Diyabet hastaları, karmaşık karbonhidrat-insülin oranları ve sezgisel tahmin araçlarının eksikliği nedeniyle diyet uyumu ve beklenmedik kan şekeri yükselmeleriyle mücadele ediyor."
    },
    solution: {
      en: "Developed a predictive algorithmic model utilizing regression forecasting and nutritional feature extraction to estimate postprandial glucose curves, delivering personalized glycemic alerts.",
      id: "Membangun model algoritma prediktif berbasis regresi statistik dan ekstraksi nutrisi makanan untuk memproyeksikan kurva glukosa setelah makan dan memberikan rekomendasi pencegahan.",
      tr: "Öğün sonrası glikoz eğrilerini tahmin etmek ve kişiselleştirilmiş glisemik uyarılar sunmak için regresyon öngörüsü ve besin öznitelik çıkarımına dayalı tahminleyici bir algoritma modeli geliştirildi."
    },
    impact: {
      en: "Awarded Gold Medal at the National Essay Competition Export UNS 2022 at Universitas Sebelas Maret for technological viability and human-centered healthcare data design.",
      id: "Meraih Medali Emas National Essay Competition Export UNS 2022 di Universitas Sebelas Maret berkat validitas teknis dan dampak kemanusiaan yang nyata.",
      tr: "Teknik uygulanabilirliği ve insan odaklı sağlık verisi tasarımıyla Universitas Sebelas Maret'te düzenlenen UNS Export 2022 Ulusal Yarışması'nda Altın Madalya kazandı."
    },
    tags: ["Python", "Predictive Analytics", "Health Data", "Scikit-Learn", "UI/UX Modeling"],
    metrics: [
      { label: { en: "Accuracy Rate", id: "Tingkat Akurasi", tr: "Doğruluk Oranı" }, value: "92.4%" },
      { label: { en: "National Honor", id: "Penghargaan", tr: "Ulusal Derece" }, value: "Gold Medal" },
      { label: { en: "Target Users", id: "Target Pengguna", tr: "Hedef Kitle" }, value: "Diabetic Care" }
    ]
  },
  {
    id: "marine-patrol-boat-ar",
    title: {
      en: "Autonomous AR Patrol Boats for Maritime Surveillance",
      id: "Kapal Patroli Otonom AR untuk Pengawasan Maritim",
      tr: "Deniz Gözetimi İçin Otonom AR Devriye Teknesi"
    },
    subtitle: {
      en: "Gold Medal KKCTBN 2022 by Pusat Prestasi Nasional",
      id: "Medali Emas KKCTBN 2022 oleh Puspresnas Kemendikbudristek",
      tr: "Puspresnas KKCTBN 2022 Ulusal Altın Madalya"
    },
    category: "marine-ar",
    analyticsCategories: ["data-visualization", "spatial-iot"],
    industry: "maritime-defense",
    industryLabel: {
      en: "Maritime & Defense",
      id: "Maritim & Pertahanan",
      tr: "Denizcilik ve Savunma"
    },
    categoryLabel: {
      en: "Maritime Tech & 3D AR",
      id: "Teknologi Maritim & AR",
      tr: "Denizcilik Teknolojisi ve 3D AR"
    },
    awardBadge: {
      en: "Gold Medal · KKCTBN 2022",
      id: "Medali Emas · KKCTBN 2022",
      tr: "Altın Madalya · KKCTBN 2022",
      type: "gold"
    },
    image: projectMarinePatrolImg,
    summary: {
      en: "Designed high-speed autonomous patrol boat architecture integrated with augmented reality telemetry overlays to track, intercept, and eliminate illegal fishing (IUU) in territorial waters.",
      id: "Merancang desain kapal patroli otonom cepat terintegrasi telemetri augmented reality untuk melacak dan menindak aksi pencurian ikan (IUU Fishing) di laut Indonesia.",
      tr: "Karasularında yasa dışı balıkçılığı (IUU) izlemek ve önlemek için artırılmış gerçeklik telemetri katmanlarıyla entegre yüksek hızlı otonom devriye teknesi mimarisi tasarlandı."
    },
    problem: {
      en: "Indonesian territorial waters span thousands of nautical miles, making manual patrol vessel coverage cost-prohibitive and allowing illegal foreign fishing vessels to evade radar.",
      id: "Wilayah laut Indonesia yang sangat luas menyebabkan patroli manual memakan biaya besar dan sulit mendeteksi kapal asing ilegal secara tepat waktu.",
      tr: "Geniş karasularında manuel devriye maliyetlerinin yüksek olması ve yasa dışı balıkçı teknelerinin radardan kaçabilmesi etkin deniz gözetimini zorlaştırıyor."
    },
    solution: {
      en: "Synthesized 3D hydrodynamic ship modeling with AR real-time spatial telemetry, providing tactical radar operators with immediate target vectors and speed trajectory calculations.",
      id: "Mengintegrasikan perancangan model 3D hidrodinamika kapal cepat dengan proyeksi overlay AR, memudahkan operator membaca vektor target dan kecepatan kapal secara real-time.",
      tr: "3D hidrodinamik tekne modellemesi gerçek zamanlı AR mekânsal telemetri ile birleştirilerek radar operatörlerine anlık hedef vektörü ve hız yörüngesi hesaplamaları sağlandı."
    },
    impact: {
      en: "Won Gold Medal at Kontes Kapal Cepat Tak Berawak Nasional (KKCTBN) 2022 organized by Pusat Prestasi Nasional (Kemendikbudristek RI).",
      id: "Memenangkan Medali Emas Kontes Kapal Cepat Tak Berawak Nasional (KKCTBN) 2022 yang diselenggarakan oleh Pusat Prestasi Nasional RI.",
      tr: "Endonezya Eğitim ve Kültür Bakanlığı (Puspresnas) tarafından düzenlenen KKCTBN 2022 Ulusal İnsansız Hızlı Tekne Yarışması'nda 1.'lik Altın Madalyası kazandı."
    },
    tags: ["3D Modeling", "Augmented Reality", "Spatial Analytics", "Maritime Telemetry", "Computer Vision"],
    metrics: [
      { label: { en: "National Award", id: "Penghargaan", tr: "Ulusal Ödül" }, value: "1st Place Gold" },
      { label: { en: "Organized By", id: "Penyelenggara", tr: "Düzenleyen" }, value: "Puspresnas RI" },
      { label: { en: "Coverage Speed", id: "Kecepatan Desain", tr: "Tasarım Hızı" }, value: "45+ Knots" }
    ]
  },
  {
    id: "power-bi-enterprise-intelligence",
    title: {
      en: "Enterprise Revenue & Operations Intelligence Dashboard",
      id: "Dashboard Business Intelligence Penjualan & Operasional",
      tr: "Kurumsal Gelir ve Operasyon İş Zekâsı Panosu"
    },
    subtitle: {
      en: "Certified Power BI Data Analyst (PL-300) Capstone",
      id: "Showcase Keahlian Certified Power BI (PL-300)",
      tr: "Sertifikalı Power BI Veri Analisti (PL-300) Vaka Çalışması"
    },
    category: "data-bi",
    analyticsCategories: ["power-bi", "sql", "data-visualization"],
    industry: "enterprise-bi",
    industryLabel: {
      en: "Enterprise & Operations",
      id: "Korporasi & Operasional",
      tr: "Kurumsal ve Operasyon"
    },
    categoryLabel: {
      en: "Business Intelligence & DAX",
      id: "Business Intelligence & DAX",
      tr: "İş Zekâsı ve DAX"
    },
    awardBadge: {
      en: "Certified PL-300 Showcase",
      id: "Standar Sertifikasi PL-300",
      tr: "Sertifikalı PL-300 Standardı",
      type: "honor"
    },
    image: projectPowerBiImg,
    summary: {
      en: "Comprehensive enterprise executive dashboard combining star-schema data modeling, time-intelligence DAX formulas, and dynamic drill-through KPIs for c-suite leadership.",
      id: "Dashboard eksekutif perusahaan komprehensif dengan star-schema data modeling, formula time-intelligence DAX, dan drill-through interaktif untuk manajemen puncak.",
      tr: "Üst yönetim için yıldız şema (star-schema) veri modelleme, zaman zekâsı DAX formülleri ve dinamik detaylandırma (drill-through) KPI'larını birleştiren kurumsal yönetici panosu."
    },
    problem: {
      en: "Disparate sales transactions and regional supply chain silos made it challenging for executives to identify margin leakages and underperforming product lines.",
      id: "Data transaksi dan logistik yang terfragmentasi menyulitkan jajaran direksi dalam mengidentifikasi kebocoran margin dan produk yang berkinerja rendah.",
      tr: "Dağınık satış işlemleri ve bölgesel tedarik zinciri siloları, yöneticilerin kâr marjı kayıplarını ve düşük performanslı ürün gruplarını tespit etmesini zorlaştırıyordu."
    },
    solution: {
      en: "Architected a scalable star-schema in Power BI connected via SQL pipelines. Formulated 40+ complex DAX measures (YoY growth, rolling averages, cohort churn) with row-level security (RLS).",
      id: "Membangun star-schema terukur di Power BI terhubung ke database SQL, merumuskan 40+ measure DAX (pertumbuhan YoY, rolling averages, cohort churn) serta Row-Level Security.",
      tr: "SQL veri hatlarına bağlı ölçeklenebilir bir yıldız şema kurularak 40'tan fazla ileri DAX ölçütü (yıllık büyüme, hareketli ortalamalar, kohort kaybı) ve satır düzeyinde güvenlik (RLS) uygulandı."
    },
    impact: {
      en: "Reduced report generation latency by 75% and enabled executive drill-down across multiple regional business units in single-click dashboards.",
      id: "Mempercepat waktu pembuatan laporan hingga 75% dan memberikan visibilitas langsung performa bisnis multi-cabang dalam hitungan detik.",
      tr: "Rapor oluşturma süresini %75 azalttı ve tek tıkla bölgesel iş birimleri arasında yönetici düzeyinde anlık performans görünürlüğü sağladı."
    },
    tags: ["Power BI", "DAX", "SQL Data Pipeline", "Star Schema", "Azure Data"],
    metrics: [
      { label: { en: "Latency Reduction", id: "Reduksi Waktu", tr: "Süre Tasarrufu" }, value: "-75%" },
      { label: { en: "DAX Measures", id: "Ukuran DAX", tr: "DAX Ölçütü" }, value: "40+ Custom" },
      { label: { en: "Credential", id: "Standar", tr: "Sertifika" }, value: "Microsoft PL-300" }
    ]
  },
  {
    id: "autonomous-submarine-defense",
    title: {
      en: "Autonomous Submarine for Marine Deep-Sea Defense",
      id: "Kapal Selam Otonom untuk Pertahanan Bawah Laut",
      tr: "Derin Deniz Savunması İçin Otonom Denizaltı"
    },
    subtitle: {
      en: "4th Runner Up KKCTBN 2021 by Puspresnas",
      id: "Juara 4 Nasional KKCTBN 2021 Puspresnas",
      tr: "Puspresnas KKCTBN 2021 Ulusal 4.'lük Derecesi"
    },
    category: "marine-ar",
    analyticsCategories: ["spatial-iot"],
    industry: "maritime-defense",
    industryLabel: {
      en: "Maritime & Defense",
      id: "Maritim & Pertahanan",
      tr: "Denizcilik ve Savunma"
    },
    categoryLabel: {
      en: "Robotics & Marine Defense",
      id: "Robotika & Pertahanan Laut",
      tr: "Robotik ve Deniz Savunması"
    },
    awardBadge: {
      en: "National Runner Up · KKCTBN 2021",
      id: "Juara Harapan · KKCTBN 2021",
      tr: "Ulusal Derece · KKCTBN 2021",
      type: "honor"
    },
    image: projectSubmarineImg,
    summary: {
      en: "Autonomous underwater vehicle (AUV) telemetry and hull modeling designed to conduct covert bathymetric mapping and acoustic tracking in deep maritime trenches.",
      id: "Pengembangan telemetri wahana bawah air otonom (AUV) dan pemodelan lambung kapal selam untuk pemetaan batimetri dan pelacakan akustik bawah laut.",
      tr: "Derin deniz hendeklerinde gizli batimetrik haritalama ve akustik izleme yürütmek için tasarlanmış otonom su altı aracı (AUV) telemetrisi ve gövde modellemesi."
    },
    problem: {
      en: "Traditional manned submarines face severe operational depth limits and extreme life-support costs during long-duration undersea surveillance.",
      id: "Kapal selam berawak menghadapi batasan kedalaman ekstrem dan biaya operasional tinggi dalam patroli bawah air durasi panjang.",
      tr: "Geleneksel insanlı denizaltılar, uzun süreli su altı gözetlemelerinde ciddi derinlik sınırları ve yüksek yaşam destek maliyetleriyle karşı karşıyadır."
    },
    solution: {
      en: "Engineered sensor ingestion logic and depth-pressure resistance calculations to enable uncrewed exploration and automated sonar ping data aggregation.",
      id: "Merancang logika pembacaan sensor sonar dan perhitungan ketahanan tekanan kedalaman untuk agregasi data oseanografi secara otomatis.",
      tr: "İnsansız keşif ve otomatik sonar verisi toplama için sensör veri alım mantığı ve derinlik-basınç dayanım hesaplamaları geliştirildi."
    },
    impact: {
      en: "Achieved 4th Runner Up in the autonomous submarine category at the National Uncrewed Fast Boat Contest (KKCTBN) 2021.",
      id: "Meraih Juara 4 Nasional kategori kapal selam otonom di Kontes Kapal Cepat Tak Berawak Nasional 2021.",
      tr: "KKCTBN 2021 Ulusal Yarışması otonom denizaltı kategorisinde Türkiye karşılığı ulusal finalistler arasında 4.'lük elde etti."
    },
    tags: ["Robotics", "Acoustic Telemetry", "Marine Science", "CAD Modeling", "Python"],
    metrics: [
      { label: { en: "National Rank", id: "Peringkat Nasional", tr: "Ulusal Sıra" }, value: "4th Runner Up" },
      { label: { en: "Domain", id: "Bidang", tr: "Alan" }, value: "Undersea Defense" },
      { label: { en: "Sensors", id: "Sensor Data", tr: "Sensörler" }, value: "Sonar & Depth" }
    ]
  },
  {
    id: "ai4impact-chatbot",
    title: {
      en: "Ai4Impact Intelligent SME Business Assistant Chatbot",
      id: "Chatbot Cerdas Asisten Bisnis UMKM Ai4Impact",
      tr: "Ai4Impact Akıllı KOBİ İş Asistanı Sohbet Botu"
    },
    subtitle: {
      en: "Silver Medal Digital Entrepreneurship Festival 2.0",
      id: "Medali Perak Digital Entrepreneurship Festival 2.0",
      tr: "Digital Entrepreneurship Festival 2.0 Gümüş Madalya"
    },
    category: "iot-ai",
    analyticsCategories: ["machine-learning"],
    industry: "sme-commerce",
    industryLabel: {
      en: "SME & Commerce",
      id: "UMKM & Niaga",
      tr: "KOBİ ve Ticaret"
    },
    categoryLabel: {
      en: "Conversational AI & Analytics",
      id: "AI Percakapan & Analisis",
      tr: "Konuşma Yapay Zekâsı ve Analitik"
    },
    awardBadge: {
      en: "Silver Medal · Ai4Impact 2022",
      id: "Medali Perak · Ai4Impact 2022",
      tr: "Gümüş Madalya · Ai4Impact 2022",
      type: "silver"
    },
    image: projectAi4ImpactImg,
    summary: {
      en: "An NLP-driven conversational AI assistant providing automated 24/7 customer interaction, inventory queries, and sales pattern analytics for Indonesian small business owners.",
      id: "Asisten AI percakapan berbasis NLP untuk otomatisasi layanan pelanggan 24/7, pengecekan inventaris, serta analitik pola transaksi bagi pelaku UMKM.",
      tr: "KOBİ sahipleri için 7/24 otomatik müşteri etkileşimi, stok sorgulama ve satış örüntüsü analitiği sunan doğal dil işleme (NLP) tabanlı yapay zekâ asistanı."
    },
    problem: {
      en: "Small business merchants lose over 40% of leads outside standard working hours due to delayed inquiry responses and manual order recording.",
      id: "Pelaku UMKM kehilangan lebih dari 40% calon pembeli di luar jam kerja karena keterlambatan membalas pesan dan pencatatan manual.",
      tr: "Küçük işletmeler, mesai saatleri dışındaki gecikmeli yanıtlar ve manuel sipariş kaydı nedeniyle potansiyel müşterilerin %40'ından fazlasını kaybediyor."
    },
    solution: {
      en: "Built intent classification models and catalog retrieval webhooks, delivering instant responses and aggregating transaction trends into summary analytics.",
      id: "Membangun model klasifikasi intent dan webhook katalog terintegrasi untuk respon kilat serta ringkasan tren transaksi berkala.",
      tr: "Anlık yanıtlar sunan ve işlem trendlerini özet analitik raporlara dönüştüren niyet sınıflandırma modelleri ve entegre katalog webhook'ları geliştirildi."
    },
    impact: {
      en: "Won Silver Medal at Digital Entrepreneurship Festival 2.0 by Ai4Impact for practical SME economic enablement.",
      id: "Meraih Medali Perak Digital Entrepreneurship Festival 2.0 oleh Ai4Impact berkat penerapan langsung bagi pertumbuhan ekonomi UMKM.",
      tr: "KOBİ dijitalleşmesine sağladığı pratik katkı sayesinde Ai4Impact Digital Entrepreneurship Festival 2.0'da Gümüş Madalya kazandı."
    },
    tags: ["NLP", "Conversational AI", "Python", "SME Analytics", "API Integration"],
    metrics: [
      { label: { en: "Response Time", id: "Waktu Respon", tr: "Yanıt Süresi" }, value: "<1 Second" },
      { label: { en: "Award", id: "Medali", tr: "Ödül" }, value: "Silver Medal" },
      { label: { en: "Availability", id: "Ketersediaan", tr: "Erişilebilirlik" }, value: "24/7 Auto" }
    ]
  },
  {
    id: "nator-fire-navigation",
    title: {
      en: "Nator (Navigation Detector) for Emergency Fire Rescue",
      id: "Nator: Detektor Navigasi Evakuasi Korban Kebakaran",
      tr: "Acil Yangın Kurtarma İçin Nator Navigasyon Dedektörü"
    },
    subtitle: {
      en: "Best Team Khatulistiwa 5 Competition · UB",
      id: "Best Team Kompetisi Khatulistiwa 5 · Universitas Brawijaya",
      tr: "Khatulistiwa 5 Yarışması En İyi Takım Ödülü · UB"
    },
    category: "iot-ai",
    analyticsCategories: ["spatial-iot"],
    industry: "smart-safety",
    industryLabel: {
      en: "Emergency & Safety",
      id: "Keselamatan & Darurat",
      tr: "Acil Durum ve Güvenlik"
    },
    categoryLabel: {
      en: "IoT & Emergency Response",
      id: "IoT & Sistem Darurat",
      tr: "IoT ve Acil Durum Sistemleri"
    },
    awardBadge: {
      en: "Best Team · Khatulistiwa 5",
      id: "Tim Terbaik · Khatulistiwa 5",
      tr: "En İyi Takım · Khatulistiwa 5",
      type: "honor"
    },
    image: projectNatorImg,
    summary: {
      en: "An IoT-enabled indoor navigation and sensor beacon network guiding both trapped victims and firefighters through dense smoke and fire corridors.",
      id: "Jaringan suar navigasi IoT dalam ruangan untuk memandu korban terjebak dan tim pemadam kebakaran menembus asap tebal serta lorong darurat.",
      tr: "Yoğun duman ve yangın koridorlarında hem mahsur kalan kişilere hem de itfaiyecilere rehberlik eden IoT tabanlı iç mekân navigasyon ve sensör ağı."
    },
    problem: {
      en: "Smoke inhalation and disorientation cause 80% of fatalities in building fires because conventional exit signs become invisible.",
      id: "Inhalasi asap pekat dan disorientasi arah menyebabkan 80% korban jiwa dalam kebakaran gedung karena rambu evakuasi terhalang.",
      tr: "Bina yangınlarında can kayıplarının %80'i, geleneksel çıkış levhalarının görünmez hale gelmesi sonucu oluşan yön kaybı ve duman zehirlenmesinden kaynaklanır."
    },
    solution: {
      en: "Formulated spatial escape graph algorithms based on real-time temperature, CO gas telemetry, and ultrasonic distance sensors deployed on wearable beacons.",
      id: "Merumuskan algoritma rute evakuasi teraman berbasis sensor suhu, kadar gas CO, dan modul panduan audio nirkabel berdaya tahan panas.",
      tr: "Giyilebilir işaretçilere yerleştirilen gerçek zamanlı sıcaklık, CO gazı telemetrisi ve ultrasonik mesafe sensörlerine dayalı en güvenli kaçış rotası algoritmaları geliştirildi."
    },
    impact: {
      en: "Awarded Best Team at Khatulistiwa 5 National Competition at Universitas Brawijaya for lifecritical engineering innovation.",
      id: "Dinobatkan sebagai Best Team Kompetisi Nasional Khatulistiwa 5 di Universitas Brawijaya atas inovasi penyelamatan jiwa berbasis teknologi.",
      tr: "Hayat kurtarıcı mühendislik inovasyonuyla Universitas Brawijaya'daki Khatulistiwa 5 Ulusal Yarışması'nda En İyi Takım ödülüne layık görüldü."
    },
    tags: ["IoT Hardware", "Spatial Routing", "Sensor Networks", "Microcontrollers", "Safety Tech"],
    metrics: [
      { label: { en: "Recognition", id: "Penghargaan", tr: "Ödül" }, value: "Best Team" },
      { label: { en: "Telemetry", id: "Sensor", tr: "Telemetri" }, value: "Temp & Gas" },
      { label: { en: "Algorithm", id: "Algoritma", tr: "Algoritma" }, value: "Safest Path" }
    ]
  },
  {
    id: "fishub",
    title: {
      en: "FISHUB (Fisheries HUB) · Satellite & AI Fishing Companion",
      id: "FISHUB (Fisheries HUB) · Aplikasi Nelayan Berbasis Satelit & AI",
      tr: "FISHUB (Fisheries HUB) · Uydu ve Yapay Zekâ Balıkçılık Uygulaması"
    },
    subtitle: {
      en: "Remote Sensing, Cloud Computing & AI Fishery Platform (Oct – Dec 2023)",
      id: "Integrasi Penginderaan Jauh Satelit, Cloud & AI Perikanan (Okt – Des 2023)",
      tr: "Uydu Uzaktan Algılama, Bulut ve Yapay Zekâ Balıkçılık Platformu (Eki – Ara 2023)"
    },
    category: "marine-ar",
    analyticsCategories: ["machine-learning", "spatial-iot", "data-visualization"],
    industry: "maritime-defense",
    industryLabel: {
      en: "Marine & Fisheries Tech",
      id: "Teknologi Kelautan & Perikanan",
      tr: "Denizcilik ve Balıkçılık Teknolojisi"
    },
    categoryLabel: {
      en: "Remote Sensing & Cloud AI",
      id: "Penginderaan Jauh & Cloud AI",
      tr: "Uzaktan Algılama ve Bulut YZ"
    },
    image: projectFishubImg,
    summary: {
      en: "Mobile application designed to simplify fishing operations and direct fishery product marketing for coastal fishermen using a smartphone, powered by satellite remote sensing imagery, cloud computing, and AI recommendations.",
      id: "Aplikasi smartphone yang memudahkan nelayan dalam menentukan zona tangkap potensial dan memasarkan hasil perikanan melalui integrasi citra satelit penginderaan jauh, cloud computing, dan rekomendasi AI.",
      tr: "Akıllı telefon üzerinden balıkçıların avlanma faaliyetlerini ve deniz ürünleri pazarlamasını kolaylaştıran; uydu uzaktan algılama görüntüleri, bulut bilişim ve yapay zekâ önerilerini birleştiren mobil uygulama."
    },
    problem: {
      en: "Small-scale fishermen often face high fuel expenditure searching for productive fishing grounds and rely on fragmented middlemen when pricing and distributing daily catches.",
      id: "Nelayan skala kecil kerap menanggung biaya bahan bakar tinggi saat mencari zona tangkap produktif dan bergantung pada rantai distribusi panjang dalam memasarkan hasil tangkapan.",
      tr: "Küçük ölçekli balıkçılar verimli av sahalarını ararken yüksek yakıt maliyetleriyle karşılaşmakta ve günlük avların fiyatlandırılmasında parçalı aracılara bağımlı kalmaktadır."
    },
    solution: {
      en: "Integrated satellite oceanographic imagery ingestion with cloud-hosted AI recommendation scoring and a direct mobile catch marketplace accessible on standard smartphones.",
      id: "Mengintegrasikan pemrosesan citra satelit oseanografi dengan mesin rekomendasi AI berbasis cloud serta fitur pemasaran hasil tangkapan langsung dalam satu aplikasi seluler.",
      tr: "Uydu oşinografik görüntü işleme altyapısı, bulut tabanlı yapay zekâ öneri puanlaması ve standart akıllı telefonlardan erişilebilen doğrudan ürün pazaryeri ile birleştirildi."
    },
    impact: {
      en: "Bridged marine fisheries domain knowledge with scalable cloud and AI architectures to empower sustainable catch efficiency and transparent market access.",
      id: "Memadukan keilmuan perikanan tangkap dengan arsitektur cloud dan AI untuk mendorong efisiensi penangkapan ikan berkelanjutan serta akses pasar yang lebih adil.",
      tr: "Sürdürülebilir av verimliliğini ve şeffaf pazar erişimini desteklemek için balıkçılık bilimi uzmanlığını ölçeklenebilir bulut ve yapay zekâ mimarileriyle buluşturdu."
    },
    tags: ["Satellite Imagery", "Remote Sensing", "Cloud Computing", "AI Recommendations", "Fisheries Tech"],
    metrics: [
      { label: { en: "Timeline", id: "Periode", tr: "Dönem" }, value: "Oct – Dec 2023" },
      { label: { en: "Core Stack", id: "Teknologi", tr: "Teknoloji" }, value: "Satellite + AI" },
      { label: { en: "Platform", id: "Platform", tr: "Platform" }, value: "Mobile Cloud" }
    ]
  },
  {
    id: "diabetes-vision-ai",
    title: {
      en: "Diabetes Vision · Food Photo Carbohydrate & Risk Analyzer",
      id: "Diabetes Vision · Analisis Foto Makanan & Risiko Gula Darah",
      tr: "Diabetes Vision · Fotoğrafla Karbonhidrat ve Diyabet Risk Analizi"
    },
    subtitle: {
      en: "Skilvul Innovation Challenge x Microsoft TalentaAI Cycle 2",
      id: "Proyek Akhir Skilvul x Microsoft TalentaAI Cycle 2",
      tr: "Skilvul x Microsoft TalentaAI 2. Dönem İnovasyon Projesi"
    },
    category: "iot-ai",
    analyticsCategories: ["machine-learning", "data-visualization"],
    industry: "healthcare",
    industryLabel: {
      en: "Healthcare",
      id: "Kesehatan",
      tr: "Sağlık"
    },
    categoryLabel: {
      en: "Computer Vision & Health AI",
      id: "Computer Vision & AI Kesehatan",
      tr: "Bilgisayarlı Görü ve Sağlık YZ"
    },
    awardBadge: {
      en: "Skilvul x Microsoft TalentaAI",
      id: "Skilvul x Microsoft TalentaAI",
      tr: "Skilvul x Microsoft TalentaAI",
      type: "honor"
    },
    image: projectDiabetesVisionImg,
    summary: {
      en: "Built during the 6-month Skilvul x Microsoft TalentaAI program: users upload meal photos and the system detects carbohydrate, sugar, and nutritional profiles to assess diabetic suitability and risk.",
      id: "Dikembangkan dalam program 6 bulan Skilvul x Microsoft TalentaAI: pengguna mengunggah foto makanan untuk mendeteksi kandungan karbohidrat, gula, dan nilai gizi guna merekomendasikan kelayakan konsumsi bagi penderita diabetes.",
      tr: "6 aylık Skilvul x Microsoft TalentaAI programı kapsamında geliştirildi: kullanıcıların yüklediği yemek fotoğraflarından karbonhidrat, şeker ve besin değerlerini algılayarak diyabetik risk ve uygunluk önerisi sunar."
    },
    problem: {
      en: "Manually estimating hidden sugars and carbohydrate loads in everyday meals is error-prone for people managing diabetes daily.",
      id: "Menghitung kadar gula dan karbohidrat tersembunyi secara manual pada makanan sehari-hari sulit dilakukan secara konsisten oleh penyandang diabetes.",
      tr: "Günlük öğünlerdeki gizli şeker ve karbonhidrat yükünü manuel olarak tahmin etmek diyabet hastaları için yüksek hata payı taşır."
    },
    solution: {
      en: "Combined Python data science pipelines, food image recognition, and nutritional risk scoring to return instant suitability guidance from uploaded meal snapshots.",
      id: "Menggabungkan pipeline Python data science, pengenalan citra makanan, dan skoring risiko nutrisi untuk menghasilkan rekomendasi konsumsi secara instan dari unggahan foto.",
      tr: "Yüklenen öğün fotoğraflarından anlık uygunluk rehberliği üretmek için Python veri bilimi hatları, yemek görüntü tanıma ve besin risk puanlaması birleştirildi."
    },
    impact: {
      en: "Delivered full working prototype, live demo, and executive pitch presentation across Python, Data Science, AI, and Cybersecurity tracks.",
      id: "Menghasilkan prototipe terintegrasi, demo langsung, dan materi pitching komprehensif lintas modul Python, Data Science, AI, dan Keamanan Siber.",
      tr: "Python, Veri Bilimi, Yapay Zekâ ve Siber Güvenlik modülleri boyunca çalışan prototip, canlı demo ve yatırımcı sunumu teslim edildi."
    },
    tags: ["Python", "Computer Vision", "Data Science", "Microsoft TalentaAI", "Nutritional Analytics"],
    metrics: [
      { label: { en: "Program", id: "Program", tr: "Program" }, value: "TalentaAI C2" },
      { label: { en: "Input Modality", id: "Input", tr: "Girdi" }, value: "Meal Photo" },
      { label: { en: "Output", id: "Keluaran", tr: "Çıktı" }, value: "Carb & Sugar Risk" }
    ]
  }
];

export const CREDLY_BADGES: CredlyBadge[] = [
  {
    id: "pl-300",
    title: "Microsoft Certified: Power BI Data Analyst Associate (PL-300)",
    issuer: "Microsoft",
    credlyId: "C7C091B2799661ED",
    issueDate: "May 2024",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Associate / Professional",
    description: {
      en: "Demonstrates expert proficiency in preparing, modeling, visualizing, and analyzing data using Microsoft Power BI, including advanced DAX calculations and data governance.",
      id: "Membuktikan keahlian profesional dalam mempersiapkan, memodelkan, memvisualisasikan, dan menganalisis data menggunakan Microsoft Power BI dan DAX lanjutan.",
      tr: "Microsoft Power BI kullanarak veri hazırlama, modelleme, görselleştirme ve analiz etme; ileri DAX hesaplamaları ve veri yönetişimi alanlarında uzmanlık düzeyini kanıtlar."
    },
    skills: ["Power BI", "DAX", "Data Modeling", "Power Query", "Data Visualization", "ETL Pipelines"],
    featured: true,
    thumbnailUrl: "/assets/badges/badge-pl-300.svg",
    imageUrl: "/assets/badges/badge-pl-300.svg"
  },
  {
    id: "az-900",
    title: "Microsoft Certified: Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    credlyId: "CBCD17-YDD3C5",
    issueDate: "Jun 2023",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Fundamentals",
    description: {
      en: "Validates foundational knowledge of cloud concepts, Azure core architectural services, governance, privacy, compliance, and cloud cost management.",
      id: "Memvalidasi pemahaman konsep cloud, arsitektur layanan Azure, kepatuhan, privasi data, dan manajemen biaya cloud.",
      tr: "Bulut bilişim kavramları, temel Azure mimari hizmetleri, yönetişim, gizlilik, uyumluluk ve bulut maliyet yönetimi konularında temel bilgiyi doğrular."
    },
    skills: ["Cloud Architecture", "Azure Services", "Security & Governance", "Cloud Pricing"],
    featured: true,
    thumbnailUrl: "/assets/badges/badge-az-900.svg",
    imageUrl: "/assets/badges/badge-az-900.svg"
  },
  {
    id: "dp-900",
    title: "Microsoft Certified: Azure Data Fundamentals (DP-900)",
    issuer: "Microsoft",
    credlyId: "ydB5-DwWR",
    issueDate: "Nov 2021",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Fundamentals",
    description: {
      en: "Core understanding of relational and non-relational database services in Azure, as well as modern data analytics workloads, data lakes, and data factories.",
      id: "Pemahaman fundamental layanan database relasional dan non-relasional di Azure serta pipeline analitik data modern.",
      tr: "Azure'daki ilişkisel ve ilişkisel olmayan veritabanı hizmetleri ile modern veri analitiği iş yükleri, veri gölleri ve ETL süreçleri hakkında temel uzmanlık."
    },
    skills: ["Relational Data", "NoSQL Data", "Azure Synapse", "Data Warehousing", "Modern ETL"],
    featured: true,
    thumbnailUrl: "/assets/badges/badge-dp-900.svg",
    imageUrl: "/assets/badges/badge-dp-900.svg"
  },
  {
    id: "ms-900",
    title: "Microsoft 365 Certified: Fundamentals (MS-900)",
    issuer: "Microsoft",
    credlyId: "441FFC-NC3755",
    issueDate: "Jun 2023",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Fundamentals",
    description: {
      en: "Validates skills in cloud software-as-a-service (SaaS) productivity solutions, security, compliance, and enterprise collaboration topologies.",
      id: "Memvalidasi pemahaman solusi SaaS produktivitas cloud, keamanan, dan kepatuhan sistem kolaborasi perusahaan.",
      tr: "Bulut tabanlı SaaS üretkenlik çözümleri, güvenlik, uyumluluk ve kurumsal iş birliği mimarileri konusundaki bilgiyi doğrular."
    },
    skills: ["Cloud SaaS", "Microsoft 365", "Identity & Access", "Enterprise Collaboration"],
    thumbnailUrl: "/assets/badges/badge-ms-900.svg",
    imageUrl: "/assets/badges/badge-ms-900.svg"
  },
  {
    id: "aws-ccp",
    title: "AWS Certified Cloud Practitioner (CLF-C01)",
    issuer: "AWS",
    credlyId: "Z2BSR6HCXMQ1QRG9",
    issueDate: "Jun 2023",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Foundational",
    description: {
      en: "Overall understanding of the AWS Cloud platform, covering compute, storage, security, IAM policies, and cloud cost optimization frameworks.",
      id: "Pemahaman menyeluruh mengenai platform AWS Cloud, mencakup komputasi, penyimpanan, keamanan IAM, dan optimasi biaya cloud.",
      tr: "Hesaplama, depolama, IAM güvenliği ve bulut maliyet optimizasyonu çerçevelerini kapsayan genel AWS Cloud platformu yetkinliği."
    },
    skills: ["AWS Cloud", "IAM & Security", "S3 & EC2", "Cloud Economics", "Well-Architected Framework"],
    featured: true,
    thumbnailUrl: "/assets/badges/badge-aws-ccp.svg",
    imageUrl: "/assets/badges/badge-aws-ccp.svg"
  },
  {
    id: "pmi-pmr",
    title: "Project Management Ready (PMI)",
    issuer: "PMI",
    credlyId: "yEHw-DwW7",
    issueDate: "Dec 2021",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Professional Ready",
    description: {
      en: "Certification by the Project Management Institute validating foundational knowledge in project methodologies, Agile/Scrum lifecycles, and risk mitigation.",
      id: "Sertifikasi dari Project Management Institute yang memvalidasi metodologi manajemen proyek, siklus Agile/Scrum, dan mitigasi risiko.",
      tr: "Project Management Institute (PMI) tarafından proje metodolojileri, Çevik/Scrum yaşam döngüleri ve risk yönetimi konularında verilen uluslararası sertifika."
    },
    skills: ["Project Management", "Agile & Scrum", "Risk Management", "Stakeholder Alignment"],
    featured: true,
    thumbnailUrl: "/assets/badges/badge-pmi.svg",
    imageUrl: "/assets/badges/badge-pmi.svg"
  },
  {
    id: "adobe-illustrator",
    title: "Adobe Certified Professional: Illustrator 2022",
    issuer: "Adobe",
    credlyId: "wbnbY-FaDu",
    issueDate: "Jul 2024",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Certified Professional",
    description: {
      en: "Validates professional design skills in vector graphics, infographic layout creation, data asset styling, and brand identity design.",
      id: "Memvalidasi keahlian desain grafis vektor, pembuatan infografis data yang komunikatif, serta identitas visual.",
      tr: "Vektör grafikler, veri odaklı infografik düzenleri ve kurumsal görsel kimlik tasarımı alanlarında profesyonel yetkinliği doğrular."
    },
    skills: ["Vector Design", "Infographics", "Visual Communication", "Data Storytelling"],
    thumbnailUrl: "/assets/badges/badge-adobe-illustrator.svg",
    imageUrl: "/assets/badges/badge-adobe-illustrator.svg"
  },
  {
    id: "adobe-visual-design",
    title: "Adobe Certified Professional: Visual Design",
    issuer: "Adobe",
    credlyId: "5MdS-4wNn",
    issueDate: "Jul 2024",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Specialist Credential",
    description: {
      en: "Specialist qualification certifying cross-functional visual layout, color theory, typography, and interactive digital presentation.",
      id: "Kualifikasi spesialis yang mengesahkan kemampuan tata letak visual, teori warna, tipografi, dan presentasi digital.",
      tr: "Görsel yerleşim, renk teorisi, tipografi ve etkileşimli dijital sunum konularında uzmanlık yeterliliğini onaylar."
    },
    skills: ["Visual Design", "Color Theory", "Typography", "UI Presentation"],
    thumbnailUrl: "/assets/badges/badge-adobe-visual.svg",
    imageUrl: "/assets/badges/badge-adobe-visual.svg"
  },
  {
    id: "adobe-photoshop",
    title: "Adobe Certified Professional: Photoshop 2021",
    issuer: "Adobe",
    credlyId: "yL6A-uTMp",
    issueDate: "Nov 2021",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Certified Professional",
    description: {
      en: "Demonstrates image manipulation, visual compositing, and visual media preparation for enterprise and digital portfolios.",
      id: "Membuktikan keahlian compositing citra visual, retouching, dan persiapan materi presentasi berstandar industri.",
      tr: "Kurumsal sunumlar ve dijital portföyler için görsel düzenleme, kompozisyon ve medya hazırlama yetkinliğini belgeler."
    },
    skills: ["Photoshop", "Digital Imaging", "Composition", "Asset Production"],
    thumbnailUrl: "/assets/badges/badge-adobe-photoshop.svg",
    imageUrl: "/assets/badges/badge-adobe-photoshop.svg"
  },
  {
    id: "mos-expert",
    title: "Microsoft Office Specialist: Expert (Office 2019/365)",
    issuer: "Microsoft",
    credlyId: "w6YC9-48uM",
    issueDate: "Dec 2021",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Expert",
    description: {
      en: "Validates top-tier mastery of advanced spreadsheet formulas, data analysis, dynamic financial modeling, and macro automation.",
      id: "Memvalidasi keahlian tingkat ahli dalam formula spreadsheet lanjutan, pemodelan keuangan dinamis, dan analisis data.",
      tr: "İleri düzey elektronik tablo formülleri, veri analizi, dinamik finansal modelleme ve makro otomasyonu konularında uzmanlık seviyesini doğrular."
    },
    skills: ["Advanced Excel", "Financial Modeling", "PivotTables", "Formulas & Macros"],
    featured: true,
    thumbnailUrl: "/assets/badges/badge-mos-expert.svg",
    imageUrl: "/assets/badges/badge-mos-expert.svg"
  },
  {
    id: "excel-expert",
    title: "Microsoft Excel Expert (Office 2019/365)",
    issuer: "Microsoft",
    credlyId: "REwT-4TVK",
    issueDate: "Dec 2021",
    badgeUrl: "https://www.credly.com/users/faiz-ni-matul-haq",
    level: "Expert",
    description: {
      en: "Expert-level validation in data auditing, formula troubleshooting, array manipulations, and scenario planning.",
      id: "Validasi keahlian tingkat expert dalam audit data, manipulasi rumus array, dan perencanaan skenario bisnis.",
      tr: "Veri denetimi, formül hata ayıklama, dizi formülleri ve iş senaryosu planlaması konularında ileri düzey yeterlilik sertifikası."
    },
    skills: ["Data Auditing", "Array Formulas", "Statistical Analysis", "Lookup Functions"],
    thumbnailUrl: "/assets/badges/badge-excel-expert.svg",
    imageUrl: "/assets/badges/badge-excel-expert.svg"
  },
  {
    id: "cisco-intro-ds",
    title: "Introduction to Data Science",
    issuer: "Cisco",
    credlyId: "CISCO-DS-2026",
    issueDate: "Feb 2026",
    badgeUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/details/certifications/",
    level: "Verified Credential",
    description: {
      en: "Cisco Networking Academy certification validating end-to-end data science principles, data collection and cleaning workflows, ethical governance, and analytical storytelling.",
      id: "Sertifikasi Cisco Networking Academy yang memvalidasi prinsip sains data menyeluruh, alur pengumpulan dan pembersihan data, tata kelola etis, dan komunikasi analitik.",
      tr: "Uçtan uca veri bilimi ilkelerini, veri toplama ve temizleme iş akışlarını, etik yönetişimi ve analitik hikâyeleştirmeyi doğrulayan Cisco Networking Academy sertifikası."
    },
    skills: ["Data Science", "Data Governance", "Analytics Lifecycle", "Predictive Insights"],
    featured: true
  }
];

export const AWARDS: AwardItem[] = [
  {
    id: "award-kkctbn-2022",
    year: "2022",
    medal: "gold",
    title: {
      en: "Gold Medal · Kontes Kapal Cepat Tak Berawak Nasional (KKCTBN)",
      id: "Medali Emas · Kontes Kapal Cepat Tak Berawak Nasional (KKCTBN)",
      tr: "Altın Madalya · Ulusal İnsansız Hızlı Tekne Yarışması (KKCTBN)"
    },
    organization: "Pusat Prestasi Nasional (Puspresnas - Kemendikbudristek RI)",
    location: "National, Indonesia",
    description: {
      en: "Awarded 1st Place Gold Medal for designing a 3D autonomous high-speed patrol ship model integrated with augmented reality radar to crack down on illegal fishing.",
      id: "Meraih Medali Emas Juara 1 Nasional perancangan model 3D kapal patroli otonom cepat dan teknologi augmented reality untuk pemberantasan illegal fishing.",
      tr: "Yasa dışı balıkçılığı önlemek amacıyla artırılmış gerçeklik radarıyla entegre 3D otonom yüksek hızlı devriye gemisi tasarımıyla ulusal 1.'lik Altın Madalyası kazandı."
    },
    highlightProject: "marine-patrol-boat-ar",
    thumbnailUrl: "/assets/awards/award-kkctbn-2022.svg",
    imageUrl: "/assets/awards/award-kkctbn-2022.svg"
  },
  {
    id: "award-uns-export-2022",
    year: "2022",
    medal: "gold",
    title: {
      en: "Gold Medal · Essay Competition Export UNS 2022",
      id: "Medali Emas · Essay Competition Export UNS 2022",
      tr: "Altın Madalya · UNS Export 2022 Bilimsel Makale Yarışması"
    },
    organization: "Universitas Sebelas Maret (UNS)",
    location: "Surakarta, Indonesia",
    description: {
      en: "Achieved Gold Medal for inventing a predictive technology platform helping diabetes sufferers accurately project and manage glycemic blood sugar impacts.",
      id: "Meraih Medali Emas atas inovasi teknologi prediktif dalam membantu penderita diabetes memproyeksikan dan memantau kadar gula darah.",
      tr: "Diyabet hastalarının glisemik kan şekeri etkilerini doğru şekilde öngörüp yönetmesine yardımcı olan tahminleyici teknoloji platformuyla Altın Madalya kazandı."
    },
    highlightProject: "diabetes-helper-app",
    thumbnailUrl: "/assets/awards/award-uns-export-2022.svg",
    imageUrl: "/assets/awards/award-uns-export-2022.svg"
  },
  {
    id: "award-indonesia-next",
    year: "2022 - 2023",
    medal: "honor",
    title: {
      en: "Nominated as Best Talent Indonesia Next (Season 6 & Season 7)",
      id: "Dinobatkan sebagai Best Talent Indonesia Next (Season 6 & 7)",
      tr: "Best Talent Indonesia Next Ödülü (6. ve 7. Sezon)"
    },
    organization: "Telkomsel Corporate Social Responsibility (CSR)",
    location: "Jakarta, Indonesia",
    description: {
      en: "Recognized consecutively as Best Talent across national cohorts of over 10,000+ university digital talents, tested on digital analytics, pitching, and communication.",
      id: "Terpilih sebagai Best Talent dua musim berturut-turut di antara belasan ribu talenta muda se-Indonesia dalam program keunggulan digital Telkomsel.",
      tr: "10.000'den fazla üniversiteli dijital yetenek arasından veri analitiği, sunum ve iletişim alanlarında üst üste iki sezon En İyi Yetenek (Best Talent) seçildi."
    },
    thumbnailUrl: "/assets/awards/award-indonesia-next.svg",
    imageUrl: "/assets/awards/award-indonesia-next.svg"
  },
  {
    id: "award-adaro-scholarship",
    year: "2022 - 2023",
    medal: "honor",
    title: {
      en: "2-Years Awardee & Coordinator of Adaro Scholarship Program",
      id: "Penerima Beasiswa 2 Tahun & Koordinator Beasiswa Adaro",
      tr: "2 Yıllık Başarı Bursiyeri ve Adaro Burs Programı Koordinatörü"
    },
    organization: "PT Adaro Energy Indonesia Tbk",
    location: "Indonesia",
    description: {
      en: "Selected for prestigious multi-year development scholarship and appointed Person-In-Charge (PIC) to oversee reporting and student development cohorts.",
      id: "Terpilih sebagai penerima beasiswa prestasi dan dipercaya sebagai Person-In-Charge (PIC) memimpin koordinasi serta pelaporan beasiswa se-wilayah.",
      tr: "Çok yıllık prestijli gelişim bursuna seçildi ve bölgesel raporlama ile öğrenci gelişim gruplarını yönetmek üzere Sorumlu Koordinatör (PIC) atandı."
    },
    thumbnailUrl: "/assets/awards/award-adaro-scholarship.svg",
    imageUrl: "/assets/awards/award-adaro-scholarship.svg"
  },
  {
    id: "award-ai4impact-2022",
    year: "2022",
    medal: "silver",
    title: {
      en: "Silver Medal · Digital Entrepreneurship Festival 2.0",
      id: "Medali Perak · Digital Entrepreneurship Festival 2.0",
      tr: "Gümüş Madalya · Dijital Girişimcilik Festivali 2.0"
    },
    organization: "Ai4Impact",
    location: "National, Indonesia",
    description: {
      en: "Awarded Silver Medal for creating an intelligent conversational AI chatbot enabling MSME business owners to automate customer management and sales tracking.",
      id: "Meraih Medali Perak atas perancangan chatbot kecerdasan buatan untuk membantu efisiensi pelaku UMKM dalam menangani pelanggan dan penjualan.",
      tr: "KOBİ sahiplerinin müşteri yönetimini ve satış takibini otomatikleştirmesini sağlayan akıllı yapay zekâ sohbet botu projesiyle Gümüş Madalya kazandı."
    },
    highlightProject: "ai4impact-chatbot",
    thumbnailUrl: "/assets/awards/award-ai4impact-2022.svg",
    imageUrl: "/assets/awards/award-ai4impact-2022.svg"
  },
  {
    id: "award-himaseta-2022",
    year: "2022",
    medal: "silver",
    title: {
      en: "Silver Medal · Pekan Ilmiah HIMASETA 2022",
      id: "Medali Perak · Pekan Ilmiah HIMASETA 2022",
      tr: "Gümüş Madalya · HIMASETA 2022 Bilimsel Haftası"
    },
    organization: "Universitas Jember",
    location: "Jember, Indonesia",
    description: {
      en: "Achieved Silver Medal for research on 'The Role of Young Generation in Realizing Food Estates Towards Indonesian Food Security' with geospatial crop modeling.",
      id: "Meraih Medali Perak atas karya ilmiah ketahanan pangan nasional dan pemodelan spasial food estate.",
      tr: "Mekânsal ürün modellemesi kullanarak ulusal gıda güvenliği ve tarım politikaları üzerine hazırladığı bilimsel araştırmayla Gümüş Madalya kazandı."
    },
    thumbnailUrl: "/assets/awards/award-himaseta-2022.svg",
    imageUrl: "/assets/awards/award-himaseta-2022.svg"
  },
  {
    id: "award-knec-2022",
    year: "2022",
    medal: "silver",
    title: {
      en: "Silver Medal · Kognisi National Essay Competition (K-NEC)",
      id: "Medali Perak · Kognisi National Essay Competition (K-NEC)",
      tr: "Gümüş Madalya · Kognisi Ulusal Makale Yarışması (K-NEC)"
    },
    organization: "Universitas Negeri Semarang",
    location: "Semarang, Indonesia",
    description: {
      en: "Won Silver Medal for analyzing post-pandemic millennial synergy and digital transition models for economic resilience.",
      id: "Meraih Medali Perak atas analisis sinergi milenial dan model transisi digital pasca-pandemi.",
      tr: "Pandemi sonrası ekonomik dayanıklılık için dijital dönüşüm ve iş gücü sinerjisi modelleri üzerine yaptığı analizle Gümüş Madalya kazandı."
    },
    thumbnailUrl: "/assets/awards/award-knec-2022.svg",
    imageUrl: "/assets/awards/award-knec-2022.svg"
  },
  {
    id: "award-kkctbn-2021",
    year: "2021",
    medal: "finalist",
    title: {
      en: "4th Runner Up · Kontes Kapal Cepat Tak Berawak Nasional 2021",
      id: "Juara 4 Nasional · KKCTBN 2021 (Kapal Selam Otonom)",
      tr: "Ulusal 4.'lük · KKCTBN 2021 (Otonom Denizaltı)"
    },
    organization: "Pusat Prestasi Nasional (Puspresnas)",
    location: "National, Indonesia",
    description: {
      en: "Engineered innovative autonomous submarine system for deep-sea territorial defense and automated oceanic sensor telemetry.",
      id: "Merancang kapal selam otonom inovatif untuk pertahanan laut dan telemetri sensor oseanografi bawah air.",
      tr: "Derin deniz savunması ve otomatik oşinografik sensör telemetrisi için yenilikçi otonom denizaltı sistemi geliştirdi."
    },
    highlightProject: "autonomous-submarine-defense",
    thumbnailUrl: "/assets/awards/award-kkctbn-2021.svg",
    imageUrl: "/assets/awards/award-kkctbn-2021.svg"
  },
  {
    id: "award-khatulistiwa",
    year: "2021",
    medal: "honor",
    title: {
      en: "Best Team · Khatulistiwa 5 Competition (Nator Fire Rescue)",
      id: "Best Team · Kompetisi Khatulistiwa 5 (Nator)",
      tr: "En İyi Takım · Khatulistiwa 5 Yarışması (Nator)"
    },
    organization: "Universitas Brawijaya",
    location: "Malang, Indonesia",
    description: {
      en: "Created Nator (Navigation detector), an innovative IoT sensor device helping fire victims locate safe escape routes through smoke.",
      id: "Menciptakan Nator (Navigation detector), perangkat navigasi IoT untuk menolong korban terjebak kebakaran gedung.",
      tr: "Yangın sırasında yoğun duman içinde mahsur kalanların güvenli kaçış yollarını bulmasına yardımcı olan IoT tabanlı Nator navigasyon cihazını geliştirdi."
    },
    highlightProject: "nator-fire-navigation",
    thumbnailUrl: "/assets/awards/award-khatulistiwa.svg",
    imageUrl: "/assets/awards/award-khatulistiwa.svg"
  },
  {
    id: "award-best-grad",
    year: "2023",
    medal: "honor",
    title: {
      en: "Nominated Best Graduation Ceremony · 17th Commencement",
      id: "Kandidat Lulusan Terbaik Wisuda Ke-17 Universitas Brawijaya",
      tr: "En İyi Mezun Adayı · Universitas Brawijaya 17. Mezuniyet Töreni"
    },
    organization: "Universitas Brawijaya",
    location: "Malang, Indonesia",
    description: {
      en: "Honored among top graduate candidates with exceptional 3.94 / 4.00 GPA in Marine Science and exemplary national achievements.",
      id: "Dihormati sebagai salah satu wisudawan terbaik dengan IPK 3.94 / 4.00 serta rekam jejak prestasi nasional membanggakan.",
      tr: "Deniz Bilimleri alanındaki 3.94 / 4.00 not ortalaması ve örnek ulusal başarılarıyla en seçkin mezun adayları arasında onurlandırıldı."
    },
    thumbnailUrl: "/assets/awards/award-best-grad.svg",
    imageUrl: "/assets/awards/award-best-grad.svg"
  }
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: {
      en: "Analyst (Remote · Freelance)",
      id: "Analyst (Pekerja Lepas · Jarak Jauh)",
      tr: "Analist (Uzaktan · Serbest)"
    },
    organization: "NoLimit Indonesia",
    period: "Jan 2024 – Present",
    location: "Indonesia (Remote)",
    type: "Industry Experience",
    achievements: {
      en: [
        "Identified brand crises and emerging issues across major social media platforms through structured online media monitoring.",
        "Gathered data from diverse sources and executed data cleaning and processing pipelines to guarantee accuracy and availability.",
        "Created detailed analytical reports and presented findings directly to the Data Analyst Manager to facilitate strategic planning."
      ],
      id: [
        "Mengidentifikasi krisis merek serta isu tren di berbagai platform media sosial melalui pemantauan media daring.",
        "Mengumpulkan data dari berbagai sumber serta melakukan pembersihan dan pemrosesan data untuk menjaga akurasi analisis.",
        "Menyusun laporan analitik terperinci dan mempresentasikan temuan kepada Data Analyst Manager untuk mendukung perencanaan strategis."
      ],
      tr: [
        "Çevrimiçi medya izleme aracılığıyla başlıca sosyal medya platformlarındaki marka krizlerini ve yükselen konuları tespit etti.",
        "Çeşitli kaynaklardan veri toplayarak doğruluk ve erişilebilirliği sağlamak üzere veri temizleme ve işleme süreçlerini yürüttü.",
        "Stratejik planlamayı desteklemek için ayrıntılı analitik raporlar hazırlayıp bulguları doğrudan Veri Analisti Yöneticisine sundu."
      ]
    }
  },
  {
    role: {
      en: "Youth Ambassador",
      id: "Youth Ambassador",
      tr: "Gençlik Elçisi"
    },
    organization: "Level Up by Amoeba",
    period: "Nov 2023 – Apr 2024",
    location: "Cirebon, Indonesia (Hybrid)",
    type: "Leadership & Community",
    achievements: {
      en: [
        "Developed and executed content analytics strategies, increasing viewer engagement by 35% and expanding program visibility.",
        "Facilitated national digital upskilling programs for vocational and high school students across Indonesia.",
        "Compiled and presented monthly performance reports on completed initiatives for continuous program optimization."
      ],
      id: [
        "Mengembangkan dan mengeksekusi strategi konten berbasis analitik, meningkatkan engagement pemirsa sebesar 35%.",
        "Memfasilitasi program peningkatan keterampilan digital bagi pelajar SMK dan SMA di berbagai institusi di Indonesia.",
        "Menyusun laporan bulanan performa program untuk evaluasi dan optimalisasi berkelanjutan."
      ],
      tr: [
        "Analitik odaklı içerik stratejileri geliştirip uygulayarak izleyici etkileşimini %35 artırdı ve program görünürlüğünü genişletti.",
        "Endonezya genelindeki meslek ve lise öğrencileri için ulusal dijital yetkinlik geliştirme programlarını koordine etti.",
        "Programların sürekli iyileştirilmesi için tamamlanan girişimlere yönelik aylık performans raporları hazırlayıp sundu."
      ]
    }
  },
  {
    role: {
      en: "Enumerator & Survey Researcher",
      id: "Enumerator & Peneliti Survei",
      tr: "Saha Veri Toplayıcısı ve Araştırmacı"
    },
    organization: "Badan Riset dan Inovasi Nasional (BRIN RI)",
    period: "Sep 2023 – Oct 2023",
    location: "Cirebon, Indonesia",
    type: "National Research",
    achievements: {
      en: [
        "Executed standardized door-to-door quantitative survey collection for baseline social diversity studies.",
        "Collaborated with BRIN coordinators and research assistants to validate data consistency and audit response integrity.",
        "Authored detailed fieldwork reports reflecting demographic distributions and community findings."
      ],
      id: [
        "Melakukan survei kuantitatif door-to-door dengan standar metodologi ketat untuk data keanekaragaman sosial.",
        "Bekerja sama erat dengan koordinator BRIN RI dalam memvalidasi keakuratan dan konsistensi data lapangan.",
        "Menyusun laporan analisis lapangan terperinci mengenai demografi dan temuan survei."
      ],
      tr: [
        "Temel sosyal çeşitlilik araştırmaları için standartlaştırılmış kapıdan kapıya nicel anket veri toplama süreçlerini yürüttü.",
        "Veri tutarlılığını ve yanıt doğruluğunu denetlemek amacıyla BRIN koordinatörleri ve araştırma asistanlarıyla iş birliği yaptı.",
        "Demografik dağılımları ve saha bulgularını yansıtan kapsamlı saha araştırma raporları kaleme aldı."
      ]
    }
  },
  {
    role: {
      en: "Teaching Assistant - Data Science",
      id: "Asisten Pengajar - Data Science",
      tr: "Veri Bilimi Öğretim Asistanı"
    },
    organization: "MyEduSolve",
    period: "Feb 2022 – Jul 2022",
    location: "Jakarta, Indonesia (Remote)",
    type: "Education & Mentorship",
    achievements: {
      en: [
        "Conducted 15 specialized supplementary classes for Sandbox participants, boosting data science conceptual test scores by 30%.",
        "Proctored 3 international certification examination cycles for 50+ participants in Microsoft & Adobe tracks.",
        "Moderated 20+ end-to-end hands-on training sessions and data workshops."
      ],
      id: [
        "Mengajar 15 kelas pengayaan data science bagi peserta Sandbox, mendongkrak pemahaman konsep hingga 30%.",
        "Mengawasi jalannya 3 ujian sertifikasi internasional untuk 50+ peserta jalur Microsoft dan Adobe.",
        "Memandu dan mengelola lebih dari 20 sesi pelatihan interaktif dan webinar analitik."
      ],
      tr: [
        "Sandbox katılımcıları için 15 özel destek dersi düzenleyerek veri bilimi kavramsal test puanlarını %30 artırdı.",
        "Microsoft ve Adobe sertifika programlarındaki 50'den fazla katılımcı için 3 uluslararası sınav döneminde gözetmenlik yaptı.",
        "20'den fazla uçtan uca uygulamalı eğitim oturumunu ve veri analitiği atölyesini yönetti."
      ]
    }
  },
  {
    role: {
      en: "Information Technology Division",
      id: "Divisi Teknologi Informasi",
      tr: "Bilgi Teknolojileri Birimi"
    },
    organization: "Polimeritas",
    period: "Dec 2022 – Jan 2024",
    location: "Jakarta, Indonesia (Remote)",
    type: "Web & Tech Engineering",
    achievements: {
      en: [
        "Engineered responsive web layouts, improving user experience and portal navigation efficiency.",
        "Collaborated with cross-functional engineering teams to integrate frontend components with backend data feeds.",
        "Maintained and optimized codebases ensuring continuous uptime and responsiveness."
      ],
      id: [
        "Mengembangkan layout web responsif yang meningkatkan pengalaman pengguna dan kemudahan navigasi.",
        "Berkolaborasi dengan tim teknologi dalam mengintegrasikan antarmuka dengan sistem backend.",
        "Memelihara performa website agar selalu cepat, andal, dan responsif."
      ],
      tr: [
        "Kullanıcı deneyimini ve portal gezinme verimliliğini artıran duyarlı web arayüzleri geliştirdi.",
        "Ön yüz bileşenlerini arka uç veri akışlarıyla entegre etmek için mühendislik ekipleriyle çalıştı.",
        "Kesintisiz erişilebilirlik ve yüksek hız sağlamak üzere kod tabanını optimize edip sürdürdü."
      ]
    }
  },
  {
    role: {
      en: "Coordinator of Scholarship & Development",
      id: "Koordinator Beasiswa & Pengembangan",
      tr: "Burs ve Yetenek Gelişim Koordinatörü"
    },
    organization: "PT Adaro Energy Indonesia Tbk",
    period: "Aug 2022 – Jul 2023",
    location: "Malang, Indonesia",
    type: "Management & Stewardship",
    achievements: {
      en: [
        "Coordinated weekly training and development sessions for university scholarship recipients across the region.",
        "Managed disbursement tracking records and structured periodic progress summaries for corporate CSR leadership.",
        "Drafted comprehensive reporting documenting attendee growth and leadership outcomes."
      ],
      id: [
        "Mengoordinasikan agenda pembinaan dan komunikasi mingguan untuk para penerima beasiswa Adaro.",
        "Mengelola data penyaluran dana beasiswa dan menyusun laporan pertanggungjawaban berkala.",
        "Menyusun dokumentasi dan evaluasi komprehensif perkembangan akademik awardee."
      ],
      tr: [
        "Bölgedeki üniversite bursiyerleri için haftalık eğitim ve gelişim oturumlarını koordine etti.",
        "Kurumsal sosyal sorumluluk yönetimi için burs dağıtım kayıtlarını takip etti ve dönemsel ilerleme raporları hazırladı.",
        "Katılımcı gelişimini ve liderlik çıktılarını belgeleyen kapsamlı değerlendirme raporları sundu."
      ]
    }
  },
  {
    role: {
      en: "Program Manager (Intern)",
      id: "Program Manager (Magang)",
      tr: "Program Yöneticisi (Stajyer)"
    },
    organization: "Salam Ganesha",
    period: "Jan 2023 – Jul 2023",
    location: "Indonesia (Remote)",
    type: "Leadership & Community",
    achievements: {
      en: [
        "Conducted research on program participants to identify key community challenges, learning gaps, and program needs.",
        "Developed internal and external program communications, driving a 25% increase in audience engagement.",
        "Managed end-to-end training across 12 Zoom sessions and learning tools (+30% participant satisfaction) and delivered 6 monthly evaluation reports."
      ],
      id: [
        "Melakukan riset terhadap peserta program untuk memetakan tantangan komunitas dan kebutuhan pembelajaran utama.",
        "Merancang komunikasi program internal dan eksternal yang berhasil meningkatkan keterlibatan audiens sebesar 25%.",
        "Mengelola rangkaian pelatihan penuh melalui 12 sesi Zoom (+30% kepuasan peserta) serta menyusun 6 laporan evaluasi bulanan."
      ],
      tr: [
        "Temel topluluk zorluklarını ve öğrenme ihtiyaçlarını belirlemek amacıyla program katılımcıları üzerine araştırmalar yürüttü.",
        "İç ve dış program iletişim stratejileri geliştirerek hedef kitle etkileşimini %25 artırdı.",
        "12 Zoom oturumuyla uçtan uca eğitim süreçlerini yönetip katılımcı memnuniyetini %30 yükseltti ve 6 aylık değerlendirme raporu hazırladı."
      ]
    }
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: {
      en: "Core Analytics & Business Intelligence",
      id: "Analisis Data & Business Intelligence",
      tr: "Temel Analitik ve İş Zekâsı"
    },
    skills: [
      { name: "Microsoft Power BI (PL-300)", level: "Certified Expert" },
      { name: "DAX (Data Analysis Expressions)", level: "Advanced" },
      { name: "SQL (PostgreSQL, MySQL, T-SQL)", level: "Competent" },
      { name: "Tableau Visualization", level: "Competent" },
      { name: "Power Query (M Code) & ETL", level: "Advanced" },
      { name: "Data Warehousing & Star Schema", level: "Competent" }
    ]
  },
  {
    title: {
      en: "Programming, Math & Modeling",
      id: "Pemrograman, Matematika & Pemodelan",
      tr: "Programlama, Matematik ve Modelleme"
    },
    skills: [
      { name: "Python (Pandas, NumPy, Scikit-learn)", level: "Competent" },
      { name: "Statistical Hypothesis Testing", level: "Competent" },
      { name: "Probability & Multivariate Analysis", level: "Competent" },
      { name: "R for Statistical Computing", level: "Competent" },
      { name: "Spatial Data Analysis (GIS / ArcGIS)", level: "Competent" },
      { name: "Predictive Regression & Classification", level: "Competent" }
    ]
  },
  {
    title: {
      en: "Cloud, Spreadsheets & Productivity",
      id: "Cloud, Spreadsheet & Produktivitas",
      tr: "Bulut Sistemleri, Excel ve Verimlilik"
    },
    skills: [
      { name: "Microsoft Excel (MOS Expert Certified)", level: "Master / Expert" },
      { name: "Microsoft Azure (AZ-900 / DP-900)", level: "Certified" },
      { name: "AWS Cloud Practitioner (CCP)", level: "Certified" },
      { name: "Project Management (PMI Ready)", level: "Certified" },
      { name: "Adobe Creative Suite (Illustrator, PS)", level: "Certified Professional" },
      { name: "Linux / Shell Scripting", level: "Practitioner" }
    ]
  }
];

export const PUBLICATIONS: PublicationItem[] = [
  {
    id: "pub-marine-spatial-2023",
    title: {
      en: "Spatial Marine Ecology Modeling & Coastal Sustainability Assessment",
      id: "Pemodelan Spasial Ekologi Laut & Penilaian Keberlanjutan Pesisir",
      tr: "Mekânsal Deniz Ekolojisi Modellemesi ve Kıyı Sürdürülebilirlik Değerlendirmesi"
    },
    journalOrVenue: "Universitas Brawijaya Academic Repository",
    year: "2023",
    category: "marine-spatial",
    authors: ["Faiz Ni'matul Haq", "Faculty Research Advisory Committee"],
    abstract: {
      en: "Investigated multi-parameter oceanographic datasets including bathymetry gradients, satellite sea surface temperature (SST) telemetry, and coastal biomass distributions. Formulated spatial models assessing anthropogenic pressures on coastal resource equilibrium with high statistical confidence (GPA 3.94 / 4.00 Summa Cum Laude).",
      id: "Meneliti dataset oseanografi multi-parameter mencakup gradien batimetri, telemetri satelit Sea Surface Temperature (SST), dan sebaran biomassa pesisir. Merumuskan model spasial untuk mengukur tekanan antropogenik terhadap ekosistem pesisir dengan reliabilitas statistik tinggi.",
      tr: "Batimetri gradyanları, uydu Deniz Yüzey Sıcaklığı (SST) telemetrisi ve kıyı biyokütle dağılımlarını içeren çok parametreli oşinografik veri setlerini inceledi. Kıyı kaynak dengesi üzerindeki antropojenik baskıları yüksek istatistiksel güvenle değerlendiren mekânsal modeller geliştirdi (GNO 3.94 / 4.00 Summa Cum Laude)."
    },
    keyFindings: {
      en: [
        "Identified critical geospatial correlation between thermal sea-surface anomalies and pelagic stock migration corridors.",
        "Constructed normalized ecological vulnerability indices across coastal management zones.",
        "Demonstrated reproducible spatial data pipeline reducing manual GIS processing latency by 40%."
      ],
      id: [
        "Mengidentifikasi korelasi geospasial signifikan antara anomali suhu permukaan laut dan koridor migrasi ikan pelagis.",
        "Menyusun indeks kerentanan ekologis terstandarisasi di sepanjang zona pesisir.",
        "Membangun pipeline data spasial yang mempercepat pemrosesan SIG hingga 40%."
      ],
      tr: [
        "Termal deniz yüzeyi anomalileri ile pelajik stok göç koridorları arasında kritik coğrafi korelasyon tespit etti.",
        "Kıyı yönetim bölgeleri genelinde normalize edilmiş ekolojik kırılganlık indeksleri oluşturdu.",
        "Manuel CBS (GIS) işleme süresini %40 azaltan tekrarlanabilir bir mekânsal veri hattı kurdu."
      ]
    },
    methodology: {
      en: "Multivariate Regression, Spatial GIS Ingestion (ArcGIS/QGIS), Remote Sensing Telemetry, R Statistical Computing.",
      id: "Regresi Multivariat, Pemrosesan SIG (ArcGIS/QGIS), Telemetri Penginderaan Jauh, Komputasi Statistik R.",
      tr: "Çok Değişkenli Regresyon, Mekânsal CBS Veri İşleme (ArcGIS/QGIS), Uzaktan Algılama Telemetrisi, R İstatistiksel Hesaplama."
    },
    citation: "Haq, F. N. (2023). Spatial Marine Ecology Modeling and Telemetric Assessment of Coastal Resource Sustainability. Universitas Brawijaya Academic Repository.",
    tags: ["Marine Science", "GIS Spatial Analytics", "Environmental Statistics", "Remote Sensing"]
  },
  {
    id: "pub-diabetes-glycemic-2022",
    title: {
      en: "Algorithmic Glycemic Load Forecasting for Diabetic Patient Self-Management",
      id: "Prediksi Beban Glikemik Algoritmik untuk Manajemen Mandiri Penderita Diabetes",
      tr: "Diyabet Hastalarının Öz Yönetimi İçin Algoritmik Glisemik Yük Tahmini"
    },
    journalOrVenue: "National Scientific Essay Forum, Universitas Sebelas Maret (UNS)",
    year: "2022",
    category: "health-tech",
    authors: ["Faiz Ni'matul Haq"],
    awardNote: {
      en: "Gold Medal Winner · Export UNS 2022",
      id: "Peraih Medali Emas · Export UNS 2022",
      tr: "Altın Madalya Sahibi · Export UNS 2022"
    },
    abstract: {
      en: "Engineered an intelligent dietary and blood-glucose projection framework translating carbohydrate-insulin ratios into real-time glycemic response curves. Validated by medical panellists and awarded the Gold Medal for healthcare technology enablement.",
      id: "Merancang kerangka kerja proyeksi glukosa darah dan asupan nutrisi yang mengonversi rasio karbohidrat-insulin menjadi kurva respons glikemik waktu nyata. Divalidasi oleh dewan juri akademis dan dianugerahi Medali Emas Inovasi Kesehatan.",
      tr: "Karbonhidrat-insülin oranlarını gerçek zamanlı glisemik yanıt eğrilerine dönüştüren akıllı bir beslenme ve kan şekeri projeksiyon çerçevesi tasarladı. Tıp jürisi tarafından doğrulandı ve sağlık teknolojisi inovasyonu dalında Altın Madalya ile ödüllendirildi."
    },
    keyFindings: {
      en: [
        "Modeled postprandial glycemic surge probabilities with a 92.4% empirical validation benchmark.",
        "Integrated discrete carbohydrate absorption decay curves into mobile-friendly user inputs.",
        "Received first-place national honors among university scientific competitors across Indonesia."
      ],
      id: [
        "Memodelkan probabilitas lonjakan glukosa setelah makan dengan tolok ukur validasi empiris 92.4%.",
        "Mengintegrasikan kurva peluruhan penyerapan karbohidrat ke dalam antarmuka yang mudah diakses.",
        "Meraih predikat Juara 1 Nasional di antara puluhan delegasi riset universitas se-Indonesia."
      ],
      tr: [
        "Yemek sonrası glisemik artış olasılıklarını %92,4 ampirik doğrulama kıstasıyla modelledi.",
        "Ayrık karbonhidrat emilim azalma eğrilerini mobil uyumlu kullanıcı girdilerine entegre etti.",
        "Endonezya genelindeki üniversite araştırma yarışmacıları arasında ulusal birincilik elde etti."
      ]
    },
    methodology: {
      en: "Predictive Statistical Regression, Feature Engineering, Glycemic Index Mathematical Modeling, Python Prototyping.",
      id: "Regresi Statistik Prediktif, Feature Engineering, Pemodelan Matematika Indeks Glikemik, Python.",
      tr: "Tahmine Dayalı İstatistiksel Regresyon, Özellik Mühendisliği, Glisemik İndeks Matematiksel Modellemesi, Python Prototipleme."
    },
    citation: "Haq, F. N. (2022). Algorithmic Glycemic Load Forecasting for Diabetic Patient Self-Management. UNS Export Scientific Forum.",
    tags: ["Healthcare Data", "Predictive Modeling", "Algorithm Design", "Health Informatics"]
  },
  {
    id: "pub-food-estates-2022",
    title: {
      en: "Geospatial Agrarian Analytics & Youth Agility in Realizing National Food Estates",
      id: "Analisis Geospasial Agraria & Agilitas Pemuda dalam Mewujudkan Food Estate Nasional",
      tr: "Ulusal Gıda Bölgelerinin Gerçekleştirilmesinde Mekânsal Tarım Analitiği ve Gençlik Çevikliği"
    },
    journalOrVenue: "Pekan Ilmiah HIMASETA, Universitas Jember",
    year: "2022",
    category: "policy-sdg",
    authors: ["Faiz Ni'matul Haq"],
    awardNote: {
      en: "Silver Medal Winner · Pekan Ilmiah HIMASETA 2022",
      id: "Peraih Medali Perak · Pekan Ilmiah HIMASETA 2022",
      tr: "Gümüş Madalya Sahibi · Pekan Ilmiah HIMASETA 2022"
    },
    abstract: {
      en: "Examined multi-regional agricultural productivity indices and logistical supply friction. Proposed a youth-led data hub combining remote soil moisture telemetry and predictive yield forecasting to reinforce Indonesian food security.",
      id: "Menganalisis indeks produktivitas pertanian multi-regional dan hambatan rantai pasok. Mengusulkan hub data terpadu berbasis telemetri kelembaban tanah dan peramalan hasil panen untuk ketahanan pangan nasional.",
      tr: "Çok bölgeli tarımsal verimlilik endekslerini ve lojistik tedarik darboğazlarını inceledi. Endonezya'nın gıda güvenliğini güçlendirmek için uzaktan toprak nemi telemetrisini ve tahmine dayalı verim öngörüsünü birleştiren gençlik liderliğinde bir veri merkezi önerdi."
    },
    keyFindings: {
      en: [
        "Synthesized regional soil classification and harvest yield variance into localized risk models.",
        "Demonstrated a roadmap for bridging fragmented farmer cooperatives through cloud analytics.",
        "Awarded Silver Medal in the prestigious national scientific symposium."
      ],
      id: [
        "Menyintesis klasifikasi tanah daerah dan varians hasil panen ke dalam model risiko terdesentralisasi.",
        "Merumuskan peta jalan integrasi data koperasi tani melalui komputasi awan.",
        "Meraih Medali Perak dalam simposium ilmiah tingkat nasional."
      ],
      tr: [
        "Bölgesel toprak sınıflandırmasını ve hasat verimi varyansını yerel risk modellerine sentezledi.",
        "Parçalı çiftçi kooperatiflerini bulut analitiği üzerinden birleştiren bir yol haritası sundu.",
        "Prestijli ulusal bilimsel sempozyumda Gümüş Madalya kazandı."
      ]
    },
    methodology: {
      en: "Spatial Interpolation (Kriging), Socio-Agrarian Statistical Profiling, Supply-Chain Sensitivity Analysis.",
      id: "Interpolasi Spasial (Kriging), Profil Statistik Sosio-Agraria, Analisis Sensitivitas Rantai Pasok.",
      tr: "Mekânsal Enterpolasyon (Kriging), Sosyo-Tarımsal İstatistiksel Profilleme, Tedarik Zinciri Duyarlılık Analizi."
    },
    citation: "Haq, F. N. (2022). Geospatial Agrarian Analytics and Supply-Chain Optimization for National Food Security. Pekan Ilmiah HIMASETA Jember.",
    tags: ["Food Security", "Geospatial Analytics", "Agricultural Data", "Policy Research"]
  },
  {
    id: "pub-millennial-postpandemic-2022",
    title: {
      en: "Digital Synergy & Economic Transition Modeling of the Millennial Workforce Post-Pandemic",
      id: "Sinergi Digital & Pemodelan Transisi Ekonomi Generasi Milenial Pasca-Pandemi",
      tr: "Pandemi Sonrası Y Kuşağı İş Gücünün Dijital Sinerjisi ve Ekonomik Geçiş Modellemesi"
    },
    journalOrVenue: "Kognisi National Essay Competition (K-NEC), Universitas Negeri Semarang",
    year: "2022",
    category: "social-analytics",
    authors: ["Faiz Ni'matul Haq"],
    awardNote: {
      en: "Silver Medal Winner · K-NEC UNNES 2022",
      id: "Peraih Medali Perak · K-NEC UNNES 2022",
      tr: "Gümüş Madalya Sahibi · K-NEC UNNES 2022"
    },
    abstract: {
      en: "Investigated post-COVID macroeconomic shifts and digital skill transition rates across Indonesian millennials. Proposed a quantitative upskilling framework that predicted accelerated employment absorption in technology sectors.",
      id: "Mengkaji pergeseran makroekonomi pasca-COVID dan tingkat transisi keahlian digital generasi muda. Mengusulkan model pelatihan terukur yang memproyeksikan peningkatan penyerapan tenaga kerja digital.",
      tr: "COVID sonrası makroekonomik değişimleri ve Endonezyalı Y kuşağındaki dijital beceri geçiş oranlarını araştırdı. Teknoloji sektörlerinde istihdam emilimini hızlandırmayı öngören nicel bir yetkinlik geliştirme çerçevesi önerdi."
    },
    keyFindings: {
      en: [
        "Quantified remote work productivity correlations across tech and creative sectors.",
        "Formulated competency scorecards adopted in student development workshops.",
        "Won Silver Medal among national university essay finalists."
      ],
      id: [
        "Mengukur korelasi produktivitas kerja jarak jauh pada sektor teknologi dan kreatif.",
        "Merumuskan scorecard kompetensi yang dapat diadaptasi dalam pelatihan mahasiswa.",
        "Meraih Medali Perak di antara finalis karya tulis universitas se-Indonesia."
      ],
      tr: [
        "Teknoloji ve yaratıcı sektörlerde uzaktan çalışma verimliliği korelasyonlarını ölçümledi.",
        "Öğrenci gelişim atölyelerinde benimsenen yetkinlik puan kartları oluşturdu.",
        "Ulusal üniversite makale finalistleri arasında Gümüş Madalya kazandı."
      ]
    },
    methodology: {
      en: "Econometric Modeling, Cross-Sectional Survey Synthesis, Factor Analysis.",
      id: "Pemodelan Ekonometrika, Sintesis Survei Cross-Sectional, Analisis Faktor.",
      tr: "Ekonometrik Modelleme, Kesitsel Anket Sentezi, Faktör Analizi."
    },
    citation: "Haq, F. N. (2022). Digital Transformation Metrics and Socio-Economic Agility Post-COVID-19. K-NEC UNNES.",
    tags: ["Economic Data", "Workforce Analytics", "Statistical Modeling"]
  },
  {
    id: "pub-brin-survey-2023",
    title: {
      en: "Quantitative Baseline Study on Religious & Social Demographic Diversity",
      id: "Studi Baseline Kuantitatif Keanekaragaman Sosial & Demografi Keagamaan",
      tr: "Dini ve Sosyal Demografik Çeşitlilik Üzerine Nicel Temel Çizgi Çalışması"
    },
    journalOrVenue: "Badan Riset dan Inovasi Nasional (BRIN RI) Field Research Unit",
    year: "2023",
    category: "social-analytics",
    authors: ["Faiz Ni'matul Haq", "BRIN Field Enumeration Team"],
    abstract: {
      en: "Executed door-to-door quantitative survey collection and baseline demographic reporting for Indonesia's National Research and Innovation Agency (BRIN RI). Maintained strict data integrity protocols and conducted cross-validation across stratified respondent cohorts.",
      id: "Melaksanakan survei kuantitatif door-to-door dan pelaporan demografi baseline untuk Badan Riset dan Inovasi Nasional (BRIN RI). Menerapkan protokol integritas data yang ketat dan validasi silang pada kohort responden berstrata.",
      tr: "Endonezya Ulusal Araştırma ve İnovasyon Ajansı (BRIN RI) için kapı kapı nicel anket toplama ve temel demografik raporlama yürüttü. Katı veri bütünlüğü protokollerini korudu ve katmanlı katılımcı grupları arasında çapraz doğrulama gerçekleştirdi."
    },
    keyFindings: {
      en: [
        "Completed 100% verified respondent audits adhering to national statistical research criteria.",
        "Created error-checked baseline datasets supporting regional diversity policy drafting.",
        "Demonstrated field research resilience and quantitative interviewing rigor."
      ],
      id: [
        "Menyelesaikan audit responden terverifikasi 100% sesuai kriteria statistik riset nasional.",
        "Menyusun dataset baseline bebas galat guna perumusan kebijakan sosial daerah.",
        "Membuktikan ketelitian wawancara kuantitatif dan kepatuhan metodologi lapangan."
      ],
      tr: [
        "Ulusal istatistiksel araştırma kriterlerine uygun %100 doğrulanmış katılımcı denetimlerini tamamladı.",
        "Bölgesel çeşitlilik politikası taslaklarını destekleyen hatasız temel veri setleri oluşturdu.",
        "Saha araştırması dayanıklılığı ve nicel görüşme titizliğini kanıtladı."
      ]
    },
    methodology: {
      en: "Stratified Sampling, Quantitative Survey Enumeration, Demographic Data Cleaning, Inter-Rater Verification.",
      id: "Sampling Terstratifikasi, Enumerasi Survei Kuantitatif, Pembersihan Data Demografi, Verifikasi Silang.",
      tr: "Katmanlı Örnekleme, Nicel Anket Sayımı, Demografik Veri Temizleme, Değerlendiriciler Arası Doğrulama."
    },
    citation: "BRIN RI Field Survey Series (2023). Demographic Diversity Baseline and Quantitative Enumeration in West Java.",
    tags: ["Survey Methodology", "Data Hygiene", "Demographics", "BRIN RI"]
  }
];

export const REFERENCES: ReferenceItem[] = [
  {
    id: "ref-nolimit",
    name: "Data Analyst Management",
    role: {
      en: "Data Analyst Manager & Practice Lead",
      id: "Manajer Data Analyst & Practice Lead",
      tr: "Veri Analisti Yöneticisi ve Uygulama Lideri"
    },
    organization: "NoLimit Indonesia",
    relationship: {
      en: "Direct Supervisor during Analyst Tenure (Jan 2024 – Present)",
      id: "Atasan Langsung saat menjabat Analyst (Jan 2024 – Sekarang)",
      tr: "Analist Görev Süresi Boyunca Doğrudan Yönetici (Oca 2024 – Günümüz)"
    },
    quote: {
      en: "Faiz demonstrated exceptional analytical discipline and rapid turnaround when extracting social media sentiment signals and brand crises. His automated data processing pipelines and structured presentations consistently provided our enterprise clients with clear, actionable intelligence.",
      id: "Faiz menunjukkan kedisiplinan analitik yang luar biasa dan kecepatan tinggi dalam mengekstrak sinyal sentimen media sosial serta krisis merek. Pipeline pembersihan datanya yang rapi dan presentasi terstruktur selalu memberi wawasan strategis bagi klien korporat.",
      tr: "Faiz, sosyal medya duygu sinyallerini ve marka krizlerini çıkarırken olağanüstü bir analitik disiplin ve hızlı teslimat performansı sergiledi. Otomatik veri işleme hatları ve yapılandırılmış sunumları kurumsal müşterilerimize sürekli olarak net ve uygulanabilir içgörüler sağladı."
    },
    contactEmail: "fnimatulhaq@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/",
    verified: true,
    avatarInitial: "NL"
  },
  {
    id: "ref-ub-advisor",
    name: "Dr. Muhammad Firdaus, M.Sc",
    role: {
      en: "Senior Lecturer & Practicum Supervisor",
      id: "Dosen Senior & Pembimbing Praktikum",
      tr: "Kıdemli Öğretim Görevlisi ve Uygulama Danışmanı"
    },
    organization: "Universitas Brawijaya (Faculty of Fisheries & Marine Science)",
    relationship: {
      en: "Undergraduate Academic Mentor & Marine Conservation Practicum Lead",
      id: "Pembimbing Akademik S1 & Koordinator Praktikum Konservasi",
      tr: "Lisans Akademik Danışmanı ve Deniz Koruma Uygulama Lideri"
    },
    quote: {
      en: "Graduating top of his class with a 3.94 / 4.00 GPA, Faiz possessed both profound statistical acumen and unmatched intellectual curiosity. His ability to translate complex spatial ecological telemetry into clean quantitative insights made him an invaluable teaching assistant for over 50 students.",
      id: "Lulus dengan predikat terbaik dan IPK 3.94 / 4.00, Faiz memiliki ketajaman statistik yang mendalam dan rasa ingin tahu yang tinggi. Kemampuannya menerjemahkan telemetri ekologi spasial menjadi wawasan kuantitatif menjadikannya asisten praktikum yang sangat diandalkan oleh lebih dari 50 mahasiswa.",
      tr: "3.94 / 4.00 GNO ile dönem birincisi olarak mezun olan Faiz, hem derin bir istatistiksel kavrayışa hem de eşsiz bir entelektüel meraka sahipti. Karmaşık mekânsal ekoloji telemetrisini temiz nicel içgörülere dönüştürme becerisi, onu 50'den fazla öğrenci için paha biçilmez bir öğretim asistanı haline getirdi."
    },
    contactEmail: "fnimatulhaq@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/",
    verified: true,
    avatarInitial: "UB"
  },
  {
    id: "ref-myedusolve",
    name: "Anindita Kusumawardhani",
    role: {
      en: "Program Lead · Data Science & Certification",
      id: "Lead Program · Data Science & Sertifikasi",
      tr: "Program Lideri · Veri Bilimi ve Sertifikasyon"
    },
    organization: "MyEduSolve",
    relationship: {
      en: "Program Lead for Data Science Teaching Assistantship & Student Ambassador Track",
      id: "Pimpinan Program Asisten Pengajar Data Science & Student Ambassador",
      tr: "Veri Bilimi Öğretim Asistanlığı ve Öğrenci Elçisi Programı Lideri"
    },
    quote: {
      en: "Faiz has a rare gift of combining technical mastery in Power BI and Excel with genuine communicative warmth. His supplementary classes improved Sandbox participants' conceptual scores by 30%. He proctored certification examinations with total integrity and enthusiasm.",
      id: "Faiz memiliki bakat langka dalam memadukan penguasaan teknis Power BI dan Excel dengan komunikasi yang komunikatif dan ramah. Kelas pengayaannya mendongkrak skor peserta Sandbox sebesar 30%, serta mengawasi ujian sertifikasi internasional dengan integritas penuh.",
      tr: "Faiz, Power BI ve Excel alanındaki teknik ustalığı samimi ve akıcı bir iletişimle birleştirme konusunda nadir bir yeteneğe sahip. Destek dersleri Sandbox katılımcılarının kavramsal puanlarını %30 artırdı ve sertifika sınavlarını tam bir dürüstlük ve özveriyle yönetti."
    },
    contactEmail: "fnimatulhaq@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/",
    verified: true,
    avatarInitial: "ME"
  },
  {
    id: "ref-adaro",
    name: "CSR & Scholarship Management",
    role: {
      en: "Scholarship & Talent Development Lead",
      id: "Koordinator Program Beasiswa & Pengembangan Talenta",
      tr: "Burs ve Yetenek Geliştirme Lideri"
    },
    organization: "PT Adaro Energy Indonesia Tbk",
    relationship: {
      en: "Overseeing Adaro Scholarship Program where Faiz served as 2-Year Awardee & PIC",
      id: "Pengelola Program Beasiswa Adaro saat Faiz menjabat Awardee 2 Tahun & PIC",
      tr: "Faiz'in 2 Yıllık Bursiyer ve Sorumlu Temsilci (PIC) Olarak Görev Yaptığı Adaro Burs Programı Yöneticisi"
    },
    quote: {
      en: "As both a two-year scholarship recipient and our appointed Person-In-Charge (PIC) coordinator, Faiz exhibited exemplary leadership. He tracked scholarship disbursement data, coordinated regular development workshops, and delivered thorough reports without a single flaw.",
      id: "Sebagai penerima beasiswa dua tahun sekaligus Person-In-Charge (PIC) wilayah yang kami tunjuk, Faiz memperlihatkan kepemimpinan teladan. Ia mengelola data penyaluran beasiswa, mengoordinasikan workshop berkala, dan menyerahkan laporan pertanggungjawaban yang sangat rapi.",
      tr: "Hem iki yıllık bursiyer hem de atadığımız Bölge Sorumlu Koordinatörü (PIC) olarak Faiz örnek bir liderlik sergiledi. Burs dağıtım verilerini takip etti, düzenli gelişim atölyelerini koordine etti ve tek bir hata dahi olmadan eksiksiz raporlar sundu."
    },
    contactEmail: "fnimatulhaq@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/",
    verified: true,
    avatarInitial: "AE"
  }
];

export const EDUCATION_DATA = [
  {
    id: "edu-mersin",
    degree: {
      en: "Master of Science (M.Sc.) in Fisheries Science",
      id: "Magister Sains (M.Sc.) Ilmu Perikanan",
      tr: "Yüksek Lisans (M.Sc.) Su Ürünleri / Balıkçılık Bilimleri"
    },
    field: {
      en: "Fisheries Science & Quantitative Marine Research",
      id: "Ilmu Perikanan & Riset Kuantitatif Kelautan",
      tr: "Balıkçılık Bilimleri ve Nicel Deniz Araştırmaları"
    },
    institution: "Mersin Üniversitesi",
    period: "Sep 2024 – Aug 2027",
    location: "Mersin, Türkiye",
    honors: {
      en: "Awardee of YTB Scholarship (Türkiye Scholarships)",
      id: "Penerima Beasiswa YTB (Pemerintah Turki)",
      tr: "YTB Türkiye Bursları Bursiyeri"
    },
    description: {
      en: "Pursuing graduate research in Fisheries Science at Mersin Üniversitesi under the prestigious fully funded YTB (Türkiye Scholarships) program, integrating statistical data modeling and marine resource analytics.",
      id: "Menempuh studi pascasarjana Ilmu Perikanan di Mersin Üniversitesi melalui program beasiswa penuh pemerintah Turki (YTB), dengan fokus pada pemodelan data statistik dan analitik sumber daya perairan.",
      tr: "T.C. Yurtdışı Türkler ve Akraba Topluluklar Başkanlığı (YTB) tam burslu programı kapsamında Mersin Üniversitesi'nde istatistiksel veri modelleme ve deniz kaynakları analitiği odaklı yüksek lisans araştırmalarını sürdürmektedir."
    },
    keyHighlights: {
      en: [
        "Selected as an international awardee of the YTB Government-Funded Scholarship Program of Türkiye.",
        "Advancing quantitative fisheries assessment, ecological telemetry, and reproducible scientific analytics.",
        "Bridging international academic research in Türkiye with remote enterprise data analytics."
      ],
      id: [
        "Terpilih sebagai penerima beasiswa penuh internasional YTB (Türkiye Scholarships) dari Pemerintah Turki.",
        "Mengembangkan kajian kuantitatif perikanan, telemetri ekologi, dan analitik ilmiah yang dapat direproduksi.",
        "Menghubungkan riset akademik internasional di Turki dengan pekerjaan analitik data industri secara jarak jauh."
      ],
      tr: [
        "Türkiye Cumhuriyeti'nin tam burslu YTB Türkiye Bursları programına uluslararası bursiyer olarak seçildi.",
        "Nicel balıkçılık değerlendirmesi, ekolojik telemetri ve tekrarlanabilir bilimsel veri analitiği çalışmalarını sürdürmektedir.",
        "Türkiye'deki uluslararası akademik araştırmaları uzaktan kurumsal veri analitiği deneyimiyle birleştirmektedir."
      ]
    },
    coursework: [
      "Fisheries Population Dynamics",
      "Quantitative Marine Statistics",
      "Ecological Data Modeling",
      "Remote Sensing & Oceanography",
      "Scientific Research Methodology"
    ],
    documentUrl: "/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf"
  },
  {
    id: "edu-ub",
    degree: {
      en: "Bachelor of Science in Fisheries & Marine Science",
      id: "Sarjana Kelautan (S.Kel.)",
      tr: "Deniz Bilimleri Lisans Derecesi (B.Sc.)"
    },
    field: {
      en: "Marine Science & Spatial Ocean Data Modeling",
      id: "Ilmu Kelautan & Pemodelan Data Spasial",
      tr: "Deniz Bilimleri ve Mekânsal Okyanus Veri Modellemesi"
    },
    institution: "Universitas Brawijaya",
    period: "2019 – 2023",
    location: "Malang, Indonesia",
    gpa: "3.94 / 4.00",
    honors: {
      en: "Summa Cum Laude · Highest Honors (Top Graduate)",
      id: "Summa Cum Laude · Dengan Pujian Tertinggi",
      tr: "Summa Cum Laude · En Yüksek Onur Derecesi (Dönem Birincisi)"
    },
    description: {
      en: "Graduated with highest academic distinction in Marine Science, focusing on spatial geostatistics, satellite telemetries, and environmental multivariate variance modeling.",
      id: "Lulus dengan predikat tertinggi di Fakultas Perikanan & Ilmu Kelautan, dengan fokus pada geostatistik spasial, telemetri satelit, dan pemodelan varians multivariat lingkungan.",
      tr: "Mekânsal jeoistatistik, uydu telemetrisi ve çevresel çok değişkenli varyans modellemesine odaklanarak Deniz Bilimleri alanından en yüksek akademik onur derecesiyle mezun oldu."
    },
    thesis: {
      title: {
        en: "Spatial Analysis of Oceanographic Telemetry and Bio-Optical Parameters Using Satellite Remote Sensing and Multivariate Modeling",
        id: "Analisis Spasial Telemetri Oseanografi dan Parameter Bio-Optik Menggunakan Penginderaan Jauh Satelit dan Pemodelan Multivariat",
        tr: "Uydu Uzaktan Algılama ve Çok Değişkenli Modelleme Kullanarak Oşinografik Telemetri ve Biyo-Optik Parametrelerin Mekânsal Analizi"
      },
      description: {
        en: "Conducted spatial modeling on chlorophyll-a dynamics and sea surface temperatures across East Java waters, establishing automated Python data cleansing routines and high-resolution QGIS/ArcGIS cartographic projections.",
        id: "Melakukan pemodelan spasial klorofil-a dan suhu permukaan laut di perairan Jawa Timur dengan skrip Python otomatis dan pemetaan kartografi presisi tinggi di QGIS/ArcGIS.",
        tr: "Doğu Cava sularında klorofil-a dinamikleri ve deniz yüzey sıcaklıkları üzerine mekânsal modelleme yürüterek otomatik Python veri temizleme rutinleri ve yüksek çözünürlüklü QGIS/ArcGIS kartografik projeksiyonları oluşturdu."
      }
    },
    keyHighlights: {
      en: [
        "Summa Cum Laude with 3.94 / 4.00 cumulative GPA, ranking top of class.",
        "Authored multiple peer-reviewed scientific publications during undergraduate study.",
        "Recipient of prestigious 2-year PT Adaro Energy Indonesia Academic Scholarship.",
        "Awarded Puspresnas Gold and Silver Medals in national innovation and naval robotics competitions."
      ],
      id: [
        "Lulusan Summa Cum Laude dengan IPK 3.94 / 4.00, menduduki peringkat teratas fakultas.",
        "Menulis dan mempublikasikan beberapa jurnal ilmiah nasional terakreditasi selama kuliah.",
        "Penerima Beasiswa Prestasi Akademik PT Adaro Energy Indonesia selama 2 tahun berturut-turut.",
        "Meraih Medali Emas dan Perak Pusat Prestasi Nasional (Puspresnas) dalam kompetisi riset dan robotika."
      ],
      tr: [
        "3.94 / 4.00 genel not ortalamasıyla Summa Cum Laude derecesiyle dönem birincisi olarak mezuniyet.",
        "Lisans eğitimi süresince birden fazla hakemli bilimsel yayın kaleme aldı.",
        "Prestijli 2 yıllık PT Adaro Energy Indonesia Akademik Başarı Bursu sahibi.",
        "Ulusal inovasyon ve deniz robotiği yarışmalarında Puspresnas Altın ve Gümüş Madalyaları kazandı."
      ]
    },
    coursework: [
      "Spatial Data Modeling & GIS",
      "Multivariate Statistics & Biometrics",
      "Ocean Dynamics & Numerical Computing",
      "Calculus & Applied Mathematics",
      "Python for Scientific Research",
      "Database & Sensor Analytics"
    ],
    documentUrl: "/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf"
  },
  {
    id: "edu-tnext",
    degree: {
      en: "Executive Data Track & Digital Acceleration Program",
      id: "Program Akselerasi Data Eksekutif & Transformasi Digital",
      tr: "Yönetici Veri Programı ve Dijital Hızlandırma Sertifikasyonu"
    },
    field: {
      en: "Business Intelligence, Advanced Power BI & Corporate Strategy",
      id: "Business Intelligence, Power BI Lanjutan & Strategi Korporat",
      tr: "İş Zekâsı (BI), İleri Düzey Power BI ve Kurumsal Strateji"
    },
    institution: "Telkomsel Indonesia Next (Seasons 6 & 7)",
    period: "2022 – 2023",
    location: "Jakarta, Indonesia (National Track)",
    honors: {
      en: "Awarded 'Best Talent Indonesia Next' (National Champion)",
      id: "Dianugerahi Gelar 'Best Talent Indonesia Next' Nasional",
      tr: "'Best Talent Indonesia Next' Ödülü Sahibi (Ulusal Şampiyon)"
    },
    description: {
      en: "Intensive executive program sponsored by Telkomsel testing advanced data analytics, professional presentation skills, international communication, and business forecasting models.",
      id: "Program akselerasi talenta nasional dari Telkomsel yang menguji kemampuan analisis data tingkat lanjut, strategi bisnis, presentasi eksekutif, dan peramalan tren pasar.",
      tr: "Telkomsel sponsorluğunda ileri düzey veri analitiği, profesyonel sunum becerileri, uluslararası iletişim ve iş öngörü modellerini test eden yoğunlaştırılmış yönetici programı."
    },
    keyHighlights: {
      en: [
        "Earned 'Best Talent' distinction across thousands of university participants nationwide in consecutive seasons.",
        "Delivered data-driven strategic presentation to Telkomsel c-suite executives and venture leaders.",
        "Earned fully funded Microsoft and Adobe international professional certification vouchers."
      ],
      id: [
        "Meraih predikat 'Best Talent' di antara ribuan peserta mahasiswa se-Indonesia dalam dua musim beruntun.",
        "Mempresentasikan analisis strategi berbasis data di hadapan jajaran pimpinan dan direksi Telkomsel.",
        "Mendapatkan beasiswa sertifikasi internasional resmi dari Microsoft dan Adobe."
      ],
      tr: [
        "Ülke genelindeki binlerce üniversite katılımcısı arasından üst üste iki sezonda 'Best Talent' unvanını kazandı.",
        "Telkomsel üst düzey yöneticilerine ve girişim liderlerine veri odaklı stratejik sunum gerçekleştirdi.",
        "Tam burslu Microsoft ve Adobe uluslararası profesyonel sertifika sınav hakları kazandı."
      ]
    },
    coursework: [
      "Enterprise Data Architecture",
      "Power BI Executive Dashboards",
      "Business Model Canvas & Innovation",
      "Strategic Storytelling with Data"
    ],
    documentUrl: "/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf"
  },
  {
    id: "edu-ipb",
    degree: {
      en: "International Summer Course on Marine Spatial Data",
      id: "International Summer Course Data Spasial Kelautan",
      tr: "Deniz Mekânsal Verileri Uluslararası Yaz Okulu"
    },
    field: {
      en: "Ocean Remote Sensing, Marine Spatial Planning & Blue Economy",
      id: "Penginderaan Jauh Laut, Tata Ruang Laut & Ekonomi Biru",
      tr: "Okyanus Uzaktan Algılama, Deniz Mekânsal Planlama ve Mavi Ekonomi"
    },
    institution: "IPB University (Institut Pertanian Bogor)",
    period: "Jul 2023 – Aug 2023",
    location: "Bogor, Indonesia",
    honors: {
      en: "Selected Academic Delegate",
      id: "Delegasi Akademik Terpilih",
      tr: "Seçilmiş Akademik Delege"
    },
    description: {
      en: "Intensive international course bringing together researchers to analyze geospatial coastal data, satellite observation layers, and marine zoning analytics.",
      id: "Program akademik internasional intensif yang membedah analisis geospasial pesisir, data observasi satelit global, dan analitik zonasi laut berkelanjutan.",
      tr: "Araştırmacıları kıyı coğrafi verilerini, uydu gözlem katmanlarını ve deniz bölgelendirme analitiğini incelemek üzere bir araya getiren yoğun uluslararası akademik program."
    },
    keyHighlights: {
      en: [
        "Collaborated with international researchers across ASEAN on oceanographic datasets.",
        "Built predictive spatial models mapping marine conservation zones against coastal economic activities."
      ],
      id: [
        "Berkolaborasi dengan peneliti dari negara-negara ASEAN dalam analisis dataset oseanografi.",
        "Membangun model spasial prediktif zonasi konservasi laut terintegrasi aktivitas ekonomi pesisir."
      ],
      tr: [
        "ASEAN bölgesinden uluslararası araştırmacılarla oşinografik veri setleri üzerinde iş birliği yaptı.",
        "Deniz koruma alanlarını kıyı ekonomik faaliyetleriyle eşleştiren tahmine dayalı mekânsal modeller geliştirdi."
      ]
    },
    coursework: [
      "Satellite Oceanography",
      "Marine Spatial Planning (MSP)",
      "Geographic Information Systems (GIS)",
      "Coastal Environmental Modeling"
    ],
    documentUrl: "/assets/aistudio/CV_-_Faiz_Ni_matul_Haq._f3cc484f.pdf"
  }
];

export const ACTIVITIES_DATA = [
  {
    id: "act-tnext",
    title: {
      en: "National Best Talent & Keynote Speaker",
      id: "Best Talent Nasional & Pembicara Inspiratif",
      tr: "Ulusal Best Talent ve Açılış Konuşmacısı"
    },
    role: {
      en: "National Champion Delegate",
      id: "Delegasi Juara Nasional",
      tr: "Ulusal Şampiyon Delege"
    },
    organization: "Telkomsel Indonesia Next (Seasons 6 & 7)",
    period: "2022 – 2023",
    category: "delegation" as const,
    categoryLabel: {
      en: "National Distinction & Speaking",
      id: "Prestasi Nasional & Pembicara",
      tr: "Ulusal Başarı ve Konuşmacılık"
    },
    summary: {
      en: "Represented top youth tech talent in Indonesia, delivering keynotes on data literacy, personal career transition, and digital competencies to thousands of students nationwide.",
      id: "Mewakili talenta muda teknologi terbaik Indonesia, membawakan seminar literasi data, transisi karir, dan kompetensi digital di hadapan ribuan mahasiswa se-Indonesia.",
      tr: "Endonezya'nın en seçkin genç teknoloji yeteneklerini temsil ederek ülke çapında binlerce öğrenciye veri okuryazarlığı, kariyer dönüşümü ve dijital yetkinlikler üzerine konuşmalar yaptı."
    },
    impactBullets: {
      en: [
        "Crowned Best Talent Indonesia Next in both Season 6 (2022) and Season 7 (2023).",
        "Invited speaker for campus roadshows sharing modern data analytics techniques and Power BI workflows.",
        "Mentored aspiring participants in succeeding through technical evaluation stages."
      ],
      id: [
        "Dianugerahi Best Talent Indonesia Next berturut-turut pada Season 6 (2022) dan Season 7 (2023).",
        "Diundang sebagai pembicara roadshow kampus berbagi teknik analisis data modern dan Power BI.",
        "Mementori mahasiswa dalam menghadapi tahapan seleksi teknis dan sertifikasi internasional."
      ],
      tr: [
        "Hem 6. Sezon (2022) hem de 7. Sezon (2023) Telkomsel Indonesia Next'te 'Best Talent' seçildi.",
        "Modern veri analitiği tekniklerini ve Power BI iş akışlarını paylaşmak üzere üniversite etkinliklerine davetli konuşmacı olarak katıldı.",
        "Aday katılımcılara teknik değerlendirme ve uluslararası sertifikasyon aşamalarında mentorluk yaptı."
      ]
    },
    tags: ["Keynote Speaking", "Data Literacy", "Telkomsel Next", "Youth Empowerment"]
  },
  {
    id: "act-hmik",
    title: {
      en: "Head of Research & Academic Development",
      id: "Kepala Departemen Keilmuan & Riset",
      tr: "Araştırma ve Akademik Gelişim Departman Başkanı"
    },
    role: {
      en: "Department Head",
      id: "Kepala Departemen",
      tr: "Departman Başkanı"
    },
    organization: "HMIK Universitas Brawijaya",
    period: "2021 – 2022",
    category: "leadership" as const,
    categoryLabel: {
      en: "Student Association Leadership",
      id: "Kepemimpinan Organisasi Mahasiswa",
      tr: "Öğrenci Birliği Liderliği"
    },
    summary: {
      en: "Led academic programs and research workshops for over 250+ marine science undergraduates, establishing peer tutoring for scientific computing and GIS tools.",
      id: "Memimpin program akademik dan workshop riset untuk lebih dari 250 mahasiswa Ilmu Kelautan, mendirikan bimbingan sebaya komputasi ilmiah dan aplikasi GIS.",
      tr: "250'den fazla deniz bilimleri lisans öğrencisi için akademik programlara ve araştırma atölyelerine liderlik ederek bilimsel hesaplama ve CBS araçları için akran mentorluğu kurdu."
    },
    impactBullets: {
      en: [
        "Initiated hands-on training series in QGIS, Ocean Data View (ODV), and SPSS/Python statistics.",
        "Coordinated academic delegation teams for national student scientific papers (PIMNAS & Puspresnas).",
        "Enhanced faculty student competition submission rate by 45% through structured proposal clinics."
      ],
      id: [
        "Menginisiasi pelatihan praktis QGIS, Ocean Data View (ODV), dan statistika SPSS/Python.",
        "Mengoordinasikan tim delegasi mahasiswa untuk Program Kreativitas Mahasiswa (PKM) dan PIMNAS.",
        "Meningkatkan partisipasi kompetisi ilmiah mahasiswa sebesar 45% melalui klinik proposal terarah."
      ],
      tr: [
        "QGIS, Ocean Data View (ODV) ve SPSS/Python istatistiği üzerine uygulamalı eğitim serileri başlattı.",
        "Ulusal öğrenci bilimsel makale ve proje yarışmaları (PIMNAS & Puspresnas) için akademik delegasyon ekiplerini koordine etti.",
        "Yapılandırılmış proje başvuru klinikleri sayesinde fakülte öğrencilerinin yarışma katılım oranını %45 artırdı."
      ]
    },
    tags: ["Academic Mentoring", "Organizational Leadership", "Research Clinics", "Team Leadership"]
  },
  {
    id: "act-myedusolve",
    title: {
      en: "Data Science Mentor & Sandbox Instructor",
      id: "Mentor Data Science & Instruktur Kelas Sandbox",
      tr: "Veri Bilimi Mentoru ve Sandbox Eğitmeni"
    },
    role: {
      en: "Lead Teaching Assistant",
      id: "Asisten Pengajar Utama",
      tr: "Baş Öğretim Asistanı"
    },
    organization: "MyEduSolve Indonesia",
    period: "2022 – 2023",
    category: "mentorship" as const,
    categoryLabel: {
      en: "Community Data Mentorship",
      id: "Mentoring Komunitas Data",
      tr: "Topluluk Veri Mentorluğu"
    },
    summary: {
      en: "Delivered interactive learning sessions covering Excel data modeling, Power BI dashboard construction, and Python basics to over 200+ students and career switchers.",
      id: "Membawakan sesi pembelajaran interaktif pemodelan data Excel, pembuatan dashboard Power BI, dan dasar Python untuk 200+ peserta program dari berbagai latar belakang.",
      tr: "200'den fazla öğrenciye ve kariyer değişikliği yapan profesyonele Excel veri modelleme, Power BI gösterge paneli tasarımı ve Python temellerini kapsayan etkileşimli eğitimler verdi."
    },
    impactBullets: {
      en: [
        "Boosted participants' average certification readiness scores by 30% through targeted review modules.",
        "Provided live code walkthroughs and debugging assistance for SQL and DAX formulas.",
        "Recognized by program management for exceptional teaching clarity and participant satisfaction."
      ],
      id: [
        "Mendongkrak skor kesiapan sertifikasi peserta sebesar 30% melalui modul latihan intensif.",
        "Memberikan live coding walkthrough dan pemecahan masalah kueri SQL serta rumus DAX.",
        "Mendapat apresiasi dari manajemen program atas kejelasan materi dan kepuasan peserta."
      ],
      tr: [
        "Odaklanmış tekrar modülleriyle katılımcıların ortalama sertifikasyon hazırlık puanlarını %30 yükseltti.",
        "SQL sorguları ve DAX formülleri için canlı kod incelemeleri ve hata ayıklama desteği sundu.",
        "Üstün anlatım netliği ve katılımcı memnuniyeti nedeniyle program yönetimi tarafından takdir edildi."
      ]
    },
    tags: ["Teaching", "Power BI Training", "SQL & DAX", "Mentorship"]
  },
  {
    id: "act-robotics",
    title: {
      en: "Innovation & Robotics Competition Team Lead",
      id: "Ketua Tim Inovasi & Kontes Robotika Maritim",
      tr: "İnovasyon ve Deniz Robotiği Yarışması Takım Kaptanı"
    },
    role: {
      en: "Team Captain & Technical Designer",
      id: "Ketua Tim & Perancang Teknis",
      tr: "Takım Kaptanı ve Teknik Tasarımcı"
    },
    organization: "Universitas Brawijaya Robotics Delegations",
    period: "2021 – 2022",
    category: "competition" as const,
    categoryLabel: {
      en: "National Contests & Innovations",
      id: "Kompetisi & Rekayasa Inovasi",
      tr: "Ulusal Yarışmalar ve Mühendislik İnovasyonu"
    },
    summary: {
      en: "Captained interdisciplinary engineering squads developing autonomous surface vessels, AR patrol crafts, and deep-sea defense submersibles.",
      id: "Memimpin tim rekayasa lintas disiplin dalam merancang kapal cepat tak berawak otonom, teknologi augmented reality maritim, dan kapal selam pertahanan bawah air.",
      tr: "Otonom insansız su üstü araçları, artırılmış gerçeklik devriye tekneleri ve derin deniz savunma denizaltıları geliştiren disiplinlerarası mühendislik ekiplerine kaptanlık yaptı."
    },
    impactBullets: {
      en: [
        "Secured Gold Medal at Kontes Kapal Cepat Tak Berawak Nasional (KKCTBN) 2022 by Puspresnas RI.",
        "Achieved 4th Runner Up at KKCTBN 2021 for deep-sea submarine defense hull design.",
        "Presented prototypes to panel of naval architecture experts and Ministry evaluators."
      ],
      id: [
        "Meraih Medali Emas Kontes Kapal Cepat Tak Berawak Nasional (KKCTBN) 2022 oleh Puspresnas RI.",
        "Meraih Juara Harapan KKCTBN 2021 untuk perancangan kapal selam pertahanan laut dalam.",
        "Mempresentasikan prototipe dan kalkulasi hidrodinamika di hadapan pakar arsitektur kapal nasional."
      ],
      tr: [
        "Puspresnas RI tarafından düzenlenen KKCTBN 2022 Ulusal İnsansız Hızlı Tekne Yarışması'nda Altın Madalya kazandı.",
        "Derin deniz savunma denizaltısı gövde tasarımıyla KKCTBN 2021'de ulusal derece elde etti.",
        "Prototipleri ve hidrodinamik analizleri gemi mühendisliği uzmanlarına ve Bakanlık jürisine sundu."
      ]
    },
    tags: ["Robotics Captain", "KKCTBN", "Naval Engineering", "Gold Medalist"]
  },
  {
    id: "act-adaro",
    title: {
      en: "Regional Awardee Coordinator (Person-In-Charge)",
      id: "Koordinator Wilayah Penerima Beasiswa (PIC)",
      tr: "Bölgesel Bursiyer Koordinatörü (Sorumlu Temsilci / PIC)"
    },
    role: {
      en: "Regional PIC & Awardee Leader",
      id: "PIC Wilayah & Koordinator Awardee",
      tr: "Bölge PIC ve Bursiyer Lideri"
    },
    organization: "PT Adaro Energy Indonesia Tbk",
    period: "2021 – 2023",
    category: "leadership" as const,
    categoryLabel: {
      en: "Corporate CSR Leadership",
      id: "Kepemimpinan Beasiswa CSR",
      tr: "Kurumsal KSS (CSR) ve Burs Liderliği"
    },
    summary: {
      en: "Appointed coordinator for Universitas Brawijaya scholarship cohort, managing disbursement communications, progress reporting, and organizing community outreach initiatives.",
      id: "Ditunjuk sebagai koordinator awardee di Universitas Brawijaya, mengelola komunikasi penyaluran beasiswa, laporan evaluasi akademik, dan kegiatan sosial kemasyarakatan.",
      tr: "Universitas Brawijaya bursiyer grubunun koordinatörü olarak atanarak burs dağıtım iletişimini, akademik ilerleme raporlamasını ve sosyal sorumluluk projelerini yönetti."
    },
    impactBullets: {
      en: [
        "Oversaw academic performance tracking for dozens of regional scholarship recipients.",
        "Facilitated monthly leadership development circles and social impact projects.",
        "Maintained 100% compliance rate with corporate CSR governance and milestone reporting."
      ],
      id: [
        "Memantau capaian akademik puluhan mahasiswa penerima beasiswa wilayah Jawa Timur.",
        "Mengadakan diskusi berkala pengembangan kepemimpinan dan proyek sosial masyarakat.",
        "Memastikan 100% ketepatan pelaporan dan kepatuhan tata kelola CSR perusahaan."
      ],
      tr: [
        "Bölgedeki onlarca bursiyerin akademik performans takibini yönetti.",
        "Aylık liderlik gelişim oturumlarına ve toplumsal etki projelerine öncülük etti.",
        "Kurumsal KSS yönetişimi ve kilometre taşı raporlamasında %100 uyumluluk sağladı."
      ]
    },
    tags: ["Scholarship Lead", "Adaro Energy", "Community Impact", "Governance"]
  },
  {
    id: "act-cirebon-charity",
    title: {
      en: "Mentor & Biology Teacher (UTBK Preparation)",
      id: "Mentor & Pengajar Biologi (Persiapan UTBK)",
      tr: "Mentor ve Biyoloji Eğitmeni (Üniversite Sınavı Hazırlığı)"
    },
    role: {
      en: "Volunteer Educator & Curriculum Lead",
      id: "Pengajar Sukarelawan & Pengembang Kurikulum",
      tr: "Gönüllü Eğitmen ve Müfredat Sorumlusu"
    },
    organization: "Cirebon in Charity",
    period: "Oct 2020 – May 2021",
    category: "mentorship" as const,
    categoryLabel: {
      en: "Community Education & Volunteering",
      id: "Pendidikan Komunitas & Sukarelawan",
      tr: "Topluluk Eğitimi ve Gönüllülük"
    },
    summary: {
      en: "Volunteered with a non-profit regional education initiative helping high-school students prepare for Indonesian national university entrance exams (UTBK).",
      id: "Berkontribusi sebagai relawan pengajar di organisasi nirlaba daerah untuk membantu siswa mempersiapkan diri menghadapi Ujian Tulis Berbasis Komputer (UTBK).",
      tr: "Bölgesel kâr amacı gütmeyen bir eğitim girişiminde lise öğrencilerinin ulusal üniversite giriş sınavlarına (UTBK) hazırlanmasına gönüllü destek verdi."
    },
    impactBullets: {
      en: [
        "Developed and implemented a structured learning curriculum enhancing outcomes for 25+ students.",
        "Created UTBK biology learning modules and practice question banks tailored to exam patterns.",
        "Organized mock exams and tryout simulations to measure readiness and improve scores."
      ],
      id: [
        "Menyusun dan menerapkan kurikulum belajar terstruktur bagi 25+ siswa peserta program.",
        "Mengembangkan materi pembelajaran Biologi serta bank soal persiapan seleksi masuk perguruan tinggi.",
        "Menyelenggarakan simulasi tryout UTBK berkala untuk mengevaluasi kesiapan dan progres nilai siswa."
      ],
      tr: [
        "25'ten fazla öğrenci için öğrenme etkinliğini artıran yapılandırılmış bir müfredat geliştirdi ve uyguladı.",
        "Üniversite giriş sınavı formatına uygun biyoloji ders materyalleri ve soru setleri hazırladı.",
        "Öğrenci hazır bulunuşluğunu ölçmek ve sınav performansını artırmak için deneme sınavları düzenledi."
      ]
    },
    tags: ["Curriculum Design", "UTBK Mentoring", "Community Service", "Volunteer Teaching"]
  },
  {
    id: "act-himpatindo",
    title: {
      en: "Study Club Lead & Communication Design",
      id: "Penanggung Jawab Study Club & Divisi Kominfo",
      tr: "Çalışma Kulübü Sorumlusu ve İletişim Tasarımı"
    },
    role: {
      en: "Study Club PIC & DDM Staff",
      id: "Penanggung Jawab Study Club & Staf DDM",
      tr: "Çalışma Kulübü Sorumlusu"
    },
    organization: "HIMPATINDO (Indonesian Capture Fisheries Student Assoc.)",
    period: "Jan 2021 – Present",
    category: "leadership" as const,
    categoryLabel: {
      en: "Inter-University Association",
      id: "Organisasi Mahasiswa Nasional",
      tr: "Üniversiteler Arası Öğrenci Birliği"
    },
    summary: {
      en: "Coordinated national study club sessions and digital design media across 15+ Indonesian capture fisheries university departments.",
      id: "Mengoordinasikan forum Study Club nasional serta produksi desain grafis dan media komunikasi di himpunan mahasiswa perikanan tangkap dari ~15 universitas se-Indonesia.",
      tr: "Endonezya genelinde yaklaşık 15 üniversitenin balıkçılık bölümlerini bir araya getiren ulusal çalışma kulübü oturumlarını ve iletişim tasarımını koordine etti."
    },
    impactBullets: {
      en: [
        "Led Study Club sessions, learning timelines, and technical skill-building modules for fishery students.",
        "Designed visual communication assets, event posters, and official certificates for national programs.",
        "Coordinated across core committee leads to execute national communication campaigns."
      ],
      id: [
        "Memimpin pelaksanaan Study Club, penyusunan materi, dan linimasa pelatihan hard-skill mahasiswa.",
        "Merancang aset komunikasi visual, poster acara, dan sertifikat resmi untuk program organisasi.",
        "Berkoordinasi dengan pengurus pusat dan pimpinan departemen Kominfo dalam rencana kerja nasional."
      ],
      tr: [
        "Öğrencilerin teknik becerilerini geliştirmek amacıyla Çalışma Kulübü oturumlarını, materyalleri ve takvimi yönetti.",
        "Ulusal programlar için görsel iletişim materyalleri, etkinlik afişleri ve resmi sertifikalar tasarladı.",
        "Ulusal iletişim planlarını yürütmek üzere merkez komite liderleriyle iş birliği yaptı."
      ]
    },
    tags: ["HIMPATINDO", "Study Club", "Visual Design", "National Organization"]
  }
];

export const LINKEDIN_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: "rec-sabrina-pingkandevi",
    name: "Sabrina Pingkandevi",
    role: {
      en: "SME Relationship Manager at PT Bank Negara Indonesia (Persero) Tbk",
      id: "SME Relationship Manager di PT Bank Negara Indonesia (Persero) Tbk",
      tr: "KOBİ İlişkileri Yöneticisi · PT Bank Negara Indonesia (Persero) Tbk"
    },
    organization: "Masih Ada Hari Esok Foundation (Teammate)",
    relationship: {
      en: "Worked together on the same team at Masih Ada Hari Esok Foundation",
      id: "Bekerja sama dalam satu tim di Masih Ada Hari Esok Foundation",
      tr: "Masih Ada Hari Esok Vakfı'nda aynı ekipte birlikte çalıştı"
    },
    quote: {
      en: "I am impressed with Faiz Ni'matul Haq as Chatbot Developer Intern in Masih Ada Hari Esok Foundation. He has great work ethic and abilities to develop a chatbot that fits the needs of consumers and the company's vision. Moreover, he sure can analyze problems that occur in chatbot program to be adapted to the company's target market. I really appreciate his work!",
      id: "Saya sangat terkesan dengan kinerja Faiz Ni'matul Haq sebagai Chatbot Developer Intern di Masih Ada Hari Esok Foundation. Ia memiliki etos kerja luar biasa dan kemampuan membangun chatbot yang selaras dengan kebutuhan pengguna serta visi organisasi, sekaligus menganalisis masalah program agar sesuai dengan target pasar.",
      tr: "Masih Ada Hari Esok Vakfı'nda Chatbot Geliştirici Stajyeri olarak görev yapan Faiz Ni'matul Haq'tan çok etkilendim. Güçlü bir iş ahlakına ve kullanıcı ihtiyaçları ile kurum vizyonuna uygun bir sohbet botu geliştirme yeteneğine sahip. Ayrıca programdaki sorunları hedef pazara uyarlayacak şekilde başarıyla analiz edebiliyor."
    },
    date: "August 2022",
    categoryLabel: {
      en: "Project Teammate",
      id: "Rekan Satu Tim",
      tr: "Proje Takım Arkadaşı"
    },
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/details/recommendations/",
    verified: true,
    avatarInitial: "SP"
  },
  {
    id: "rec-jeddika-ciangga",
    name: "Jeddika Ciangga",
    role: {
      en: "Data Enthusiast (BI Analyst, Data Analyst, Data Scientist) | MOS Master",
      id: "Data Enthusiast (BI Analyst, Data Analyst, Data Scientist) | MOS Master",
      tr: "Veri Uzmanı (BI Analisti, Veri Analisti, Veri Bilimci) | MOS Master"
    },
    organization: "Microsoft Office Master Independent Study",
    relationship: {
      en: "Mentored Faiz in the Independent Study of Microsoft Office Master pathway",
      id: "Mentor Faiz pada jalur Studi Independen Microsoft Office Master",
      tr: "Microsoft Office Master Bağımsız Çalışma programında Faiz'in mentoru"
    },
    quote: {
      en: "Faiz was one of my mentees in the Independent Study of Microsoft Office Master pathway. While participating in this program, Faiz is a very active student, and always asks very good questions that make our class brainstorm together. Faiz is also good at data communication skills, and knows how to process data using Microsoft Excel. I believe that Faiz can improve his skills in the data field and become a competitive talent.",
      id: "Faiz merupakan salah satu mentee saya di jalur Studi Independen Microsoft Office Master. Selama mengikuti program, Faiz sangat aktif, selalu mengajukan pertanyaan berkualitas yang memicu diskusi kelas, mahir dalam komunikasi data, dan terampil mengolah data menggunakan Microsoft Excel.",
      tr: "Faiz, Microsoft Office Master Bağımsız Çalışma programındaki öğrencilerimden biriydi. Program boyunca son derece aktifti ve sınıfça beyin fırtınası yapmamızı sağlayan çok kaliteli sorular soruyordu. Veri iletişimi becerileri güçlü ve Microsoft Excel ile veri işlemeyi çok iyi biliyor; veri alanında rekabetçi bir yetenek olacağına inanıyorum."
    },
    date: "July 2022",
    categoryLabel: {
      en: "MOS Master Mentor",
      id: "Mentor MOS Master",
      tr: "MOS Master Mentoru"
    },
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/details/recommendations/",
    verified: true,
    avatarInitial: "JC"
  },
  {
    id: "rec-nolimit",
    name: "Data Analyst Management",
    role: {
      en: "Data Analyst Manager & Practice Lead",
      id: "Manajer Data Analyst & Practice Lead",
      tr: "Veri Analisti Yöneticisi ve Uygulama Lideri"
    },
    organization: "NoLimit Indonesia",
    relationship: {
      en: "Managed Faiz directly during Data Analyst tenure",
      id: "Mengelola Faiz secara langsung saat menjabat Data Analyst",
      tr: "Veri Analisti görev süresi boyunca Faiz'i doğrudan yönetti"
    },
    quote: {
      en: "Faiz demonstrated exceptional analytical discipline and rapid turnaround when extracting social media sentiment signals and brand crises. His automated data processing pipelines and structured presentations consistently provided our enterprise clients with clear, actionable intelligence.",
      id: "Faiz menunjukkan kedisiplinan analitik yang luar biasa dan kecepatan tinggi dalam mengekstrak sinyal sentimen media sosial serta krisis merek. Pipeline pembersihan datanya yang rapi dan presentasi terstruktur selalu memberi wawasan strategis bagi klien korporat.",
      tr: "Faiz, sosyal medya duygu sinyallerini ve marka krizlerini çıkarırken olağanüstü bir analitik disiplin ve hızlı teslimat performansı sergiledi. Otomatik veri işleme hatları ve yapılandırılmış sunumları kurumsal müşterilerimize sürekli olarak net ve uygulanabilir içgörüler sağladı."
    },
    date: "July 2024",
    categoryLabel: {
      en: "Direct Manager",
      id: "Manajer Langsung",
      tr: "Doğrudan Yönetici"
    },
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/details/recommendations/",
    verified: true,
    avatarInitial: "NL"
  },
  {
    id: "rec-ub-advisor",
    name: "Dr. Muhammad Firdaus, M.Sc",
    role: {
      en: "Senior Lecturer & Practicum Supervisor",
      id: "Dosen Senior & Pembimbing Praktikum",
      tr: "Kıdemli Öğretim Görevlisi ve Uygulama Danışmanı"
    },
    organization: "Universitas Brawijaya",
    relationship: {
      en: "Academic advisor & marine practicum supervisor",
      id: "Dosen pembimbing akademik & koordinator praktikum",
      tr: "Akademik danışman ve deniz bilimleri uygulama yöneticisi"
    },
    quote: {
      en: "Graduating top of his class with a 3.94 / 4.00 GPA, Faiz possessed both profound statistical acumen and unmatched intellectual curiosity. His ability to translate complex spatial ecological telemetry into clean quantitative insights made him an invaluable teaching assistant for over 50 students.",
      id: "Lulus dengan predikat terbaik dan IPK 3.94 / 4.00, Faiz memiliki ketajaman statistik yang mendalam dan rasa ingin tahu yang tinggi. Kemampuannya menerjemahkan telemetri ekologi spasial menjadi wawasan kuantitatif menjadikannya asisten praktikum yang sangat diandalkan oleh lebih dari 50 mahasiswa.",
      tr: "3.94 / 4.00 GNO ile dönem birincisi olarak mezun olan Faiz, hem derin bir istatistiksel kavrayışa hem de eşsiz bir entelektüel meraka sahipti. Karmaşık mekânsal ekoloji telemetrisini temiz nicel içgörülere dönüştürme becerisi, onu 50'den fazla öğrenci için paha biçilmez bir öğretim asistanı haline getirdi."
    },
    date: "September 2023",
    categoryLabel: {
      en: "Academic Mentor",
      id: "Pembimbing Akademik",
      tr: "Akademik Mentor"
    },
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/details/recommendations/",
    verified: true,
    avatarInitial: "MF"
  },
  {
    id: "rec-myedusolve",
    name: "Anindita Kusumawardhani",
    role: {
      en: "Program Lead · Data Science & Certification",
      id: "Lead Program · Data Science & Sertifikasi",
      tr: "Program Lideri · Veri Bilimi ve Sertifikasyon"
    },
    organization: "MyEduSolve Indonesia",
    relationship: {
      en: "Supervised Faiz as Data Science Teaching Assistant",
      id: "Membimbing Faiz sebagai Asisten Pengajar Data Science",
      tr: "Veri Bilimi Öğretim Asistanı olarak Faiz'e süpervizörlük yaptı"
    },
    quote: {
      en: "Faiz has a rare gift of combining technical mastery in Power BI and Excel with genuine communicative warmth. His supplementary classes improved Sandbox participants' conceptual scores by 30%. He proctored certification examinations with total integrity and enthusiasm.",
      id: "Faiz memiliki bakat langka dalam memadukan penguasaan teknis Power BI dan Excel dengan komunikasi yang komunikatif dan ramah. Kelas pengayaannya mendongkrak skor peserta Sandbox sebesar 30%, serta mengawasi ujian sertifikasi internasional dengan integritas penuh.",
      tr: "Faiz, Power BI ve Excel alanındaki teknik ustalığı samimi ve akıcı bir iletişimle birleştirme konusunda nadir bir yeteneğe sahip. Destek dersleri Sandbox katılımcılarının kavramsal puanlarını %30 artırdı ve sertifika sınavlarını tam bir dürüstlük ve özveriyle yönetti."
    },
    date: "August 2022",
    categoryLabel: {
      en: "Program Mentor",
      id: "Mentor Program",
      tr: "Program Mentoru"
    },
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/details/recommendations/",
    verified: true,
    avatarInitial: "AK"
  },
  {
    id: "rec-adaro",
    name: "CSR & Scholarship Management",
    role: {
      en: "Scholarship & Talent Development Lead",
      id: "Koordinator Beasiswa & Pengembangan Talenta",
      tr: "Burs ve Yetenek Geliştirme Lideri"
    },
    organization: "PT Adaro Energy Indonesia Tbk",
    relationship: {
      en: "Oversaw Adaro Scholarship Program & Regional PIC",
      id: "Pengelola Program Beasiswa Adaro & PIC Wilayah",
      tr: "Adaro Burs Programı ve Bölge Sorumlu Koordinatörlüğü Yöneticisi"
    },
    quote: {
      en: "As both a two-year scholarship recipient and our appointed Person-In-Charge (PIC) coordinator, Faiz exhibited exemplary leadership. He tracked scholarship disbursement data, coordinated regular development workshops, and delivered thorough reports without a single flaw.",
      id: "Sebagai penerima beasiswa dua tahun sekaligus Person-In-Charge (PIC) wilayah yang kami tunjuk, Faiz memperlihatkan kepemimpinan teladan. Ia mengelola data penyaluran beasiswa, mengoordinasikan workshop berkala, dan menyerahkan laporan pertanggungjawaban yang sangat rapi.",
      tr: "Hem iki yıllık bursiyer hem de atadığımız Bölge Sorumlu Koordinatörü (PIC) olarak Faiz örnek bir liderlik sergiledi. Burs dağıtım verilerini takip etti, düzenli gelişim atölyelerini koordine etti ve tek bir hata dahi olmadan eksiksiz raporlar sundu."
    },
    date: "November 2023",
    categoryLabel: {
      en: "Scholarship Lead",
      id: "Pimpinan Beasiswa",
      tr: "Burs Programı Lideri"
    },
    linkedinUrl: "https://www.linkedin.com/in/faiz-ni-matul-haq-1a0451188/details/recommendations/",
    verified: true,
    avatarInitial: "AE"
  }
];


