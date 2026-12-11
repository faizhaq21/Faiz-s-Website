import { PERSONAL_INFO } from '../data/homeData';

/**
 * Generates and downloads a standards-compliant VCF 3.0 contact card
 * for one-click recruiter and collaborator saving.
 */
export function downloadVCard(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Haq;Faiz Ni\'matul;;;',
    `FN:${PERSONAL_INFO.name}`,
    'TITLE:Certified Power BI Data Analyst (PL-300) · YTB Scholar',
    `ORG:${PERSONAL_INFO.currentUniversity};NoLimit Indonesia`,
    `EMAIL;TYPE=INTERNET,WORK:${PERSONAL_INFO.email}`,
    `URL;TYPE=LinkedIn:${PERSONAL_INFO.linkedin}`,
    `URL;TYPE=Portfolio:${window.location.origin}`,
    `NOTE:M.Sc. Fisheries Science (${PERSONAL_INFO.currentUniversity}, YTB Scholar) | Summa Cum Laude B.Sc. (${PERSONAL_INFO.university}, GPA ${PERSONAL_INFO.gpa}) | Credly: ${PERSONAL_INFO.credly}`,
    'END:VCARD'
  ];

  const vcardContent = lines.join('\r\n');
  const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = 'Faiz_Nimatul_Haq.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}
