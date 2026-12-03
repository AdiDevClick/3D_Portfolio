/**
 * This file contains the details for the QR code section of the portfolio.
 * It includes the title, description, and links related to the QR code.
 * The QR code is used to provide a quick way for users to access the CV of the portfolio owner.
 *
 * This is the same template as the one used for the project cards, but with a specific focus on the QR code functionality.
 */

const GOOGLE_DRIVE_FILE_ID = '1OAefcHRqhUnSFuri-529LRoBk26iCDr3';

const GOOGLE_DRIVE_FILE_URL = (fileId: string, type = 'view') => {
  if (type === 'download') {
    return `https://drive.google.com/uc?export=download&id=${fileId}`;
  }

  return `https://drive.google.com/file/d/${fileId}/${type ?? 'view'}?usp=sharing`;
};

export const QRCodeDetails = {
  id: '1',
  title: 'QR Codes',
  description: 'Scanner le QR code pour télécharger le CV au format PDF',
  content: [],
  stack: {},
  links: [
    {
      name: 'Télécharger le CV',
      link: GOOGLE_DRIVE_FILE_URL(GOOGLE_DRIVE_FILE_ID, 'download'),
      logo: 'assets/icons/website.svg',
      description: 'Scanner le QR code pour télécharger le CV au format PDF',
    },
    {
      name: 'Voir le CV',
      link: GOOGLE_DRIVE_FILE_URL(GOOGLE_DRIVE_FILE_ID),
      logo: 'assets/icons/website.svg',
      description: 'Scanner le QR code pour voir le CV',
    },
    {
      name: 'Mon profil LinkedIn',
      link: 'https://www.linkedin.com/in/adrien-quijo/',
      logo: 'assets/icons/website.svg',
      description: 'Scanner le QR code pour accéder à mon profil LinkedIn',
    },
  ],
};
