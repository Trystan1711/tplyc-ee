export interface Lycee {
  code_uai: string;
  nom_etablissement: string;
  academie: string;
  statut: string;
  sigle_uai: string;
  mail?: string;
  adresse_postale?: string;
  code_postal?: string;
  nature_uai?: string;
  patronyme?: string;
}

// Charger les données avec require pour compatibilité Expo Go
const lyceeData: Lycee[] = require('../assets/data/lycees-donnees-generales-v1.json');

// Liste des lycées de l'académie de Créteil
export function getLyceesCreteil(): Lycee[] {
  return lyceeData.filter(
    (lycee: Lycee) => lycee.academie?.toLowerCase().includes('créteil')
  );
}

// Liste des lycées privés de la région parisienne
export function getLyceesPrivesParisienne(): Lycee[] {
  const academiesParisiennes = ['Paris', 'Créteil', 'Versailles'];
  return lyceeData.filter(
    (lycee: Lycee) =>
      lycee.statut?.toLowerCase().includes('privé') &&
      academiesParisiennes.some(ac => lycee.academie?.includes(ac))
  );
}

// Nombre de chaque type de lycées
export function getCountByType(): {
  [key: string]: number;
} {
  const counts: { [key: string]: number } = {};
  lyceeData.forEach((lycee: Lycee) => {
    const type = lycee.sigle_uai?.trim() || 'Unknown';
    counts[type] = (counts[type] || 0) + 1;
  });
  return counts;
}

// Les adresses mail de l'académie de Versailles
export function getMailsVersailles(): Lycee[] {
  return lyceeData.filter(
    (lycee: Lycee) =>
      lycee.academie?.toLowerCase().includes('versailles') && lycee.mail
  );
}

// Nombre de lycées par académies de la région parisienne
export function getCountByAcademy(): {
  [key: string]: number;
} {
  const academiesParisiennes = ['Paris', 'Créteil', 'Versailles'];
  const counts: { [key: string]: number } = {};

  lyceeData.forEach((lycee: Lycee) => {
    const academy = lycee.academie?.trim() || 'Unknown';
    if (
      academiesParisiennes.some(ac =>
        academy.toLowerCase().includes(ac.toLowerCase())
      )
    ) {
      counts[academy] = (counts[academy] || 0) + 1;
    }
  });

  return counts;
}
