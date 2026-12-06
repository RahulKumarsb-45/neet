import { Formula } from '@/types/physics';

export const FORMULAS_01_TO_05: Formula[] = [
  // ================= UNIT 1: PHYSICS AND MEASUREMENT =================
  {
    id: 'f-01-01',
    chapterId: 'unit-01',
    topic: { en: 'Errors in Measurements', hi: 'मापन में त्रुटियाँ' },
    name: { en: 'Percentage Error in Power Quantity', hi: 'घात वाली राशि में प्रतिशत त्रुटि' },
    latex: 'Z = \\frac{A^a B^b}{C^c} \\implies \\frac{\\Delta Z}{Z} \\times 100\\% = a\\frac{\\Delta A}{A}\\% + b\\frac{\\Delta B}{B}\\% + c\\frac{\\Delta C}{C}\\%',
    plainText: 'ΔZ/Z × 100% = a(ΔA/A)% + b(ΔB/B)% + c(ΔC/C)%',
    explanation: {
      en: 'When a derived physical quantity Z depends on measured quantities raised to powers, the maximum fractional or percentage error in Z is the sum of the fractional/percentage errors of each variable multiplied by the magnitude of its exponent. Even quantities in the denominator add positively to maximum error.',
      hi: 'जब कोई व्युत्पन्न भौतिक राशि Z मापी गई राशियों के घातों पर निर्भर करती है, तो Z में अधिकतम भिन्नात्मक या प्रतिशत त्रुटि प्रत्येक चर की त्रुटि और उसके घात के परिमाण के गुणनफलों के योग के बराबर होती है। हर (denominator) में स्थित राशियों की त्रुटियाँ भी धनात्मक रूप से जुड़ती हैं।',
    },
    variables: [
      { symbol: 'Z', meaning: { en: 'Derived physical quantity', hi: 'व्युत्पन्न भौतिक राशि' }, unit: 'Depends on Z' },
      { symbol: 'A, B, C', meaning: { en: 'Measured physical quantities', hi: 'मापी गई भौतिक राशियाँ' }, unit: 'Depends on A, B, C' },
      { symbol: '\\Delta A, \\Delta B, \\Delta C', meaning: { en: 'Absolute errors in A, B, C', hi: 'A, B, C में निरपेक्ष त्रुटियाँ' }, unit: 'Same as A, B, C' },
      { symbol: '\\Delta Z / Z', meaning: { en: 'Fractional error in Z', hi: 'Z में भिन्नात्मक त्रुटि' }, unit: 'Dimensionless' },
      { symbol: 'a, b, c', meaning: { en: 'Powers (exponents) of A, B, C', hi: 'A, B, C के घात' }, unit: 'Dimensionless' },
    ],
    siUnit: 'Dimensionless (%)',
    dimensionalFormula: '[M^0 L^0 T^0]',
    conditionsOfApplicability: {
      en: 'Valid for small relative errors (typically ΔA/A < 5% to 10%) where first-order differential approximation holds and individual errors are independent.',
      hi: 'यह सूत्र तब लागू होता है जब सापेक्ष त्रुटियाँ छोटी (< 5% से 10%) हों और मापन त्रुटियाँ स्वतंत्र हों।',
    },
    whenToUse: {
      en: 'Use whenever NEET asks for maximum percentage error in density, acceleration due to gravity g = 4π²L/T², kinetic energy, or resistance from measured percentage errors.',
      hi: 'जब प्रश्न में घनत्व, गुरुत्वीय त्वरण, गतिज ऊर्जा या प्रतिरोध में अधिकतम प्रतिशत त्रुटि पूछी जाए।',
    },
    example: {
      problem: {
        en: 'If percentage errors in measuring mass and speed are $2\\%$ and $3\\%$, find the maximum percentage error in kinetic energy $K = \\frac{1}{2}mv^2$.',
        hi: 'यदि द्रव्यमान और चाल के मापन में प्रतिशत त्रुटियाँ क्रमशः $2\\%$ और $3\\%$ हैं, तो गतिज ऊर्जा $K = \\frac{1}{2}mv^2$ में अधिकतम प्रतिशत त्रुटि ज्ञात कीजिए।',
      },
      solution: {
        en: '$\\frac{\\Delta K}{K}\\% = 1\\left(\\frac{\\Delta m}{m}\\%\\right) + 2\\left(\\frac{\\Delta v}{v}\\%\\right) = 2\\% + 2(3\\%) = 8\\%$.',
        hi: 'प्रतिशत त्रुटि: $\\frac{\\Delta K}{K}\\% = 1(2\\%) + 2(3\\%) = 2\\% + 6\\% = 8\\%$।',
      },
    },
    shortcuts: {
      en: ['Numerical constants like 1/2 or 4π² have zero error and are completely ignored in error propagation.'],
      hi: ['1/2 या 4π² जैसे संख्यात्मक स्थिरांकों में कोई त्रुटि नहीं होती, इन्हें गणना में छोड़ दें।'],
    },
    commonMistakes: {
      en: ['Subtracting the error of denominator terms (C^c). Errors ALWAYS add up for maximum error.'],
      hi: ['हर (denominator) वाली राशि की त्रुटि को घटा देना सबसे सामान्य गलती है; अधिकतम त्रुटि में सभी पद जुड़ते हैं।'],
    },
    specialCases: {
      en: ['For large errors (> 10%), calculate Z_max and Z_min directly instead of linear differential error addition.'],
      hi: ['बड़ी त्रुटियों (> 10%) के लिए सीधे Z_max व Z_min का मान रखकर अंतर निकालें।'],
    },
    relatedFormulaIds: ['f-01-02', 'f-01-03', 'f-01-07'],
  },
  {
    id: 'f-01-02',
    chapterId: 'unit-01',
    topic: { en: 'Least Count', hi: 'अल्पतमांक' },
    name: { en: 'Vernier Calipers Least Count', hi: 'वर्नियर कैलिपर्स का अल्पतमांक' },
    latex: '\\text{LC} = 1\\text{ MSD} - 1\\text{ VSD} = \\left(1 - \\frac{N}{M}\\right)\\text{MSD}',
    plainText: 'LC = 1 MSD - 1 VSD',
    explanation: {
      en: 'The least count (vernier constant) is the smallest length a Vernier calipers can measure accurately, defined as the difference between one main scale division (MSD) and one vernier scale division (VSD). When M divisions of vernier coincide with N divisions of main scale, 1 VSD = (N/M) MSD.',
      hi: 'वर्नियर कैलिपर्स द्वारा मापी जा सकने वाली न्यूनतम लंबाई को अल्पतमांक कहते हैं। यह एक मुख्य पैमाना भाग (MSD) तथा एक वर्नियर पैमाना भाग (VSD) के अंतर के बराबर होता है।',
    },
    variables: [
      { symbol: '\\text{LC}', meaning: { en: 'Least Count of Vernier calipers', hi: 'वर्नियर कैलिपर्स का अल्पतमांक' }, unit: 'mm or cm' },
      { symbol: '\\text{MSD}', meaning: { en: '1 Main Scale Division', hi: 'मुख्य पैमाने का 1 भाग' }, unit: 'mm or cm' },
      { symbol: '\\text{VSD}', meaning: { en: '1 Vernier Scale Division', hi: 'वर्नियर पैमाने का 1 भाग' }, unit: 'mm or cm' },
      { symbol: 'M', meaning: { en: 'Number of coinciding vernier divisions', hi: 'संपाती वर्नियर भागों की संख्या' }, unit: 'Dimensionless' },
      { symbol: 'N', meaning: { en: 'Number of main scale divisions matched', hi: 'मिलने वाले मुख्य पैमाने के भाग' }, unit: 'Dimensionless' },
    ],
    siUnit: 'm (commonly mm or cm)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Standard formula LC = 1 MSD - 1 VSD applies when 1 VSD < 1 MSD (M vernier divisions coincide with N < M main scale divisions).',
      hi: 'मानक सूत्र LC = 1 MSD - 1 VSD तब लागू होता है जब 1 VSD < 1 MSD (M वर्नियर भाग, N < M मुख्य भागों से संपाती) हों।',
    },
    whenToUse: {
      en: 'Use when M vernier divisions coincide with N main scale divisions and total reading = MSR + (VSR × LC) - Zero Error.',
      hi: 'जब M वर्नियर भाग, N मुख्य पैमाना भागों से संपाती हों और पाठ्यांक निकालना हो।',
    },
    example: {
      problem: {
        en: 'In a vernier calipers, $(N+1)$ VSD coincide with $N$ MSD. If $1\\text{ MSD} = 0.1\\text{ mm}$, find LC in $\\text{cm}$.',
        hi: 'एक वर्नियर कैलिपर्स में $(N+1)$ VSD, $N$ MSD से संपाती हैं। यदि $1\\text{ MSD} = 0.1\\text{ mm}$ हो, तो $\\text{cm}$ में अल्पतमांक ज्ञात करें।',
      },
      solution: {
        en: '$1\\text{ VSD} = \\frac{N}{N+1}\\text{ MSD}$, so $\\text{LC} = \\frac{1}{N+1}\\text{ MSD} = \\frac{0.01}{N+1}\\text{ cm} = \\frac{1}{100(N+1)}\\text{ cm}$.',
        hi: 'वर्नियर अल्पतमांक: $\\text{LC} = \\left(1 - \\frac{N}{N+1}\\right) \\times 0.01\\text{ cm} = \\frac{1}{100(N+1)}\\text{ cm}$।',
      },
    },
    shortcuts: {
      en: ['Usually 10 VSD = 9 MSD with 1 MSD = 1 mm gives standard LC = 0.1 mm = 0.01 cm.'],
      hi: ['सामान्यतः 10 VSD = 9 MSD होने पर LC = 0.1 mm = 0.01 cm होता है।'],
    },
    commonMistakes: {
      en: ['Forgetting unit conversion between mm and cm, or adding positive zero error instead of subtracting it.'],
      hi: ['mm को cm में बदलना भूल जाना, या धनात्मक शून्यांक त्रुटि को घटाने के बजाय जोड़ देना।'],
    },
    specialCases: {
      en: ['If N VSD = (N+1) MSD (retrograde vernier), LC = |1 MSD - 1 VSD| and VSR is counted in reverse.'],
      hi: ['यदि 1 VSD > 1 MSD हो तो अल्पतमांक परिमाण |1 MSD - 1 VSD| लिया जाता है।'],
    },
    relatedFormulaIds: ['f-01-03', 'f-20-01'],
  },
  {
    id: 'f-01-03',
    chapterId: 'unit-01',
    topic: { en: 'Screw Gauge Measurement', hi: 'स्क्रूगेज मापन' },
    name: { en: 'Screw Gauge Least Count & Reading', hi: 'स्क्रूगेज अल्पतमांक व पाठ्यांक' },
    latex: '\\text{LC} = \\frac{\\text{Pitch}}{\\text{Total Circular Divisions}}, \\quad \\text{Reading} = \\text{PSR} + (\\text{CSR} \\times \\text{LC}) - (\\text{Zero Error})',
    plainText: 'LC = Pitch / Circular Divisions; Reading = PSR + (CSR × LC) - Zero Error',
    explanation: {
      en: 'Pitch is the linear distance moved by the screw in one complete rotation of the circular scale. Dividing pitch by the number of divisions on the circular head gives the least count.',
      hi: 'वृत्ताकार पैमाने के एक पूर्ण चक्कर में स्क्रू द्वारा तय की गई रैखिक दूरी को चूड़ी अंतराल (Pitch) कहते हैं। चूड़ी अंतराल को वृत्ताकार भागों की संख्या से भाग देने पर अल्पतमांक मिलता है।',
    },
    variables: [
      { symbol: '\\text{LC}', meaning: { en: 'Least Count of screw gauge', hi: 'स्क्रूगेज का अल्पतमांक' }, unit: 'mm or cm' },
      { symbol: '\\text{Pitch}', meaning: { en: 'Linear distance moved per full rotation', hi: 'एक पूरे चक्कर में तय रैखिक दूरी' }, unit: 'mm' },
      { symbol: '\\text{PSR}', meaning: { en: 'Pitch (Main) Scale Reading', hi: 'मुख्य पैमाना पाठ्यांक' }, unit: 'mm' },
      { symbol: '\\text{CSR}', meaning: { en: 'Coinciding Circular Scale Division', hi: 'वृत्ताकार पैमाना संपाती भाग' }, unit: 'divisions' },
    ],
    siUnit: 'm (commonly mm)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Screw must be rotated in a single direction to avoid backlash error and zero error sign must match calibration when jaws touch.',
      hi: 'पिछड़ापन त्रुटि से बचने के लिए स्क्रू को एक ही दिशा में घुमाएं और शून्यांक त्रुटि के चिन्ह का सही ध्यान रखें।',
    },
    whenToUse: {
      en: 'For measuring diameter of thin wires or thickness of sheets in NEET Unit 1 & Experimental Skills.',
      hi: 'पतले तार का व्यास या शीट की मोटाई मापने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A screw gauge has pitch $1\\text{ mm}$ and $100$ divisions. Main scale reads $1\\text{ mm}$ and circular scale reads $47$. Find diameter in $\\text{cm}$.',
        hi: 'एक स्क्रूगेज का पिच $1\\text{ mm}$ और वृत्ताकार भाग $100$ हैं। मुख्य पैमाना $1\\text{ mm}$ तथा वृत्ताकार भाग $47$ है। व्यास $\\text{cm}$ में ज्ञात करें।',
      },
      solution: {
        en: '$\\text{LC} = 1/100 = 0.01\\text{ mm}$. Reading $= 1 + 47 \\times 0.01 = 1.47\\text{ mm} = 0.147\\text{ cm}$.',
        hi: '$\\text{LC} = 0.01\\text{ mm}$, पाठ्यांक $= 1 + 0.47 = 1.47\\text{ mm} = 0.147\\text{ cm}$।',
      },
    },
    shortcuts: {
      en: ['If pitch = 0.5 mm and 50 divisions, LC = 0.01 mm = 0.001 cm.'],
      hi: ['पिच 0.5 mm और 50 भाग होने पर भी LC = 0.01 mm ही होता है।'],
    },
    commonMistakes: {
      en: ['Assuming pitch is always 1 mm when 2 rotations advance 1 mm (pitch would be 0.5 mm).'],
      hi: ['यदि 2 चक्कर में 1 mm आगे बढ़े तो पिच 0.5 mm होगा, 1 mm नहीं।'],
    },
    specialCases: {
      en: ['Negative zero error adds to the observed reading because Reading = Observed - (-e) = Observed + e.'],
      hi: ['ऋणात्मक शून्यांक त्रुटि प्रेक्षित पाठ्यांक में जुड़ती है।'],
    },
    relatedFormulaIds: ['f-01-02', 'f-20-01'],
  },
  {
    id: 'f-01-04',
    chapterId: 'unit-01',
    topic: { en: 'Dimensional Analysis', hi: 'विमीय विश्लेषण' },
    name: { en: 'Conversion of Units Across Systems', hi: 'मात्रकों का एक पद्धति से दूसरी में रूपांतरण' },
    latex: 'n_1 u_1 = n_2 u_2 \\implies n_2 = n_1 \\left[\\frac{M_1}{M_2}\\right]^a \\left[\\frac{L_1}{L_2}\\right]^b \\left[\\frac{T_1}{T_2}\\right]^c',
    plainText: 'n₂ = n₁ [M₁/M₂]^a [L₁/L₂]^b [T₁/T₂]^c',
    explanation: {
      en: 'The magnitude of a physical quantity remains invariant regardless of the system of units used. Changing the fundamental units changes only the numerical value inversely to the unit size.',
      hi: 'किसी भौतिक राशि का परिमाण मात्रक पद्धति बदलने पर अपरिवर्तित रहता है। मूल मात्रक बदलने पर संख्यात्मक मान बदल जाता है।',
    },
    variables: [
      { symbol: 'n_1, n_2', meaning: { en: 'Numerical magnitudes in systems 1 and 2', hi: 'पद्धति 1 व 2 में संख्यात्मक मान' }, unit: 'Dimensionless' },
      { symbol: 'u_1, u_2', meaning: { en: 'Units in systems 1 and 2', hi: 'पद्धति 1 व 2 के मात्रक' }, unit: 'System units' },
      { symbol: 'M_1, L_1, T_1', meaning: { en: 'Base mass, length, time units in system 1', hi: 'पद्धति 1 में मूल द्रव्यमान, लंबाई, समय' }, unit: 'Base unit 1' },
      { symbol: 'M_2, L_2, T_2', meaning: { en: 'Base mass, length, time units in system 2', hi: 'पद्धति 2 में मूल द्रव्यमान, लंबाई, समय' }, unit: 'Base unit 2' },
      { symbol: 'a, b, c', meaning: { en: 'Powers (dimensions) of M, L, T', hi: 'M, L, T की विमाएँ (घात)' }, unit: 'Dimensionless' },
    ],
    siUnit: 'Dimensionless relation',
    dimensionalFormula: '[M^0 L^0 T^0]',
    conditionsOfApplicability: {
      en: 'Applicable only to coherent systems of units where base dimensions M, L, T scale multiplicatively without additive offsets (not °C to K).',
      hi: 'केवल उन्हीं मात्रक पद्धतियों पर लागू होता है जहाँ मात्रक गुणक के रूप में बदलते हैं (जैसे °C से K जैसे योगात्मक पैमानों पर नहीं)।',
    },
    whenToUse: {
      en: 'Use to convert SI units to CGS units or to a hypothetical new system where fundamental units are scaled.',
      hi: 'SI से CGS में बदलने या काल्पनिक नई मात्रक पद्धति वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Convert $1\\text{ J}$ into $\\text{erg}$ using dimensional formula of energy $[ML^2T^{-2}]$.',
        hi: 'ऊर्जा की विमा $[ML^2T^{-2}]$ का उपयोग करके $1\\text{ J}$ को $\\text{erg}$ में बदलें।',
      },
      solution: {
        en: '$n_2 = 1 \\left(\\frac{1\\text{ kg}}{1\\text{ g}}\\right)^1 \\left(\\frac{1\\text{ m}}{1\\text{ cm}}\\right)^2 \\left(\\frac{1\\text{ s}}{1\\text{ s}}\\right)^{-2} = 10^3 \\times (10^2)^2 = 10^7\\text{ erg}$.',
        hi: '$n_2 = 10^3 \\times 10^4 = 10^7\\text{ erg}$।',
      },
    },
    shortcuts: {
      en: ['1 N = 10^5 dyne, 1 J = 10^7 erg, G = 6.67 × 10^-8 CGS = 6.67 × 10^-11 SI.'],
      hi: ['1 N = 10^5 डाइन तथा 1 J = 10^7 अर्ग सीधे याद रखें।'],
    },
    commonMistakes: {
      en: ['Inverting the ratio M1/M2 to M2/M1 when moving to a new unit system.'],
      hi: ['अनुपात M1/M2 को उलटकर M2/M1 लिख देना।'],
    },
    specialCases: {
      en: ['Plane angle (rad) and solid angle (sr) have units but no dimensions: [M^0 L^0 T^0].'],
      hi: ['समतल कोण और घन कोण के मात्रक होते हैं परंतु विमाएँ नहीं होतीं।'],
    },
    relatedFormulaIds: ['f-01-05'],
  },
  {
    id: 'f-01-05',
    chapterId: 'unit-01',
    topic: { en: 'Dimensional Homogeneity', hi: 'विमीय समांगता सिद्धांत' },
    name: { en: 'Principle of Homogeneity of Dimensions', hi: 'विमीय समांगता का सिद्धांत' },
    latex: '[A] = [B] = [C] \\quad \\text{for } A \\pm B = C, \\quad [\\text{arg of } \\sin, \\cos, e^x, \\ln] = [M^0L^0T^0]',
    plainText: '[A] = [B] = [C]; argument of sin/cos/exp/log is dimensionless',
    explanation: {
      en: 'Only physical quantities having identical dimensions can be added, subtracted, or equated. Moreover, arguments of trigonometric, exponential, and logarithmic functions must be completely dimensionless.',
      hi: 'केवल समान विमाओं वाली भौतिक राशियों को ही जोड़ा, घटाया या बराबर किया जा सकता है। त्रिकोणमितीय, घातांकीय व लघुगणकीय फलनों का कोणांक विमाहीन होता है।',
    },
    variables: [
      { symbol: 'A, B, C', meaning: { en: 'Physical quantities added/subtracted/equated', hi: 'समीकरण में जोड़ी/घटाई गई भौतिक राशियाँ' }, unit: 'Same unit' },
      { symbol: '[A], [B], [C]', meaning: { en: 'Dimensional formulas of terms A, B, C', hi: 'पदों A, B, C के विमीय सूत्र' }, unit: 'Dimension' },
      { symbol: 'M, L, T', meaning: { en: 'Fundamental dimensions (mass, length, time)', hi: 'मूल विमाएँ (द्रव्यमान, लंबाई, समय)' }, unit: 'Base' },
    ],
    siUnit: 'N/A',
    dimensionalFormula: '[M^0 L^0 T^0]',
    conditionsOfApplicability: {
      en: 'True for every physically valid equation; however, dimensional correctness does NOT guarantee numerical constant accuracy.',
      hi: 'प्रत्येक भौतिक रूप से सत्य समीकरण पर लागू, पर विमीय सत्यता से संख्यात्मक गुणांक (जैसे 1/2) की पुष्टि नहीं होती।',
    },
    whenToUse: {
      en: 'Finding dimensions of unknown constants like a and b in Van der Waals equation or α and β in wave/exponential decay laws.',
      hi: 'वान डर वाल्स समीकरण या तरंग समीकरणों में अज्ञात नियतांकों की विमा ज्ञात करने के लिए।',
    },
    example: {
      problem: {
        en: 'In $P = \\frac{\\alpha}{\\beta} e^{-\\alpha z / k_B T}$, find dimensions of $\\beta$ if $z$ is distance and $k_B T$ is energy.',
        hi: '$P = \\frac{\\alpha}{\\beta} e^{-\\alpha z / k_B T}$ में यदि $z$ दूरी और $k_B T$ ऊर्जा है, तो $\\beta$ की विमा ज्ञात करें।',
      },
      solution: {
        en: '$[\\alpha z / k_B T] = 1 \\implies [\\alpha] = [ML^2T^{-2}]/[L] = [MLT^{-2}]$. Since $[P] = [\\alpha/\\beta]$, $[\\beta] = \\frac{[MLT^{-2}]}{[ML^{-1}T^{-2}]} = [M^0 L^2 T^0]$.',
        hi: '$[\\alpha] = [MLT^{-2}]$ तथा $[\\beta] = [\\alpha]/[P] = [M^0L^2T^0]$।',
      },
    },
    shortcuts: {
      en: ['Always solve the exponential/trig argument first—it gives one constant’s dimension immediately.'],
      hi: ['पहले घातांक या sin/cos के अंदर के पद को 1 के बराबर रखें।'],
    },
    commonMistakes: {
      en: ['Treating dimensionless constants as having dimensions when differentiating or integrating.'],
      hi: ['विमाहीन पदों के मात्रक होने पर उन्हें विमायुक्त मान लेना।'],
    },
    specialCases: {
      en: ['Pairs with identical dimensions: Work/Torque/Energy; Planck’s constant/Angular momentum; Pressure/Stress/Young’s modulus.'],
      hi: ['समान विमा युग्म: कार्य-बल आघूर्ण, प्लांक नियतांक-कोणीय संवेग, दाब-प्रतिबल-यंग गुणांक।'],
    },
    relatedFormulaIds: ['f-01-04', 'f-01-08'],
  },
  {
    id: 'f-01-06',
    chapterId: 'unit-01',
    topic: { en: 'Combination of Errors', hi: 'त्रुटियों का संयोजन' },
    name: { en: 'Errors in Sum and Difference', hi: 'योग एवं अंतर में त्रुटि' },
    latex: 'Z = A \\pm B \\implies \\Delta Z = \\Delta A + \\Delta B',
    plainText: 'Z = A ± B ⇒ ΔZ = ΔA + ΔB',
    explanation: {
      en: 'Whether two measured quantities are added or subtracted, their maximum absolute error equals the sum of their individual absolute errors.',
      hi: 'दो मापी गई राशियों को जोड़ने या घटाने पर परिणाम की अधिकतम निरपेक्ष त्रुटि दोनों राशियों की अलग-अलग निरपेक्ष त्रुटियों के योग के बराबर होती है।',
    },
    variables: [
      { symbol: 'Z', meaning: { en: 'Resultant sum or difference (A ± B)', hi: 'परिणामी योग या अंतर (A ± B)' }, unit: 'Same as A, B' },
      { symbol: 'A, B', meaning: { en: 'Individual measured quantities', hi: 'मापी गई दो राशियाँ' }, unit: 'Same as Z' },
      { symbol: '\\Delta A, \\Delta B', meaning: { en: 'Absolute errors in A and B', hi: 'A व B में निरपेक्ष त्रुटियाँ' }, unit: 'Same as A, B' },
      { symbol: '\\Delta Z', meaning: { en: 'Maximum absolute error in Z', hi: 'Z में अधिकतम निरपेक्ष त्रुटि' }, unit: 'Same as A, B' },
    ],
    siUnit: 'Same as quantity',
    dimensionalFormula: '[M^a L^b T^c]',
    conditionsOfApplicability: {
      en: 'Both A and B must be expressed in the exact same physical unit before adding or subtracting.',
      hi: 'A और B दोनों के मात्रक समान होने पर ही उन्हें जोड़ा या घटाया जा सकता है।',
    },
    whenToUse: {
      en: 'When finding temperature difference ΔT = T2 - T1 or total resistance in series R = R1 + R2 with error bounds.',
      hi: 'ताप अंतर या श्रेणी क्रम प्रतिरोध की त्रुटि सीमा ज्ञात करते समय।',
    },
    example: {
      problem: {
        en: 'Two temperatures are $T_1 = (20 \\pm 0.5)^\\circ\\text{C}$ and $T_2 = (50 \\pm 0.5)^\\circ\\text{C}$. Find temperature difference.',
        hi: 'दो ताप $T_1 = (20 \\pm 0.5)^\\circ\\text{C}$ तथा $T_2 = (50 \\pm 0.5)^\\circ\\text{C}$ हैं। तापांतर ज्ञात करें।',
      },
      solution: {
        en: '$\\Delta T = (50 - 20) \\pm (0.5 + 0.5) = (30 \\pm 1)^\\circ\\text{C}$.',
        hi: '$\\Delta T = (50 - 20) \\pm (0.5 + 0.5) = (30 \\pm 1)^\\circ\\text{C}$।',
      },
    },
    shortcuts: {
      en: ['Absolute errors NEVER cancel out in subtraction—they always add.'],
      hi: ['घटाव में भी त्रुटियाँ घटती नहीं बल्कि जुड़ती हैं।'],
    },
    commonMistakes: {
      en: ['Computing 0.5 - 0.5 = 0 for temperature difference error.'],
      hi: ['अंतर में 0.5 - 0.5 = 0 लिख देना।'],
    },
    specialCases: {
      en: ['Percentage error in difference can become huge if A ≈ B because denominator (A - B) is tiny.'],
      hi: ['यदि A और B लगभग बराबर हों तो अंतर में प्रतिशत त्रुटि बहुत अधिक हो जाती है।'],
    },
    relatedFormulaIds: ['f-01-01', 'f-01-07'],
  },
  {
    id: 'f-01-07',
    chapterId: 'unit-01',
    topic: { en: 'Significant Figures', hi: 'सार्थक अंक' },
    name: { en: 'Significant Figures in Arithmetic Operations', hi: 'अंकगणितीय संक्रियाओं में सार्थक अंक नियम' },
    latex: '\\text{Add/Sub} \\implies \\text{least decimal places}, \\qquad \\text{Mul/Div} \\implies \\text{least SF}',
    plainText: 'Add/Sub => least decimal places; Mul/Div => least SF',
    explanation: {
      en: 'When adding or subtracting measurements, round the final answer to the least number of decimal places among inputs. When multiplying or dividing, round the final answer to the fewest total significant figures among inputs.',
      hi: 'जोड़ या घटाव में अंतिम उत्तर सबसे कम दशमलव स्थानों वाली संख्या के अनुसार रखा जाता है, जबकि गुणा या भाग में अंतिम उत्तर सबसे कम कुल सार्थक अंकों वाली संख्या के बराबर सार्थक अंकों तक रखा जाता है।',
    },
    variables: [
      { symbol: '\\text{DP}', meaning: { en: 'Decimal places (for addition/subtraction)', hi: 'दशमलव स्थान (जोड़/घटाव हेतु)' }, unit: 'Count' },
      { symbol: '\\text{SF}', meaning: { en: 'Significant figures (for multiplication/division)', hi: 'सार्थक अंक (गुणा/भाग हेतु)' }, unit: 'Count' },
    ],
    siUnit: 'Dimensionless count',
    dimensionalFormula: '[M^0 L^0 T^0]',
    conditionsOfApplicability: {
      en: 'Exact numbers (like 2 in diameter = 2r or unit conversion factors) have infinite significant figures and never limit precision.',
      hi: 'सटीक संख्याएँ (जैसे सूत्र का 2 या मात्रक परिवर्तन गुणक) अनंत सार्थक अंक रखती हैं और उत्तर की सार्थकता सीमित नहीं करतीं।',
    },
    whenToUse: {
      en: 'For NEET numericals asking area, volume, density, or subtraction reported to correct significant digits.',
      hi: 'क्षेत्रफल, आयतन, घनत्व या घटाव के प्रश्नों में सही सार्थक अंकों तक उत्तर चुनने के लिए।',
    },
    example: {
      problem: {
        en: 'Subtract $9.99\\text{ m}$ and $0.0099\\text{ m}$ keeping proper significant figures.',
        hi: 'सही सार्थक अंकों को ध्यान में रखते हुए $9.99\\text{ m}$ में से $0.0099\\text{ m}$ घटाएं।',
      },
      solution: {
        en: '$9.99 - 0.0099 = 9.9801\\text{ m}$. Because $9.99$ has only $2$ decimal places, round to $9.98\\text{ m}$.',
        hi: '$9.99 - 0.0099 = 9.9801\\text{ m}$; न्यूनतम 2 दशमलव स्थानों तक पूर्णांकित करने पर $9.98\\text{ m}$।',
      },
    },
    shortcuts: {
      en: ['Trailing zeros after a decimal point ARE significant (2.300 has 4 SF); leading zeros are NEVER significant (0.0023 has 2 SF).'],
      hi: ['दशमलव के बाद के शून्य सार्थक होते हैं (2.300 में 4 SF), पर आगे के शून्य नहीं (0.0023 में 2 SF)।'],
    },
    commonMistakes: {
      en: ['Using least significant figures rule during subtraction (e.g., 9.99 - 0.0099) instead of least decimal places!'],
      hi: ['जोड़-घटाव में भी दशमलव स्थान के बजाय कुल सार्थक अंक नियम लगा देना।'],
    },
    specialCases: {
      en: ['Changing units (e.g., 4.700 m = 470.0 cm = 4.700 × 10³ mm) NEVER changes the number of significant figures.'],
      hi: ['मात्रक बदलने से सार्थक अंकों की संख्या कभी नहीं बदलती।'],
    },
    relatedFormulaIds: ['f-01-01'],
  },
  {
    id: 'f-01-08',
    chapterId: 'unit-01',
    topic: { en: 'Mean Error & Dimensional Derivation', hi: 'माध्य त्रुटि व विमीय सूत्र निर्माण' },
    name: { en: 'Mean Value, Mean Absolute Error & Relative Error', hi: 'माध्य मान, माध्य निरपेक्ष त्रुटि व सापेक्ष त्रुटि' },
    latex: '\\bar{a} = \\frac{1}{n}\\sum_{i=1}^{n} a_i, \\quad \\Delta a_{\\text{mean}} = \\frac{1}{n}\\sum_{i=1}^{n} |\\bar{a} - a_i|, \\quad \\delta a = \\frac{\\Delta a_{\\text{mean}}}{\\bar{a}}',
    plainText: 'ā = (Σa_i)/n; Δa_mean = (Σ|ā - a_i|)/n; Relative error = Δa_mean / ā',
    explanation: {
      en: 'Repeating a measurement n times reduces random error. The best estimate is the arithmetic mean ā, and the average magnitude of deviation from the mean gives the mean absolute error Δa_mean.',
      hi: 'किसी राशि के n मापनों का समांतर माध्य सर्वश्रेष्ठ मान होता है तथा माध्य से सभी विचलनों के परिमाण का औसत माध्य निरपेक्ष त्रुटि देता है।',
    },
    variables: [
      { symbol: 'a_i', meaning: { en: 'ith individual reading (i = 1 to n)', hi: 'iवाँ व्यक्तिगत प्रेक्षण' }, unit: 'Same as a' },
      { symbol: 'n', meaning: { en: 'Total number of readings', hi: 'कुल मापनों की संख्या' }, unit: 'Count' },
      { symbol: '\\bar{a}', meaning: { en: 'Arithmetic mean (best value)', hi: 'समांतर माध्य (सर्वोत्तम मान)' }, unit: 'Same as a' },
      { symbol: '\\Delta a_{\\text{mean}}', meaning: { en: 'Mean absolute error', hi: 'माध्य निरपेक्ष त्रुटि' }, unit: 'Same as a' },
      { symbol: '\\delta a', meaning: { en: 'Relative (fractional) error', hi: 'सापेक्ष त्रुटि' }, unit: 'Dimensionless' },
    ],
    siUnit: 'Same as measured quantity',
    dimensionalFormula: '[M^0 L^0 T^0] (for relative error)',
    conditionsOfApplicability: {
      en: 'Applies when systematic errors are already eliminated and multiple repeated readings are taken under identical conditions.',
      hi: 'जब क्रमबद्ध त्रुटियाँ हटा दी गई हों और समान परिस्थितियों में अनेक पाठ्यांक लिए गए हों।',
    },
    whenToUse: {
      en: 'When a table of 4 or 5 measured readings (e.g., refractive index or pendulum time period) is given to find percentage error.',
      hi: 'जब अपवर्तनांक या लोलक आवर्तकाल के 4-5 पाठ्यांक देकर प्रतिशत त्रुटि पूछी जाए।',
    },
    example: {
      problem: {
        en: 'Measured refractive indices are $1.50, 1.52, 1.48, 1.50$. Find percentage error.',
        hi: 'अपवर्तनांक के प्रेक्षण $1.50, 1.52, 1.48, 1.50$ हैं। प्रतिशत त्रुटि बताएं।',
      },
      solution: {
        en: '$\\bar{n} = 1.50$; deviations $|\\Delta n| = 0, 0.02, 0.02, 0 \\implies \\Delta n_{\\text{mean}} = 0.01$. Percentage error $= \\frac{0.01}{1.50}\\times 100\\% = 0.67\\%$.',
        hi: 'माध्य $= 1.50$, माध्य निरपेक्ष त्रुटि $= 0.01$, अतः प्रतिशत त्रुटि $= 0.67\\%$।',
      },
    },
    shortcuts: {
      en: ['Always take |ā - a_i| positive; never let negative and positive deviations cancel out!'],
      hi: ['माध्य निरपेक्ष त्रुटि में सदैव प्रत्येक विचलन का धनात्मक परिमाण लें।'],
    },
    commonMistakes: {
      en: ['Averaging signed deviations (ā - a_i), which always sums to zero!'],
      hi: ['बिना मापांक लिए चिन्ह सहित विचलनों को जोड़ देना (जो हमेशा शून्य आएगा)।'],
    },
    specialCases: {
      en: ['Increasing sample size N times reduces random error in the mean by 1/√N (or ~1/N range).'],
      hi: ['प्रेक्षणों की संख्या बढ़ाने से यादृच्छिक त्रुटि कम होती है।'],
    },
    relatedFormulaIds: ['f-01-01'],
  },

  // ================= UNIT 2: KINEMATICS =================
  {
    id: 'f-02-01',
    chapterId: 'unit-02',
    topic: { en: 'Uniformly Accelerated Motion', hi: 'एकसमान त्वरित गति' },
    name: { en: 'Equations of Kinematics & nth Second Distance', hi: 'गतिकी के समीकरण एवं nवें सेकंड की दूरी' },
    latex: 'v = u + at, \\quad s = ut + \\frac{1}{2}at^2, \\quad v^2 - u^2 = 2as, \\quad s_n = u + \\frac{a}{2}(2n - 1)',
    plainText: 'v = u + at; s = ut + ½at²; v² - u² = 2as; s_n = u + (a/2)(2n - 1)',
    explanation: {
      en: 'These equations describe 1D motion under constant acceleration. The nth second displacement s_n gives the displacement travelled strictly during the time interval from (n-1) to n seconds.',
      hi: 'ये समीकरण नियत त्वरण के अधीन एकविमीय गति को व्यक्त करते हैं। s_n केवल nवें सेकंड में तय किए गए विस्थापन को दर्शाता है।',
    },
    variables: [
      { symbol: 'u, v', meaning: { en: 'Initial and final velocity', hi: 'प्रारंभिक व अंतिम वेग' }, unit: 'm/s' },
      { symbol: 'a', meaning: { en: 'Constant acceleration', hi: 'नियत त्वरण' }, unit: 'm/s²' },
      { symbol: 't', meaning: { en: 'Time interval', hi: 'समय अंतराल' }, unit: 's' },
      { symbol: 's', meaning: { en: 'Total displacement in time t', hi: 't समय में कुल विस्थापन' }, unit: 'm' },
      { symbol: 's_n, n', meaning: { en: 'Displacement during the nth second', hi: 'nवें सेकंड में विस्थापन' }, unit: 'm, Integer' },
    ],
    siUnit: 'm (for displacement)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Valid ONLY when acceleration is strictly constant in magnitude and direction along a straight line (or component-wise).',
      hi: 'केवल तभी मान्य जब त्वरण परिमाण और दिशा में पूर्णतः नियत हो।',
    },
    whenToUse: {
      en: 'Use for braking distance, Galileo odd-number ratios, and uniformly accelerated trains/cars.',
      hi: 'ब्रेक लगाने की दूरी, और नियत त्वरण वाली कार/ट्रेन के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A body starts from rest with constant acceleration. Find the ratio of distances covered in 1st, 2nd, and 3rd seconds.',
        hi: 'विरामावस्था से नियत त्वरण से चलती वस्तु द्वारा प्रथम, द्वितीय एवं तृतीय सेकंड में तय दूरियों का अनुपात बताएं।',
      },
      solution: {
        en: 'With $u=0$, $s_n \\propto (2n-1)$, so $s_1 : s_2 : s_3 = 1 : 3 : 5$ (Galileo’s law of odd numbers).',
        hi: '$u=0$ के लिए $s_n \\propto (2n-1)$, अतः अनुपात $1 : 3 : 5$ होगा।',
      },
    },
    shortcuts: {
      en: ['Average velocity for constant acceleration = (u + v)/2, so s = ((u+v)/2)·t saves time!'],
      hi: ['नियत त्वरण के लिए औसत वेग = (u+v)/2 होता है, इससे कई प्रश्न जल्दी हल होते हैं।'],
    },
    commonMistakes: {
      en: ['Using s_n when particle reverses direction during the nth second (displacement ≠ distance).'],
      hi: ['जब कण दिशा बदलता है, तो विस्थापन और दूरी समान नहीं रहते।'],
    },
    specialCases: {
      en: ['Stopping distance s = u² / (2a) ∝ u². Doubling speed quadruples stopping distance.'],
      hi: ['रुकने की दूरी s ∝ u², अर्थात चाल दोगुनी करने पर दूरी चार गुनी हो जाती है।'],
    },
    relatedFormulaIds: ['f-02-02', 'f-02-03'],
  },
  {
    id: 'f-02-02',
    chapterId: 'unit-02',
    topic: { en: 'Calculus in Kinematics', hi: 'गतिकी में अवकलन व समाकलन' },
    name: { en: 'Instantaneous Velocity & Acceleration', hi: 'तात्क्षणिक वेग एवं त्वरण' },
    latex: 'v = \\frac{dx}{dt}, \\quad a = \\frac{dv}{dt} = \\frac{d^2x}{dt^2} = v\\frac{dv}{dx}',
    plainText: 'v = dx/dt; a = dv/dt = v(dv/dx)',
    explanation: {
      en: 'Instantaneous velocity is the time derivative of position (slope of x-t graph), while instantaneous acceleration is the time derivative of velocity (slope of v-t graph) or v(dv/dx) when velocity is given as a function of position.',
      hi: 'स्थिति के समय के सापेक्ष अवकलन से तात्क्षणिक वेग मिलता है तथा वेग के अवकलन से तात्क्षणिक त्वरण मिलता है। जब वेग स्थिति का फलन हो तो a = v(dv/dx) उपयोग होता है।',
    },
    variables: [
      { symbol: 'x, t', meaning: { en: 'Position coordinate and time', hi: 'स्थिति निर्देशांक व समय' }, unit: 'm, s' },
      { symbol: 'v', meaning: { en: 'Instantaneous velocity (dx/dt)', hi: 'तात्क्षणिक वेग (dx/dt)' }, unit: 'm/s' },
      { symbol: 'a', meaning: { en: 'Instantaneous acceleration', hi: 'तात्क्षणिक त्वरण' }, unit: 'm/s²' },
    ],
    siUnit: 'm/s (v), m/s² (a)',
    dimensionalFormula: '[M^0 L^1 T^-1] (v), [M^0 L^1 T^-2] (a)',
    conditionsOfApplicability: {
      en: 'Universally valid for ANY 1D motion (uniform or non-uniform acceleration), provided x(t) or v(x) is differentiable.',
      hi: 'सभी प्रकार की 1D गति (नियत या परिवर्ती त्वरण) के लिए सदैव मान्य।',
    },
    whenToUse: {
      en: 'Use whenever acceleration varies with time or position (non-uniform acceleration) or with kinematics graphs.',
      hi: 'जब त्वरण समय या स्थिति के साथ परिवर्तित हो रहा हो या ग्राफ प्रश्न हों।',
    },
    example: {
      problem: {
        en: 'If $x = 3t^2 - 2t + 5$, find instantaneous velocity at $t = 2\\text{ s}$.',
        hi: 'यदि $x = 3t^2 - 2t + 5$ हो, तो $t = 2\\text{ s}$ पर तात्क्षणिक वेग ज्ञात करें।',
      },
      solution: {
        en: '$v = \\frac{dx}{dt} = 6t - 2$. At $t = 2$, $v = 6(2) - 2 = 10\\text{ m/s}$.',
        hi: '$v = 6t - 2$; $t=2$ पर $v = 10\\text{ m/s}$।',
      },
    },
    shortcuts: {
      en: ['Area under v-t curve = displacement (signed) / distance (unsigned); area under a-t curve = Δv.'],
      hi: ['v-t ग्राफ का क्षेत्रफल = विस्थापन, तथा a-t ग्राफ का क्षेत्रफल = वेग में परिवर्तन।'],
    },
    commonMistakes: {
      en: ['Applying v = u + at when a is a function of t or x.'],
      hi: ['परिवर्ती त्वरण में सीधे v = u + at लगा देना।'],
    },
    specialCases: {
      en: ['If t = αx² + βx, acceleration a = -2αv³.'],
      hi: ['यदि t = αx² + βx हो तो मंदन a = -2αv³ होता है।'],
    },
    relatedFormulaIds: ['f-02-01', 'f-02-05'],
  },
  {
    id: 'f-02-03',
    chapterId: 'unit-02',
    topic: { en: 'Motion Under Gravity', hi: 'गुरुत्व के अधीन गति' },
    name: { en: 'Average Speed & Vertical Projection', hi: 'औसत चाल एवं ऊर्ध्वाधर प्रक्षेपण' },
    latex: 'v_{\\text{avg}} = \\frac{\\text{Total Distance}}{\\text{Total Time}}, \\quad H_{\\max} = \\frac{u^2}{2g}, \\quad T = \\frac{2u}{g}',
    plainText: 'v_avg = Total Distance / Total Time; H_max = u²/(2g); T = 2u/g',
    explanation: {
      en: 'For a body projected vertically upwards with speed u, it reaches maximum height u²/(2g) in time u/g and returns in total time 2u/g. Average speed uses total path distance, whereas average velocity uses net displacement.',
      hi: 'ऊर्ध्वाधर ऊपर फेंकी गई वस्तु अधिकतम ऊँचाई u²/(2g) तक पहुँचती है और कुल 2u/g समय में वापस लौटती है। औसत चाल में कुल दूरी तथा औसत वेग में कुल विस्थापन लिया जाता है।',
    },
    variables: [
      { symbol: 'v_{\\text{avg}}', meaning: { en: 'Average speed over path', hi: 'पूरी यात्रा की औसत चाल' }, unit: 'm/s' },
      { symbol: 'u', meaning: { en: 'Initial upward projection speed', hi: 'प्रारंभिक ऊर्ध्वाधर चाल' }, unit: 'm/s' },
      { symbol: 'g', meaning: { en: 'Acceleration due to gravity (9.8 m/s²)', hi: 'गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'm/s²' },
      { symbol: 'H_{\\max}', meaning: { en: 'Maximum height reached', hi: 'अधिकतम ऊँचाई' }, unit: 'm' },
      { symbol: 'T', meaning: { en: 'Total time of flight (up + down)', hi: 'कुल उड्डयन काल' }, unit: 's' },
    ],
    siUnit: 'm/s, m, s',
    dimensionalFormula: '[M^0 L^1 T^-1], [M^0 L^1 T^0], [M^0 L^0 T^1]',
    conditionsOfApplicability: {
      en: 'H_max and T formulas hold near Earth’s surface (h ≪ R) neglecting air resistance, returning to the launch level.',
      hi: 'पृथ्वी सतह के निकट (h ≪ R), वायु प्रतिरोध नगण्य तथा समान स्तर पर लौटने पर लागू।',
    },
    whenToUse: {
      en: 'Use for 1D vertical tosses and equal-distance/equal-time average speed NEET numericals.',
      hi: 'ऊर्ध्वाधर उछाल तथा औसत चाल के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A car travels first half distance at $40\\text{ km/h}$ and second half at $60\\text{ km/h}$. Find average speed.',
        hi: 'एक कार आधी दूरी $40\\text{ km/h}$ और शेष आधी $60\\text{ km/h}$ से तय करती है। औसत चाल ज्ञात करें।',
      },
      solution: {
        en: 'For equal distances, harmonic mean: $v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2} = \\frac{2 \\times 40 \\times 60}{100} = 48\\text{ km/h}$.',
        hi: 'समान दूरी के लिए $v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2} = 48\\text{ km/h}$।',
      },
    },
    shortcuts: {
      en: ['Equal distances: harmonic mean 2v1v2/(v1+v2). Equal time intervals: arithmetic mean (v1+v2)/2.'],
      hi: ['समान दूरी: 2v1v2/(v1+v2); समान समय: (v1+v2)/2।'],
    },
    commonMistakes: {
      en: ['Taking arithmetic mean (40+60)/2 = 50 km/h when distances are equal.'],
      hi: ['समान दूरी वाले प्रश्न में भी (v1+v2)/2 लगा देना।'],
    },
    specialCases: {
      en: ['In presence of constant air drag, time of ascent < time of descent.'],
      hi: ['वायु प्रतिरोध होने पर ऊपर जाने का समय नीचे आने से कम होता है।'],
    },
    relatedFormulaIds: ['f-02-01', 'f-02-05'],
  },
  {
    id: 'f-02-04',
    chapterId: 'unit-02',
    topic: { en: 'Vectors', hi: 'सदिश विश्लेषण' },
    name: { en: 'Vector Resultant, Dot & Cross Product', hi: 'सदिश परिणामी, अदिश व सदिश गुणनफल' },
    latex: 'R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}, \\quad \\vec{A}\\cdot\\vec{B} = AB\\cos\\theta, \\quad |\\vec{A}\\times\\vec{B}| = AB\\sin\\theta',
    plainText: 'R = √(A² + B² + 2AB cosθ); A·B = AB cosθ; |A×B| = AB sinθ',
    explanation: {
      en: 'Two vectors inclined at angle θ combine to give resultant R. Dot product gives a scalar (used for angle & work), while cross product gives an axial vector perpendicular to both A and B (used for torque & angular momentum).',
      hi: 'θ कोण पर झुके दो सदिशों का परिणामी R होता है। अदिश गुणनफल (A·B) कार्य और कोण निकालने तथा सदिश गुणनफल (A×B) बल आघूर्ण आदि में उपयोगी है।',
    },
    variables: [
      { symbol: '\\vec{A}, \\vec{B}', meaning: { en: 'Two vectors being combined', hi: 'दो सदिश' }, unit: 'Vector unit' },
      { symbol: 'A, B', meaning: { en: 'Magnitudes of vectors A and B', hi: 'सदिशों A व B के परिमाण' }, unit: 'Same unit' },
      { symbol: 'R', meaning: { en: 'Magnitude of resultant vector (A+B)', hi: 'परिणामी सदिश का परिमाण' }, unit: 'Same as A, B' },
      { symbol: '\\theta', meaning: { en: 'Angle between A and B (tail-to-tail)', hi: 'A व B के बीच का कोण' }, unit: 'rad or deg' },
    ],
    siUnit: 'Depends on vectors',
    dimensionalFormula: '[M^0 L^0 T^0] (for cosθ, sinθ)',
    conditionsOfApplicability: {
      en: 'For resultant R, both vectors A and B must represent the same physical quantity and θ must be measured tail-to-tail (0 ≤ θ ≤ 180°).',
      hi: 'परिणामी R हेतु दोनों सदिश एक ही भौतिक राशि के होने चाहिए व कोण θ पूँछ-से-पूँछ मिलाकर मापा जाना चाहिए।',
    },
    whenToUse: {
      en: 'Use to check orthogonality (A·B = 0), find angle between vectors, or compute relative velocity magnitudes.',
      hi: 'दो सदिशों की लंबवतता (A·B = 0) जाँचने या परिणामी निकालने में।',
    },
    example: {
      problem: {
        en: 'If $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$, find the angle between $\\vec{A}$ and $\\vec{B}$.',
        hi: 'यदि $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$ हो, तो $\\vec{A}$ व $\\vec{B}$ के बीच कोण बताएं।',
      },
      solution: {
        en: '$A^2 + B^2 + 2AB\\cos\\theta = A^2 + B^2 - 2AB\\cos\\theta \\implies 4AB\\cos\\theta = 0 \\implies \\theta = 90^\\circ$.',
        hi: '$\\cos\\theta = 0 \\implies \\theta = 90^\\circ$।',
      },
    },
    shortcuts: {
      en: ['If |A| = |B| = a, then |A + B| = 2a cos(θ/2) and |A - B| = 2a sin(θ/2).'],
      hi: ['यदि दोनों सदिशों का परिमाण a समान हो, तो |A+B| = 2a cos(θ/2) होता है।'],
    },
    commonMistakes: {
      en: ['Taking angle head-to-tail instead of tail-to-tail when computing θ.'],
      hi: ['सदिशों के बीच कोण हमेशा पूँछ से पूँछ (tail-to-tail) मिलाकर मापें।'],
    },
    specialCases: {
      en: ['If |A × B| = √3 (A · B), then tanθ = √3 ⇒ θ = 60°.'],
      hi: ['यदि |A × B| = A · B हो तो θ = 45° होता है।'],
    },
    relatedFormulaIds: ['f-02-05', 'f-02-07'],
  },
  {
    id: 'f-02-05',
    chapterId: 'unit-02',
    topic: { en: 'Projectile Motion', hi: 'प्रक्षेप्य गति' },
    name: { en: 'Oblique Projectile Time, Max Height, Range & Trajectory', hi: 'तिर्यक प्रक्षेप्य का उड्डयन काल, ऊँचाई, परास व पथ' },
    latex: 'T = \\frac{2u\\sin\\theta}{g}, \\quad H = \\frac{u^2\\sin^2\\theta}{2g}, \\quad R = \\frac{u^2\\sin 2\\theta}{g}, \\quad y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}',
    plainText: 'T = 2u sinθ / g; H = u² sin²θ / (2g); R = u² sin2θ / g',
    explanation: {
      en: 'Ground-to-ground oblique projectile motion combines uniform horizontal velocity (u cosθ) with uniformly accelerated vertical motion (g downward), tracing a parabolic trajectory.',
      hi: 'प्रक्षेप्य गति में क्षैतिज वेग (u cosθ) नियत रहता है जबकि ऊर्ध्वाधर दिशा में गुरुत्वीय त्वरण (g) कार्य करता है, जिससे पथ परवलयाकार होता है।',
    },
    variables: [
      { symbol: 'u, \\theta', meaning: { en: 'Launch speed & angle with horizontal', hi: 'प्रक्षेपण चाल व क्षैतिज कोण' }, unit: 'm/s, deg/rad' },
      { symbol: 'T, H, R', meaning: { en: 'Time of flight, max height, horizontal range', hi: 'उड्डयन काल, अधिकतम ऊँचाई, परास' }, unit: 's, m, m' },
      { symbol: 'x, y', meaning: { en: 'Horizontal & vertical coordinates', hi: 'क्षैतिज व ऊर्ध्वाधर निर्देशांक' }, unit: 'm' },
      { symbol: 'g', meaning: { en: 'Acceleration due to gravity (9.8 m/s²)', hi: 'गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'm/s²' },
    ],
    siUnit: 's (T), m (H, R)',
    dimensionalFormula: '[M^0 L^0 T^1] (T), [M^0 L^1 T^0] (H, R)',
    conditionsOfApplicability: {
      en: 'Applies to launch and landing at the SAME horizontal level under uniform g, neglecting air drag and Earth curvature.',
      hi: 'समान क्षैतिज तल पर प्रक्षेपण व गिरने, एकसमान g तथा वायु प्रतिरोध नगण्य होने पर लागू।',
    },
    whenToUse: {
      en: 'For oblique launch from level ground, highest-point speed/KE, and complementary angle range comparisons.',
      hi: 'क्षैतिज से θ कोण पर फेंके गए प्रक्षेप्य के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'At what angle of projection is horizontal range equal to maximum height ($R = H$)?',
        hi: 'किस प्रक्षेपण कोण पर क्षैतिज परास अधिकतम ऊँचाई के बराबर ($R = H$) होती है?',
      },
      solution: {
        en: 'Using $R\\tan\\theta = 4H$: setting $R = H$ gives $\\tan\\theta = 4 \\implies \\theta = \\tan^{-1}(4)$.',
        hi: '$R\\tan\\theta = 4H$ से, $R=H \\implies \\tan\\theta = 4 \\implies \\theta = \\tan^{-1}(4)$।',
      },
    },
    shortcuts: {
      en: ['R tanθ = 4H and R_max = u²/g at θ = 45°. Complementary angles θ and (90°-θ) give identical R with R = 4√(H1 H2).'],
      hi: ['R tanθ = 4H तथा पूरक कोणों θ व (90°-θ) के लिए परास R समान व R = 4√(H1 H2) होता है।'],
    },
    commonMistakes: {
      en: ['Taking angle with vertical instead of horizontal (if angle α is with vertical, horizontal angle θ = 90° - α!).'],
      hi: ['ऊर्ध्वाधर से दिए गए कोण को ही क्षैतिज कोण θ मान लेना।'],
    },
    specialCases: {
      en: ['Speed at highest point = u cosθ; KE at top = K_initial cos²θ.'],
      hi: ['उच्चतम बिंदु पर गतिज ऊर्जा = प्रारंभिक गतिज ऊर्जा × cos²θ।'],
    },
    relatedFormulaIds: ['f-02-04', 'f-02-08'],
  },
  {
    id: 'f-02-06',
    chapterId: 'unit-02',
    topic: { en: 'Uniform Circular Motion', hi: 'एकसमान वृत्तीय गति' },
    name: { en: 'Angular Speed & Centripetal Acceleration', hi: 'कोणीय चाल एवं अभिकेंद्रीय त्वरण' },
    latex: 'v = \\omega r, \\quad a_c = \\frac{v^2}{r} = \\omega^2 r = \\omega v',
    plainText: 'v = ωr; a_c = v²/r = ω²r = ωv',
    explanation: {
      en: 'In uniform circular motion, speed is constant while velocity direction continuously changes due to centripetal acceleration directed towards the centre of the circle.',
      hi: 'एकसमान वृत्तीय गति में चाल नियत रहती है, परंतु केंद्र की ओर लगने वाले अभिकेंद्रीय त्वरण के कारण वेग की दिशा लगातार बदलती रहती है।',
    },
    variables: [
      { symbol: 'v', meaning: { en: 'Tangential linear speed', hi: 'स्पर्शरेखीय चाल' }, unit: 'm/s' },
      { symbol: '\\omega', meaning: { en: 'Angular speed (= 2πf)', hi: 'कोणीय चाल (= 2πf)' }, unit: 'rad/s' },
      { symbol: 'r', meaning: { en: 'Radius of circular path', hi: 'वृत्तीय पथ की त्रिज्या' }, unit: 'm' },
      { symbol: 'a_c', meaning: { en: 'Centripetal acceleration (toward centre)', hi: 'अभिकेंद्रीय त्वरण' }, unit: 'm/s²' },
    ],
    siUnit: 'm/s² (for a_c)',
    dimensionalFormula: '[M^0 L^1 T^-2]',
    conditionsOfApplicability: {
      en: 'Instantaneous relation a_c = v²/r applies to any curved path of instantaneous radius of curvature r.',
      hi: 'किसी भी वृत्तीय या तात्क्षणिक वक्रता त्रिज्या r वाले पथ पर सदैव लागू।',
    },
    whenToUse: {
      en: 'Whenever a particle moves along a circle or curved path of radius r.',
      hi: 'जब कोई कण r त्रिज्या के वृत्ताकार पथ पर गति करे।',
    },
    example: {
      problem: {
        en: 'A particle revolves in a circle of radius $0.5\\text{ m}$ at $120\\text{ rpm}$. Find centripetal acceleration.',
        hi: 'एक कण $0.5\\text{ m}$ त्रिज्या के वृत्त में $120\\text{ rpm}$ से घूम रहा है। अभिकेंद्रीय त्वरण ज्ञात करें।',
      },
      solution: {
        en: '$f = 120/60 = 2\\text{ Hz} \\implies \\omega = 2\\pi(2) = 4\\pi\\text{ rad/s}$. $a_c = \\omega^2 r = (4\\pi)^2(0.5) = 8\\pi^2\\text{ m/s}^2$.',
        hi: '$\\omega = 4\\pi\\text{ rad/s}$, अतः $a_c = 16\\pi^2 \\times 0.5 = 8\\pi^2\\text{ m/s}^2$।',
      },
    },
    shortcuts: {
      en: ['Convert rpm to rad/s quickly: ω = (2π × rpm) / 60.'],
      hi: ['rpm को rad/s में बदलने के लिए (2π × rpm)/60 का उपयोग करें।'],
    },
    commonMistakes: {
      en: ['Saying acceleration is zero in uniform circular motion because speed is constant.'],
      hi: ['चाल नियत होने के कारण त्वरण को शून्य मान लेना (वेग सदिश बदलता है)।'],
    },
    specialCases: {
      en: ['In non-uniform circular motion, net acceleration a_net = √(a_c² + a_t²) where a_t = dv/dt.'],
      hi: ['असमान वृत्तीय गति में कुल त्वरण = √(a_c² + a_t²)।'],
    },
    relatedFormulaIds: ['f-03-05'],
  },
  {
    id: 'f-02-07',
    chapterId: 'unit-02',
    topic: { en: 'Relative Velocity', hi: 'आपेक्षिक वेग' },
    name: { en: 'Relative Velocity & River-Boat Crossing', hi: 'आपेक्षिक वेग एवं नदी-नाव पार करना' },
    latex: '\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B, \\qquad t_{\\min} = \\frac{d}{v_b}, \\qquad t_{\\text{shortest path}} = \\frac{d}{\\sqrt{v_b^2 - v_r^2}}',
    plainText: 'v_AB = v_A - v_B; t_min = d/v_b; t_shortest_path = d/√(v_b² - v_r²)',
    explanation: {
      en: 'Relative velocity of A with respect to B is the vector difference v_A - v_B. To cross a river of width d in MINIMUM time, the swimmer aims straight perpendicular to current (t_min = d/v_b); for ZERO drift (shortest path), aim upstream at angle θ where sinθ = v_r / v_b.',
      hi: 'B के सापेक्ष A का वेग सदिश अंतर v_A - v_B होता है। नदी को न्यूनतम समय में पार करने हेतु धारा के लंबवत तैरें (t_min = d/v_b); शून्य अपवाह (न्यूनतम पथ) हेतु धारा के विपरीत θ कोण पर तैरें जहाँ sinθ = v_r/v_b।',
    },
    variables: [
      { symbol: '\\vec{v}_{AB}', meaning: { en: 'Velocity of A relative to B', hi: 'B के सापेक्ष A का वेग' }, unit: 'm/s' },
      { symbol: '\\vec{v}_A, \\vec{v}_B', meaning: { en: 'Velocities of A and B relative to ground', hi: 'पृथ्वी के सापेक्ष A व B के वेग' }, unit: 'm/s' },
      { symbol: 'v_b, v_r', meaning: { en: 'Boat speed in still water & river current speed', hi: 'शांत जल में नाव चाल व नदी वेग' }, unit: 'm/s' },
      { symbol: 'd', meaning: { en: 'Width of river', hi: 'नदी की चौड़ाई' }, unit: 'm' },
      { symbol: 't_{\\min}, t_{\\text{short}}', meaning: { en: 'Min crossing time & shortest-path time', hi: 'न्यूनतम समय व न्यूनतम पथ समय' }, unit: 's' },
    ],
    siUnit: 'm/s (velocity), s (time)',
    dimensionalFormula: '[M^0 L^1 T^-1] (v)',
    conditionsOfApplicability: {
      en: 'Shortest-path zero drift is possible ONLY when boat speed in still water exceeds river speed (v_b > v_r).',
      hi: 'शून्य अपवाह (न्यूनतम पथ) केवल तभी संभव है जब नाव की चाल नदी की चाल से अधिक (v_b > v_r) हो।',
    },
    whenToUse: {
      en: 'For river-boat crossing, rain-umbrella angle (tanθ = v_man / v_rain), and overtaking trains.',
      hi: 'नदी-नाव, वर्षा-छाता कोण तथा दो गाड़ियों के आपेक्षिक वेग प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Rain falls vertically at $3\\text{ m/s}$ while a cyclist rides horizontally at $4\\text{ m/s}$. Find speed of rain relative to cyclist.',
        hi: 'वर्षा ऊर्ध्वाधर नीचे $3\\text{ m/s}$ से गिर रही है और साइकिल सवार $4\\text{ m/s}$ से क्षैतिज चलता है। सवार के सापेक्ष वर्षा की चाल बताएं।',
      },
      solution: {
        en: '$|\\vec{v}_{rc}| = \\sqrt{3^2 + 4^2} = 5\\text{ m/s}$, inclined at $\\tan\\theta = 4/3$ ($53^\\circ$) to vertical.',
        hi: '$v_{rc} = \\sqrt{3^2 + 4^2} = 5\\text{ m/s}$।',
      },
    },
    shortcuts: {
      en: ['In minimum-time crossing (θ=0), drift along river is simply x = v_r × (d / v_b).'],
      hi: ['न्यूनतम समय में पार करने पर अपवाह x = v_r × (d / v_b) होता है।'],
    },
    commonMistakes: {
      en: ['Aiming upstream for minimum time instead of aiming straight perpendicular to the banks!'],
      hi: ['न्यूनतम समय के लिए भी धारा के विरुद्ध तिरछा तैरना (न्यूनतम समय हमेशा सीधा लंबवत तैरने पर लगता है)।'],
    },
    specialCases: {
      en: ['Two bodies dropped/thrown under gravity have zero relative acceleration (a_rel = g - g = 0), so relative path is a straight line!'],
      hi: ['गुरुत्व के अधीन दो कणों का आपेक्षिक त्वरण शून्य होता है अतः आपेक्षिक पथ सरल रेखा होती है।'],
    },
    relatedFormulaIds: ['f-02-04'],
  },
  {
    id: 'f-02-08',
    chapterId: 'unit-02',
    topic: { en: 'Projectile from Height', hi: 'ऊँचाई से क्षैतिज प्रक्षेपण' },
    name: { en: 'Horizontal Projectile from Tower Height h', hi: 'h ऊँचाई के टावर से क्षैतिज प्रक्षेपण' },
    latex: 't = \\sqrt{\\frac{2h}{g}}, \\qquad R = u\\sqrt{\\frac{2h}{g}}, \\qquad v = \\sqrt{u^2 + 2gh}',
    plainText: 't = √(2h/g); R = u √(2h/g); v_impact = √(u² + 2gh)',
    explanation: {
      en: 'A body projected horizontally with speed u from height h starts with zero initial vertical velocity (u_y = 0), so time to hit ground equals free-fall time √(2h/g), completely independent of u!',
      hi: 'h ऊँचाई से क्षैतिज फेंकी गई वस्तु का प्रारंभिक ऊर्ध्वाधर वेग शून्य होता है, अतः पृथ्वी पर गिरने का समय √(2h/g) प्रारंभिक क्षैतिज वेग u से स्वतंत्र होता है।',
    },
    variables: [
      { symbol: 'h, u', meaning: { en: 'Tower height and horizontal launch speed', hi: 'टावर की ऊँचाई व क्षैतिज चाल' }, unit: 'm, m/s' },
      { symbol: 't, R', meaning: { en: 'Time to hit ground & horizontal range', hi: 'जमीन पर पहुँचने का समय व क्षैतिज परास' }, unit: 's, m' },
      { symbol: 'v, g', meaning: { en: 'Landing speed & gravity (g = 9.8 m/s²)', hi: 'टकराने की चाल व गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'm/s, m/s²' },
    ],
    siUnit: 's (t), m (R), m/s (v)',
    dimensionalFormula: '[M^0 L^0 T^1] (t), [M^0 L^1 T^0] (R)',
    conditionsOfApplicability: {
      en: 'Valid when initial velocity is strictly horizontal (θ = 0°) over flat ground under constant g without air drag.',
      hi: 'केवल तभी मान्य जब प्रारंभिक वेग पूर्णतः क्षैतिज हो और वायु प्रतिरोध न हो।',
    },
    whenToUse: {
      en: 'For bombs dropped from flying aeroplanes, balls rolling off horizontal tables, and stones thrown horizontally from cliffs.',
      hi: 'विमान से गिराए गए पैकेट, मेज से गिरती गेंद या पहाड़ी से क्षैतिज फेंके गए पत्थर के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'An aeroplane flying horizontally at $100\\text{ m/s}$ at height $500\\text{ m}$ drops a food packet ($g=10\\text{ m/s}^2$). Find horizontal distance ahead of release point where it lands.',
        hi: '$500\\text{ m}$ ऊँचाई पर $100\\text{ m/s}$ से क्षैतिज उड़ते विमान से एक पैकेट छोड़ा जाता है। यह कितनी क्षैतिज दूरी पर गिरेगा?',
      },
      solution: {
        en: '$t = \\sqrt{\\frac{2\\times 500}{10}} = 10\\text{ s}$. Horizontal range $R = 100 \\times 10 = 1000\\text{ m} = 1\\text{ km}$.',
        hi: '$t = \\sqrt{1000/10} = 10\\text{ s}$, अतः क्षैतिज दूरी $R = 100 \\times 10 = 1000\\text{ m}$।',
      },
    },
    shortcuts: {
      en: ['A bullet fired horizontally and a bullet dropped simultaneously from the SAME height hit the ground at the EXACT same instant!'],
      hi: ['समान ऊँचाई से क्षैतिज दागी गई गोली और छोड़ी गई गोली ठीक एक साथ जमीन पर गिरती हैं।'],
    },
    commonMistakes: {
      en: ['Thinking larger horizontal speed u changes time of flight t = √(2h/g).'],
      hi: ['अधिक क्षैतिज वेग से गिरने का समय कम या ज्यादा हो जाएगा ऐसा समझ लेना।'],
    },
    specialCases: {
      en: ['Impact angle with horizontal satisfies tanα = (gt)/u = √(2gh)/u.'],
      hi: ['जमीन से टकराने पर क्षैतिज से कोण tanα = √(2gh)/u होता है।'],
    },
    relatedFormulaIds: ['f-02-05'],
  },

  // ================= UNIT 3: LAWS OF MOTION =================
  {
    id: 'f-03-01',
    chapterId: 'unit-03',
    topic: { en: 'Newton’s Second Law & Impulse', hi: 'न्यूटन का द्वितीय नियम एवं आवेग' },
    name: { en: 'Force, Momentum Rate & Impulse-Momentum Theorem', hi: 'बल, संवेग परिवर्तन दर एवं आवेग-संवेग प्रमेय' },
    latex: '\\vec{F}_{\\text{net}} = \\frac{d\\vec{p}}{dt} = m\\vec{a}, \\quad \\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p} = m(\\vec{v} - \\vec{u})',
    plainText: 'F_net = dp/dt = ma; J = ∫F dt = Δp = m(v - u)',
    explanation: {
      en: 'Net external force equals the rate of change of linear momentum. Impulse J is the product of force and duration (area under F-t graph), equal to total change in linear momentum.',
      hi: 'कुल बाह्य बल रेखीय संवेग परिवर्तन की दर के बराबर होता है। आवेग J बल और समय के गुणनफल (F-t ग्राफ का क्षेत्रफल) तथा कुल संवेग परिवर्तन के बराबर होता है।',
    },
    variables: [
      { symbol: '\\vec{F}_{\\text{net}}, t', meaning: { en: 'Net external force & time', hi: 'कुल बाह्य बल व समय' }, unit: 'N, s' },
      { symbol: 'm, \\vec{a}', meaning: { en: 'Mass & linear acceleration', hi: 'द्रव्यमान व त्वरण' }, unit: 'kg, m/s²' },
      { symbol: '\\vec{p}, \\vec{u}, \\vec{v}', meaning: { en: 'Momentum, initial & final velocities', hi: 'संवेग, प्रारंभिक व अंतिम वेग' }, unit: 'kg·m/s, m/s' },
      { symbol: '\\vec{J}', meaning: { en: 'Impulse imparted', hi: 'प्रदत्त आवेग' }, unit: 'N·s' },
    ],
    siUnit: 'N (Force), N·s (Impulse)',
    dimensionalFormula: '[M^1 L^1 T^-2] (F), [M^1 L^1 T^-1] (J)',
    conditionsOfApplicability: {
      en: 'F = ma requires constant mass in an inertial reference frame; F = dp/dt holds even for variable-mass systems like rockets (F_thrust = v_rel dm/dt).',
      hi: 'F = ma जड़त्वीय निर्देश तंत्र व नियत द्रव्यमान हेतु मान्य है; परिवर्ती द्रव्यमान (रॉकेट) हेतु F = dp/dt उपयोग होता है।',
    },
    whenToUse: {
      en: 'Use for F-t graphs, bouncing balls, bullet-wall impact force, and variable-mass thrust.',
      hi: 'F-t ग्राफ, गेंद के टकराने, या बंदूक की गोलियों के बल वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A ball of mass $0.2\\text{ kg}$ strikes a wall normally at $10\\text{ m/s}$ and rebounds at the same speed in $0.04\\text{ s}$. Find average force.',
        hi: '$0.2\\text{ kg}$ की गेंद $10\\text{ m/s}$ से दीवार से लंबवत टकराकर उसी चाल से $0.04\\text{ s}$ में लौटती है। औसत बल ज्ञात करें।',
      },
      solution: {
        en: '$|\\Delta p| = 2mv = 2(0.2)(10) = 4\\text{ N}\\cdot\\text{s}$. $F_{\\text{avg}} = \\frac{\\Delta p}{\\Delta t} = \\frac{4}{0.04} = 100\\text{ N}$.',
        hi: '$\\Delta p = 2mv = 4\\text{ N}\\cdot\\text{s}$, अतः $F = 4 / 0.04 = 100\\text{ N}$।',
      },
    },
    shortcuts: {
      en: ['For n identical bullets per second rebounding vs stopping: F = n·2mv (rebound), F = n·mv (stop).'],
      hi: ['प्रति सेकंड n गोलियाँ रुकें तो F = nmv, और उसी चाल से लौटें तो F = 2nmv।'],
    },
    commonMistakes: {
      en: ['Taking Δp = mv - mv = 0 for rebound instead of mv - (-mv) = 2mv.'],
      hi: ['वापसी वेग की दिशा ऋणात्मक न लेकर Δp = 0 कर देना।'],
    },
    specialCases: {
      en: ['If ball hits wall at angle θ with normal and rebounds elastically, Δp = 2mv cosθ.'],
      hi: ['यदि अभिलंब से θ कोण पर टकराए तो Δp = 2mv cosθ होता है।'],
    },
    relatedFormulaIds: ['f-03-02', 'f-03-03'],
  },
  {
    id: 'f-03-02',
    chapterId: 'unit-03',
    topic: { en: 'Connected Bodies & Apparent Weight', hi: 'जुड़े हुए पिंड एवं आभासी भार' },
    name: { en: 'Atwood Machine & Lift Apparent Weight', hi: 'एटवुड मशीन व लिफ्ट में आभासी भार' },
    latex: 'a = \\frac{(m_2 - m_1)g}{m_1 + m_2}, \\quad T = \\frac{2m_1 m_2 g}{m_1 + m_2}, \\quad N_{\\text{lift}} = m(g \\pm a)',
    plainText: 'a = (m₂ - m₁)g / (m₁ + m₂); T = 2m₁m₂g / (m₁ + m₂); N = m(g ± a)',
    explanation: {
      en: 'For two masses connected over a smooth massless pulley, acceleration is net pulling force divided by total mass. Inside a lift accelerating up (+a) or down (-a), apparent normal reaction changes accordingly.',
      hi: 'घर्षणरहित घिरनी से जुड़े दो द्रव्यमानों का त्वरण कुल खिंचाव बल और कुल द्रव्यमान का अनुपात होता है। लिफ्ट के ऊपर (+a) या नीचे (-a) त्वरित होने पर आभासी भार बदल जाता है।',
    },
    variables: [
      { symbol: 'm_1, m_2, m', meaning: { en: 'Pulley block masses (m₂ > m₁) & person mass in lift', hi: 'घिरनी ब्लॉक व लिफ्ट में व्यक्ति का द्रव्यमान' }, unit: 'kg' },
      { symbol: 'a, g', meaning: { en: 'Acceleration & gravity (g = 9.8 m/s²)', hi: 'त्वरण व गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'm/s²' },
      { symbol: 'T', meaning: { en: 'String tension', hi: 'डोरी में तनाव' }, unit: 'N' },
      { symbol: 'N_{\\text{lift}}', meaning: { en: 'Apparent weight (+ when up accel, - when down)', hi: 'लिफ्ट में आभासी भार' }, unit: 'N' },
    ],
    siUnit: 'm/s² (a), N (T, N)',
    dimensionalFormula: '[M^0 L^1 T^-2] (a), [M^1 L^1 T^-2] (T)',
    conditionsOfApplicability: {
      en: 'Atwood formulas assume an ideal frictionless massless pulley and inextensible massless string.',
      hi: 'घिरनी घर्षणरहित व द्रव्यमानहीन तथा डोरी भारहीन व अवितान्य होनी चाहिए।',
    },
    whenToUse: {
      en: 'For pulley-block problems, contact force between pushing blocks, and elevator/lift apparent weight questions.',
      hi: 'घिरनी-ब्लॉक प्रश्नों, संपर्क बल तथा लिफ्ट में भार वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A $10\\text{ N}$ horizontal force pushes block A ($2\\text{ kg}$) which pushes block B ($3\\text{ kg}$) on a frictionless floor. Find contact force between A and B.',
        hi: '$10\\text{ N}$ का क्षैतिज बल $2\\text{ kg}$ के ब्लॉक A को धकेलता है जो $3\\text{ kg}$ के ब्लॉक B को आगे धकेलता है। दोनों के बीच संपर्क बल ज्ञात करें।',
      },
      solution: {
        en: '$a = \\frac{10}{2+3} = 2\\text{ m/s}^2$. Contact force on B $= m_B a = 3 \\times 2 = 6\\text{ N}$.',
        hi: '$a = 10/5 = 2\\text{ m/s}^2$; अतः संपर्क बल $= m_B a = 3 \\times 2 = 6\\text{ N}$।',
      },
    },
    shortcuts: {
      en: ['Always compute common acceleration a = F_net / M_total first, then isolate the trailing block.'],
      hi: ['पहले पूरे निकाय का उभयनिष्ठ त्वरण a = F_net / M_total निकालें।'],
    },
    commonMistakes: {
      en: ['Taking contact force equal to applied force 10 N, or multiplying acceleration by the wrong block mass.'],
      hi: ['गलत ब्लॉक के द्रव्यमान से गुणा कर देना।'],
    },
    specialCases: {
      en: ['In free fall (a = g downward), apparent weight N = 0 (weightlessness).'],
      hi: ['मुक्त पतन (a = g नीचे) में आभासी भार शून्य हो जाता है।'],
    },
    relatedFormulaIds: ['f-03-01', 'f-03-04', 'f-03-06'],
  },
  {
    id: 'f-03-03',
    chapterId: 'unit-03',
    topic: { en: 'Conservation of Linear Momentum', hi: 'रेखीय संवेग संरक्षण' },
    name: { en: 'Momentum Conservation & Recoil Velocity', hi: 'संवेग संरक्षण व प्रतिक्षेप वेग' },
    latex: '\\vec{F}_{\\text{ext}} = 0 \\implies \\sum m_i \\vec{v}_i = \\text{constant}, \\quad v_{\\text{recoil}} = -\\frac{m v}{M}',
    plainText: 'm₁u₁ + m₂u₂ = m₁v₁ + m₂v₂; v_gun = -(m_bullet · v_bullet) / M_gun',
    explanation: {
      en: 'When net external force on a system is zero, total linear momentum remains conserved even during explosions or internal interactions.',
      hi: 'यदि किसी निकाय पर कुल बाह्य बल शून्य हो, तो विस्फोट या आंतरिक बलों के बावजूद कुल रेखीय संवेग नियत रहता है।',
    },
    variables: [
      { symbol: '\\vec{F}_{\\text{ext}}', meaning: { en: 'External force on system', hi: 'निकाय पर बाह्य बल' }, unit: 'N' },
      { symbol: 'm_i, \\vec{v}_i', meaning: { en: 'Mass and velocity of ith particle', hi: 'iवें कण का द्रव्यमान व वेग' }, unit: 'kg, m/s' },
      { symbol: 'M, m', meaning: { en: 'Gun (heavy body) & bullet mass', hi: 'बंदूक व गोली का द्रव्यमान' }, unit: 'kg' },
      { symbol: 'v, v_{\\text{recoil}}', meaning: { en: 'Bullet speed & gun recoil velocity', hi: 'गोली की चाल व प्रतिक्षेप वेग' }, unit: 'm/s' },
    ],
    siUnit: 'kg·m/s',
    dimensionalFormula: '[M^1 L^1 T^-1]',
    conditionsOfApplicability: {
      en: 'Applies strictly when net external force along the considered axis is zero (or negligible compared to impulsive internal forces).',
      hi: 'केवल तभी मान्य जब उस दिशा में कुल बाह्य बल शून्य (या आंतरिक आवेगी बल की तुलना में नगण्य) हो।',
    },
    whenToUse: {
      en: 'For gun recoil, bomb explosion into 2 or 3 fragments, and man walking on a frictionless boat/plank.',
      hi: 'बंदूक के प्रतिक्षेप, बम विस्फोट या नाव पर चलने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A $10\\text{ kg}$ shell explodes at rest into two pieces of $4\\text{ kg}$ and $6\\text{ kg}$. If the $4\\text{ kg}$ piece moves at $12\\text{ m/s}$, find speed of the $6\\text{ kg}$ piece.',
        hi: '$10\\text{ kg}$ का स्थिर गोला $4\\text{ kg}$ और $6\\text{ kg}$ के दो टुकड़ों में फटता है। यदि $4\\text{ kg}$ टुकड़ा $12\\text{ m/s}$ से चले, तो $6\\text{ kg}$ टुकड़े की चाल ज्ञात करें।',
      },
      solution: {
        en: '$0 = 4(12) - 6v \\implies v = \\frac{48}{6} = 8\\text{ m/s}$ in opposite direction.',
        hi: '$4 \\times 12 = 6 \\times v \\implies v = 8\\text{ m/s}$ विपरीत दिशा में।',
      },
    },
    shortcuts: {
      en: ['In 2-piece explosion from rest, KE ratio is inversely proportional to mass: K1/K2 = m2/m1 (lighter piece gets more KE!).'],
      hi: ['विराम से 2 टुकड़ों में विस्फोट पर हल्के टुकड़े को अधिक गतिज ऊर्जा मिलती है (K1/K2 = m2/m1)।'],
    },
    commonMistakes: {
      en: ['Conserving kinetic energy during an explosion — explosion increases KE via chemical energy; only momentum is conserved!'],
      hi: ['विस्फोट में गतिज ऊर्जा को भी संरक्षित मान लेना (केवल संवेग संरक्षित रहता है)।'],
    },
    specialCases: {
      en: ['For 3 fragments where two move perpendicularly with momenta p1 and p2, p3 = √(p1² + p2²).'],
      hi: ['तीन टुकड़ों में दो लंबवत जाएं तो तीसरे का संवेग √(p1² + p2²) होगा।'],
    },
    relatedFormulaIds: ['f-04-06'],
  },
  {
    id: 'f-03-04',
    chapterId: 'unit-03',
    topic: { en: 'Friction', hi: 'घर्षण' },
    name: { en: 'Static & Kinetic Friction, Angle of Repose', hi: 'स्थैतिक, गतिक घर्षण व विराम कोण' },
    latex: 'f_{s,\\max} = \\mu_s N, \\quad f_k = \\mu_k N, \\quad \\tan\\theta_r = \\mu_s',
    plainText: 'f_s,max = μ_s N; f_k = μ_k N; tan(θ_repose) = μ_s',
    explanation: {
      en: 'Static friction self-adjusts up to its limiting value μ_s N to prevent relative motion. Once sliding starts, kinetic friction is constant at μ_k N (with μ_k < μ_s). On an incline, sliding just begins at angle of repose θ_r.',
      hi: 'स्थैतिक घर्षण स्व-समायोजित होता है और अधिकतम सीमांत मान μ_s N तक बढ़ सकता है। फिसलने पर गतिक घर्षण μ_k N कार्य करता है। आनत तल पर जिस कोण पर फिसलना प्रारंभ हो, उसे विराम कोण कहते हैं।',
    },
    variables: [
      { symbol: 'f_{s,\\max}, f_k', meaning: { en: 'Limiting static friction & kinetic friction', hi: 'सीमांत स्थैतिक व गतिक घर्षण बल' }, unit: 'N' },
      { symbol: '\\mu_s, \\mu_k', meaning: { en: 'Coefficients of static and kinetic friction', hi: 'स्थैतिक व गतिक घर्षण गुणांक' }, unit: 'Dimensionless' },
      { symbol: 'N', meaning: { en: 'Normal reaction force', hi: 'अभिलंब प्रतिक्रिया बल' }, unit: 'N' },
      { symbol: '\\theta_r', meaning: { en: 'Angle of repose', hi: 'विराम कोण' }, unit: 'deg/rad' },
    ],
    siUnit: 'N (for f)',
    dimensionalFormula: '[M^1 L^1 T^-2] (f), [M^0 L^0 T^0] (μ)',
    conditionsOfApplicability: {
      en: 'Friction acts strictly tangential to contact surfaces opposing relative sliding (or impending sliding), independent of apparent contact area.',
      hi: 'घर्षण बल संपर्क सतह के समानांतर सापेक्ष गति (या गति की प्रवृत्ति) के विपरीत कार्य करता है और संपर्क क्षेत्रफल से स्वतंत्र होता है।',
    },
    whenToUse: {
      en: 'For rough horizontal surfaces, rough inclines, and block-on-block friction questions.',
      hi: 'खुरदरे क्षैतिज या आनत तल पर गति व संतुलन के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A $5\\text{ kg}$ block rests on a horizontal floor ($\\mu_s = 0.4, \\mu_k = 0.3$). If a horizontal force of $15\\text{ N}$ is applied, find friction force ($g = 10\\text{ m/s}^2$).',
        hi: '$5\\text{ kg}$ का ब्लॉक खुरदरे तल ($\\mu_s = 0.4$) पर रखा है। यदि $15\\text{ N}$ बल लगाया जाए तो घर्षण बल क्या होगा?',
      },
      solution: {
        en: 'Limiting friction $f_{s,\\max} = 0.4 \\times (5 \\times 10) = 20\\text{ N}$. Since applied $15\\text{ N} < 20\\text{ N}$, block stays at rest and friction $= 15\\text{ N}$.',
        hi: 'सीमांत घर्षण $= 0.4 \\times 50 = 20\\text{ N}$। आरोपित बल $15\\text{ N} < 20\\text{ N}$ होने से ब्लॉक स्थिर रहेगा और घर्षण $= 15\\text{ N}$ होगा।',
      },
    },
    shortcuts: {
      en: ['Pulling at angle θ needs minimum force F_min = (μ mg)/√(1+μ²) when tanθ = μ.'],
      hi: ['खुरदरे तल पर खींचने का न्यूनतम बल F_min = μmg / √(1+μ²) होता है।'],
    },
    commonMistakes: {
      en: ['Always setting static friction equal to μ_s N even when applied force is smaller than limiting friction!'],
      hi: ['कम बल लगने पर भी स्थैतिक घर्षण को सीधे μ_s N लिख देना (जबकि यह आरोपित बल के बराबर होता है)।'],
    },
    specialCases: {
      en: ['Pulling a roller is easier than pushing because pulling decreases N while pushing increases N.'],
      hi: ['खींचने पर अभिलंब प्रतिक्रिया घटती है, इसलिए रोलर खींचना आसान होता है।'],
    },
    relatedFormulaIds: ['f-03-02', 'f-03-05', 'f-03-07'],
  },
  {
    id: 'f-03-05',
    chapterId: 'unit-03',
    topic: { en: 'Dynamics of Circular Motion', hi: 'वृत्तीय गति की गतिकी' },
    name: { en: 'Level Road & Banked Circular Turn Max Speed', hi: 'समतल एवं बंकित सड़क पर अधिकतम सुरक्षित चाल' },
    latex: 'v_{\\text{level}} = \\sqrt{\\mu r g}, \\quad v_{\\text{bank, ideal}} = \\sqrt{rg\\tan\\theta}, \\quad v_{\\text{bank, friction}} = \\sqrt{rg\\left(\\frac{\\mu + \\tan\\theta}{1 - \\mu\\tan\\theta}\\right)}',
    plainText: 'v_level = √(μrg); v_ideal = √(rg tanθ); v_max = √(rg(μ + tanθ)/(1 - μ tanθ))',
    explanation: {
      en: 'On a flat circular road, static friction provides centripetal force. Banking the road at angle θ enables a component of normal reaction to aid turning safely even without friction at speed √(rg tanθ).',
      hi: 'समतल मोड़ पर स्थैतिक घर्षण अभिकेंद्रीय बल देता है। सड़क को θ कोण से बंकित करने पर अभिलंब प्रतिक्रिया का घटक सुरक्षित मोड़ में सहायता करता है।',
    },
    variables: [
      { symbol: 'v_{\\text{level}}, v_{\\text{bank}}', meaning: { en: 'Max safe speed on level/banked turn', hi: 'समतल/बंकित मोड़ पर अधिकतम सुरक्षित चाल' }, unit: 'm/s' },
      { symbol: 'r, g', meaning: { en: 'Turn radius & gravity (g = 9.8 m/s²)', hi: 'मोड़ त्रिज्या व गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'm, m/s²' },
      { symbol: '\\theta', meaning: { en: 'Banking angle of road', hi: 'सड़क का बंकन कोण' }, unit: 'deg/rad' },
      { symbol: '\\mu', meaning: { en: 'Coefficient of static friction', hi: 'स्थैतिक घर्षण गुणांक' }, unit: 'Dimensionless' },
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[M^0 L^1 T^-1]',
    conditionsOfApplicability: {
      en: 'For banked max speed with friction, assumes μ tanθ < 1; otherwise the vehicle cannot skid outward at any speed.',
      hi: 'घर्षण सहित अधिकतम चाल सूत्र के लिए μ tanθ < 1 होना आवश्यक है।',
    },
    whenToUse: {
      en: 'For car turning on horizontal road, cyclist bending angle (tanθ = v²/rg), or banked tracks.',
      hi: 'कार के मोड़ने, साइकिल सवार के झुकने या बंकित पथ के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A cyclist takes a circular turn of radius $20\\text{ m}$ at $10\\text{ m/s}$. Find banking angle for zero side slip ($g = 10\\text{ m/s}^2$).',
        hi: 'एक साइकिल सवार $20\\text{ m}$ त्रिज्या के मोड़ पर $10\\text{ m/s}$ से मुड़ता है। झुकाव कोण ज्ञात करें ($g = 10\\text{ m/s}^2$)।',
      },
      solution: {
        en: '$\\tan\\theta = \\frac{v^2}{rg} = \\frac{100}{20 \\times 10} = 0.5 \\implies \\theta = \\tan^{-1}(0.5)$.',
        hi: '$\\tan\\theta = 100 / 200 = 0.5 \\implies \\theta = \\tan^{-1}(0.5)$।',
      },
    },
    shortcuts: {
      en: ['If speed is double and radius unchanged, centripetal force / tension quadruples: T ∝ ω².'],
      hi: ['नियत त्रिज्या पर कोणीय चाल दोगुनी करने से अभिकेंद्रीय तनाव 4 गुना हो जाता है (T ∝ ω²)।'],
    },
    commonMistakes: {
      en: ['Using kinetic friction μ_k instead of static friction μ_s for maximum safe turning speed.'],
      hi: ['अधिकतम सुरक्षित चाल में गतिक घर्षण गुणांक का उपयोग करना (यहाँ स्थैतिक घर्षण लगता है)।'],
    },
    specialCases: {
      en: ['For minimum safe speed on a banked road with friction, replace +μ with -μ in numerator and denominator.'],
      hi: ['बंकित सड़क पर न्यूनतम चाल के लिए अंश व हर में μ का चिन्ह बदल दें।'],
    },
    relatedFormulaIds: ['f-02-06', 'f-03-04'],
  },
  {
    id: 'f-03-06',
    chapterId: 'unit-03',
    topic: { en: 'Equilibrium of Concurrent Forces', hi: 'संगामी बलों का संतुलन' },
    name: { en: 'Concurrent Equilibrium & Lami’s Theorem', hi: 'संगामी बल संतुलन व लामी की प्रमेय' },
    latex: '\\sum \\vec{F}_i = 0, \\qquad \\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}',
    plainText: 'ΣF = 0; F₁/sinα = F₂/sinβ = F₃/sinγ',
    explanation: {
      en: 'When three coplanar concurrent forces hold a particle in equilibrium, each force is proportional to the sine of the angle between the other two forces (Lami’s theorem).',
      hi: 'जब तीन समतलीय संगामी बल किसी कण को संतुलन में रखते हैं, तो प्रत्येक बल शेष दो बलों के बीच के कोण की ज्या (sine) के समानुपाती होता है।',
    },
    variables: [
      { symbol: '\\vec{F}_i', meaning: { en: 'ith concurrent force acting at a point', hi: 'एक बिंदु पर लगने वाले संगामी बल' }, unit: 'N' },
      { symbol: 'F_1, F_2, F_3', meaning: { en: 'Magnitudes of three equilibrium forces', hi: 'संतुलन में तीन बलों के परिमाण' }, unit: 'N' },
      { symbol: '\\alpha, \\beta, \\gamma', meaning: { en: 'Angles opposite to F₁, F₂, F₃ respectively', hi: 'F₁, F₂, F₃ के विपरीत कोण' }, unit: 'deg/rad' },
    ],
    siUnit: 'N (Force)',
    dimensionalFormula: '[M^1 L^1 T^-2]',
    conditionsOfApplicability: {
      en: 'Strictly applies to EXACTLY three coplanar, concurrent forces in static or dynamic equilibrium (a = 0).',
      hi: 'केवल तीन समतलीय संगामी बलों के संतुलन (a = 0) में लागू होता है।',
    },
    whenToUse: {
      en: 'For hanging masses supported by two strings at unequal angles and suspended charged spheres.',
      hi: 'दो डोरियों से लटके भार तथा संतुलित आवेशित गोलों के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A $10\\text{ N}$ weight hangs by two strings making $30^\\circ$ and $60^\\circ$ with the horizontal ceiling. Find tensions $T_1, T_2$.',
        hi: '$10\\text{ N}$ भार को क्षैतिज छत से $30^\\circ$ व $60^\\circ$ पर जुड़ी दो डोरियों से लटकाया गया है। तनाव ज्ञात करें।',
      },
      solution: {
        en: 'Angles opposite $T_1, T_2, W$ are $150^\\circ, 120^\\circ, 90^\\circ$: $\\frac{T_1}{\\sin 150^\\circ} = \\frac{T_2}{\\sin 120^\\circ} = \\frac{10}{\\sin 90^\\circ} \\implies T_1 = 5\\text{ N},\\, T_2 = 5\\sqrt{3}\\text{ N}$.',
        hi: '$T_1 = 10\\sin 30^\\circ = 5\\text{ N}$ व $T_2 = 10\\sin 60^\\circ = 5\\sqrt{3}\\text{ N}$।',
      },
    },
    shortcuts: {
      en: ['If two perpendicular strings support weight W at angles θ and 90°-θ with ceiling: T1 = W sinθ, T2 = W cosθ!'],
      hi: ['यदि दोनों डोरियाँ परस्पर लंबवत हों तो तनाव सीधे W sinθ और W cosθ होते हैं।'],
    },
    commonMistakes: {
      en: ['Using acute string angles with ceiling instead of the obtuse angles directly opposite each force!'],
      hi: ['प्रत्येक बल के विपरीत पूरे अधिककोण (90°+θ) के बजाय न्यूनकोण रख देना।'],
    },
    specialCases: {
      en: ['For N equal forces separated by equal angles 2π/N, resultant is ALWAYS zero.'],
      hi: ['समान कोण 2π/N पर लगे N बराबर बलों का परिणामी सदैव शून्य होता है।'],
    },
    relatedFormulaIds: ['f-03-02'],
  },
  {
    id: 'f-03-07',
    chapterId: 'unit-03',
    topic: { en: 'Inclined Plane & Rolling Friction', hi: 'आनत तल व लोटनिक घर्षण' },
    name: { en: 'Acceleration on Rough Incline & Rolling Friction', hi: 'खुरदरे आनत तल पर त्वरण व लोटनिक घर्षण' },
    latex: 'a_{\\text{down}} = g(\\sin\\theta - \\mu_k\\cos\\theta), \\quad a_{\\text{up}} = g(\\sin\\theta + \\mu_k\\cos\\theta), \\quad f_{\\text{rolling}} = \\mu_r \\frac{N}{R}',
    plainText: 'a_down = g(sinθ - μ_k cosθ); a_up = g(sinθ + μ_k cosθ)',
    explanation: {
      en: 'Sliding down a rough incline of angle θ > angle of repose reduces net downward acceleration by μ_k g cosθ, whereas sliding up decelerates faster at g(sinθ + μ_k cosθ). Rolling friction μ_r is far smaller than sliding friction (μ_r ≪ μ_k < μ_s).',
      hi: 'खुरदरे आनत तल पर नीचे फिसलते समय त्वरण g(sinθ - μ_k cosθ) तथा ऊपर जाते समय मंदन g(sinθ + μ_k cosθ) होता है। लोटनिक घर्षण फिसलने वाले घर्षण से अत्यंत कम होता है।',
    },
    variables: [
      { symbol: 'a_{\\text{down}}, a_{\\text{up}}', meaning: { en: 'Acceleration sliding down/up incline', hi: 'आनत तल पर नीचे/ऊपर गति का त्वरण' }, unit: 'm/s²' },
      { symbol: '\\theta, g', meaning: { en: 'Incline angle & gravity (g = 9.8 m/s²)', hi: 'आनत कोण व गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'deg/rad, m/s²' },
      { symbol: '\\mu_k, \\mu_r', meaning: { en: 'Kinetic & rolling friction coefficients', hi: 'गतिक व लोटनिक घर्षण गुणांक' }, unit: 'Dimensionless, m' },
      { symbol: 'N, R, f_{\\text{rolling}}', meaning: { en: 'Normal reaction, wheel radius, rolling resistance', hi: 'अभिलंब बल, पहिये की त्रिज्या, लोटनिक घर्षण' }, unit: 'N, m, N' },
    ],
    siUnit: 'm/s² (a)',
    dimensionalFormula: '[M^0 L^1 T^-2] (a)',
    conditionsOfApplicability: {
      en: 'a_down formula holds strictly when tanθ > μ_s so sliding actually starts; if tanθ ≤ μ_s, block remains at rest (a = 0).',
      hi: 'नीचे फिसलने का सूत्र तभी लागू है जब tanθ > μ_s हो; अन्यथा ब्लॉक स्थिर (a = 0) रहेगा।',
    },
    whenToUse: {
      en: 'Comparing time taken to slide down smooth vs rough inclines and stopping distance up an incline.',
      hi: 'चिकने बनाम खुरदरे आनत तल पर नीचे फिसलने के समय की तुलना के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A block takes twice as long to slide down a rough $45^\\circ$ incline as down an identical smooth $45^\\circ$ incline. Find $\\mu_k$.',
        hi: '$45^\\circ$ के खुरदरे आनत तल पर फिसलने में लगा समय उतने ही लंबे चिकने तल से दोगुना है। $\\mu_k$ बताएं।',
      },
      solution: {
        en: 'Since $t \\propto 1/\\sqrt{a}$: $\\frac{a_{\\text{smooth}}}{a_{\\text{rough}}} = 4 \\implies \\frac{\\sin 45^\\circ}{\\sin 45^\\circ - \\mu_k \\cos 45^\\circ} = 4 \\implies \\frac{1}{1 - \\mu_k} = 4 \\implies \\mu_k = 0.75$.',
        hi: '$\\frac{1}{1 - \\mu_k} = 4 \\implies \\mu_k = 1 - \\frac{1}{4} = 0.75$।',
      },
    },
    shortcuts: {
      en: ['If rough slide time is n times smooth slide time at angle θ: μ_k = tanθ (1 - 1/n²)!'],
      hi: ['यदि खुरदरे तल पर समय n गुना हो तो सीधा सूत्र: μ_k = tanθ (1 - 1/n²) लगाएं।'],
    },
    commonMistakes: {
      en: ['Using N = mg instead of N = mg cosθ on an inclined plane!'],
      hi: ['आनत तल पर अभिलंब प्रतिक्रिया को mg cosθ के बजाय mg लिख देना।'],
    },
    specialCases: {
      en: ['Static friction > Kinetic friction > Rolling friction (μ_s > μ_k ≫ μ_r).'],
      hi: ['स्थैतिक घर्षण > गतिक घर्षण > लोटनिक घर्षण।'],
    },
    relatedFormulaIds: ['f-03-04'],
  },

  // ================= UNIT 4: WORK, ENERGY AND POWER =================
  {
    id: 'f-04-01',
    chapterId: 'unit-04',
    topic: { en: 'Work Done by Constant & Variable Forces', hi: 'नियत व परिवर्ती बल द्वारा कार्य' },
    name: { en: 'Work Done Definition & Integral Form', hi: 'कार्य की परिभाषा एवं समाकलन रूप' },
    latex: 'W = \\vec{F}\\cdot\\vec{s} = Fs\\cos\\theta, \\quad W = \\int_{\\vec{r}_1}^{\\vec{r}_2} \\vec{F}\\cdot d\\vec{r}',
    plainText: 'W = F·s = Fs cosθ; W = ∫ F·dr',
    explanation: {
      en: 'Work is the dot product of force and displacement. For a force varying with position, work is the integral ∫F·dx, equal to the signed area under the Force–Displacement curve.',
      hi: 'कार्य बल और विस्थापन का अदिश गुणनफल होता है। परिवर्ती बल के लिए कार्य ∫F·dx अर्थात बल-विस्थापन ग्राफ के नीचे के क्षेत्रफल के बराबर होता है।',
    },
    variables: [
      { symbol: 'W', meaning: { en: 'Work done by force', hi: 'बल द्वारा किया गया कार्य' }, unit: 'J (N·m)' },
      { symbol: '\\vec{F}, F', meaning: { en: 'Force vector and magnitude', hi: 'बल सदिश व परिमाण' }, unit: 'N' },
      { symbol: '\\vec{s}, d\\vec{r}', meaning: { en: 'Displacement & infinitesimal displacement', hi: 'विस्थापन व सूक्ष्म विस्थापन' }, unit: 'm' },
      { symbol: '\\theta', meaning: { en: 'Angle between F and displacement s', hi: 'बल F व विस्थापन s के मध्य कोण' }, unit: 'rad/deg' },
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'W = F·s applies ONLY for constant force; whenever F varies with position, time, or direction, integration ∫F·dr is mandatory.',
      hi: 'W = F·s केवल नियत बल हेतु मान्य है; परिवर्ती बल हेतु समाकलन ∫F·dr आवश्यक है।',
    },
    whenToUse: {
      en: 'Use dot product when force & displacement are given in i-j-k form, and integration when F(x) or F-x graph is given.',
      hi: 'जब F और s सदिश रूप में हों या F(x) ग्राफ/फलन दिया हो।',
    },
    example: {
      problem: {
        en: 'A force $F = (3x^2 + 2)\\text{ N}$ moves a block from $x = 0$ to $x = 2\\text{ m}$. Find work done.',
        hi: 'बल $F = (3x^2 + 2)\\text{ N}$ एक पिंड को $x = 0$ से $x = 2\\text{ m}$ तक ले जाता है। कार्य ज्ञात करें।',
      },
      solution: {
        en: '$W = \\int_0^2 (3x^2 + 2)\\,dx = [x^3 + 2x]_0^2 = (8 + 4) - 0 = 12\\text{ J}$.',
        hi: '$W = [x^3 + 2x]_0^2 = 8 + 4 = 12\\text{ J}$।',
      },
    },
    shortcuts: {
      en: ['Work done by normal reaction or centripetal force perpendicular to velocity is always zero.'],
      hi: ['अभिकेंद्रीय बल और वेग के लंबवत अभिलंब प्रतिक्रिया द्वारा किया गया कार्य शून्य होता है।'],
    },
    commonMistakes: {
      en: ['Using W = F·s directly for a variable force instead of integrating.'],
      hi: ['परिवर्ती बल में समाकलन किए बिना सीधे F·s लगा देना।'],
    },
    specialCases: {
      en: ['Work by conservative force around any closed loop is zero; work by friction is frame-dependent.'],
      hi: ['संरक्षी बल द्वारा बंद पथ में किया गया कुल कार्य शून्य होता है।'],
    },
    relatedFormulaIds: ['f-04-02', 'f-04-07'],
  },
  {
    id: 'f-04-02',
    chapterId: 'unit-04',
    topic: { en: 'Work-Energy Theorem', hi: 'कार्य-ऊर्जा प्रमेय' },
    name: { en: 'Work-Energy Theorem & KE-Momentum Relation', hi: 'कार्य-ऊर्जा प्रमेय एवं गतिज ऊर्जा-संवेग संबंध' },
    latex: 'W_{\\text{all}} = \\Delta K = K_f - K_i = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2, \\quad K = \\frac{p^2}{2m}',
    plainText: 'W_all = ΔK = ½mv² - ½mu²; K = p² / (2m)',
    explanation: {
      en: 'Net work done by ALL forces (conservative, non-conservative, external, internal) equals the change in kinetic energy. Also, kinetic energy relates to momentum via K = p²/(2m).',
      hi: 'सभी बलों द्वारा किया गया कुल कार्य कण की गतिज ऊर्जा में परिवर्तन के बराबर होता है। गतिज ऊर्जा और संवेग में संबंध K = p²/(2m) होता है।',
    },
    variables: [
      { symbol: 'W_{\\text{all}}, \\Delta K', meaning: { en: 'Net work done & change in kinetic energy', hi: 'कुल कार्य व गतिज ऊर्जा में परिवर्तन' }, unit: 'J' },
      { symbol: 'm', meaning: { en: 'Mass of moving object', hi: 'पिंड का द्रव्यमान' }, unit: 'kg' },
      { symbol: 'u, v', meaning: { en: 'Initial and final speeds', hi: 'प्रारंभिक व अंतिम चाल' }, unit: 'm/s' },
      { symbol: 'K, p', meaning: { en: 'Kinetic energy & linear momentum (mv)', hi: 'गतिज ऊर्जा व रेखीय संवेग' }, unit: 'J, kg·m/s' },
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'Valid in both inertial and non-inertial frames provided pseudo-force work is included in W_all when working in a non-inertial frame.',
      hi: 'जड़त्वीय व अजड़त्वीय दोनों तंत्रों में मान्य, बशर्ते अजड़त्वीय तंत्र में छद्म बल का कार्य भी शामिल किया जाए।',
    },
    whenToUse: {
      en: 'Whenever a problem involves speeds and positions/forces, especially with friction or variable paths.',
      hi: 'जहाँ वेग, बल और दूरी का संबंध हो—विशेषकर घर्षण या वक्र पथ वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If linear momentum of a body increases by $20\\%$, find percentage increase in kinetic energy.',
        hi: 'यदि किसी पिंड के रेखीय संवेग में $20\\%$ की वृद्धि हो, तो गतिज ऊर्जा में प्रतिशत वृद्धि ज्ञात करें।',
      },
      solution: {
        en: '$p\' = 1.2p \\implies K\' = (1.2)^2 K = 1.44 K$, hence $44\\%$ increase.',
        hi: '$K \\propto p^2 \\implies K\' = 1.44 K$, अतः $44\\%$ की वृद्धि।',
      },
    },
    shortcuts: {
      en: ['If momentum increases by x%, KE increases by (2x + x²/100)%! Never just 2x% for large x.'],
      hi: ['संवेग x% बढ़ने पर गतिज ऊर्जा (2x + x²/100)% बढ़ती है।'],
    },
    commonMistakes: {
      en: ['Forgetting work done by gravity or friction when applying W_all = ΔK.'],
      hi: ['W_all में गुरुत्वाकर्षण या घर्षण बल के कार्य को शामिल करना भूल जाना।'],
    },
    specialCases: {
      en: ['For constant K, heavier mass has larger momentum (p = √(2mK)).'],
      hi: ['समान गतिज ऊर्जा के लिए भारी वस्तु का संवेग अधिक होता है।'],
    },
    relatedFormulaIds: ['f-04-01', 'f-04-03', 'f-04-07'],
  },
  {
    id: 'f-04-03',
    chapterId: 'unit-04',
    topic: { en: 'Spring Potential Energy', hi: 'स्प्रिंग की स्थितिज ऊर्जा' },
    name: { en: 'Elastic Potential Energy of a Spring', hi: 'स्प्रिंग की प्रत्यास्थ स्थितिज ऊर्जा' },
    latex: 'U = \\frac{1}{2}kx^2 = \\frac{F^2}{2k}, \\quad F = -kx',
    plainText: 'U = ½kx² = F²/(2k)',
    explanation: {
      en: 'Energy stored in a spring deformed (stretched or compressed) by distance x from its natural length is ½kx², which scales as the square of deformation.',
      hi: 'प्राकृतिक लंबाई से x दूरी तक खींची या दबाई गई स्प्रिंग में संचित प्रत्यास्थ स्थितिज ऊर्जा ½kx² होती है, जो x के वर्ग के अनुक्रमानुपाती होती है।',
    },
    variables: [
      { symbol: 'U', meaning: { en: 'Elastic potential energy stored in spring', hi: 'स्प्रिंग में संचित प्रत्यास्थ ऊर्जा' }, unit: 'J' },
      { symbol: 'k', meaning: { en: 'Spring stiffness (force constant)', hi: 'स्प्रिंग बल नियतांक' }, unit: 'N/m' },
      { symbol: 'x', meaning: { en: 'Extension or compression from natural length', hi: 'प्राकृतिक लंबाई से खिंचाव/संपीडन' }, unit: 'm' },
      { symbol: 'F', meaning: { en: 'Restoring spring force (-kx)', hi: 'प्रत्यानयन स्प्रिंग बल' }, unit: 'N' },
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'Valid within elastic Hooke’s law limit for an ideal massless spring where x is measured from relaxed natural length.',
      hi: 'प्रत्यास्थ सीमा के भीतर आदर्श भारहीन स्प्रिंग हेतु मान्य जहाँ x प्राकृतिक लंबाई से मापा जाता है।',
    },
    whenToUse: {
      en: 'For spring-block impact, block dropping onto spring, or stretching from x1 to x2: W = ½k(x2² - x1²).',
      hi: 'स्प्रिंग से टकराने, या स्प्रिंग को x1 से x2 तक खींचने में कार्य निकालने के लिए।',
    },
    example: {
      problem: {
        en: 'Potential energy of a spring stretched by $2\\text{ cm}$ is $U$. Find energy when stretched by $8\\text{ cm}$.',
        hi: 'किसी स्प्रिंग को $2\\text{ cm}$ खींचने पर स्थितिज ऊर्जा $U$ है। $8\\text{ cm}$ खींचने पर ऊर्जा कितनी होगी?',
      },
      solution: {
        en: '$U \\propto x^2 \\implies \\frac{U_2}{U} = \\left(\\frac{8}{2}\\right)^2 = 16 \\implies U_2 = 16U$.',
        hi: '$U \\propto x^2$ से $U_2 = (8/2)^2 U = 16U$।',
      },
    },
    shortcuts: {
      en: ['If two springs are stretched by the SAME force F: U = F²/(2k) ∝ 1/k. If stretched by SAME distance x: U ∝ k.'],
      hi: ['समान बल F से खींचने पर U ∝ 1/k, जबकि समान दूरी x के लिए U ∝ k होता है।'],
    },
    commonMistakes: {
      en: ['Computing work to stretch from x1 to x2 as ½k(x2 - x1)² instead of ½k(x2² - x1²).'],
      hi: ['x1 से x2 तक खींचने का कार्य ½k(x2-x1)² लिख देना (सही सूत्र ½k(x2²-x1²) है)।'],
    },
    specialCases: {
      en: ['When a block of mass m drops from height h onto a vertical spring, use mg(h + x) = ½kx² (do not forget the extra mgx!).'],
      hi: ['h ऊँचाई से ऊर्ध्वाधर स्प्रिंग पर गिरने पर mg(h+x) = ½kx² लिखें (x दूरी तक गुरुत्वीय कार्य शामिल करें)।'],
    },
    relatedFormulaIds: ['f-04-02', 'f-10-03'],
  },
  {
    id: 'f-04-04',
    chapterId: 'unit-04',
    topic: { en: 'Power', hi: 'शक्ति' },
    name: { en: 'Average & Instantaneous Power', hi: 'औसत एवं तात्क्षणिक शक्ति' },
    latex: 'P_{\\text{avg}} = \\frac{W}{\\Delta t}, \\quad P_{\\text{inst}} = \\frac{dW}{dt} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta',
    plainText: 'P_avg = W / Δt; P_inst = F·v = Fv cosθ',
    explanation: {
      en: 'Power is the rate at which work is done or energy is transferred. Instantaneous power equals the dot product of force and instantaneous velocity.',
      hi: 'कार्य करने की दर को शक्ति कहते हैं। तात्क्षणिक शक्ति बल और तात्क्षणिक वेग के अदिश गुणनफल के बराबर होती है।',
    },
    variables: [
      { symbol: 'P_{\\text{avg}}, P_{\\text{inst}}', meaning: { en: 'Average & instantaneous mechanical power', hi: 'औसत व तात्क्षणिक यांत्रिक शक्ति' }, unit: 'W (J/s)' },
      { symbol: 'W, \\Delta t', meaning: { en: 'Work done and time elapsed', hi: 'किया गया कार्य व समय' }, unit: 'J, s' },
      { symbol: '\\vec{F}, \\vec{v}', meaning: { en: 'Force vector and velocity vector', hi: 'बल व वेग सदिश' }, unit: 'N, m/s' },
      { symbol: '\\theta', meaning: { en: 'Angle between force F and velocity v', hi: 'बल F व वेग v के मध्य कोण' }, unit: 'rad/deg' },
    ],
    siUnit: 'W (Watt)',
    dimensionalFormula: '[M^1 L^2 T^-3]',
    conditionsOfApplicability: {
      en: 'P_inst = F·v uses instantaneous force and instantaneous velocity of the point of application.',
      hi: 'P_inst = F·v किसी क्षण बल व उस बिंदु के तात्क्षणिक वेग के लिए मान्य है।',
    },
    whenToUse: {
      en: 'For pump water-lifting problems, cranes, motors, and constant-power vehicle acceleration.',
      hi: 'पानी पंप करने वाली मोटर, क्रेन, या बल व वेग दिए होने पर शक्ति निकालने में।',
    },
    example: {
      problem: {
        en: 'A particle moves with displacement $x = 2t - 1\\text{ m}$ under a $5\\text{ N}$ force along motion. Find instantaneous power.',
        hi: '$5\\text{ N}$ बल के अंतर्गत कण का विस्थापन $x = 2t - 1\\text{ m}$ है। तात्क्षणिक शक्ति ज्ञात करें।',
      },
      solution: {
        en: '$v = dx/dt = 2\\text{ m/s}$, so $P = Fv = 5 \\times 2 = 10\\text{ W}$.',
        hi: '$v = dx/dt = 2\\text{ m/s}$, अतः $P = 5 \\times 2 = 10\\text{ W}$।',
      },
    },
    shortcuts: {
      en: ['1 Horsepower (hp) = 746 W. For water pump lifting mass m to height h and ejecting at speed v: P = (mgh + ½mv²)/t.'],
      hi: ['1 हॉर्सपावर (hp) = 746 W होता है।'],
    },
    commonMistakes: {
      en: ['Missing ½mv² kinetic energy term when water leaves a pipe with significant exit velocity.'],
      hi: ['पाइप से तेज वेग से निकलते पानी के लिए ½mv² पद को भूल जाना।'],
    },
    specialCases: {
      en: ['Under constant power P from rest: v ∝ t^(1/2) and x ∝ t^(3/2).'],
      hi: ['नियत शक्ति के अंतर्गत विराम से गति में v ∝ t^(1/2) तथा x ∝ t^(3/2) होता है।'],
    },
    relatedFormulaIds: ['f-04-01'],
  },
  {
    id: 'f-04-05',
    chapterId: 'unit-04',
    topic: { en: 'Motion in a Vertical Circle', hi: 'ऊर्ध्वाधर वृत्त में गति' },
    name: { en: 'Critical Speeds & String Tension in Vertical Circle', hi: 'ऊर्ध्वाधर वृत्त में क्रांतिक चाल एवं तनाव' },
    latex: 'v_{\\text{bottom,min}} = \\sqrt{5gR}, \\quad v_{\\text{top,min}} = \\sqrt{gR}, \\quad T_{\\text{bottom}} - T_{\\text{top}} = 6mg',
    plainText: 'v_bottom,min = √(5gR); v_top,min = √(gR); T_bottom - T_top = 6mg',
    explanation: {
      en: 'For a mass tied to a string of length R to just complete a full vertical circle without the string slacking at the top, tension at top ≥ 0 gives minimum top speed √(gR) and bottom speed √(5gR).',
      hi: 'R लंबाई की डोरी से बंधे कण को बिना ढीले हुए ऊर्ध्वाधर वृत्त पूरा करने के लिए उच्चतम बिंदु पर न्यूनतम चाल √(gR) तथा निम्नतम बिंदु पर √(5gR) होनी चाहिए।',
    },
    variables: [
      { symbol: 'v_{\\text{bottom}}, v_{\\text{top}}', meaning: { en: 'Min critical speeds at lowest & highest points', hi: 'निम्नतम व उच्चतम बिंदु पर क्रांतिक चाल' }, unit: 'm/s' },
      { symbol: 'R, g', meaning: { en: 'Circle radius & gravity (g = 9.8 m/s²)', hi: 'वृत्त त्रिज्या व गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'm, m/s²' },
      { symbol: 'T_{\\text{bottom}}, T_{\\text{top}}', meaning: { en: 'String tensions at bottom & top', hi: 'निम्न व उच्च बिंदु पर तनाव' }, unit: 'N' },
      { symbol: 'm', meaning: { en: 'Mass of bob', hi: 'गोलक का द्रव्यमान' }, unit: 'kg' },
    ],
    siUnit: 'm/s (v), N (T)',
    dimensionalFormula: '[M^0 L^1 T^-1], [M^1 L^1 T^-2]',
    conditionsOfApplicability: {
      en: 'Applies specifically to a point mass attached to a flexible string or moving on an inner circular track (not a rigid rod).',
      hi: 'यह विशेष रूप से लचीली डोरी या आंतरिक वृत्तीय ट्रैक के लिए मान्य है (दृढ़ छड़ के लिए नहीं)।',
    },
    whenToUse: {
      en: 'For stone-string vertical loops, roller coaster loops, and finding height where string slacks.',
      hi: 'डोरी से बंधे पत्थर के ऊर्ध्वाधर वृत्त पूरा करने या तनाव अंतर वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A stone of mass $1\\text{ kg}$ tied to a $1\\text{ m}$ string just completes a vertical circle ($g = 10\\text{ m/s}^2$). Find tension at the lowest point.',
        hi: '$1\\text{ m}$ डोरी से बंधा $1\\text{ kg}$ का पत्थर ठीक ऊर्ध्वाधर वृत्त पूरा करता है। निम्नतम बिंदु पर तनाव बताएं ($g=10$)।',
      },
      solution: {
        en: 'At critical condition $T_{\\text{top}} = 0$, so $T_{\\text{bottom}} = 6mg = 6(1)(10) = 60\\text{ N}$.',
        hi: 'क्रांतिक स्थिति में $T_{\\text{top}} = 0$, अतः $T_{\\text{bottom}} = 6mg = 60\\text{ N}$।',
      },
    },
    shortcuts: {
      en: ['T_bottom - T_top = 6mg ALWAYS holds for any speed ≥ √(5gR), not just critical speed!'],
      hi: ['T_bottom - T_top = 6mg किसी भी पूर्ण वृत्तीय गति के लिए सदैव सत्य है।'],
    },
    commonMistakes: {
      en: ['Applying √(5gR) to a rigid massless rod instead of a string (for a rigid rod, minimum bottom speed is √(4gR)).'],
      hi: ['डोरी की जगह दृढ़ छड़ होने पर भी √(5gR) लगा देना (छड़ के लिए √(4gR) होता है)।'],
    },
    specialCases: {
      en: ['If v_bottom ≤ √(2gR), particle oscillates like a pendulum below the horizontal diameter.'],
      hi: ['यदि निम्नतम बिंदु पर चाल ≤ √(2gR) हो तो कण केवल दोलन करेगा।'],
    },
    relatedFormulaIds: ['f-04-02', 'f-03-05'],
  },
  {
    id: 'f-04-06',
    chapterId: 'unit-04',
    topic: { en: 'Collisions in 1D & 2D', hi: '1D व 2D में संघट्ट (टक्कर)' },
    name: { en: 'Coefficient of Restitution & 1D Elastic Collision', hi: 'प्रत्यावस्थान गुणांक एवं 1D प्रत्यास्थ संघट्ट' },
    latex: 'e = \\frac{v_2 - v_1}{u_1 - u_2}, \\quad v_1 = \\left(\\frac{m_1 - m_2}{m_1 + m_2}\\right)u_1 + \\left(\\frac{2m_2}{m_1 + m_2}\\right)u_2',
    plainText: 'e = (v₂ - v₁)/(u₁ - u₂); v₁ = [(m₁-m₂)u₁ + 2m₂u₂]/(m₁+m₂)',
    explanation: {
      en: 'Coefficient of restitution e is the ratio of relative velocity of separation to relative velocity of approach along the line of impact. e = 1 for perfectly elastic, 0 < e < 1 for inelastic, and e = 0 for perfectly inelastic collision.',
      hi: 'प्रत्यावस्थान गुणांक e टक्कर के बाद पृथक्करण के आपेक्षिक वेग और टक्कर से पूर्व समीप आने के आपेक्षिक वेग का अनुपात है। पूर्ण प्रत्यास्थ के लिए e=1 और पूर्ण अप्रत्यास्थ के लिए e=0 होता है।',
    },
    variables: [
      { symbol: 'e', meaning: { en: 'Coefficient of restitution (0 to 1)', hi: 'प्रत्यावस्थान गुणांक (0 से 1)' }, unit: 'Dimensionless' },
      { symbol: 'm_1, m_2', meaning: { en: 'Masses of colliding bodies', hi: 'टक्कर करने वाले पिंडों के द्रव्यमान' }, unit: 'kg' },
      { symbol: 'u_1, u_2', meaning: { en: 'Velocities before collision', hi: 'टक्कर से पूर्व वेग' }, unit: 'm/s' },
      { symbol: 'v_1, v_2', meaning: { en: 'Velocities after collision', hi: 'टक्कर के बाद वेग' }, unit: 'm/s' },
    ],
    siUnit: 'Dimensionless (e)',
    dimensionalFormula: '[M^0 L^0 T^0]',
    conditionsOfApplicability: {
      en: 'Applies along the line of impact (common normal); momentum conservation requires no external impulsive force during collision.',
      hi: 'टक्कर की रेखा (उभयनिष्ठ अभिलंब) के अनुदिश लागू होता है और संवेग संरक्षण बाह्य आवेगी बल की अनुपस्थिति में मान्य है।',
    },
    whenToUse: {
      en: 'For head-on or oblique collisions, bouncing ball heights (h_n = e^(2n) h_0), and loss of KE in inelastic collisions.',
      hi: 'सीधी या तिर्यक टक्कर, गेंद के उछलने की ऊँचाई व ऊर्जा हानि के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A ball falls from $10\\text{ m}$ onto a floor ($e = 0.5$). Find height after first bounce.',
        hi: 'एक गेंद $10\\text{ m}$ से फर्श पर गिरती है ($e = 0.5$)। प्रथम उछाल के बाद ऊँचाई बताएं।',
      },
      solution: {
        en: '$h_1 = e^2 h_0 = (0.5)^2 \\times 10 = 2.5\\text{ m}$.',
        hi: '$h_1 = e^2 h_0 = 0.25 \\times 10 = 2.5\\text{ m}$।',
      },
    },
    shortcuts: {
      en: ['Equal masses in elastic 1D collision simply EXCHANGE velocities! In 2D elastic collision of equal masses (one at rest), they scatter at 90°.'],
      hi: ['समान द्रव्यमान की 1D प्रत्यास्थ टक्कर में वेग परस्पर बदल जाते हैं; 2D में दोनों 90° पर जाते हैं।'],
    },
    commonMistakes: {
      en: ['Using h1 = e·h0 instead of h1 = e²·h0 for bouncing ball height.'],
      hi: ['उछलने की ऊँचाई में e के बजाय e² लगाना भूल जाना।'],
    },
    specialCases: {
      en: ['KE loss in inelastic collision: ΔK = ½ [m1 m2 / (m1 + m2)] (u1 - u2)² (1 - e²).'],
      hi: ['अप्रत्यास्थ टक्कर में ऊर्जा हानि ΔK = ½ μ (u1 - u2)² (1 - e²)।'],
    },
    relatedFormulaIds: ['f-03-03'],
  },
  {
    id: 'f-04-07',
    chapterId: 'unit-04',
    topic: { en: 'Conservative Forces & Energy Conservation', hi: 'संरक्षी बल व यांत्रिक ऊर्जा संरक्षण' },
    name: { en: 'Conservative Force–Potential Gradient & Mechanical Energy', hi: 'संरक्षी बल-विभव ढाल एवं यांत्रिक ऊर्जा संरक्षण' },
    latex: 'F = -\\frac{dU}{dx}, \\qquad \\frac{d^2U}{dx^2} > 0 \\; (\\text{stable}), \\qquad K_i + U_i = K_f + U_f',
    plainText: 'F = -dU/dx; stable equilibrium: dU/dx = 0 & d²U/dx² > 0; K_i + U_i = K_f + U_f',
    explanation: {
      en: 'A conservative force equals the negative spatial derivative of potential energy U(x). At equilibrium F = 0 (dU/dx = 0): minimum U (d²U/dx² > 0) gives stable equilibrium, while maximum U gives unstable equilibrium.',
      hi: 'संरक्षी बल स्थितिज ऊर्जा के ऋणात्मक प्रवणता के बराबर होता है। साम्यावस्था (dU/dx = 0) में न्यूनतम U पर स्थायी संतुलन तथा अधिकतम U पर अस्थायी संतुलन होता है।',
    },
    variables: [
      { symbol: 'F, x', meaning: { en: 'Conservative force & position coordinate', hi: 'संरक्षी बल व स्थिति' }, unit: 'N, m' },
      { symbol: 'U(x)', meaning: { en: 'Potential energy function', hi: 'स्थितिज ऊर्जा फलन' }, unit: 'J' },
      { symbol: 'K_i, U_i, K_f, U_f', meaning: { en: 'Initial & final kinetic and potential energies', hi: 'प्रारंभिक व अंतिम गतिज व स्थितिज ऊर्जा' }, unit: 'J' },
    ],
    siUnit: 'N (F), J (K, U)',
    dimensionalFormula: '[M^1 L^1 T^-2] (F), [M^1 L^2 T^-2] (U)',
    conditionsOfApplicability: {
      en: 'Mechanical energy K + U = constant holds ONLY when all non-conservative forces (e.g. friction) do zero net work.',
      hi: 'यांत्रिक ऊर्जा संरक्षण केवल तभी मान्य है जब असंरक्षी बलों (जैसे घर्षण) द्वारा किया गया कार्य शून्य हो।',
    },
    whenToUse: {
      en: 'To find equilibrium positions from U(x) = a/x² - b/x, stability type, and frictionless roller/pendulum speeds.',
      hi: 'U(x) समीकरण से संतुलन दूरी व स्थायित्व जाँचने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Potential energy between two atoms is $U(x) = \\frac{A}{x^{12}} - \\frac{B}{x^6}$. Find equilibrium separation.',
        hi: 'दो परमाणुओं के बीच स्थितिज ऊर्जा $U(x) = \\frac{A}{x^{12}} - \\frac{B}{x^6}$ है। संतुलन दूरी बताएं।',
      },
      solution: {
        en: '$\\frac{dU}{dx} = -\\frac{12A}{x^{13}} + \\frac{6B}{x^7} = 0 \\implies x^6 = \\frac{2A}{B} \\implies x = \\left(\\frac{2A}{B}\\right)^{1/6}$.',
        hi: '$dU/dx = 0$ रखने पर $x = (2A/B)^{1/6}$।',
      },
    },
    shortcuts: {
      en: ['If U = a/r^m - b/r^n, equilibrium separation is directly r_0 = (m a / (n b))^(1/(m-n)).'],
      hi: ['U = a/r^m - b/r^n हेतु संतुलन दूरी r₀ = (ma / nb)^(1/(m-n)) सीधे याद रखें।'],
    },
    commonMistakes: {
      en: ['Forgetting the minus sign in F = -dU/dx or confusing stable (minimum U) with unstable (maximum U).'],
      hi: ['F = -dU/dx में ऋणात्मक चिन्ह भूल जाना या स्थायी संतुलन को अधिकतम U मान लेना।'],
    },
    specialCases: {
      en: ['For 3D potential U(x,y,z), F = -(∂U/∂x î + ∂U/∂y ĵ + ∂U/∂z k̂).'],
      hi: ['3D में बल तीनों अक्षों के आंशिक अवकलनों का ऋणात्मक सदिश होता है।'],
    },
    relatedFormulaIds: ['f-04-01', 'f-04-03'],
  },

  // ================= UNIT 5: ROTATIONAL MOTION =================
  {
    id: 'f-05-01',
    chapterId: 'unit-05',
    topic: { en: 'Centre of Mass', hi: 'द्रव्यमान केंद्र' },
    name: { en: 'Centre of Mass Position & Velocity', hi: 'द्रव्यमान केंद्र की स्थिति व वेग' },
    latex: '\\vec{r}_{\\text{com}} = \\frac{\\sum m_i \\vec{r}_i}{\\sum m_i}, \\quad \\vec{v}_{\\text{com}} = \\frac{\\sum m_i \\vec{v}_i}{M}',
    plainText: 'r_com = Σ(m_i r_i) / Σm_i; v_com = Σ(m_i v_i) / M',
    explanation: {
      en: 'The centre of mass is the mass-weighted average position of a system. In the absence of net external force, velocity of the centre of mass remains unchanged.',
      hi: 'द्रव्यमान केंद्र पूरे निकाय की द्रव्यमान-भारित औसत स्थिति है। बाह्य बल की अनुपस्थिति में द्रव्यमान केंद्र का वेग अपरिवर्तित रहता है।',
    },
    variables: [
      { symbol: '\\vec{r}_{\\text{com}}, \\vec{v}_{\\text{com}}', meaning: { en: 'Position & velocity of centre of mass', hi: 'द्रव्यमान केंद्र की स्थिति व वेग' }, unit: 'm, m/s' },
      { symbol: 'm_i, \\vec{r}_i, \\vec{v}_i', meaning: { en: 'Mass, position & velocity of ith particle', hi: 'iवें कण का द्रव्यमान, स्थिति व वेग' }, unit: 'kg, m, m/s' },
      { symbol: 'M', meaning: { en: 'Total mass of system (Σm_i)', hi: 'निकाय का कुल द्रव्यमान' }, unit: 'kg' },
    ],
    siUnit: 'm (r_com)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Applies to discrete particle systems and continuous rigid bodies (replacing Σ with ∫ dm); COM velocity stays constant only when F_ext = 0.',
      hi: 'विविक्त व सतत दोनों निकायों पर लागू; बाह्य बल शून्य होने पर ही v_com नियत रहता है।',
    },
    whenToUse: {
      en: 'For 2-particle or multi-particle systems, cavity cut-out bodies, and verifying Δr_com = 0 when F_ext = 0.',
      hi: 'द्वि-कण निकाय, कटे हुए हिस्से (cavity) वाले पिंडों व आंतरिक विस्फोट के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Two particles of masses $2\\text{ kg}$ and $3\\text{ kg}$ are separated by $5\\text{ m}$. Find distance of COM from the $2\\text{ kg}$ mass.',
        hi: '$2\\text{ kg}$ और $3\\text{ kg}$ के दो कण $5\\text{ m}$ दूर हैं। $2\\text{ kg}$ से द्रव्यमान केंद्र की दूरी बताएं।',
      },
      solution: {
        en: '$x_{\\text{com}} = \\frac{m_2 d}{m_1 + m_2} = \\frac{3 \\times 5}{2 + 3} = 3\\text{ m}$.',
        hi: '$x_{\\text{com}} = \\frac{3 \\times 5}{5} = 3\\text{ m}$।',
      },
    },
    shortcuts: {
      en: ['COM lies closer to the heavier mass in inverse ratio of masses: m1 r1 = m2 r2.'],
      hi: ['द्रव्यमान केंद्र भारी कण के अधिक निकट होता है (m1 r1 = m2 r2)।'],
    },
    commonMistakes: {
      en: ['Using m1 d / (m1 + m2) when measuring distance FROM m1 (use m2 in numerator!).'],
      hi: ['m1 से दूरी निकालने में अंश में m1 रख देना (सही अंश m2 होता है)।'],
    },
    specialCases: {
      en: ['Cavity problem: treat removed mass as negative mass (-m_removed) in the COM formula.'],
      hi: ['कटे हुए भाग के लिए हटाए गए द्रव्यमान को ऋणात्मक (-m) मानकर सूत्र लगाएं।'],
    },
    relatedFormulaIds: ['f-03-03'],
  },
  {
    id: 'f-05-02',
    chapterId: 'unit-05',
    topic: { en: 'Torque & Equilibrium', hi: 'बल आघूर्ण एवं संतुलन' },
    name: { en: 'Torque (Moment of Force)', hi: 'बल आघूर्ण' },
    latex: '\\vec{\\tau} = \\vec{r} \\times \\vec{F}, \\quad |\\vec{\\tau}| = rF\\sin\\theta = I\\alpha',
    plainText: 'τ = r × F; |τ| = rF sinθ = Iα',
    explanation: {
      en: 'Torque measures the turning effect of a force about an axis. For a rigid body in complete mechanical equilibrium, both net force (ΣF = 0) and net torque (Στ = 0) must be zero.',
      hi: 'बल आघूर्ण किसी अक्ष के परितः बल के घूर्णन प्रभाव की माप है। दृढ़ पिंड के पूर्ण संतुलन के लिए कुल बल तथा कुल बल आघूर्ण दोनों शून्य होने चाहिए।',
    },
    variables: [
      { symbol: '\\vec{\\tau}', meaning: { en: 'Torque (moment of force)', hi: 'बल आघूर्ण' }, unit: 'N·m' },
      { symbol: '\\vec{r}, \\vec{F}', meaning: { en: 'Lever position vector & applied force', hi: 'स्थिति सदिश व आरोपित बल' }, unit: 'm, N' },
      { symbol: '\\theta', meaning: { en: 'Angle between r and F', hi: 'r व F के मध्य कोण' }, unit: 'rad/deg' },
      { symbol: 'I, \\alpha', meaning: { en: 'Moment of inertia & angular acceleration', hi: 'जड़त्व आघूर्ण व कोणीय त्वरण' }, unit: 'kg·m², rad/s²' },
    ],
    siUnit: 'N·m',
    dimensionalFormula: '[M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'τ = Iα is valid about a fixed axis, an axis passing through COM, or an axis accelerating directly toward/away from COM.',
      hi: 'τ = Iα स्थिर अक्ष या द्रव्यमान केंद्र (COM) से गुजरने वाली अक्ष के परितः सदैव मान्य है।',
    },
    whenToUse: {
      en: 'For rod/ladder equilibrium, lever balance, pulley with mass, and finding angular acceleration.',
      hi: 'छड़/सीढ़ी के संतुलन, भारी घिरनी व कोणीय त्वरण वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Force $\\vec{F} = (2\\hat{i} + 3\\hat{j})\\text{ N}$ acts at $\\vec{r} = (4\\hat{i} - \\hat{j})\\text{ m}$. Find torque about origin.',
        hi: 'बिंदु $\\vec{r} = (4\\hat{i} - \\hat{j})\\text{ m}$ पर बल $\\vec{F} = (2\\hat{i} + 3\\hat{j})\\text{ N}$ लगता है। मूल बिंदु के परितः बल आघूर्ण ज्ञात करें।',
      },
      solution: {
        en: '$\\vec{\\tau} = \\vec{r} \\times \\vec{F} = (4\\times 3 - (-1)\\times 2)\\hat{k} = 14\\hat{k}\\text{ N}\\cdot\\text{m}$.',
        hi: '$\\vec{\\tau} = (4\\times 3 + 1\\times 2)\\hat{k} = 14\\hat{k}\\text{ N}\\cdot\\text{m}$।',
      },
    },
    shortcuts: {
      en: ['In equilibrium, choose pivot at the point where unknown reaction force acts so its torque becomes zero!'],
      hi: ['संतुलन में अज्ञात प्रतिक्रिया बल वाले बिंदु को ही घूर्णन अक्ष चुनें।'],
    },
    commonMistakes: {
      en: ['Computing F × r instead of r × F (reverses sign/direction).'],
      hi: ['r × F के स्थान पर F × r कर देना।'],
    },
    specialCases: {
      en: ['Torque and Work share identical dimensions [ML²T⁻²] and unit N·m, yet torque is a vector while work is a scalar.'],
      hi: ['बल आघूर्ण और कार्य की विमा समान होती है पर बल आघूर्ण सदिश है।'],
    },
    relatedFormulaIds: ['f-05-03', 'f-05-05'],
  },
  {
    id: 'f-05-03',
    chapterId: 'unit-05',
    topic: { en: 'Moment of Inertia', hi: 'जड़त्व आघूर्ण' },
    name: { en: 'Standard Moments of Inertia & Radius of Gyration', hi: 'मानक जड़त्व आघूर्ण एवं परिभ्रमण त्रिज्या' },
    latex: 'I = MK^2, \\quad I_{\\text{ring}} = MR^2, \\quad I_{\\text{disc}} = \\frac{1}{2}MR^2, \\quad I_{\\text{solid sphere}} = \\frac{2}{5}MR^2, \\quad I_{\\text{hollow sphere}} = \\frac{2}{3}MR^2, \\quad I_{\\text{rod, center}} = \\frac{ML^2}{12}',
    plainText: 'I = MK²; Ring: MR²; Disc/Solid cyl: ½MR²; Solid sphere: 2/5 MR²; Hollow sphere: 2/3 MR²; Rod: ML²/12',
    explanation: {
      en: 'Moment of inertia is the rotational analogue of mass, measuring resistance to angular acceleration about a specific axis. Radius of gyration K satisfies I = MK².',
      hi: 'जड़त्व आघूर्ण घूर्णी गति में द्रव्यमान के समतुल्य है, जो कोणीय त्वरण के प्रति विरोध दर्शाता है। परिभ्रमण त्रिज्या K के लिए I = MK² होता है।',
    },
    variables: [
      { symbol: 'I', meaning: { en: 'Moment of inertia about rotation axis', hi: 'घूर्णन अक्ष के सापेक्ष जड़त्व आघूर्ण' }, unit: 'kg·m²' },
      { symbol: 'M', meaning: { en: 'Total mass of rigid body', hi: 'दृढ़ पिंड का कुल द्रव्यमान' }, unit: 'kg' },
      { symbol: 'R, L', meaning: { en: 'Radius or length of body', hi: 'त्रिज्या या लंबाई' }, unit: 'm' },
      { symbol: 'K', meaning: { en: 'Radius of gyration = √(I/M)', hi: 'परिभ्रमण त्रिज्या' }, unit: 'm' },
    ],
    siUnit: 'kg·m²',
    dimensionalFormula: '[M^1 L^2 T^0]',
    conditionsOfApplicability: {
      en: 'Each formula assumes uniform mass density and rotation strictly about the specified symmetry axis through COM.',
      hi: 'प्रत्येक मानक सूत्र एकसमान घनत्व तथा द्रव्यमान केंद्र से गुजरने वाली सममित अक्ष के लिए मान्य है।',
    },
    whenToUse: {
      en: 'Essential for comparing radius of gyration ratios, rotational KE, and angular acceleration.',
      hi: 'परिभ्रमण त्रिज्या अनुपात, घूर्णन गतिज ऊर्जा और कोणीय संवेग के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Find the ratio of radius of gyration of a solid sphere to a thin hollow sphere of the same mass and radius about their own axes.',
        hi: 'समान द्रव्यमान व त्रिज्या वाले ठोस गोले एवं खोखले गोले की अपनी अक्षों के परितः परिभ्रमण त्रिज्याओं का अनुपात ज्ञात करें।',
      },
      solution: {
        en: '$K_1 = \\sqrt{\\frac{2}{5}}R$, $K_2 = \\sqrt{\\frac{2}{3}}R \\implies \\frac{K_1}{K_2} = \\sqrt{\\frac{2/5}{2/3}} = \\sqrt{3} : \\sqrt{5}$.',
        hi: '$K_1 / K_2 = \\sqrt{(2/5)/(2/3)} = \\sqrt{3} : \\sqrt{5}$।',
      },
    },
    shortcuts: {
      en: ['Rod about one end = ML²/3 (4 times ML²/12!). Solid cylinder = disc (½MR²); hollow cylinder = ring (MR²).'],
      hi: ['सिरे के परितः छड़ का जड़त्व आघूर्ण ML²/3 होता है। ठोस बेलन का चकती के समान (½MR²) होता है।'],
    },
    commonMistakes: {
      en: ['Confusing solid sphere (2/5 MR²) with hollow sphere (2/3 MR²), or forgetting √ when finding radius of gyration ratio.'],
      hi: ['परिभ्रमण त्रिज्या अनुपात में जड़त्व आघूर्ण के अनुपात का वर्गमूल लेना भूल जाना।'],
    },
    specialCases: {
      en: ['Moment of inertia depends on BOTH mass distribution and chosen rotation axis (unlike scalar mass).'],
      hi: ['जड़त्व आघूर्ण अक्ष के चयन एवं द्रव्यमान वितरण दोनों पर निर्भर करता है।'],
    },
    relatedFormulaIds: ['f-05-04', 'f-05-05', 'f-05-07'],
  },
  {
    id: 'f-05-04',
    chapterId: 'unit-05',
    topic: { en: 'Axes Theorems', hi: 'जड़त्व आघूर्ण के प्रमेय' },
    name: { en: 'Parallel & Perpendicular Axes Theorems', hi: 'समानांतर एवं लंबवत अक्षों के प्रमेय' },
    latex: 'I = I_{\\text{com}} + Md^2, \\qquad I_z = I_x + I_y \\; (\\text{planar lamina})',
    plainText: 'I = I_com + Md²; I_z = I_x + I_y (for planar lamina)',
    explanation: {
      en: 'Parallel axis theorem relates I about any axis to I_com about a parallel axis through the centre of mass separated by distance d. Perpendicular axis theorem applies ONLY to flat 2D planar laminas.',
      hi: 'समानांतर अक्ष प्रमेय किसी भी अक्ष व द्रव्यमान केंद्र से जाने वाली समानांतर अक्ष के जड़त्व आघूर्णों को जोड़ती है। लंबवत अक्ष प्रमेय केवल समतल पटल (2D) के लिए मान्य है।',
    },
    variables: [
      { symbol: 'I, I_{\\text{com}}', meaning: { en: 'MOI about target axis & parallel axis through COM', hi: 'अक्ष व द्रव्यमान केंद्र अक्ष के परितः जड़त्व आघूर्ण' }, unit: 'kg·m²' },
      { symbol: 'M, d', meaning: { en: 'Mass of body & distance between parallel axes', hi: 'द्रव्यमान व समानांतर अक्षों की दूरी' }, unit: 'kg, m' },
      { symbol: 'I_x, I_y, I_z', meaning: { en: 'In-plane & perpendicular axes MOIs for lamina', hi: 'समतल पटल के x, y, z अक्षों के जड़त्व आघूर्ण' }, unit: 'kg·m²' },
    ],
    siUnit: 'kg·m²',
    dimensionalFormula: '[M^1 L^2 T^0]',
    conditionsOfApplicability: {
      en: 'Parallel axis theorem holds for ANY 2D/3D body ONLY if one axis passes through COM; Perpendicular axis theorem holds strictly for flat 2D planar bodies with x,y in the plane and z perpendicular.',
      hi: 'समानांतर अक्ष प्रमेय किसी भी 2D/3D पिंड हेतु तभी मान्य है जब एक अक्ष COM से गुजरे; लंबवत अक्ष प्रमेय केवल 2D समतल पटल हेतु मान्य है।',
    },
    whenToUse: {
      en: 'To find MOI about a tangent (d = R), edge of rod (d = L/2), or diameter of a ring/disc (I_d = ½ I_z).',
      hi: 'स्पर्श रेखा, व्यास या छड़ के सिरे के परितः जड़त्व आघूर्ण ज्ञात करने के लिए।',
    },
    example: {
      problem: {
        en: 'Find moment of inertia of a circular disc of mass $M$ and radius $R$ about a tangent in its own plane.',
        hi: 'M द्रव्यमान व R त्रिज्या की वृत्ताकार चकती का उसके तल में स्थित स्पर्श रेखा के परितः जड़त्व आघूर्ण ज्ञात करें।',
      },
      solution: {
        en: 'About diameter $I_d = \\frac{1}{4}MR^2$. By parallel axis ($d=R$): $I_{\\text{tan}} = \\frac{1}{4}MR^2 + MR^2 = \\frac{5}{4}MR^2$.',
        hi: 'व्यास के परितः $I_d = \\frac{1}{4}MR^2$, अतः स्पर्श रेखा के परितः $I = \\frac{1}{4}MR^2 + MR^2 = \\frac{5}{4}MR^2$।',
      },
    },
    shortcuts: {
      en: ['Disc tangent in plane = 5/4 MR²; Disc tangent ⊥ to plane = 3/2 MR². Ring tangent in plane = 3/2 MR²; ⊥ to plane = 2MR².'],
      hi: ['चकती तल में स्पर्श रेखा = 5/4 MR², तल के लंबवत = 3/2 MR²।'],
    },
    commonMistakes: {
      en: ['Applying I_z = I_x + I_y to a 3D sphere or cylinder, or applying parallel axis theorem from a non-COM axis!'],
      hi: ['3D गोले पर लंबवत अक्ष प्रमेय लगा देना, या समानांतर अक्ष प्रमेय को बिना COM अक्ष के लगाना।'],
    },
    specialCases: {
      en: ['In parallel axis theorem, I_com is ALWAYS the minimum possible MOI among all parallel axes.'],
      hi: ['सभी समानांतर अक्षों में द्रव्यमान केंद्र से गुजरने वाली अक्ष का जड़त्व आघूर्ण न्यूनतम होता है।'],
    },
    relatedFormulaIds: ['f-05-03'],
  },
  {
    id: 'f-05-05',
    chapterId: 'unit-05',
    topic: { en: 'Angular Momentum Conservation', hi: 'कोणीय संवेग संरक्षण' },
    name: { en: 'Angular Momentum & Rotational Energy', hi: 'कोणीय संवेग, संरक्षण एवं घूर्णन गतिज ऊर्जा' },
    latex: 'L = I\\omega = mvr\\sin\\theta, \\quad \\tau_{\\text{ext}} = 0 \\implies I_1\\omega_1 = I_2\\omega_2, \\quad K_{\\text{rot}} = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I}',
    plainText: 'L = Iω = mvr sinθ; I₁ω₁ = I₂ω₂; K_rot = ½Iω² = L²/(2I)',
    explanation: {
      en: 'When net external torque about an axis is zero, angular momentum L remains conserved. Thus, decreasing moment of inertia (e.g. pulling arms in) increases angular speed ω.',
      hi: 'यदि किसी अक्ष के परितः बाह्य बल आघूर्ण शून्य हो, तो कोणीय संवेग L संरक्षित रहता है। जड़त्व आघूर्ण घटने पर कोणीय चाल बढ़ जाती है।',
    },
    variables: [
      { symbol: 'L', meaning: { en: 'Angular momentum', hi: 'कोणीय संवेग' }, unit: 'kg·m²/s' },
      { symbol: 'I, \\omega', meaning: { en: 'Moment of inertia & angular velocity', hi: 'जड़त्व आघूर्ण व कोणीय वेग' }, unit: 'kg·m², rad/s' },
      { symbol: 'm, v, r, \\theta', meaning: { en: 'Mass, speed, distance & angle (particle)', hi: 'द्रव्यमान, चाल, दूरी व कोण' }, unit: 'kg, m/s, m, rad' },
      { symbol: '\\tau_{\\text{ext}}, K_{\\text{rot}}', meaning: { en: 'External torque & rotational kinetic energy', hi: 'बाह्य बल आघूर्ण व घूर्णन गतिज ऊर्जा' }, unit: 'N·m, J' },
    ],
    siUnit: 'J·s or kg·m²/s',
    dimensionalFormula: '[M^1 L^2 T^-1]',
    conditionsOfApplicability: {
      en: 'Conservation I₁ω₁ = I₂ω₂ applies strictly when net external torque about the chosen axis is zero.',
      hi: 'I₁ω₁ = I₂ω₂ तभी मान्य है जब घूर्णन अक्ष के परितः कुल बाह्य बल आघूर्ण शून्य हो।',
    },
    whenToUse: {
      en: 'For rotating turntable + falling mass, ballet skater/ice skater, planetary elliptical orbits, and Earth shrinking problems.',
      hi: 'घूमती मेज पर भार रखने, नर्तकी के हाथ मोड़ने, तथा ग्रहों/पृथ्वी के सिकुड़ने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If Earth suddenly shrinks to half its present radius without changing mass, what is the new duration of a day?',
        hi: 'यदि पृथ्वी का द्रव्यमान वही रहे और त्रिज्या आधी हो जाए, तो नए दिन की अवधि कितनी होगी?',
      },
      solution: {
        en: '$I_1\\omega_1 = I_2\\omega_2 \\implies R^2 (2\\pi/T_1) = (R/2)^2 (2\\pi/T_2) \\implies T_2 = T_1 / 4 = 24 / 4 = 6\\text{ hours}$.',
        hi: '$I \\propto R^2$ और $T \\propto I$, अतः $T_2 = 24/4 = 6\\text{ घंटे}$।',
      },
    },
    shortcuts: {
      en: ['When L is constant, K_rot = L²/(2I) ∝ 1/I. So shrinking radius increases rotational KE!'],
      hi: ['L नियत रहने पर घूर्णन गतिज ऊर्जा K ∝ 1/I होती है।'],
    },
    commonMistakes: {
      en: ['Assuming rotational kinetic energy stays constant when a person drops onto a spinning disc (KE decreases!).'],
      hi: ['घूमती डिस्क पर द्रव्यमान गिरने पर गतिज ऊर्जा को संरक्षित मान लेना।'],
    },
    specialCases: {
      en: ['A particle moving in a straight line not passing through origin has constant non-zero angular momentum L = m v r_perp!'],
      hi: ['मूल बिंदु से बाहर सरल रेखा में चलते कण का भी कोणीय संवेग mvr_⊥ नियत व अशून्य होता है।'],
    },
    relatedFormulaIds: ['f-05-02', 'f-05-03', 'f-05-08'],
  },
  {
    id: 'f-05-06',
    chapterId: 'unit-05',
    topic: { en: 'Rotational Kinematics', hi: 'घूर्णी शुद्ध गतिकी' },
    name: { en: 'Equations of Rotational Motion & Work', hi: 'घूर्णी गति के समीकरण व घूर्णन कार्य' },
    latex: '\\omega = \\omega_0 + \\alpha t, \\quad \\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2, \\quad \\omega^2 - \\omega_0^2 = 2\\alpha\\theta, \\quad W = \\tau\\theta, \\quad P = \\tau\\omega',
    plainText: 'ω = ω₀ + αt; θ = ω₀t + ½αt²; ω² - ω₀² = 2αθ; P = τω',
    explanation: {
      en: 'Rotational kinematics under constant angular acceleration directly mirrors linear kinematics with substitutions x → θ, v → ω, a → α, m → I, and F → τ.',
      hi: 'नियत कोणीय त्वरण के अंतर्गत घूर्णी गति के समीकरण रैखिक गति के समान होते हैं, जहाँ x→θ, v→ω, a→α, m→I तथा F→τ रखा जाता है।',
    },
    variables: [
      { symbol: '\\omega_0, \\omega', meaning: { en: 'Initial & final angular velocities', hi: 'प्रारंभिक व अंतिम कोणीय वेग' }, unit: 'rad/s' },
      { symbol: '\\theta, t', meaning: { en: 'Angular displacement (2π×rev) & time', hi: 'कोणीय विस्थापन व समय' }, unit: 'rad, s' },
      { symbol: '\\alpha', meaning: { en: 'Constant angular acceleration', hi: 'नियत कोणीय त्वरण' }, unit: 'rad/s²' },
      { symbol: '\\tau, W, P', meaning: { en: 'Torque, rotational work & power', hi: 'बल आघूर्ण, घूर्णन कार्य व शक्ति' }, unit: 'N·m, J, W' },
    ],
    siUnit: 'rad, rad/s, rad/s²',
    dimensionalFormula: '[M^0 L^0 T^0], [M^0 L^0 T^-1], [M^0 L^0 T^-2]',
    conditionsOfApplicability: {
      en: 'Valid strictly for rotation about a fixed axis with CONSTANT angular acceleration α.',
      hi: 'स्थिर अक्ष के परितः केवल नियत कोणीय त्वरण α के लिए मान्य।',
    },
    whenToUse: {
      en: 'For flywheels/fans accelerating or decelerating to rest and counting total revolutions.',
      hi: 'पंखे या पहिये के चक्करों की संख्या तथा कोणीय मंदन के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A flywheel accelerates uniformly from rest to $10\\text{ rad/s}$ in $5\\text{ s}$. Find angular displacement in radians.',
        hi: 'एक पहिया विराम से $5\\text{ s}$ में $10\\text{ rad/s}$ तक त्वरित होता है। कोणीय विस्थापन ज्ञात करें।',
      },
      solution: {
        en: '$\\theta = \\left(\\frac{\\omega_0 + \\omega}{2}\\right) t = \\left(\\frac{0 + 10}{2}\\right) \\times 5 = 25\\text{ rad}$.',
        hi: '$\\theta = \\frac{0+10}{2} \\times 5 = 25\\text{ rad}$।',
      },
    },
    shortcuts: {
      en: ['Number of revolutions N = θ / (2π).'],
      hi: ['चक्करों की संख्या N = θ / (2π) होती है।'],
    },
    commonMistakes: {
      en: ['Plugging rpm or revolutions directly into rad equations without multiplying by 2π.'],
      hi: ['चक्करों या rpm को 2π से गुणा किए बिना सीधे सूत्र में रख देना।'],
    },
    specialCases: {
      en: ['If torque varies with θ, rotational work W = ∫τ dθ.'],
      hi: ['परिवर्ती बल आघूर्ण होने पर कार्य W = ∫τ dθ होता है।'],
    },
    relatedFormulaIds: ['f-02-01', 'f-05-02'],
  },
  {
    id: 'f-05-07',
    chapterId: 'unit-05',
    topic: { en: 'Rolling Motion', hi: 'लोटनिक गति (बिना फिसले)' },
    name: { en: 'Pure Rolling Energy & Inclined Plane Acceleration', hi: 'शुद्ध लोटनिक ऊर्जा एवं आनत तल पर त्वरण' },
    latex: 'v_{\\text{com}} = \\omega R, \\quad K_{\\text{total}} = \\frac{1}{2}mv^2\\left(1 + \\frac{K^2}{R^2}\\right), \\quad a_{\\text{roll}} = \\frac{g\\sin\\theta}{1 + K^2/R^2}',
    plainText: 'v_com = ωR; K_total = ½mv²(1 + K²/R²); a_roll = g sinθ / (1 + K²/R²)',
    explanation: {
      en: 'In pure rolling without slipping, the bottom point of contact has zero instantaneous velocity (v = ωR), so static friction does zero work and total energy combines translational + rotational KE. Bodies with smaller K²/R² (e.g. solid sphere = 2/5) accelerate fastest down an incline!',
      hi: 'बिना फिसले शुद्ध लोटनिक गति में संपर्क बिंदु का वेग शून्य होता है (v = ωR), अतः स्थैतिक घर्षण शून्य कार्य करता है। सबसे कम K²/R² वाला पिंड (जैसे ठोस गोला = 2/5) आनत तल पर सबसे तेज नीचे आता है।',
    },
    variables: [
      { symbol: 'v_{\\text{com}}, \\omega, R', meaning: { en: 'COM speed, angular speed & wheel radius', hi: 'COM चाल, कोणीय चाल व त्रिज्या' }, unit: 'm/s, rad/s, m' },
      { symbol: 'K_{\\text{total}}, m', meaning: { en: 'Total kinetic energy & mass of body', hi: 'कुल गतिज ऊर्जा व द्रव्यमान' }, unit: 'J, kg' },
      { symbol: 'K^2 / R^2', meaning: { en: 'Shape factor (Sphere 2/5, Disc 1/2, Ring 1)', hi: 'आकृति गुणांक (K²/R²)' }, unit: 'Dimensionless' },
      { symbol: 'a_{\\text{roll}}, \\theta, g', meaning: { en: 'Rolling accel, incline angle & gravity (g = 9.8 m/s²)', hi: 'लोटनिक त्वरण, आनत कोण व गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'm/s², rad, m/s²' },
    ],
    siUnit: 'J (K_total), m/s² (a_roll)',
    dimensionalFormula: '[M^1 L^2 T^-2], [M^0 L^1 T^-2]',
    conditionsOfApplicability: {
      en: 'Requires sufficient static friction so tanθ ≤ μ_s (1 + R²/K²) for pure rolling without slipping.',
      hi: 'शुद्ध लोटनिक गति बिना फिसले होने हेतु पर्याप्त स्थैतिक घर्षण (tanθ ≤ μ_s(1 + R²/K²)) आवश्यक है।',
    },
    whenToUse: {
      en: 'For racing sphere/disc/cylinder/ring down an incline and finding rotational fraction of total KE.',
      hi: 'आनत तल से गोले/चकती/वलय की दौड़ व घूर्णन ऊर्जा अंश वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'What fraction of total kinetic energy of a pure rolling solid sphere is rotational kinetic energy?',
        hi: 'बिना फिसले लुढ़कते ठोस गोले की कुल गतिज ऊर्जा का कितना अंश घूर्णन गतिज ऊर्जा होता है?',
      },
      solution: {
        en: '$\\frac{K_{\\text{rot}}}{K_{\\text{total}}} = \\frac{K^2/R^2}{1 + K^2/R^2} = \\frac{2/5}{1 + 2/5} = \\frac{2}{7}$.',
        hi: '$K_{\\text{rot}}/K_{\\text{total}} = \\frac{2/5}{7/5} = \\frac{2}{7}$।',
      },
    },
    shortcuts: {
      en: ['Arrival race order down incline (fastest → slowest): Solid Sphere (2/5) > Disc/Solid Cyl (1/2) > Hollow Sphere (2/3) > Ring/Hollow Cyl (1)!'],
      hi: ['आनत तल पर सबसे पहले पहुंचने का क्रम: ठोस गोला > चकती > खोखला गोला > वलय।'],
    },
    commonMistakes: {
      en: ['Saying friction is zero in accelerated rolling down an incline (static friction IS needed to provide torque!).'],
      hi: ['आनत तल पर लुढ़कने में घर्षण शून्य मान लेना (कोणीय त्वरण हेतु स्थैतिक घर्षण आवश्यक है)।'],
    },
    specialCases: {
      en: ['Speed at bottom of height h: v = √[2gh / (1 + K²/R²)].'],
      hi: ['h ऊँचाई से लुढ़ककर नीचे पहुँचने पर वेग v = √[2gh / (1 + K²/R²)] होता है।'],
    },
    relatedFormulaIds: ['f-05-03', 'f-05-05'],
  },
  {
    id: 'f-05-08',
    chapterId: 'unit-05',
    topic: { en: 'Angular Impulse', hi: 'कोणीय आवेग' },
    name: { en: 'Angular Impulse & Toppling Condition', hi: 'कोणीय आवेग व पलटने (Toppling) की शर्त' },
    latex: '\\vec{J}_{\\text{ang}} = \\int \\vec{\\tau}\\,dt = \\Delta\\vec{L} = I(\\omega_f - \\omega_i), \\qquad F_{\\text{topple}} h > mg \\frac{b}{2}',
    plainText: 'J_ang = ∫τ dt = ΔL = I(ω_f - ω_i); Toppling: F h > mg(b/2)',
    explanation: {
      en: 'Angular impulse equals the change in angular momentum. A uniform block of width b pushed horizontally at height h topples before sliding if the overturning torque F·h exceeds the restoring gravity torque mg(b/2).',
      hi: 'कोणीय आवेग कोणीय संवेग परिवर्तन के बराबर होता है। b चौड़ाई के ब्लॉक को h ऊँचाई पर धकेलने से वह फिसलने से पहले तब पलटता है जब F·h > mg(b/2) हो।',
    },
    variables: [
      { symbol: '\\vec{J}_{\\text{ang}}, \\Delta\\vec{L}', meaning: { en: 'Angular impulse & change in angular momentum', hi: 'कोणीय आवेग व कोणीय संवेग परिवर्तन' }, unit: 'kg·m²/s' },
      { symbol: 'I, \\omega_i, \\omega_f', meaning: { en: 'MOI, initial & final angular speeds', hi: 'जड़त्व आघूर्ण, प्रारंभिक व अंतिम कोणीय चाल' }, unit: 'kg·m², rad/s' },
      { symbol: 'F_{\\text{topple}}, m, g', meaning: { en: 'Applied toppling force, block mass & g (9.8 m/s²)', hi: 'पलटने का बल, द्रव्यमान व g (9.8 m/s²)' }, unit: 'N, kg, m/s²' },
      { symbol: 'b, h', meaning: { en: 'Base width & height where force is applied', hi: 'आधार चौड़ाई व बल की ऊँचाई' }, unit: 'm' },
    ],
    siUnit: 'N·m·s (J_ang)',
    dimensionalFormula: '[M^1 L^2 T^-1]',
    conditionsOfApplicability: {
      en: 'Toppling formula assumes uniform cube/cuboid resting on a horizontal surface with sufficient friction against sliding.',
      hi: 'पलटने का सूत्र समरूप घनाभ के लिए तब लागू है जब सतह पर फिसलने से रोकने हेतु पर्याप्त घर्षण हो।',
    },
    whenToUse: {
      en: 'For rod struck by impulsive blow/bullet and minimum force to topple a cube/cylinder.',
      hi: 'छड़ पर आवेगी टक्कर तथा घन/बेलन को पलटाने वाले न्यूनतम बल के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A uniform cube of side $a$ and mass $m$ rests on a rough floor. Find minimum horizontal force at its top edge to topple it.',
        hi: '$a$ भुजा और $m$ द्रव्यमान के समरूप घन को ऊपरी किनारे पर धकेलकर पलटाने हेतु न्यूनतम क्षैतिज बल बताएं।',
      },
      solution: {
        en: 'Pivot about front bottom edge: $F a = mg(a/2) \\implies F = \\frac{mg}{2}$.',
        hi: '$F \\cdot a = mg(a/2) \\implies F = \\frac{mg}{2}$।',
      },
    },
    shortcuts: {
      en: ['A cube of side a pushed at top edge topples before sliding if μ > 0.5!'],
      hi: ['यदि μ > 0.5 हो तो घन फिसलने से पहले पलट जाएगा।'],
    },
    commonMistakes: {
      en: ['Taking restoring lever arm as full width a instead of half width a/2!'],
      hi: ['गुरुत्व बल आघूर्ण की भुजा a/2 के स्थान पर पूरी भुजा a रख देना।'],
    },
    specialCases: {
      en: ['On a pivoted rod of length L hit at distance x from pivot by impulse J: J·x = (ML²/3)ω.'],
      hi: ['कीलकित छड़ पर x दूरी पर आवेग J लगने पर J·x = (ML²/3)ω होता है।'],
    },
    relatedFormulaIds: ['f-05-02', 'f-05-05'],
  },
];
