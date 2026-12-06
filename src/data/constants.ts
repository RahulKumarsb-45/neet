import { BilingualText, Formula } from '@/types/physics';

export interface PhysicsConstantItem {
  id: string;
  symbolLatex: string;
  name: BilingualText;
  value: string;
  alternateValue?: string;
  category: 'Mechanics & Gravitation' | 'Thermal & Gases' | 'Electromagnetism' | 'Optics & Modern Physics';
}

export const PHYSICS_CONSTANTS: PhysicsConstantItem[] = [
  {
    id: 'c-g',
    symbolLatex: 'g',
    name: { en: 'Acceleration due to gravity (Earth surface)', hi: 'पृथ्वी सतह पर गुरुत्वीय त्वरण' },
    value: '9.8 m/s²',
    alternateValue: '≈ 10 m/s² (for quick NEET calculation)',
    category: 'Mechanics & Gravitation',
  },
  {
    id: 'c-G',
    symbolLatex: 'G',
    name: { en: 'Universal gravitational constant', hi: 'सार्वत्रिक गुरुत्वीय नियतांक' },
    value: '6.67 × 10⁻¹¹ N·m²/kg²',
    category: 'Mechanics & Gravitation',
  },
  {
    id: 'c-RE',
    symbolLatex: 'R_E',
    name: { en: 'Mean radius of Earth', hi: 'पृथ्वी की औसत त्रिज्या' },
    value: '6.4 × 10⁶ m (6400 km)',
    category: 'Mechanics & Gravitation',
  },
  {
    id: 'c-ME',
    symbolLatex: 'M_E',
    name: { en: 'Mass of Earth', hi: 'पृथ्वी का द्रव्यमान' },
    value: '5.97 × 10²⁴ kg (≈ 6 × 10²⁴ kg)',
    category: 'Mechanics & Gravitation',
  },
  {
    id: 'c-ve',
    symbolLatex: 'v_e',
    name: { en: 'Escape velocity on Earth surface', hi: 'पृथ्वी सतह पर पलायन वेग' },
    value: '11.2 km/s',
    category: 'Mechanics & Gravitation',
  },
  {
    id: 'c-R',
    symbolLatex: 'R',
    name: { en: 'Universal gas constant', hi: 'सार्वत्रिक गैस नियतांक' },
    value: '8.314 J/(mol·K)',
    alternateValue: '1.987 cal/(mol·K) ≈ 2 cal/(mol·K); 0.0821 L·atm/(mol·K)',
    category: 'Thermal & Gases',
  },
  {
    id: 'c-NA',
    symbolLatex: 'N_A',
    name: { en: 'Avogadro’s number', hi: 'आवोगाद्रो संख्या' },
    value: '6.022 × 10²³ mol⁻¹',
    category: 'Thermal & Gases',
  },
  {
    id: 'c-kB',
    symbolLatex: 'k_B',
    name: { en: 'Boltzmann constant (R / N_A)', hi: 'बोल्ट्ज़मान नियतांक' },
    value: '1.38 × 10⁻²³ J/K',
    category: 'Thermal & Gases',
  },
  {
    id: 'c-sigma',
    symbolLatex: '\\sigma',
    name: { en: 'Stefan–Boltzmann constant', hi: 'स्टीफन–बोल्ट्ज़मान नियतांक' },
    value: '5.67 × 10⁻⁸ W/(m²·K⁴)',
    category: 'Thermal & Gases',
  },
  {
    id: 'c-wien',
    symbolLatex: 'b',
    name: { en: 'Wien’s displacement constant', hi: 'वीन विस्थापन नियतांक' },
    value: '2.898 × 10⁻³ m·K',
    alternateValue: '≈ 2.9 × 10⁻³ m·K',
    category: 'Thermal & Gases',
  },
  {
    id: 'c-ke',
    symbolLatex: 'k_e = \\frac{1}{4\\pi\\varepsilon_0}',
    name: { en: 'Coulomb electrostatic constant', hi: 'कूलॉम स्थिरवैद्युत नियतांक' },
    value: '8.99 × 10⁹ N·m²/C² (≈ 9 × 10⁹)',
    category: 'Electromagnetism',
  },
  {
    id: 'c-eps0',
    symbolLatex: '\\varepsilon_0',
    name: { en: 'Permittivity of free space', hi: 'निर्वात की विद्युतशीलता' },
    value: '8.854 × 10⁻¹² C²/(N·m²)',
    category: 'Electromagnetism',
  },
  {
    id: 'c-mu0',
    symbolLatex: '\\mu_0',
    name: { en: 'Permeability of free space', hi: 'निर्वात की चुंबकशीलता' },
    value: '4π × 10⁻⁷ T·m/A',
    alternateValue: '≈ 1.257 × 10⁻⁶ N/A² (μ₀/4π = 10⁻⁷)',
    category: 'Electromagnetism',
  },
  {
    id: 'c-e',
    symbolLatex: 'e',
    name: { en: 'Elementary charge (proton/electron)', hi: 'मूल आवेश (इलेक्ट्रॉन/प्रोटॉन)' },
    value: '1.602 × 10⁻¹⁹ C (≈ 1.6 × 10⁻¹⁹ C)',
    category: 'Electromagnetism',
  },
  {
    id: 'c-c',
    symbolLatex: 'c',
    name: { en: 'Speed of light / EM waves in vacuum', hi: 'निर्वात में प्रकाश / EM तरंग की चाल' },
    value: '3 × 10⁸ m/s',
    category: 'Optics & Modern Physics',
  },
  {
    id: 'c-h',
    symbolLatex: 'h',
    name: { en: 'Planck’s constant', hi: 'प्लांक नियतांक' },
    value: '6.626 × 10⁻³⁴ J·s',
    alternateValue: '4.136 × 10⁻¹⁵ eV·s; hc ≈ 12400 eV·Å (1240 eV·nm)',
    category: 'Optics & Modern Physics',
  },
  {
    id: 'c-me',
    symbolLatex: 'm_e',
    name: { en: 'Rest mass of electron', hi: 'इलेक्ट्रॉन का विराम द्रव्यमान' },
    value: '9.11 × 10⁻³¹ kg',
    alternateValue: '≈ 0.511 MeV/c²',
    category: 'Optics & Modern Physics',
  },
  {
    id: 'c-mp',
    symbolLatex: 'm_p',
    name: { en: 'Rest mass of proton', hi: 'प्रोटॉन का विराम द्रव्यमान' },
    value: '1.6726 × 10⁻²⁷ kg',
    alternateValue: '1.00727 u (≈ 938.3 MeV/c²)',
    category: 'Optics & Modern Physics',
  },
  {
    id: 'c-mn',
    symbolLatex: 'm_n',
    name: { en: 'Rest mass of neutron', hi: 'न्यूट्रॉन का विराम द्रव्यमान' },
    value: '1.6749 × 10⁻²⁷ kg',
    alternateValue: '1.00866 u (≈ 939.6 MeV/c²)',
    category: 'Optics & Modern Physics',
  },
  {
    id: 'c-amu',
    symbolLatex: '1\\text{ u}',
    name: { en: 'Unified atomic mass unit energy equivalent', hi: 'परमाणु द्रव्यमान मात्रक ऊर्जा समतुल्य' },
    value: '1.66 × 10⁻²⁷ kg',
    alternateValue: '931.5 MeV/c²',
    category: 'Optics & Modern Physics',
  },
  {
    id: 'c-Ryd',
    symbolLatex: 'R_\\infty',
    name: { en: 'Rydberg constant (Hydrogen spectrum)', hi: 'रिडबर्ग नियतांक' },
    value: '1.097 × 10⁷ m⁻¹',
    alternateValue: 'Rhc = 13.6 eV; E₁ = −13.6 eV; a₀ = 0.529 Å',
    category: 'Optics & Modern Physics',
  },
  {
    id: 'c-R0',
    symbolLatex: 'R_0',
    name: { en: 'Nuclear radius constant', hi: 'नाभिकीय त्रिज्या नियतांक' },
    value: '1.2 × 10⁻¹⁵ m (1.2 fm)',
    category: 'Optics & Modern Physics',
  },
];

const CONSTANT_BY_ID: Record<string, PhysicsConstantItem> = Object.fromEntries(
  PHYSICS_CONSTANTS.map((c) => [c.id, c])
);

/**
 * Identifies standard physical constants actually used in a given formula's
 * LaTeX equation or variable list, avoiding symbol collisions (e.g., R as gas constant vs resistance/radius).
 */
export function getFormulaConstants(formula: Formula): PhysicsConstantItem[] {
  const found: PhysicsConstantItem[] = [];
  const added = new Set<string>();
  const add = (id: string) => {
    const item = CONSTANT_BY_ID[id];
    if (item && !added.has(id)) {
      added.add(id);
      found.push(item);
    }
  };

  const latex = formula.latex;
  const varText = formula.variables
    .map((v) => `${v.symbol} ${v.meaning.en}`.toLowerCase())
    .join(' | ');
  const ch = formula.chapterId;

  // g: Acceleration due to gravity
  if (
    /(?:^|[^a-zA-Z\\])g(?:_\{?(?:eff|h|d|pole|equator|earth|moon)?\}?)?(?:[^a-zA-Z]|$)/.test(latex) ||
    formula.variables.some((v) => /^g($|_)/.test(v.symbol.trim()) && /grav/i.test(v.meaning.en))
  ) {
    if (ch !== 'unit-01' && ch !== 'unit-12' && ch !== 'unit-19') {
      add('c-g');
    }
  }

  // G: Universal gravitational constant
  if (
    ch === 'unit-06' &&
    (/(?:^|[^a-zA-Z\\])G(?:[^a-zA-Z]|$)/.test(latex) || varText.includes('gravitational constant'))
  ) {
    add('c-G');
  }

  // R_E / M_E: Earth radius & mass
  if (
    ch === 'unit-06' &&
    (/R_\{?[eE]\}?/.test(latex) || varText.includes('radius of earth'))
  ) {
    add('c-RE');
  }
  if (
    ch === 'unit-06' &&
    (/M_\{?[eE]\}?/.test(latex) || varText.includes('mass of earth'))
  ) {
    add('c-ME');
  }

  // R: Universal gas constant
  if (
    ((ch === 'unit-08' || ch === 'unit-09' || ch === 'unit-10') &&
      /(?:^|[^a-zA-Z\\])R(?:[^a-zA-Z_]|$)/.test(latex)) ||
    varText.includes('gas constant')
  ) {
    add('c-R');
  }

  // N_A: Avogadro's number
  if (/N_A/.test(latex) || varText.includes('avogadro')) {
    add('c-NA');
  }

  // k_B: Boltzmann constant
  if (/k_B/.test(latex) || varText.includes('boltzmann')) {
    add('c-kB');
  }

  // sigma: Stefan-Boltzmann constant
  if (
    (ch === 'unit-07' && /\\sigma/.test(latex) && /T\^4/.test(latex)) ||
    varText.includes('stefan')
  ) {
    add('c-sigma');
  }

  // b: Wien's constant
  if (varText.includes('wien')) {
    add('c-wien');
  }

  // eps0 and 1/(4*pi*eps0)
  if (/4\\pi\\varepsilon_0|k_e/.test(latex) || varText.includes('coulomb')) {
    add('c-ke');
  }
  if (/\\varepsilon_0/.test(latex) || varText.includes('permittivity')) {
    add('c-eps0');
  }

  // mu0: Permeability of free space
  if (/\\mu_0/.test(latex) || varText.includes('permeability')) {
    add('c-mu0');
  }

  // e: Elementary charge (in EM, Dual Nature, Atoms/Nuclei, Semiconductors)
  if (
    (ch === 'unit-11' ||
      ch === 'unit-12' ||
      ch === 'unit-13' ||
      ch === 'unit-17' ||
      ch === 'unit-18' ||
      ch === 'unit-19') &&
    (/(?:^|[^a-zA-Z\\])e(?:[^a-zA-Z_^]|$)|eV|e\^2|Ze/.test(latex) ||
      varText.includes('elementary charge') ||
      varText.includes('electron charge') ||
      varText.includes('charge of electron'))
  ) {
    add('c-e');
  }

  // c: Speed of light
  if (
    (ch === 'unit-15' || ch === 'unit-16' || ch === 'unit-17' || ch === 'unit-18') &&
    (/(?:^|[^a-zA-Z\\])c(?:[^a-zA-Z_]|$)/.test(latex) || varText.includes('speed of light'))
  ) {
    add('c-c');
  }

  // h: Planck's constant
  if (
    (ch === 'unit-17' || ch === 'unit-18') &&
    (/(?:^|[^a-zA-Z\\])h(?:[^a-zA-Z_]|$)|hc/.test(latex) || varText.includes('planck'))
  ) {
    add('c-h');
  }

  // m_e, m_p, m_n, 1 u
  if (/m_e/.test(latex) || varText.includes('mass of electron')) {
    add('c-me');
  }
  if (/m_p/.test(latex) || varText.includes('proton mass') || varText.includes('mass of proton')) {
    add('c-mp');
  }
  if (/m_n/.test(latex) || varText.includes('neutron mass') || varText.includes('mass of neutron')) {
    add('c-mn');
  }
  if (varText.includes('atomic mass unit') || /931\.5/.test(latex)) {
    add('c-amu');
  }

  // Rydberg constant & Nuclear radius constant
  if (
    ch === 'unit-18' &&
    (/R_\\infty/.test(latex) || varText.includes('rydberg'))
  ) {
    add('c-Ryd');
  }
  if (ch === 'unit-18' && (/R_0/.test(latex) || varText.includes('nuclear radius constant'))) {
    add('c-R0');
  }

  return found;
}
