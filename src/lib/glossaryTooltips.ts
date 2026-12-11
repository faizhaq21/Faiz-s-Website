import { Language } from '../types/portfolio';
import { pickLang } from './i18n';

interface AcronymRule {
  match: RegExp;
  text: Record<Language, string>;
}

const SKILL_ACRONYM_RULES: AcronymRule[] = [
  {
    match: /PL-300|Power BI/i,
    text: {
      en: 'Microsoft Power BI (PL-300): Enterprise Business Intelligence suite for interactive dashboards & data modeling.',
      id: 'Microsoft Power BI (PL-300): Platform Business Intelligence untuk dashboard interaktif & pemodelan data.',
      tr: 'Microsoft Power BI (PL-300): Etkileşimli panolar ve veri modelleme için kurumsal İş Zekâsı platformu.'
    }
  },
  {
    match: /\bDAX\b/i,
    text: {
      en: 'DAX (Data Analysis Expressions): Formula language used in Power BI & Excel Power Pivot for custom KPIs and time intelligence.',
      id: 'DAX (Data Analysis Expressions): Bahasa formula pada Power BI untuk kalkulasi KPI kustom & analisis waktu.',
      tr: 'DAX (Data Analysis Expressions): Power BI üzerinde özel KPI ve zaman zekâsı hesaplamaları için kullanılan formül dili.'
    }
  },
  {
    match: /\bSQL\b/i,
    text: {
      en: 'SQL (Structured Query Language): Standard database querying language for extracting, joining, and aggregating relational datasets.',
      id: 'SQL (Structured Query Language): Bahasa kueri standar untuk mengambil, menggabungkan, dan mengolah data relasional.',
      tr: 'SQL (Structured Query Language): İlişkisel veritabanlarından veri çekme, birleştirme ve toplulaştırma dili.'
    }
  },
  {
    match: /\bETL\b|Power Query/i,
    text: {
      en: 'ETL (Extract, Transform, Load) & M Code: Automated pipelines that clean, reshape, and load multi-source data reliably.',
      id: 'ETL (Extract, Transform, Load) & M Code: Pipeline otomatis untuk membersihkan dan menyiapkan data lintas sumber.',
      tr: 'ETL (Çıkar, Dönüştür, Yükle) ve M Kodu: Çoklu kaynaklardan gelen verileri otomatik temizleyen ve hazırlayan hatlar.'
    }
  },
  {
    match: /Star Schema|Warehousing/i,
    text: {
      en: 'Star Schema: Analytical data warehouse model organizing numeric facts around clean dimension tables for fast BI queries.',
      id: 'Star Schema: Arsitektur gudang data analitik yang memisahkan tabel fakta dan dimensi untuk kueri BI super cepat.',
      tr: 'Yıldız Şema (Star Schema): Hızlı BI sorguları için olgu ve boyut tablolarını ayıran analitik veri ambarı modeli.'
    }
  },
  {
    match: /\bGIS\b|ArcGIS|QGIS/i,
    text: {
      en: 'GIS (Geographic Information System): Spatial software & layered mapping analytics for geospatial and ocean datasets.',
      id: 'GIS (Geographic Information System): Sistem informasi geografis untuk analisis pemetaan spasial & data kelautan.',
      tr: 'GIS / CBS (Coğrafi Bilgi Sistemleri): Mekânsal veri katmanları ve denizcilik haritalama analitiği yazılımı.'
    }
  },
  {
    match: /AZ-900|DP-900|Azure/i,
    text: {
      en: 'Azure (AZ-900 Cloud & DP-900 Data): Microsoft certifications validating cloud architecture, relational/NoSQL stores & pipelines.',
      id: 'Azure (AZ-900 & DP-900): Sertifikasi Microsoft untuk arsitektur cloud, database relasional/NoSQL & pipeline data.',
      tr: 'Azure (AZ-900 Bulut ve DP-900 Veri): Bulut mimarisi, ilişkisel/NoSQL veritabanları ve veri hatları sertifikasyonu.'
    }
  },
  {
    match: /AWS|CCP|CLF-C01/i,
    text: {
      en: 'AWS CCP (CLF-C01): Amazon Web Services Certified Cloud Practitioner covering cloud compute, S3 storage & IAM security.',
      id: 'AWS CCP (CLF-C01): Sertifikasi Amazon Web Services Cloud Practitioner untuk komputasi cloud, S3 & keamanan IAM.',
      tr: 'AWS CCP (CLF-C01): Bulut hesaplama, S3 depolama ve IAM güvenliğini kapsayan AWS Bulut Uygulayıcısı sertifikası.'
    }
  },
  {
    match: /\bPMI\b/i,
    text: {
      en: 'PMI (Project Management Institute): Global certification standard for structured agile, waterfall & business analysis delivery.',
      id: 'PMI (Project Management Institute): Standar sertifikasi global untuk manajemen proyek terstruktur & analisis bisnis.',
      tr: 'PMI (Project Management Institute): Yapılandırılmış proje yönetimi ve iş analizi için küresel sertifikasyon standardı.'
    }
  },
  {
    match: /\bMOS\b|Excel/i,
    text: {
      en: 'MOS (Microsoft Office Specialist) Expert: Validated mastery of Excel PivotTables, Power Query, complex formulas & automation.',
      id: 'MOS (Microsoft Office Specialist) Expert: Penguasaan tingkat ahli Excel PivotTable, formula kompleks & otomatisasi.',
      tr: 'MOS (Microsoft Office Specialist) Uzman: Excel PivotTable, gelişmiş formüller ve otomasyonda doğrulanmış uzmanlık.'
    }
  },
  {
    match: /Python|Scikit-learn|Pandas/i,
    text: {
      en: 'Python Data Stack: Pandas/NumPy data wrangling and Scikit-learn predictive machine learning workflows.',
      id: 'Ekosistem Data Python: Pengolahan data Pandas/NumPy serta pemodelan machine learning dengan Scikit-learn.',
      tr: 'Python Veri Yığını: Pandas/NumPy ile veri işleme ve Scikit-learn ile tahminleyici makine öğrenmesi iş akışları.'
    }
  },
  {
    match: /^R\b|Statistical Computing/i,
    text: {
      en: 'R Statistical Computing: Academic and empirical environment for variance analysis, hypothesis testing & ggplot visualization.',
      id: 'R Statistical Computing: Lingkungan komputasi statistik untuk uji hipotesis, analisis varians & riset empiris.',
      tr: 'R İstatistiksel Hesaplama: Hipotez testleri, varyans analizi ve ampirik bilimsel araştırmalar için istatistik dili.'
    }
  },
  {
    match: /Adobe/i,
    text: {
      en: 'Adobe Creative Suite: Certified visual communication tooling (Illustrator & Photoshop) for executive report design.',
      id: 'Adobe Creative Suite: Alat komunikasi visual bersertifikasi untuk menyusun laporan & infografis berstandar tinggi.',
      tr: 'Adobe Creative Suite: Yönetici raporları ve veri hikâyeleştirme tasarımları için sertifikalı görsel tasarım araçları.'
    }
  },
  {
    match: /Tableau/i,
    text: {
      en: 'Tableau: Interactive self-service Visual BI platform for rapid exploratory data discovery and storytelling.',
      id: 'Tableau: Platform Business Intelligence visual interaktif untuk eksplorasi tren data & penyajian cerita analitik.',
      tr: 'Tableau: Hızlı keşifsel veri analizi ve veri hikâyeleştirme için etkileşimli görsel İş Zekâsı platformu.'
    }
  },
  {
    match: /Linux|Shell/i,
    text: {
      en: 'Linux / CLI Shell: Command-line automation, reproducible server scripting, and environment management.',
      id: 'Linux / Shell: Otomatisasi baris perintah, skrip server, dan manajemen lingkungan komputasi.',
      tr: 'Linux / Kabuk Betikleri: Komut satırı otomasyonu, sunucu betikleri ve geliştirme ortamı yönetimi.'
    }
  }
];

export function getSkillAcronymExplanation(name: string, lang: Language): string {
  const matched = SKILL_ACRONYM_RULES.find((rule) => rule.match.test(name));
  if (matched) return matched.text[lang];
  return pickLang(
    lang,
    'Applied analytical competency validated through quantitative academic research and enterprise case studies.',
    'Kompetensi analitik terapan yang tervalidasi melalui riset akademis kuantitatif dan studi kasus.',
    'Nicel akademik araştırmalar ve kurumsal vaka çalışmalarıyla doğrulanmış uygulamalı analitik yetkinlik.'
  );
}

export function getIssuerTooltip(issuer: string, lang: Language): string {
  switch (issuer) {
    case 'Microsoft':
      return pickLang(
        lang,
        'Microsoft Certified — Industry credentials including PL-300 (Power BI), AZ-900 (Azure), DP-900 (Data), and MS-900.',
        'Sertifikasi Resmi Microsoft — Mencakup PL-300 (Power BI), AZ-900 (Azure), DP-900 (Data) & MS-900.',
        'Microsoft Sertifikalı — PL-300 (Power BI), AZ-900 (Azure), DP-900 (Veri) ve MS-900 belgelerini içerir.'
      );
    case 'AWS':
      return pickLang(
        lang,
        'AWS (Amazon Web Services) — Foundational Cloud Practitioner credential covering core cloud security, storage & compute.',
        'AWS (Amazon Web Services) — Kredensial Cloud Practitioner mencakup keamanan cloud, penyimpanan & komputasi.',
        'AWS (Amazon Web Services) — Temel bulut güvenliği, depolama ve hesaplama mimarisi sertifikasyonu.'
      );
    case 'PMI':
      return pickLang(
        lang,
        'PMI (Project Management Institute) — Project Management Ready credential validating structured delivery practices.',
        'PMI (Project Management Institute) — Sertifikasi kesiapan manajemen proyek berstandar global.',
        'PMI (Project Management Institute) — Yapılandırılmış proje teslim süreçlerini doğrulayan küresel sertifika.'
      );
    case 'Adobe':
      return pickLang(
        lang,
        'Adobe Certified Professional — Validated digital visual design & media asset authoring proficiency.',
        'Adobe Certified Professional — Keahlian desain grafis & komunikasi visual berstandar industri.',
        'Adobe Sertifikalı Uzman — Endüstri standardında görsel tasarım ve medya üretim yetkinliği.'
      );
    case 'Cisco':
      return pickLang(
        lang,
        'Cisco Networking Academy — Verified Data Science fundamentals covering analytics workflows & data ethics.',
        'Cisco Networking Academy — Sertifikasi Data Science mencakup alur analitik & etika tata kelola data.',
        'Cisco Networking Academy — Analitik iş akışlarını ve veri etiğini kapsayan doğrulanmış Veri Bilimi sertifikası.'
      );
    default:
      return pickLang(
        lang,
        'Credly Verified Digital Badge — Cryptographically signed credential.',
        'Lencana Digital Terverifikasi Credly — Sertifikat resmi terautentikasi.',
        'Credly Doğrulanmış Dijital Rozet — Kriptografik olarak imzalanmış belge.'
      );
  }
}
