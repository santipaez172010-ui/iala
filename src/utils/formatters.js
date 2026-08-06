/**
 * Helper to parse Ki values into numbers for comparison/sorting/progress bar ratio
 * Examples: "60.000.000" -> 60000000, "90 Septillion" -> 90e24, "0" -> 0
 */
export function parseKiValue(kiStr) {
  if (!kiStr || kiStr === '0' || kiStr === 'Unknown') return 0;
  
  const cleanStr = String(kiStr).trim().toLowerCase();
  
  if (cleanStr.includes('septillion')) {
    const val = parseFloat(cleanStr.replace(/[^0-9.]/g, ''));
    return (val || 1) * 1e24;
  }
  if (cleanStr.includes('sextillion')) {
    const val = parseFloat(cleanStr.replace(/[^0-9.]/g, ''));
    return (val || 1) * 1e21;
  }
  if (cleanStr.includes('quintillion')) {
    const val = parseFloat(cleanStr.replace(/[^0-9.]/g, ''));
    return (val || 1) * 1e18;
  }
  if (cleanStr.includes('quadrillion')) {
    const val = parseFloat(cleanStr.replace(/[^0-9.]/g, ''));
    return (val || 1) * 1e15;
  }
  if (cleanStr.includes('trillion') || cleanStr.includes('billón')) {
    const val = parseFloat(cleanStr.replace(/[^0-9.]/g, ''));
    return (val || 1) * 1e12;
  }
  if (cleanStr.includes('billion')) {
    const val = parseFloat(cleanStr.replace(/[^0-9.]/g, ''));
    return (val || 1) * 1e9;
  }
  if (cleanStr.includes('million') || cleanStr.includes('millón')) {
    const val = parseFloat(cleanStr.replace(/[^0-9.]/g, ''));
    return (val || 1) * 1e6;
  }

  // Handle standard dotted numbers e.g. "60.000.000"
  const digitsOnly = cleanStr.replace(/\./g, '').replace(/,/g, '');
  const parsed = parseFloat(digitsOnly);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Get distinct visual theme color for DBZ Races
 */
export function getRaceBadgeTheme(race) {
  if (!race) return { bg: 'rgba(148, 163, 184, 0.2)', color: '#cbd5e1', border: '#475569' };
  
  const r = race.toLowerCase();
  if (r.includes('saiyan')) {
    return { bg: 'rgba(234, 179, 8, 0.18)', color: '#facc15', border: '#ca8a04' }; // Golden Saiyan
  }
  if (r.includes('namekian')) {
    return { bg: 'rgba(34, 197, 94, 0.18)', color: '#4ade80', border: '#16a34a' }; // Namekian Green
  }
  if (r.includes('frieza')) {
    return { bg: 'rgba(168, 85, 247, 0.18)', color: '#c084fc', border: '#9333ea' }; // Frieza Purple
  }
  if (r.includes('human')) {
    return { bg: 'rgba(59, 130, 246, 0.18)', color: '#60a5fa', border: '#2563eb' }; // Human Blue
  }
  if (r.includes('android')) {
    return { bg: 'rgba(6, 182, 212, 0.18)', color: '#22d3ee', border: '#0891b2' }; // Android Cyan
  }
  if (r.includes('majin')) {
    return { bg: 'rgba(236, 72, 153, 0.18)', color: '#f472b6', border: '#db2777' }; // Majin Pink
  }
  if (r.includes('god') || r.includes('angel')) {
    return { bg: 'rgba(245, 158, 11, 0.25)', color: '#fbbf24', border: '#d97706' }; // Divine Amber
  }

  return { bg: 'rgba(148, 163, 184, 0.18)', color: '#cbd5e1', border: '#64748b' };
}

/**
 * Get distinct theme for Affiliations
 */
export function getAffiliationTheme(affiliation) {
  if (!affiliation) return { label: 'Desconocido', color: '#94a3b8' };
  
  const aff = affiliation.toLowerCase();
  if (aff.includes('z fighter')) {
    return { label: 'Guerrero Z', color: '#38bdf8' };
  }
  if (aff.includes('army of frieza') || aff.includes('frieza')) {
    return { label: 'Ejército de Frieza', color: '#f43f5e' };
  }
  if (aff.includes('red ribbon')) {
    return { label: 'Red Ribbon', color: '#ef4444' };
  }
  if (aff.includes('pride troopers')) {
    return { label: 'Pride Troopers', color: '#a855f7' };
  }
  
  return { label: affiliation, color: '#a1a1aa' };
}
