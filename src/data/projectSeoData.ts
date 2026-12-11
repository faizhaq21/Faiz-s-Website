import { Language } from '../types/portfolio';
import projectDiabetesImg from '../assets/images/project_diabetes_helper_1794297067196.jpg';
import projectMarinePatrolImg from '../assets/images/project_marine_patrol_boat_1794297067839.jpg';
import projectPowerBiImg from '../assets/images/project_powerbi_dashboard_1794297069020.jpg';
import projectSubmarineImg from '../assets/images/autonomous_submarine_sonar_1796982254887.jpg';
import projectAi4ImpactImg from '../assets/images/ai4impact_commerce_assistant_1796982254984.jpg';
import projectNatorImg from '../assets/images/nator_emergency_telemetry_1796982255569.jpg';
import projectFishubImg from '../assets/images/fishub_satellite_oceanography_1796982255175.jpg';
import projectDiabetesVisionImg from '../assets/images/diabetes_vision_nutrition_1796982255983.jpg';

export interface ProjectSeoItem {
  id: string;
  path: string;
  title: Record<Language, string>;
  description: Record<Language, string>;
  categoryLabel: Record<Language, string>;
  image: string;
  keywords: string[];
}

export const PROJECT_SEO_ITEMS: ProjectSeoItem[] = [
  {
    id: 'diabetes-helper-app',
    path: '/projects/diabetes-helper-app',
    title: {
      en: 'Diabetes Helper & Glycemic Risk Prediction Engine',
      id: 'Aplikasi Diabetes Helper & Prediksi Risiko Glikemik',
      tr: 'Diabetes Helper ve Glisemik Risk Tahmin Motoru'
    },
    description: {
      en: 'An intelligent glycemic management and glucose-level predictive platform designed to assist diabetic patients in calculating real-time body sugar impacts and meal responses.',
      id: 'Platform manajemen glikemik pintar dan prediksi lonjakan gula darah untuk membantu penderita diabetes menghitung estimasi kadar gula tubuh secara akurat.',
      tr: 'Diyabet hastalarının gerçek zamanlı kan şekeri etkilerini ve öğün tepkilerini hesaplamasına yardımcı olan akıllı glisemik yönetim ve tahmin platformu.'
    },
    categoryLabel: {
      en: 'Data Science & Healthcare',
      id: 'Sains Data & Kesehatan',
      tr: 'Veri Bilimi ve Sağlık'
    },
    image: projectDiabetesImg,
    keywords: ['Python', 'Predictive Analytics', 'Health Data', 'Scikit-Learn', 'UI/UX Modeling']
  },
  {
    id: 'marine-patrol-boat-ar',
    path: '/projects/marine-patrol-boat-ar',
    title: {
      en: 'Autonomous AR Patrol Boats for Maritime Surveillance',
      id: 'Kapal Patroli Otonom AR untuk Pengawasan Maritim',
      tr: 'Deniz Gözetimi İçin Otonom AR Devriye Teknesi'
    },
    description: {
      en: 'High-speed autonomous patrol boat architecture integrated with augmented reality telemetry overlays to track, intercept, and eliminate illegal fishing in territorial waters.',
      id: 'Desain kapal patroli otonom cepat terintegrasi telemetri augmented reality untuk melacak dan menindak aksi pencurian ikan (IUU Fishing) di laut Indonesia.',
      tr: 'Karasularında yasa dışı balıkçılığı (IUU) izlemek ve önlemek için artırılmış gerçeklik telemetri katmanlarıyla entegre yüksek hızlı otonom devriye teknesi mimarisi.'
    },
    categoryLabel: {
      en: 'Maritime Tech & 3D AR',
      id: 'Teknologi Maritim & AR',
      tr: 'Denizcilik Teknolojisi ve 3D AR'
    },
    image: projectMarinePatrolImg,
    keywords: ['3D Modeling', 'Augmented Reality', 'Spatial Analytics', 'Maritime Telemetry', 'Computer Vision']
  },
  {
    id: 'power-bi-enterprise-intelligence',
    path: '/projects/power-bi-enterprise-intelligence',
    title: {
      en: 'Enterprise Revenue & Operations Intelligence Dashboard',
      id: 'Dashboard Business Intelligence Penjualan & Operasional',
      tr: 'Kurumsal Gelir ve Operasyon İş Zekâsı Panosu'
    },
    description: {
      en: 'Comprehensive enterprise executive dashboard combining star-schema data modeling, time-intelligence DAX formulas, and dynamic drill-through KPIs for leadership.',
      id: 'Dashboard eksekutif perusahaan komprehensif dengan star-schema data modeling, formula time-intelligence DAX, dan drill-through interaktif untuk manajemen puncak.',
      tr: 'Üst yönetim için yıldız şema (star-schema) veri modelleme, zaman zekâsı DAX formülleri ve dinamik detaylandırma KPI’larını birleştiren kurumsal yönetici panosu.'
    },
    categoryLabel: {
      en: 'Business Intelligence & DAX',
      id: 'Business Intelligence & DAX',
      tr: 'İş Zekâsı ve DAX'
    },
    image: projectPowerBiImg,
    keywords: ['Power BI', 'DAX', 'SQL Data Pipeline', 'Star Schema', 'Azure Data']
  },
  {
    id: 'autonomous-submarine-defense',
    path: '/projects/autonomous-submarine-defense',
    title: {
      en: 'Autonomous Submarine for Marine Deep-Sea Defense',
      id: 'Kapal Selam Otonom untuk Pertahanan Bawah Laut',
      tr: 'Derin Deniz Savunması İçin Otonom Denizaltı'
    },
    description: {
      en: 'Autonomous underwater vehicle (AUV) telemetry and hull modeling designed to conduct covert bathymetric mapping and acoustic tracking in deep maritime trenches.',
      id: 'Pengembangan telemetri wahana bawah air otonom (AUV) dan pemodelan lambung kapal selam untuk pemetaan batimetri dan pelacakan akustik bawah laut.',
      tr: 'Derin deniz hendeklerinde gizli batimetrik haritalama ve akustik izleme yürütmek için tasarlanmış otonom su altı aracı (AUV) telemetrisi ve gövde modellemesi.'
    },
    categoryLabel: {
      en: 'Robotics & Marine Defense',
      id: 'Robotika & Pertahanan Laut',
      tr: 'Robotik ve Deniz Savunması'
    },
    image: projectSubmarineImg,
    keywords: ['Robotics', 'Acoustic Telemetry', 'Marine Science', 'CAD Modeling', 'Python']
  },
  {
    id: 'ai4impact-chatbot',
    path: '/projects/ai4impact-chatbot',
    title: {
      en: 'Ai4Impact Intelligent SME Business Assistant Chatbot',
      id: 'Chatbot Cerdas Asisten Bisnis UMKM Ai4Impact',
      tr: 'Ai4Impact Akıllı KOBİ İş Asistanı Sohbet Botu'
    },
    description: {
      en: 'An NLP-driven conversational AI assistant providing automated 24/7 customer interaction, inventory queries, and sales pattern analytics for small business owners.',
      id: 'Asisten AI percakapan berbasis NLP untuk otomatisasi layanan pelanggan 24/7, pengecekan inventaris, serta analitik pola transaksi bagi pelaku UMKM.',
      tr: 'KOBİ sahipleri için 7/24 otomatik müşteri etkileşimi, stok sorgulama ve satış örüntüsü analitiği sunan doğal dil işleme (NLP) tabanlı yapay zekâ asistanı.'
    },
    categoryLabel: {
      en: 'Conversational AI & Analytics',
      id: 'AI Percakapan & Analisis',
      tr: 'Konuşma Yapay Zekâsı ve Analitik'
    },
    image: projectAi4ImpactImg,
    keywords: ['NLP', 'Conversational AI', 'Python', 'SME Analytics', 'API Integration']
  },
  {
    id: 'nator-fire-navigation',
    path: '/projects/nator-fire-navigation',
    title: {
      en: 'Nator (Navigation Detector) for Emergency Fire Rescue',
      id: 'Nator: Detektor Navigasi Evakuasi Korban Kebakaran',
      tr: 'Acil Yangın Kurtarma İçin Nator Navigasyon Dedektörü'
    },
    description: {
      en: 'An IoT-enabled indoor navigation and sensor beacon network guiding both trapped victims and firefighters through dense smoke and fire corridors.',
      id: 'Jaringan suar navigasi IoT dalam ruangan untuk memandu korban terjebak dan tim pemadam kebakaran menembus asap tebal serta lorong darurat.',
      tr: 'Yoğun duman ve yangın koridorlarında hem mahsur kalan kişilere hem de itfaiyecilere rehberlik eden IoT tabanlı iç mekân navigasyon ve sensör ağı.'
    },
    categoryLabel: {
      en: 'IoT & Emergency Response',
      id: 'IoT & Sistem Darurat',
      tr: 'IoT ve Acil Durum Sistemleri'
    },
    image: projectNatorImg,
    keywords: ['IoT Hardware', 'Spatial Routing', 'Sensor Networks', 'Microcontrollers', 'Safety Tech']
  },
  {
    id: 'fishub',
    path: '/projects/fishub',
    title: {
      en: 'FISHUB (Fisheries HUB) · Satellite & AI Fishing Companion',
      id: 'FISHUB (Fisheries HUB) · Aplikasi Nelayan Berbasis Satelit & AI',
      tr: 'FISHUB (Fisheries HUB) · Uydu ve Yapay Zekâ Balıkçılık Uygulaması'
    },
    description: {
      en: 'Mobile application integrating satellite remote sensing imagery, cloud computing, and AI recommendations to empower fishermen with catch discovery and direct marketing.',
      id: 'Aplikasi smartphone yang memadukan citra satelit penginderaan jauh, cloud computing, dan rekomendasi AI untuk membantu nelayan dan pemasaran perikanan.',
      tr: 'Balıkçılara uydu uzaktan algılama, bulut bilişim ve yapay zekâ önerileri sunan mobil balıkçılık ve pazarlama uygulaması.'
    },
    categoryLabel: {
      en: 'Remote Sensing & Cloud AI',
      id: 'Penginderaan Jauh & Cloud AI',
      tr: 'Uzaktan Algılama ve Bulut YZ'
    },
    image: projectFishubImg,
    keywords: ['Satellite Imagery', 'Remote Sensing', 'Cloud Computing', 'AI Recommendations', 'Fisheries Tech']
  },
  {
    id: 'diabetes-vision-ai',
    path: '/projects/diabetes-vision-ai',
    title: {
      en: 'Diabetes Vision · Food Photo Carbohydrate & Risk Analyzer',
      id: 'Diabetes Vision · Analisis Foto Makanan & Risiko Gula Darah',
      tr: 'Diabetes Vision · Fotoğrafla Karbonhidrat ve Diyabet Risk Analizi'
    },
    description: {
      en: 'Health AI project built during Skilvul x Microsoft TalentaAI Cycle 2 detecting carbohydrate and sugar profiles from uploaded food photos for diabetes risk assessment.',
      id: 'Proyek AI kesehatan Skilvul x Microsoft TalentaAI Cycle 2 yang mendeteksi kandungan karbohidrat dan gula dari foto makanan untuk analisis risiko diabetes.',
      tr: 'Skilvul x Microsoft TalentaAI kapsamında geliştirilen, yüklenen yemek fotoğraflarından karbonhidrat ve şeker değerlerini analiz eden diyabet risk değerlendirme aracı.'
    },
    categoryLabel: {
      en: 'Computer Vision & Health AI',
      id: 'Computer Vision & AI Kesehatan',
      tr: 'Bilgisayarlı Görü ve Sağlık YZ'
    },
    image: projectDiabetesVisionImg,
    keywords: ['Python', 'Computer Vision', 'Data Science', 'Microsoft TalentaAI', 'Nutritional Analytics']
  }
];

export function getProjectSeoMeta(projectId: string | null | undefined): ProjectSeoItem | null {
  if (!projectId) return null;
  return PROJECT_SEO_ITEMS.find((p) => p.id === projectId) || null;
}
