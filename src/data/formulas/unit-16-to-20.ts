import { Formula } from '@/types/physics';

export const FORMULAS_16_TO_20: Formula[] = [
  // ================= UNIT 16: OPTICS =================
  {
    id: 'f-16-01',
    chapterId: 'unit-16',
    topic: { en: 'Spherical Mirrors & Refraction', hi: 'गोलीय दर्पण एवं अपवर्तन' },
    name: { en: 'Mirror Formula, Snell’s Law & Total Internal Reflection', hi: 'दर्पण सूत्र, स्नेल नियम व पूर्ण आंतरिक परावर्तन' },
    latex: '\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\quad m = -\\frac{v}{u} = \\frac{f}{f-u}, \\quad n_1\\sin i = n_2\\sin r, \\quad \\sin C = \\frac{n_{\\text{rarer}}}{n_{\\text{denser}}}',
    plainText: '1/v + 1/u = 1/f; m = -v/u; n₁ sin i = n₂ sin r; sin C = n_rarer / n_denser',
    explanation: {
      en: 'Following New Cartesian sign convention, distances in the direction of incident light are positive. Total internal reflection (TIR) occurs ONLY when light goes from denser to rarer medium with angle of incidence i > critical angle C.',
      hi: 'नई कार्तीय चिन्ह परिपाटी में आपतित प्रकाश की दिशा में दूरियाँ धनात्मक होती हैं। पूर्ण आंतरिक परावर्तन तभी होता है जब प्रकाश सघन से विरल माध्यम में क्रांतिक कोण C से अधिक कोण पर आपतित हो।',
    },
    variables: [
      { symbol: 'u, v, f, m', meaning: { en: 'Object dist, image dist, focal length & lateral magnification', hi: 'बिंब दूरी, प्रतिबिंब दूरी, फोकस दूरी व आवर्धन' }, unit: 'm/cm, Dimless' },
      { symbol: 'n_1, n_2, i, r', meaning: { en: 'Refractive indices & incidence/refraction angles', hi: 'अपवर्तनांक तथा आपतन व अपवर्तन कोण' }, unit: 'Dimless, deg/rad' },
      { symbol: 'C', meaning: { en: 'Critical angle (from denser to rarer medium)', hi: 'क्रांतिक कोण' }, unit: 'deg/rad' },
    ],
    siUnit: 'm (u, v, f)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Mirror formula applies strictly to paraxial rays (small aperture); TIR requires n_1 > n_2 and incidence angle i > C.',
      hi: 'दर्पण सूत्र उपाक्षीय (paraxial) किरणों हेतु; TIR तभी होता है जब प्रकाश सघन से विरल माध्यम में i > C पर जाए।',
    },
    whenToUse: {
      en: 'For spherical mirror image positions, apparent depth, and optical fibres / prism TIR.',
      hi: 'गोलीय दर्पण प्रतिबिंब, आभासी गहराई व पूर्ण आंतरिक परावर्तन के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Find the critical angle for light going from glass ($n = \\sqrt{2}$) to air ($n = 1$).',
        hi: 'काँच ($n = \\sqrt{2}$) से वायु ($n = 1$) में जाने वाले प्रकाश के लिए क्रांतिक कोण ज्ञात करें।',
      },
      solution: {
        en: '$\\sin C = \\frac{1}{\\sqrt{2}} \\implies C = 45^\\circ$.',
        hi: '$\\sin C = 1/\\sqrt{2} \\implies C = 45^\\circ$।',
      },
    },
    shortcuts: {
      en: ['Concave mirror f < 0; Convex mirror f > 0. Lateral magnification m > 0 is virtual/erect; m < 0 is real/inverted.'],
      hi: ['अवतल दर्पण f < 0; उत्तल दर्पण f > 0। m > 0 आभासी/सीधा, m < 0 वास्तविक/उल्टा प्रतिबिंब दर्शाता है।'],
    },
    commonMistakes: {
      en: ['Using lens formula (1/v - 1/u) for mirrors, or forgetting that mirror focal length is independent of surrounding medium!'],
      hi: ['दर्पण सूत्र में (-) लगा देना, या जल में डुबाने पर दर्पण की फोकस दूरी बदलती मान लेना (नहीं बदलती!)।'],
    },
    specialCases: {
      en: ['Radius of circle of illuminance on water surface above a point source at depth h: R = h / √(n² - 1) = h tan C.'],
      hi: ['h गहराई पर जल में स्रोत से सतह पर बने प्रकाश वृत्त की त्रिज्या R = h / √(n² - 1) होती है।'],
    },
    relatedFormulaIds: ['f-16-02', 'f-16-06'],
  },
  {
    id: 'f-16-02',
    chapterId: 'unit-16',
    topic: { en: 'Thin Lenses & Combinations', hi: 'पतले लेंस एवं संयोजन' },
    name: { en: 'Lens Formula, Lens-Maker’s Formula & Power', hi: 'लेंस सूत्र, लेंस मेकर सूत्र व क्षमता' },
    latex: '\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\quad \\frac{1}{f} = \\left(\\frac{n_L}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right), \\quad P = \\frac{1}{f(\\text{m})}, \\quad P_{\\text{eq}} = P_1 + P_2',
    plainText: '1/v - 1/u = 1/f; 1/f = (n_L/n_m - 1)(1/R₁ - 1/R₂); P = 1/f(m); P_eq = P₁ + P₂',
    explanation: {
      en: 'Lens-maker’s formula determines focal length from radii of curvature and relative refractive index n_L / n_m. When immersed in a liquid of n_m > n_L, focal length sign flips (converging lens becomes diverging!).',
      hi: 'लेंस मेकर सूत्र लेंस की फोकस दूरी को वक्रता त्रिज्याओं व सापेक्ष अपवर्तनांक से जोड़ता है। यदि माध्यम का अपवर्तनांक लेंस से अधिक हो जाए तो उत्तल लेंस अवतल की तरह व्यवहार करने लगता है।',
    },
    variables: [
      { symbol: 'u, v, f', meaning: { en: 'Object distance, image distance & thin-lens focal length', hi: 'बिंब दूरी, प्रतिबिंब दूरी व फोकस दूरी' }, unit: 'm or cm' },
      { symbol: 'n_L, n_m, R_1, R_2', meaning: { en: 'Lens/medium refractive indices & radii of curvature', hi: 'लेंस/माध्यम अपवर्तनांक व वक्रता त्रिज्याएँ' }, unit: 'Dimless, m/cm' },
      { symbol: 'P, P_{\\text{eq}}', meaning: { en: 'Lens power (1/f in m) & combined power in contact', hi: 'लेंस क्षमता व संपर्क में कुल क्षमता' }, unit: 'D (m⁻¹)' },
    ],
    siUnit: 'm (f), D = m^-1 (P)',
    dimensionalFormula: '[M^0 L^-1 T^0] (P)',
    conditionsOfApplicability: {
      en: 'Valid for thin lenses with identical media on both sides under paraxial approximation; P_eq = P1 + P2 applies strictly to thin lenses in contact.',
      hi: 'दोनों ओर समान माध्यम वाले पतले लेंसों व उपाक्षीय किरणों हेतु मान्य; P_eq = P₁ + P₂ संपर्क में रखे पतले लेंसों हेतु है।',
    },
    whenToUse: {
      en: 'For submerged lenses, equiconvex/plano-convex lenses, silvered lenses, and thin lenses in contact or separated by d.',
      hi: 'द्रव में डूबे लेंस, समतलोत्तल लेंस व संपर्क में रखे लेंसों की क्षमता के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'An equiconvex glass lens ($n = 1.5$) has focal length $20\\text{ cm}$ in air. Find its focal length in water ($n_w = 4/3$).',
        hi: 'काँच ($n=1.5$) के उभयोत्तल लेंस की वायु में फोकस दूरी $20\\text{ cm}$ है। जल ($n_w=4/3$) में फोकस दूरी बताएं।',
      },
      solution: {
        en: '$\\frac{f_w}{f_a} = \\frac{n_g - 1}{n_g/n_w - 1} = \\frac{1.5 - 1}{(1.5 / 1.333) - 1} = \\frac{0.5}{1/8} = 4 \\implies f_w = 4 \\times 20 = 80\\text{ cm}$.',
        hi: '$f_w / f_a = \\frac{0.5}{9/8 - 1} = 4 \\implies f_w = 80\\text{ cm}$।',
      },
    },
    shortcuts: {
      en: ['Equiconvex glass (n=1.5): f = R in air, and f_water = 4 f_air! Cutting lens horizontally does NOT change f; cutting vertically DOUBLES f!'],
      hi: ['काँच के लेंस की जल में फोकस दूरी वायु की 4 गुनी हो जाती है। ऊर्ध्वाधर काटने पर f दोगुनी, क्षैतिज काटने पर अपरिवर्तित रहती है।'],
    },
    commonMistakes: {
      en: ['Substituting f in cm directly into P = 1/f without converting to metres (use P = 100 / f_cm).'],
      hi: ['f को मीटर में बदले बिना सीधे P = 1/f से डायोप्टर निकाल लेना।'],
    },
    specialCases: {
      en: ['Two lenses separated by distance d: 1/f_eq = 1/f1 + 1/f2 - d/(f1 f2).'],
      hi: ['d दूरी पर रखे दो लेंसों के लिए: 1/f_eq = 1/f1 + 1/f2 - d/(f1 f2)।'],
    },
    relatedFormulaIds: ['f-16-01', 'f-16-03'],
  },
  {
    id: 'f-16-03',
    chapterId: 'unit-16',
    topic: { en: 'Refraction Through a Prism', hi: 'प्रिज्म से अपवर्तन' },
    name: { en: 'Prism Deviation, Refractive Index & Thin Prism', hi: 'प्रिज्म विचलन, अपवर्तनांक व पतला प्रिज्म' },
    latex: '\\delta = i + e - A, \\quad r_1 + r_2 = A, \\quad n = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}, \\quad \\delta_{\\text{thin}} = (n - 1)A',
    plainText: 'δ = i + e - A; r₁ + r₂ = A; n = sin((A + δ_m)/2)/sin(A/2); δ_thin = (n - 1)A',
    explanation: {
      en: 'In a prism, deviation δ is minimum when i = e (symmetric passage, r1 = r2 = A/2). For small prism angles (A < 10°), deviation δ_thin ≈ (n - 1)A is nearly independent of angle of incidence.',
      hi: 'प्रिज्म में न्यूनतम विचलन तब होता है जब i = e हो (r1 = r2 = A/2)। छोटे प्रिज्म कोण (A < 10°) वाले पतले प्रिज्म हेतु विचलन δ = (n-1)A होता है।',
    },
    variables: [
      { symbol: '\\delta, \\delta_m, \\delta_{\\text{thin}}', meaning: { en: 'Angle of deviation, minimum deviation & thin-prism deviation', hi: 'विचलन, न्यूनतम विचलन व पतले प्रिज्म का विचलन कोण' }, unit: 'deg/rad' },
      { symbol: 'i, e, r_1, r_2', meaning: { en: 'Incidence, emergence & internal refracting angles', hi: 'आपतन, निर्गत तथा आंतरिक अपवर्तन कोण' }, unit: 'deg/rad' },
      { symbol: 'A, n', meaning: { en: 'Prism refracting angle & refractive index of glass', hi: 'प्रिज्म कोण व पदार्थ का अपवर्तनांक' }, unit: 'deg/rad, Dimless' },
    ],
    siUnit: 'deg/rad (δ, A)',
    dimensionalFormula: '[M^0 L^0 T^0]',
    conditionsOfApplicability: {
      en: 'Prism formula with δ_m requires minimum deviation condition (i = e); δ = (n-1)A applies strictly to small prism angle A and small i.',
      hi: 'अपवर्तनांक सूत्र न्यूनतम विचलन (i = e) हेतु तथा (n-1)A सूत्र छोटे प्रिज्म कोण A व छोटे आपतन कोण हेतु मान्य है।',
    },
    whenToUse: {
      en: 'For prism minimum deviation, grazing emergence / no-emergence (A > 2C), and dispersive prism combinations.',
      hi: 'प्रिज्म न्यूनतम विचलन, निर्गत न होने की शर्त (A > 2C) तथा पतले प्रिज्म प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A light ray passes through an equilateral prism ($A = 60^\\circ$) with $i = e = \\frac{3}{4}A$. Find angle of deviation.',
        hi: 'समबाहु प्रिज्म ($A = 60^\\circ$) से गुजरने वाली किरण के लिए $i = e = \\frac{3}{4}A$ है। विचलन कोण ज्ञात करें।',
      },
      solution: {
        en: '$i = e = \\frac{3}{4}(60^\\circ) = 45^\\circ$. $\\delta = i + e - A = 45^\\circ + 45^\\circ - 60^\\circ = 30^\\circ$.',
        hi: '$i = e = 45^\\circ$, अतः $\\delta = 45^\\circ + 45^\\circ - 60^\\circ = 30^\\circ$।',
      },
    },
    shortcuts: {
      en: ['No light emerges from a prism of critical angle C if A > 2C! If light enters normally (i=0 ⇒ r1=0 ⇒ r2=A), it undergoes TIR at 2nd face if A > C.'],
      hi: ['यदि प्रिज्म कोण A > 2C हो तो कोई भी किरण बाहर नहीं निकलती; लंबवत आपतन (i=0) पर A > C होने से TIR होता है।'],
    },
    commonMistakes: {
      en: ['Using δ = (n-1)A for a 60° equilateral prism! (Use the exact Snell / sin((A+δ_m)/2) formula for large A!).'],
      hi: ['60° के बड़े प्रिज्म के लिए भी पतले प्रिज्म का सूत्र δ = (n-1)A लगा देना।'],
    },
    specialCases: {
      en: ['Condition for zero net deviation without dispersion / dispersion without deviation combines crown and flint thin prisms.'],
      hi: ['बिना विचलन वर्ण-विक्षेपण हेतु क्राउन व फ्लिंट प्रिज्म विपरीत दिशा में जोड़ते हैं।'],
    },
    relatedFormulaIds: ['f-16-01', 'f-20-08'],
  },
  {
    id: 'f-16-04',
    chapterId: 'unit-16',
    topic: { en: 'Wave Optics: Interference (YDSE)', hi: 'तरंग प्रकाशिकी: व्यतिकरण (YDSE)' },
    name: { en: 'Resultant Intensity & YDSE Fringe Width', hi: 'परिणामी तीव्रता व YDSE फ्रिंज चौड़ाई' },
    latex: 'I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi, \\quad \\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2, \\quad \\beta = \\frac{\\lambda D}{d}',
    plainText: 'I = I₁ + I₂ + 2√(I₁I₂)cosφ; β = λD/d',
    explanation: {
      en: 'In Young’s double-slit experiment (YDSE), bright and dark fringes are equally spaced with fringe width β = λD/d. For equal slit intensities I_0, I = 4I_0 cos²(φ/2). Immersing the setup in liquid of index n reduces β to β/n.',
      hi: 'यंग के द्वि-स्लिट प्रयोग में फ्रिंज चौड़ाई β = λD/d सभी दीप्त व अदीप्त फ्रिंजों के लिए समान होती है। पूरे उपकरण को n अपवर्तनांक के द्रव में डुबाने पर फ्रिंज चौड़ाई β/n रह जाती है।',
    },
    variables: [
      { symbol: 'I, I_1, I_2, \\phi', meaning: { en: 'Resultant & individual slit intensities, and phase difference', hi: 'परिणामी व व्यक्तिगत तीव्रताएँ और कलांतर' }, unit: 'W/m², rad' },
      { symbol: 'I_{\\max}, I_{\\min}', meaning: { en: 'Maximum (constructive) & minimum (destructive) intensities', hi: 'अधिकतम व न्यूनतम तीव्रता' }, unit: 'W/m²' },
      { symbol: '\\beta, \\lambda, D, d', meaning: { en: 'Fringe width, wavelength, screen dist & slit separation', hi: 'फ्रिंज चौड़ाई, तरंगदैर्ध्य, पर्दा दूरी व स्लिट अंतराल' }, unit: 'm' },
    ],
    siUnit: 'm (β)',
    dimensionalFormula: '[M^0 L^1 T^0] (β)',
    conditionsOfApplicability: {
      en: 'YDSE fringe formula requires two coherent monochromatic sources with D ≫ d and d ≫ λ.',
      hi: 'दो कला-संबद्ध एकवर्णी स्रोतों तथा D ≫ d व d ≫ λ की शर्तों के अधीन मान्य।',
    },
    whenToUse: {
      en: 'For I_max / I_min ratios, scaling β with D, d, λ, liquid immersion, and thin-film fringe shift.',
      hi: 'I_max / I_min अनुपात, फ्रिंज चौड़ाई परिवर्तन व पतली फिल्म द्वारा फ्रिंज विस्थापन के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'In YDSE with fringe width $\\beta$, if slit separation $d$ is halved and screen distance $D$ is doubled, find new fringe width.',
        hi: 'YDSE में स्लिट अंतराल $d$ आधा और पर्दे की दूरी $D$ दोगुनी करने पर नई फ्रिंज चौड़ाई क्या होगी?',
      },
      solution: {
        en: '$\\beta\' = \\frac{\\lambda (2D)}{d/2} = 4\\frac{\\lambda D}{d} = 4\\beta$.',
        hi: '$\\beta\' = \\frac{2}{1/2} \\beta = 4\\beta$।',
      },
    },
    shortcuts: {
      en: ['Angular fringe width θ = β/D = λ/d (independent of D!). Thin film of thickness t and index μ shifts fringes by Δy = (D/d)(μ-1)t = (β/λ)(μ-1)t.'],
      hi: ['कोणीय फ्रिंज चौड़ाई θ = λ/d पर्दे की दूरी D से स्वतंत्र होती है।'],
    },
    commonMistakes: {
      en: ['Adding amplitudes directly for I_max/I_min without squaring, or confusing slit width w with amplitude (I ∝ w ∝ a²).'],
      hi: ['तीव्रता अनुपात में आयामों का वर्ग करना भूल जाना (I ∝ a²)।'],
    },
    specialCases: {
      en: ['For incoherent sources, cross term averages to zero so I_total = I1 + I2 everywhere (no interference pattern).'],
      hi: ['असंबद्ध स्रोतों के लिए परिणामी तीव्रता हर बिंदु पर I₁ + I₂ रहती है।'],
    },
    relatedFormulaIds: ['f-16-05'],
  },
  {
    id: 'f-16-05',
    chapterId: 'unit-16',
    topic: { en: 'Diffraction & Polarization', hi: 'विवर्तन व ध्रुवण' },
    name: { en: 'Single-Slit Central Maximum, Malus’s & Brewster’s Laws', hi: 'एकल झिरी विवर्तन, मैलस नियम व ब्रूस्टर नियम' },
    latex: 'w_{\\text{central}} = \\frac{2\\lambda D}{a}, \\qquad I = I_0\\cos^2\\theta, \\qquad n = \\tan i_p',
    plainText: 'w_central = 2λD/a; I = I₀ cos²θ; n = tan(i_p)',
    explanation: {
      en: 'Single-slit diffraction central bright fringe has TWICE the width (2λD/a) of secondary maxima (λD/a). When unpolarized light passes through an ideal Polaroid, intensity halves to I_0/2; subsequent analyzer at angle θ transmits I cos²θ (Malus). At Brewster angle i_p, reflected and refracted rays are at 90° and reflected light is 100% plane-polarized.',
      hi: 'एकल झिरी विवर्तन में केंद्रीय उच्चिष्ठ की चौड़ाई (2λD/a) अन्य उच्चिष्ठों से दोगुनी होती है। अध्रुवित प्रकाश पहले पोलेरॉइड से गुजरने पर आधा रह जाता है, तथा दूसरे से I cos²θ (मैलस नियम) निकलता है। ब्रूस्टर कोण पर परावर्तित व अपवर्तित किरणें 90° पर होती हैं।',
    },
    variables: [
      { symbol: 'w_{\\text{central}}, \\lambda, D, a', meaning: { en: 'Central diffraction max width, wavelength, screen dist & slit width', hi: 'केंद्रीय उच्चिष्ठ चौड़ाई, तरंगदैर्ध्य, पर्दा दूरी व झिरी चौड़ाई' }, unit: 'm' },
      { symbol: 'I, I_0, \\theta', meaning: { en: 'Transmitted & incident polarized intensities, analyzer angle', hi: 'पारगत व आपतित तीव्रताएँ तथा विश्लेषक कोण' }, unit: 'W/m², deg/rad' },
      { symbol: 'n, i_p', meaning: { en: 'Medium refractive index & polarizing (Brewster) angle', hi: 'माध्यम अपवर्तनांक व ब्रूस्टर कोण' }, unit: 'Dimless, deg/rad' },
    ],
    siUnit: 'm (w_central)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Fraunhofer diffraction width requires D ≫ a²/λ (far field); Brewster’s law gives 100% polarized reflection ONLY at exact incidence angle i_p = tan⁻¹(n).',
      hi: 'दूरस्थ फ्रॉनहोफर विवर्तन हेतु D ≫ a²/λ तथा ब्रूस्टर कोण i_p = tan⁻¹(n) पर ही पूर्ण समतल ध्रुवण प्राप्त होता है।',
    },
    whenToUse: {
      en: 'For central maximum linear/angular width (2λ/a), multi-polaroid intensity transmission, and Brewster angle calculation.',
      hi: 'केंद्रीय उच्चिष्ठ चौड़ाई, पोलेरॉइड से तीव्रता व ब्रूस्टर कोण वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Two Polaroids are crossed ($90^\\circ$). A third Polaroid is placed between them at $45^\\circ$ to the first. If unpolarized light of intensity $I_0$ enters, find final transmitted intensity.',
        hi: 'दो क्रॉस पोलेरॉइडों ($90^\\circ$) के बीच एक तीसरा पोलेरॉइड $45^\\circ$ पर रखा है। $I_0$ तीव्रता के अध्रुवित प्रकाश के लिए निर्गत तीव्रता बताएं।',
      },
      solution: {
        en: 'After 1st: $I_0/2$. After middle ($45^\\circ$): $(I_0/2)\\cos^2 45^\\circ = I_0/4$. After last ($45^\\circ$): $(I_0/4)\\cos^2 45^\\circ = I_0/8$.',
        hi: 'प्रथम से $I_0/2$, मध्य से $I_0/4$ तथा अंतिम से $I_0/8$ तीव्रता निकलेगी।',
      },
    },
    shortcuts: {
      en: ['First Polaroid ALWAYS halves unpolarized light to I_0/2; apply cos²θ ONLY from the 2nd Polaroid onwards! At Brewster angle, reflected light is completely polarized while refracted light is partially polarized.'],
      hi: ['अध्रुवित प्रकाश पर पहले पोलेरॉइड के लिए सीधे I₀/2 लिखें; ब्रूस्टर कोण पर परावर्तित पूर्णतः ध्रुवित व अपवर्तित आंशिक ध्रुवित होती है।'],
    },
    commonMistakes: {
      en: ['Writing w_central = λD/a instead of 2λD/a (missing the factor of 2!).'],
      hi: ['केंद्रीय उच्चिष्ठ की चौड़ाई में 2 गुणांक भूलकर λD/a लिख देना।'],
    },
    specialCases: {
      en: ['Note: Resolving power of microscopes/telescopes is DELETED from current NEET-UG syllabus.'],
      hi: ['नोट: सूक्ष्मदर्शी व दूरदर्शी की विभेदन क्षमता वर्तमान पाठ्यक्रम से हटा दी गई है।'],
    },
    relatedFormulaIds: ['f-16-04'],
  },
  {
    id: 'f-16-06',
    chapterId: 'unit-16',
    topic: { en: 'Spherical Surface & Apparent Depth', hi: 'गोलीय पृष्ठ अपवर्तन व आभासी गहराई' },
    name: { en: 'Refraction at Spherical Surface & Apparent Depth', hi: 'गोलीय पृष्ठ पर अपवर्तन व आभासी गहराई' },
    latex: '\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}, \\qquad d_{\\text{app}} = \\frac{d_{\\text{real}}}{n_{21}}, \\qquad \\Delta t_{\\text{slab}} = t\\left(1 - \\frac{1}{n}\\right)',
    plainText: 'n₂/v - n₁/u = (n₂ - n₁)/R; d_app = d_real / n; shift = t(1 - 1/n)',
    explanation: {
      en: 'Refraction across a spherical interface of radius R separates object medium n1 from image medium n2. Viewing normally into a denser medium of index n shifts objects closer by Δt = t(1 - 1/n).',
      hi: 'R वक्रता त्रिज्या के गोलीय अपवर्तक पृष्ठ पर किरण n₁ माध्यम से n₂ माध्यम में प्रवेश करती है। समतल सघन स्लैब से लंबवत देखने पर प्रतिबिंब t(1 - 1/n) ऊपर उठा प्रतीत होता है।',
    },
    variables: [
      { symbol: 'n_1, n_2, n_{21}, n', meaning: { en: 'Refractive indices (object side, image side, relative n₂/n₁)', hi: 'वस्तु व प्रतिबिंब माध्यम के अपवर्तनांक' }, unit: 'Dimensionless' },
      { symbol: 'u, v, R', meaning: { en: 'Signed object dist, image dist & surface radius of curvature', hi: 'बिंब दूरी, प्रतिबिंब दूरी व वक्रता त्रिज्या' }, unit: 'm or cm' },
      { symbol: 'd_{\\text{real}}, d_{\\text{app}}, t, \\Delta t', meaning: { en: 'Real depth, apparent depth, slab thickness & normal shift', hi: 'वास्तविक/आभासी गहराई, पट्टिका मोटाई व विस्थापन' }, unit: 'm or cm' },
    ],
    siUnit: 'm (u, v, R, t)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'd_app = d_real / n holds strictly for near-normal viewing (paraxial rays); spherical refraction assumes paraxial rays with light going from n1 to n2.',
      hi: 'लगभग लंबवत देखने (उपाक्षीय किरणों) तथा n₁ से n₂ में जाने वाले प्रकाश हेतु मान्य।',
    },
    whenToUse: {
      en: 'For coins/bubbles inside glass spheres, apparent depth of swimming pools/multi-liquid tanks, and normal slab shifts.',
      hi: 'काँच के गोले में बुलबुले की आभासी स्थिति, पानी के टैंक की गहराई व स्लैब विस्थापन प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'An air bubble inside a glass sphere ($n = 1.5$) of radius $10\\text{ cm}$ lies $4\\text{ cm}$ from the surface. Find apparent depth when viewed normally from outside.',
        hi: '$10\\text{ cm}$ त्रिज्या के काँच के गोले ($n = 1.5$) में सतह से $4\\text{ cm}$ भीतर एक बुलबुला है। बाहर से देखने पर आभासी गहराई बताएं।',
      },
      solution: {
        en: 'Light goes glass ($n_1=1.5$) to air ($n_2=1$), $u = -4\\text{ cm}$, $R = -10\\text{ cm}$: $\\frac{1}{v} - \\frac{1.5}{-4} = \\frac{1 - 1.5}{-10} = +0.05 \\implies \\frac{1}{v} = 0.05 - 0.375 = -0.325 \\implies v \\approx -3.08\\text{ cm}$.',
        hi: '$\\frac{1}{v} + \\frac{1.5}{4} = \\frac{-0.5}{-10} \\implies v \\approx -3.08\\text{ cm}$।',
      },
    },
    shortcuts: {
      en: ['If a bird at height y watches a fish at depth x in water (n): apparent distance to bird = y + x/n; apparent distance to fish = n·y + x!'],
      hi: ['हवा से जल देखने पर गहराई x/n दिखती है, जबकि जल से हवा देखने पर ऊँचाई n·y दिखती है।'],
    },
    commonMistakes: {
      en: ['Swapping n1 and n2 when light goes FROM glass INTO air! Remember n1 is ALWAYS the medium containing the object (incident ray)!'],
      hi: ['काँच से वायु में किरण जाने पर n₁ व n₂ को उलट देना (n₁ सदैव वस्तु वाला माध्यम होता है)।'],
    },
    specialCases: {
      en: ['If light goes through multi-layered immiscible liquids of thicknesses t_i and indices n_i: total apparent depth = Σ(t_i / n_i).'],
      hi: ['अनेक द्रव परतों हेतु कुल आभासी गहराई = Σ(t_i / n_i) होती है।'],
    },
    relatedFormulaIds: ['f-16-01', 'f-16-02', 'f-20-08'],
  },
  {
    id: 'f-16-07',
    chapterId: 'unit-16',
    topic: { en: 'Optical Instruments', hi: 'प्रकाशिक यंत्र' },
    name: { en: 'Compound Microscope & Astronomical Telescope Magnification', hi: 'संयुक्त सूक्ष्मदर्शी व खगोलीय दूरदर्शी की आवर्धन क्षमता' },
    latex: 'M_{\\text{micro, }\\infty} = \\frac{L}{f_o}\\cdot\\frac{D}{f_e}, \\quad M_{\\text{micro, }D} = \\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right), \\quad M_{\\text{tel, }\\infty} = \\frac{f_o}{f_e} \\; (L = f_o + f_e)',
    plainText: 'M_micro,∞ = (L/f_o)(D/f_e); M_micro,D = (v_o/u_o)(1 + D/f_e); M_tel,∞ = f_o/f_e; L_tel = f_o + f_e',
    explanation: {
      en: 'A compound microscope uses short-focal-length objective (f_o < f_e) and larger eyepiece to magnify tiny nearby objects. An astronomical telescope uses a large-aperture, long-focal-length objective (f_o ≫ f_e) to view distant stars.',
      hi: 'संयुक्त सूक्ष्मदर्शी में छोटी फोकस दूरी का अभिदृश्यक (f_o < f_e) होता है, जबकि खगोलीय दूरदर्शी में बड़ी फोकस दूरी व बड़े द्वारक का अभिदृश्यक (f_o ≫ f_e) होता है।',
    },
    variables: [
      { symbol: 'M_{\\text{micro}}, M_{\\text{tel}}', meaning: { en: 'Angular magnifications of microscope & telescope', hi: 'सूक्ष्मदर्शी व दूरदर्शी का कोणीय आवर्धन' }, unit: 'Dimensionless' },
      { symbol: 'f_o, f_e, u_o, v_o', meaning: { en: 'Objective/eyepiece focal lengths & objective object/image dists', hi: 'अभिदृश्यक/नेत्रिका फोकस दूरी, बिंब व प्रतिबिंब दूरी' }, unit: 'cm or m' },
      { symbol: 'L, D', meaning: { en: 'Tube length (distance between lenses) & near point (25 cm)', hi: 'नली की लंबाई व स्पष्ट दर्शन की न्यूनतम दूरी (25 cm)' }, unit: 'cm or m' },
    ],
    siUnit: 'Dimensionless (M), m (L)',
    dimensionalFormula: '[M^0 L^0 T^0] (M)',
    conditionsOfApplicability: {
      en: 'Normal adjustment places final image at infinity (relaxed eye, M = f_o/f_e for telescope); strained-eye adjustment places final image at near point D = 25 cm.',
      hi: 'सामान्य समायोजन (श्रांत नेत्र) में अंतिम प्रतिबिंब अनंत पर बनता है; स्पष्ट दर्शन समायोजन में प्रतिबिंब D = 25 cm पर बनता है।',
    },
    whenToUse: {
      en: 'For magnifying power and tube length calculations of refracting/reflecting telescopes and compound microscopes.',
      hi: 'सूक्ष्मदर्शी व दूरदर्शी की आवर्धन क्षमता और नली की लंबाई ज्ञात करने में।',
    },
    example: {
      problem: {
        en: 'An astronomical telescope in normal adjustment has magnifying power $20$ and distance between lenses $105\\text{ cm}$. Find $f_o$ and $f_e$.',
        hi: 'सामान्य समायोजन में एक दूरदर्शी की आवर्धन क्षमता $20$ तथा लेंसों के बीच दूरी $105\\text{ cm}$ है। $f_o$ व $f_e$ ज्ञात करें।',
      },
      solution: {
        en: '$f_o / f_e = 20 \\implies f_o = 20 f_e$. Tube length $f_o + f_e = 105 \\implies 21 f_e = 105 \\implies f_e = 5\\text{ cm},\\, f_o = 100\\text{ cm}$.',
        hi: '$21 f_e = 105 \\implies f_e = 5\\text{ cm}, f_o = 100\\text{ cm}$।',
      },
    },
    shortcuts: {
      en: ['Reflecting telescope (Cassegrain) uses a parabolic concave mirror objective — eliminating chromatic aberration and spherical aberration!'],
      hi: ['परावर्ती दूरदर्शी (कैसिग्रेन) में वर्ण विपथन (chromatic aberration) पूर्णतः समाप्त हो जाता है।'],
    },
    commonMistakes: {
      en: ['Forgetting that for telescope M_D = (f_o / f_e)(1 + f_e / D), NOT (1 + D/f_e)!'],
      hi: ['दूरदर्शी में स्पष्ट दर्शन हेतु (1 + f_e/D) के स्थान पर (1 + D/f_e) लिख देना।'],
    },
    specialCases: {
      en: ['Resolving power of microscope and telescope is DELETED from the current NMC NEET-UG syllabus.'],
      hi: ['सूक्ष्मदर्शी व दूरदर्शी की विभेदन क्षमता वर्तमान NMC पाठ्यक्रम से हटा दी गई है।'],
    },
    relatedFormulaIds: ['f-16-02'],
  },
  {
    id: 'f-16-08',
    chapterId: 'unit-16',
    topic: { en: 'Huygens’ Principle & Wavefronts', hi: 'हाइगेन्स सिद्धांत व तरंगाग्र' },
    name: { en: 'Huygens’ Construction, Snell’s Law & Wavelength Shift', hi: 'हाइगेन्स तरंग सिद्धांत व अपवर्तन में तरंगदैर्ध्य परिवर्तन' },
    latex: 'n = \\frac{c}{v} = \\frac{\\sin i}{\\sin r} = \\frac{\\lambda_{\\text{air}}}{\\lambda_{\\text{med}}}, \\qquad \\nu_{\\text{med}} = \\nu_{\\text{air}}',
    plainText: 'n = c/v = sin i / sin r = λ_air / λ_med; frequency remains constant',
    explanation: {
      en: 'Every point on a wavefront acts as a fresh source of secondary spherical wavelets propagating forward at the speed of light in that medium. When light refracts into a medium of index n, frequency stays invariant while speed and wavelength drop by factor n.',
      hi: 'तरंगाग्र का प्रत्येक बिंदु द्वितीयक तरंगिकाओं का स्रोत होता है। एक माध्यम से दूसरे माध्यम में अपवर्तन होने पर प्रकाश की आवृत्ति अपरिवर्तित रहती है, जबकि चाल व तरंगदैर्ध्य n गुना घट जाती हैं।',
    },
    variables: [
      { symbol: 'n, c, v', meaning: { en: 'Refractive index, vacuum light speed (c = 3×10⁸ m/s) & speed v', hi: 'अपवर्तनांक, निर्वात प्रकाश चाल (3×10⁸ m/s) व माध्यम चाल v' }, unit: 'Dimless, m/s' },
      { symbol: 'i, r', meaning: { en: 'Angles of incidence and refraction', hi: 'आपतन व अपवर्तन कोण' }, unit: 'deg/rad' },
      { symbol: '\\lambda_{\\text{air}}, \\lambda_{\\text{med}}, \\nu', meaning: { en: 'Wavelengths in air & medium, frequency (unchanged)', hi: 'वायु व माध्यम में तरंगदैर्ध्य तथा आवृत्ति (अपरिवर्तित)' }, unit: 'm, Hz' },
    ],
    siUnit: 'Dimensionless (n)',
    dimensionalFormula: '[M^0 L^0 T^0]',
    conditionsOfApplicability: {
      en: 'Valid for isotropic homogeneous optical media; wavefronts are always perpendicular to light rays.',
      hi: 'समांगी समदैशिक माध्यम हेतु मान्य; तरंगाग्र सदैव प्रकाश किरणों के लंबवत होता है।',
    },
    whenToUse: {
      en: 'Identifying wavefront shapes (point → spherical, line → cylindrical, far source → plane) and wavelength/frequency changes in water/glass.',
      hi: 'तरंगाग्र का आकार पहचानने व जल/काँच में तरंगदैर्ध्य और आवृत्ति परिवर्तन के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Monochromatic light of wavelength $600\\text{ nm}$ in air enters water ($n = 4/3$). Find its wavelength in water.',
        hi: 'वायु में $600\\text{ nm}$ तरंगदैर्ध्य का प्रकाश जल ($n = 4/3$) में प्रवेश करता है। जल में तरंगदैर्ध्य बताएं।',
      },
      solution: {
        en: '$\\lambda_w = \\frac{\\lambda_a}{n} = \\frac{600}{4/3} = 450\\text{ nm}$ (frequency stays unchanged).',
        hi: '$\\lambda_w = 600 / (4/3) = 450\\text{ nm}$ (आवृत्ति अपरिवर्तित रहेगी)।',
      },
    },
    shortcuts: {
      en: ['Colour of light depends on FREQUENCY (not wavelength) — red light underwater still appears red to the eye!'],
      hi: ['प्रकाश का रंग आवृत्ति पर निर्भर करता है, इसलिए माध्यम बदलने पर रंग नहीं बदलता।'],
    },
    commonMistakes: {
      en: ['Changing frequency ν when light passes from air into glass or water!'],
      hi: ['माध्यम बदलने पर प्रकाश की आवृत्ति को भी बदल देना (आवृत्ति सदैव नियत रहती है)।'],
    },
    specialCases: {
      en: ['When a plane wavefront passes through a thin convex lens, the emerging wavefront becomes spherical converging toward the focus.'],
      hi: ['उत्तल लेंस से गुजरने पर समतल तरंगाग्र अभिसारी गोलीय तरंगाग्र बन जाता है।'],
    },
    relatedFormulaIds: ['f-16-01', 'f-16-04'],
  },

  // ================= UNIT 17: DUAL NATURE OF MATTER AND RADIATION =================
  {
    id: 'f-17-01',
    chapterId: 'unit-17',
    topic: { en: 'Photoelectric Effect', hi: 'प्रकाश-विद्युत प्रभाव' },
    name: { en: 'Photon Energy & Einstein’s Photoelectric Equation', hi: 'फोटॉन ऊर्जा व आइंस्टीन प्रकाश-विद्युत समीकरण' },
    latex: 'E = h\\nu = \\frac{hc}{\\lambda} \\approx \\frac{12400\\text{ eV}\\cdot\\text{\\AA}}{\\lambda(\\text{\\AA})}, \\qquad K_{\\max} = eV_s = h\\nu - \\phi_0 = h(\\nu - \\nu_0)',
    plainText: 'E = hν = hc/λ ≈ 12400 / λ(Å) eV; K_max = eV_s = hν - φ₀',
    explanation: {
      en: 'Each photon carries energy hν. If hν ≥ work function φ_0 (= hc/λ_0), electrons are emitted instantaneously with maximum KE equal to hν - φ_0. Stopping potential V_s depends on frequency & work function, NOT on light intensity!',
      hi: 'प्रत्येक फोटॉन की ऊर्जा hν होती है। कार्यफलन φ₀ से अधिक ऊर्जा का फोटॉन इलेक्ट्रॉन उत्सर्जित कर देता है जिसकी अधिकतम गतिज ऊर्जा K_max = hν - φ₀ होती है। निरोधी विभव प्रकाश की तीव्रता पर निर्भर नहीं करता।',
    },
    variables: [
      { symbol: 'E, h, c, \\nu, \\lambda', meaning: { en: 'Photon energy, h (6.626×10⁻³⁴ J·s), c (3×10⁸ m/s; hc≈12400 eV·Å), ν & λ', hi: 'फोटॉन ऊर्जा, h (6.626×10⁻³⁴), c (3×10⁸ m/s; hc≈12400 eV·Å), ν व λ' }, unit: 'J/eV, J·s, m/s, Hz, m' },
      { symbol: 'K_{\\max}, e, V_s', meaning: { en: 'Max KE, elementary charge e (1.6×10⁻¹⁹ C) & stopping potential', hi: 'अधिकतम गतिज ऊर्जा, आवेश e (1.6×10⁻¹⁹ C) व निरोधी विभव' }, unit: 'J/eV, C, V' },
      { symbol: '\\phi_0, \\nu_0, \\lambda_0', meaning: { en: 'Metal work function, threshold frequency & threshold wavelength', hi: 'कार्यफलन, देहली आवृत्ति व देहली तरंगदैर्ध्य' }, unit: 'J/eV, Hz, m' },
    ],
    siUnit: 'J (or eV), V (V_s)',
    dimensionalFormula: '[M^1 L^2 T^-2] (E, φ₀)',
    conditionsOfApplicability: {
      en: 'Emission occurs ONLY if incident frequency ν ≥ threshold ν_0 (or λ ≤ λ_0); one photon interacts with one electron instantaneously (10^-9 s).',
      hi: 'उत्सर्जन केवल तब संभव है जब ν ≥ ν₀ (या λ ≤ λ₀) हो; एक फोटॉन एक इलेक्ट्रॉन से तात्क्षणिक अन्योन्यक्रिया करता है।',
    },
    whenToUse: {
      en: 'For stopping potential, V_s vs ν graph (slope = h/e, y-intercept = -φ_0/e), and saturation current (∝ intensity).',
      hi: 'निरोधी विभव, देहली तरंगदैर्ध्य तथा V_s–ν ग्राफ वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Light of wavelength $3100\\text{ \\AA}$ falls on a metal of work function $2.0\\text{ eV}$. Find stopping potential.',
        hi: '$3100\\text{ \\AA}$ तरंगदैर्ध्य का प्रकाश $2.0\\text{ eV}$ कार्यफलन वाली धातु पर गिरता है। निरोधी विभव ज्ञात करें।',
      },
      solution: {
        en: '$E = \\frac{12400}{3100} = 4.0\\text{ eV}$. $K_{\\max} = 4.0 - 2.0 = 2.0\\text{ eV} \\implies V_s = 2.0\\text{ V}$.',
        hi: '$E = 12400/3100 = 4.0\\text{ eV}$, अतः $K_{\\max} = 2.0\\text{ eV}$ तथा $V_s = 2.0\\text{ V}$।',
      },
    },
    shortcuts: {
      en: ['Use hc = 12400 eV·Å (or 1242 eV·nm) to solve photon energies in 3 seconds!'],
      hi: ['गणना तेज करने के लिए hc ≈ 12400 eV·Å सीधे याद रखें।'],
    },
    commonMistakes: {
      en: ['Doubling stopping potential when light frequency is doubled (V_s is NOT proportional to ν due to -φ_0/e intercept — V_s more than doubles!).'],
      hi: ['आवृत्ति दोगुनी करने पर निरोधी विभव को भी ठीक दोगुना मान लेना (यह दोगुने से अधिक हो जाता है)।'],
    },
    specialCases: {
      en: ['Slope of V_s vs ν graph is h/e, which is a UNIVERSAL constant independent of metal used!'],
      hi: ['V_s और ν ग्राफ की ढाल h/e सभी धातुओं के लिए समान रहती है।'],
    },
    relatedFormulaIds: ['f-17-02', 'f-17-03'],
  },
  {
    id: 'f-17-02',
    chapterId: 'unit-17',
    topic: { en: 'Matter Waves', hi: 'द्रव्य तरंगें' },
    name: { en: 'de Broglie Wavelength of Particles & Accelerated Electrons', hi: 'डी-ब्रॉग्ली तरंगदैर्ध्य एवं त्वरित इलेक्ट्रॉन' },
    latex: '\\lambda = \\frac{h}{p} = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}} = \\frac{h}{\\sqrt{2mqV}}, \\qquad \\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA}',
    plainText: 'λ = h/p = h/√(2mK) = h/√(2mqV); λ_electron ≈ 12.27 / √V Å',
    explanation: {
      en: 'Every moving particle exhibits wave properties with wavelength inversely proportional to its momentum. For an electron accelerated through potential difference V volts, λ_e ≈ 12.27/√V Å.',
      hi: 'प्रत्येक गतिमान कण से संबद्ध तरंगदैर्ध्य उसके संवेग के व्युत्क्रमानुपाती होती है। V वोल्ट से त्वरित इलेक्ट्रॉन के लिए λ_e ≈ 12.27/√V Å होती है।',
    },
    variables: [
      { symbol: '\\lambda, \\lambda_e, h', meaning: { en: 'de Broglie wavelength, electron λ_e & Planck const h (6.626×10⁻³⁴ J·s)', hi: 'डी-ब्रॉग्ली तरंगदैर्ध्य व प्लांक नियतांक h (6.626×10⁻³⁴ J·s)' }, unit: 'm, Å, J·s' },
      { symbol: 'p, m, v, K', meaning: { en: 'Momentum, particle mass (m_e = 9.1×10⁻³¹ kg), speed & KE', hi: 'संवेग, द्रव्यमान (m_e = 9.1×10⁻³¹ kg), चाल व गतिज ऊर्जा' }, unit: 'kg·m/s, kg, m/s, J' },
      { symbol: 'q, V', meaning: { en: 'Particle charge & accelerating potential difference', hi: 'कण का आवेश व त्वरक विभवांतर' }, unit: 'C, V' },
    ],
    siUnit: 'm (commonly Å)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Applies to non-relativistic particles (v ≪ c) with non-zero momentum; charge q = 0 (like neutrons) cannot be accelerated by electric potential V.',
      hi: 'अनापेक्षिक कणों (v ≪ c) हेतु; उदासीन कणों (जैसे न्यूट्रॉन) को विद्युत विभव V से त्वरित नहीं किया जा सकता।',
    },
    whenToUse: {
      en: 'Comparing de Broglie wavelengths of electron, proton, α-particle at equal speed/KE/potential, and electron V=100V/150V.',
      hi: 'विभिन्न कणों की डी-ब्रॉग्ली तरंगदैर्ध्य तुलना एवं V वोल्ट से त्वरित इलेक्ट्रॉन के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'An electron of kinetic energy $E$ has de Broglie wavelength $\\lambda$. Find new wavelength if KE is increased by $E$ (to $2E$).',
        hi: '$E$ गतिज ऊर्जा वाले इलेक्ट्रॉन की डी-ब्रॉग्ली तरंगदैर्ध्य $\\lambda$ है। ऊर्जा $E$ बढ़ाने (कुल $2E$) पर नई तरंगदैर्ध्य बताएं।',
      },
      solution: {
        en: '$\\lambda \\propto \\frac{1}{\\sqrt{K}} \\implies \\lambda\' = \\frac{\\lambda}{\\sqrt{2}}$.',
        hi: '$\\lambda \\propto 1/\\sqrt{K}$ से $\\lambda\' = \\lambda / \\sqrt{2}$।',
      },
    },
    shortcuts: {
      en: ['Thermal neutron at temperature T: λ = h / √(3 m k_B T). Electron at 100 V has λ ≈ 1.227 Å.'],
      hi: ['तापीय न्यूट्रॉन के लिए λ = h/√(3mk_B T)। 100 V पर इलेक्ट्रॉन की λ ≈ 1.227 Å होती है।'],
    },
    commonMistakes: {
      en: ['Reading "increased BY E" as "increased TO E", or ignoring charge q in √(2mqV) when comparing proton and α-particle!'],
      hi: ['"E से बढ़ाई गई" को कुल ऊर्जा E समझ लेना, या प्रोटॉन-अल्फा तुलना में आवेश q को छोड़ देना।'],
    },
    specialCases: {
      en: ['Davisson-Germer experiment conclusion (retained): confirmed the wave nature of electrons via diffraction. (Experimental apparatus details are omitted).'],
      hi: ['डेविसन-जर्मर प्रयोग का निष्कर्ष: इलेक्ट्रॉनों की तरंग प्रकृति की पुष्टि।'],
    },
    relatedFormulaIds: ['f-17-01', 'f-17-04'],
  },
  {
    id: 'f-17-03',
    chapterId: 'unit-17',
    topic: { en: 'Photon Momentum & Photocurrent', hi: 'फोटॉन संवेग व प्रकाश-विद्युत धारा' },
    name: { en: 'Photon Momentum, Emission Rate & Intensity Law', hi: 'फोटॉन संवेग, उत्सर्जन दर एवं तीव्रता नियम' },
    latex: 'p = \\frac{h}{\\lambda} = \\frac{E}{c}, \\qquad \\dot{N} = \\frac{P}{h\\nu} = \\frac{P\\lambda}{hc}, \\qquad i_{\\text{sat}} \\propto I \\propto \\frac{1}{r^2}',
    plainText: 'p = h/λ = E/c; Photons/sec = Pλ/(hc); Saturation current ∝ Intensity ∝ 1/r²',
    explanation: {
      en: 'A photon has zero rest mass yet carries momentum h/λ = E/c. Number of photons emitted per second from a source of power P is Pλ/(hc). Above threshold frequency, saturation photocurrent is proportional to light intensity (inverse square of distance r from a point source).',
      hi: 'फोटॉन का विराम द्रव्यमान शून्य होता है परंतु संवेग h/λ = E/c होता है। स्रोत से प्रति सेकंड उत्सर्जित फोटॉनों की संख्या Pλ/(hc) होती है। संतृप्त धारा तीव्रता के अनुक्रमानुपाती व दूरी r² के व्युत्क्रमानुपाती होती है।',
    },
    variables: [
      { symbol: 'p, h, \\lambda, E, c', meaning: { en: 'Momentum, h (6.626×10⁻³⁴ J·s), λ, energy & light speed c (3×10⁸ m/s)', hi: 'संवेग, h (6.626×10⁻³⁴ J·s), λ, ऊर्जा व c (3×10⁸ m/s)' }, unit: 'kg·m/s, J·s, m, J, m/s' },
      { symbol: '\\dot{N}, P, \\nu', meaning: { en: 'Photons emitted per sec, beam power & frequency', hi: 'प्रति सेकंड फोटॉन दर, स्रोत शक्ति व आवृत्ति' }, unit: 's⁻¹, W, Hz' },
      { symbol: 'i_{\\text{sat}}, I, r', meaning: { en: 'Saturation photocurrent, light intensity & distance from source', hi: 'संतृप्त धारा, प्रकाश तीव्रता व स्रोत से दूरी' }, unit: 'A, W/m², m' },
    ],
    siUnit: 'kg·m/s (p), s^-1 (N_dot)',
    dimensionalFormula: '[M^1 L^1 T^-1] (p), [M^0 L^0 T^-1] (N_dot)',
    conditionsOfApplicability: {
      en: 'i_sat ∝ 1/r² applies to an isotropic point source when ν > ν_0; changing source distance does NOT change stopping potential V_s!',
      hi: 'जब ν > ν₀ हो तब बिंदु स्रोत से दूरी बदलने पर संतृप्त धारा बदलती है, निरोधी विभव V_s नहीं बदलता!',
    },
    whenToUse: {
      en: 'Calculating photon count per second from laser/bulb and distance-doubling effect on photocurrent vs stopping potential.',
      hi: 'लेजर/बल्ब से फोटॉन संख्या व प्रकाश स्रोत की दूरी बदलने पर धारा-विभव प्रभाव प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A monochromatic source is moved from $0.5\\text{ m}$ to $1.0\\text{ m}$ away from a photocell. What happens to saturation current and stopping potential?',
        hi: 'एकवर्णी प्रकाश स्रोत को फोटोसेल से $0.5\\text{ m}$ से $1.0\\text{ m}$ दूर ले जाने पर संतृप्त धारा व निरोधी विभव पर क्या प्रभाव पड़ेगा?',
      },
      solution: {
        en: 'Distance doubles $\\implies$ intensity becomes $1/4$, so saturation current drops to $1/4$; stopping potential $V_s$ stays **unchanged**.',
        hi: 'दूरी दोगुनी होने से संतृप्त धारा $1/4$ हो जाएगी, जबकि निरोधी विभव अपरिवर्तित रहेगा।',
      },
    },
    shortcuts: {
      en: ['Intensity controls ONLY number of photoelectrons (current); Frequency controls ONLY kinetic energy (stopping potential)!'],
      hi: ['तीव्रता केवल धारा (इलेक्ट्रॉन संख्या) तय करती है; आवृत्ति केवल गतिज ऊर्जा (निरोधी विभव) तय करती है।'],
    },
    commonMistakes: {
      en: ['Reducing stopping potential V_s when source intensity decreases or distance increases.'],
      hi: ['दूरी बढ़ाने या तीव्रता घटाने पर निरोधी विभव भी घटता मान लेना।'],
    },
    specialCases: {
      en: ['Photons are electrically neutral, hence undeflected by electric and magnetic fields.'],
      hi: ['फोटॉन विद्युत उदासीन होते हैं अतः E व B क्षेत्रों से विक्षेपित नहीं होते।'],
    },
    relatedFormulaIds: ['f-17-01', 'f-15-03'],
  },
  {
    id: 'f-17-04',
    chapterId: 'unit-17',
    topic: { en: 'Wave-Particle Hybrid Relations', hi: 'तरंग-कण संबंध' },
    name: { en: 'Photoelectron de Broglie Wavelength vs Photon Wavelength', hi: 'प्रकाश-इलेक्ट्रॉन डी-ब्रॉग्ली तरंगदैर्ध्य व फोटॉन तरंगदैर्ध्य संबंध' },
    latex: '\\lambda_d = \\frac{h}{\\sqrt{2m\\left(\\frac{hc}{\\lambda} - \\phi_0\\right)}}, \\qquad \\phi_0 \\approx 0 \\implies \\lambda = \\left(\\frac{2mc}{h}\\right)\\lambda_d^2',
    plainText: 'λ_d = h / √(2m(hc/λ - φ₀)); for φ₀ ≈ 0: λ = (2mc/h) λ_d²',
    explanation: {
      en: 'Combining Einstein’s photoelectric equation with the de Broglie relation links incident photon wavelength λ directly to the emitted electron’s de Broglie wavelength λ_d.',
      hi: 'आइंस्टीन के प्रकाश-विद्युत समीकरण को डी-ब्रॉग्ली सूत्र से जोड़ने पर आपतित फोटॉन तरंगदैर्ध्य λ व उत्सर्जित इलेक्ट्रॉन की तरंगदैर्ध्य λ_d में सीधा संबंध मिलता है।',
    },
    variables: [
      { symbol: '\\lambda, \\lambda_d', meaning: { en: 'Incident EM wavelength & photoelectron de Broglie wavelength', hi: 'आपतित EM तरंगदैर्ध्य व इलेक्ट्रॉन डी-ब्रॉग्ली तरंगदैर्ध्य' }, unit: 'm' },
      { symbol: 'h, c, m', meaning: { en: 'h (6.626×10⁻³⁴ J·s), c (3×10⁸ m/s) & electron mass m_e (9.1×10⁻³¹ kg)', hi: 'h (6.626×10⁻³⁴ J·s), c (3×10⁸ m/s) व इलेक्ट्रॉन द्रव्यमान (9.1×10⁻³¹ kg)' }, unit: 'J·s, m/s, kg' },
      { symbol: '\\phi_0', meaning: { en: 'Work function of photosensitive surface', hi: 'धातु पृष्ठ का कार्यफलन' }, unit: 'J or eV' },
    ],
    siUnit: 'm (λ, λ_d)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'λ = (2mc/h) λ_d² holds specifically for the fastest photoelectron when metal work function φ_0 is negligible compared to photon energy.',
      hi: 'जब कार्यफलन φ₀ फोटॉन ऊर्जा की तुलना में नगण्य हो, तब तीव्रतम इलेक्ट्रॉन हेतु मान्य।',
    },
    whenToUse: {
      en: 'Directly tested in NEET PYQs linking incident EM wavelength λ to photoelectron de Broglie wavelength λ_d.',
      hi: 'आपतित प्रकाश व उत्सर्जित इलेक्ट्रॉन की तरंगदैर्ध्य संबंध वाले NEET प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'An EM wave of wavelength $\\lambda$ strikes a metal of negligible work function, emitting an electron of mass $m$ with de Broglie wavelength $\\lambda_d$. Express $\\lambda$.',
        hi: 'नगण्य कार्यफलन वाली सतह पर $\\lambda$ तरंग की किरण से $m$ द्रव्यमान का इलेक्ट्रॉन $\\lambda_d$ तरंगदैर्ध्य सहित निकलता है। $\\lambda$ का व्यंजक बताएं।',
      },
      solution: {
        en: '$\\frac{hc}{\\lambda} = \\frac{p^2}{2m} = \\frac{h^2}{2m\\lambda_d^2} \\implies \\lambda = \\left(\\frac{2mc}{h}\\right)\\lambda_d^2$.',
        hi: '$\\frac{hc}{\\lambda} = \\frac{h^2}{2m\\lambda_d^2} \\implies \\lambda = \\left(\\frac{2mc}{h}\\right)\\lambda_d^2$।',
      },
    },
    shortcuts: {
      en: ['Check dimensions quickly: [h/(mc)] = Compton wavelength [L], so [(mc/h) · λ_d²] = [L⁻¹ · L²] = [L]!'],
      hi: ['विमीय जाँच ट्रिक: h/(mc) की विमा लंबाई [L] होती है, अतः (mc/h)·λ_d² की विमा भी [L] होगी।'],
    },
    commonMistakes: {
      en: ['Confusing λ ∝ λ_d² with λ_d ∝ λ²!'],
      hi: ['λ ∝ λ_d² के स्थान पर λ_d ∝ λ² चुन लेना।'],
    },
    specialCases: {
      en: ['Note: For a photon, λ = hc/E whereas for a non-relativistic electron, λ = h/√(2mE).'],
      hi: ['फोटॉन की तरंगदैर्ध्य 1/E के तथा इलेक्ट्रॉन की 1/√E के समानुपाती होती है।'],
    },
    relatedFormulaIds: ['f-17-01', 'f-17-02'],
  },

  // ================= UNIT 18: ATOMS AND NUCLEI =================
  {
    id: 'f-18-01',
    chapterId: 'unit-18',
    topic: { en: 'Bohr Model of Atom', hi: 'बोर का परमाणु मॉडल' },
    name: { en: 'Bohr Radius, Orbital Speed & Energy Levels', hi: 'बोर त्रिज्या, कक्षीय चाल व ऊर्जा स्तर' },
    latex: 'r_n = 0.529\\frac{n^2}{Z}\\text{ \\AA}, \\quad v_n = 2.18\\times 10^6 \\frac{Z}{n}\\text{ m/s}, \\quad E_n = -13.6\\frac{Z^2}{n^2}\\text{ eV}',
    plainText: 'r_n = 0.529 n²/Z Å; v_n = 2.18×10^6 Z/n m/s; E_n = -13.6 Z²/n² eV',
    explanation: {
      en: 'In Bohr’s model, angular momentum is quantized as L = nh/(2π). Radius scales as n²/Z, speed as Z/n, and total energy as -13.6 Z²/n² eV. Note: Kinetic energy K = -E_total and Potential energy U = 2 E_total.',
      hi: 'बोर मॉडल में कोणीय संवेग nh/(2π) के रूप में क्वांटीकृत होता है। त्रिज्या n²/Z, चाल Z/n तथा ऊर्जा -13.6 Z²/n² eV के अनुसार बदलती है। यहाँ K = -E और U = 2E होता है।',
    },
    variables: [
      { symbol: 'r_n, v_n, E_n', meaning: { en: 'Bohr orbit radius, speed & total energy in nth state', hi: 'nवीं कक्षा की त्रिज्या, कक्षीय चाल व ऊर्जा' }, unit: 'Å, m/s, eV' },
      { symbol: 'n', meaning: { en: 'Principal quantum number (1=ground, 2=1st excited)', hi: 'मुख्य क्वांटम संख्या (1=मूल, 2=प्रथम उत्तेजित)' }, unit: 'Integer' },
      { symbol: 'Z', meaning: { en: 'Atomic number (protons; H=1, He⁺=2, Li²⁺=3)', hi: 'परमाणु क्रमांक (प्रोटॉन संख्या)' }, unit: 'Integer' },
    ],
    siUnit: 'm (or Å), eV (Energy)',
    dimensionalFormula: '[M^0 L^1 T^0], [M^0 L^1 T^-1], [M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'Strictly valid ONLY for single-electron hydrogenic species (H, He⁺, Li²⁺, Be³⁺), assuming infinite nuclear mass.',
      hi: 'केवल एकल-इलेक्ट्रॉन (हाइड्रोजन सदृश) परमाणुओं/आयनों (H, He⁺, Li²⁺) हेतु मान्य; बहु-इलेक्ट्रॉन परमाणुओं पर लागू नहीं।',
    },
    whenToUse: {
      en: 'For hydrogen & H-like ions (He+, Li2+) radius/speed/energy ratios and ionization energy.',
      hi: 'हाइड्रोजन व H-सदृश आयनों की त्रिज्या, वेग, ऊर्जा अनुपात व आयनन ऊर्जा वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Find the ratio of total energies of an electron in the 1st excited state to the 2nd excited state of hydrogen atom.',
        hi: 'हाइड्रोजन परमाणु की प्रथम उत्तेजित अवस्था और द्वितीय उत्तेजित अवस्था में इलेक्ट्रॉन की ऊर्जाओं का अनुपात बताएं।',
      },
      solution: {
        en: '1st excited state = $n = 2$; 2nd excited state = $n = 3$. $\\frac{E_2}{E_3} = \\frac{-13.6/4}{-13.6/9} = \\frac{9}{4}$.',
        hi: 'प्रथम उत्तेजित अवस्था $n=2$ तथा द्वितीय $n=3$ है, अतः $E_2 : E_3 = 9 : 4$।',
      },
    },
    shortcuts: {
      en: ['Hydrogen energies (eV): n=1 (-13.6), n=2 (-3.4), n=3 (-1.51), n=4 (-0.85). Also L_n ∝ n and Time period T_n ∝ n³/Z².'],
      hi: ['H परमाणु ऊर्जा स्तर (eV): -13.6, -3.4, -1.51, -0.85।'],
    },
    commonMistakes: {
      en: ['Using n = 1 for "1st excited state" instead of n = 2 (n = 1 is the GROUND state)!'],
      hi: ['"प्रथम उत्तेजित अवस्था" के लिए n = 1 रख देना (n = 1 मूल अवस्था है; प्रथम उत्तेजित अवस्था n = 2 है!)।'],
    },
    specialCases: {
      en: ['In hydrogen atom ground state: K = +13.6 eV, U = -27.2 eV, E = -13.6 eV.'],
      hi: ['मूल अवस्था में K = +13.6 eV, U = -27.2 eV व कुल E = -13.6 eV होती है।'],
    },
    relatedFormulaIds: ['f-18-02', 'f-18-04'],
  },
  {
    id: 'f-18-02',
    chapterId: 'unit-18',
    topic: { en: 'Hydrogen Spectrum', hi: 'हाइड्रोजन स्पेक्ट्रम' },
    name: { en: 'Rydberg Formula & Spectral Series', hi: 'रिडबर्ग सूत्र व स्पेक्ट्रमी श्रेणियाँ' },
    latex: '\\frac{1}{\\lambda} = R Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right), \\qquad \\Delta E = E_{n_2} - E_{n_1} = \\frac{hc}{\\lambda}',
    plainText: '1/λ = R Z² (1/n₁² - 1/n₂²)',
    explanation: {
      en: 'Electronic transition from higher orbit n2 to lower orbit n1 emits a photon of energy E_n2 - E_n1. Spectral series: Lyman (n1=1, UV), Balmer (n1=2, Visible), Paschen (n1=3, IR), Brackett (n1=4, IR), Pfund (n1=5, IR).',
      hi: 'उच्च कक्षा n2 से निम्न कक्षा n1 में संक्रमण होने पर फोटॉन उत्सर्जित होता है। लाइमन (UV, n1=1), बामर (दृश्य, n1=2), पाश्चन/ब्रेकेट/फुंड (अवरक्त, n1=3,4,5)।',
    },
    variables: [
      { symbol: '\\lambda, R, Z', meaning: { en: 'Wavelength, Rydberg const R (1.097×10⁷ m⁻¹) & atomic no. Z', hi: 'तरंगदैर्ध्य, रिडबर्ग नियतांक R (1.097×10⁷ m⁻¹) व परमाणु क्रमांक Z' }, unit: 'm, m⁻¹, Int' },
      { symbol: 'n_1, n_2', meaning: { en: 'Lower & upper principal orbit numbers (n₂ > n₁)', hi: 'निम्न व उच्च कक्षा संख्याएँ (n₂ > n₁)' }, unit: 'Integer' },
      { symbol: '\\Delta E, E_{n_2}, E_{n_1}, h, c', meaning: { en: 'Energy gap, level energies, h (6.626×10⁻³⁴ J·s) & c (3×10⁸ m/s)', hi: 'ऊर्जा अंतर, स्तर ऊर्जाएँ, h (6.626×10⁻³⁴) व c (3×10⁸ m/s)' }, unit: 'eV/J, J·s, m/s' },
    ],
    siUnit: 'm^-1 (R, 1/λ)',
    dimensionalFormula: '[M^0 L^-1 T^0] (R)',
    conditionsOfApplicability: {
      en: 'Applies strictly to single-electron transitions with n2 > n1 (emission) or n1 → n2 (absorption).',
      hi: 'एकल इलेक्ट्रॉन संक्रमण (n₂ > n₁) हेतु मान्य।',
    },
    whenToUse: {
      en: 'Finding shortest wavelength (series limit: n2 → ∞) vs longest wavelength (first line: n2 = n1 + 1), and counting emission lines.',
      hi: 'स्पेक्ट्रम की न्यूनतम/अधिकतम तरंगदैर्ध्य तथा उत्सर्जित रेखाओं की संख्या ज्ञात करने में।',
    },
    example: {
      problem: {
        en: 'Find the ratio of longest to shortest wavelength in the Lyman series of hydrogen.',
        hi: 'हाइड्रोजन की लाइमन श्रेणी में अधिकतम और न्यूनतम तरंगदैर्ध्य का अनुपात ज्ञात करें।',
      },
      solution: {
        en: 'Longest ($n=2\\to 1$): $\\frac{1}{\\lambda_{\\max}} = R(1 - 1/4) = \\frac{3R}{4}$. Shortest ($\\infty\\to 1$): $\\frac{1}{\\lambda_{\\min}} = R$. Ratio $= \\frac{4}{3}$.',
        hi: '$\\lambda_{\\max} = 4/(3R)$ व $\\lambda_{\\min} = 1/R$, अतः अनुपात $= 4 : 3$।',
      },
    },
    shortcuts: {
      en: ['Max number of spectral lines emitted from level n to ground state = n(n - 1)/2!'],
      hi: ['nवीं कक्षा से मूल अवस्था में लौटते समय अधिकतम उत्सर्जित रेखाएँ = n(n-1)/2।'],
    },
    commonMistakes: {
      en: ['Swapping shortest wavelength (maximum energy ΔE, n2=∞) with longest wavelength (minimum energy ΔE, n2=n1+1).'],
      hi: ['न्यूनतम तरंगदैर्ध्य (अधिकतम ऊर्जा, ∞) और अधिकतम तरंगदैर्ध्य (पहली रेखा) को आपस में बदल देना।'],
    },
    specialCases: {
      en: ['First line of Balmer (H_α, n=3→2) has λ = 6563 Å (656 nm).'],
      hi: ['बामर श्रेणी की प्रथम रेखा (H_α) की तरंगदैर्ध्य ~6563 Å होती है।'],
    },
    relatedFormulaIds: ['f-18-01'],
  },
  {
    id: 'f-18-03',
    chapterId: 'unit-18',
    topic: { en: 'Nucleus Size & Binding Energy', hi: 'नाभिकीय आकार व बंधन ऊर्जा' },
    name: { en: 'Nuclear Radius, Density, Mass Defect & Binding Energy', hi: 'नाभिक त्रिज्या, घनत्व, द्रव्यमान क्षति व बंधन ऊर्जा' },
    latex: 'R = R_0 A^{1/3}, \\quad \\Delta m = [Z m_p + (A - Z)m_n] - M_{\\text{nuc}}, \\quad \\text{BE} = \\Delta m\\cdot c^2 = \\Delta m(\\text{u}) \\times 931.5\\text{ MeV}',
    plainText: 'R = R₀ A^(1/3); Δm = [Zm_p + (A-Z)m_n] - M_nuc; BE = Δm(u) × 931.5 MeV',
    explanation: {
      en: 'Nuclear radius scales with cube root of mass number A (R_0 ≈ 1.2 fm), making nuclear density ρ ≈ 2.3×10^17 kg/m³ completely independent of A! Binding energy is the energy equivalent of mass defect.',
      hi: 'नाभिकीय त्रिज्या R = R₀ A^(1/3) होती है, जिससे नाभिक का घनत्व द्रव्यमान संख्या A से स्वतंत्र (नियत) रहता है। द्रव्यमान क्षति Δm के तुल्य ऊर्जा बंधन ऊर्जा कहलाती है (1 u ≈ 931.5 MeV)।',
    },
    variables: [
      { symbol: 'R, R_0, A, Z', meaning: { en: 'Nuclear radius, R₀ (1.2×10⁻¹⁵ m = 1.2 fm), mass no. & proton no.', hi: 'नाभिक त्रिज्या, R₀ (1.2×10⁻¹⁵ m), द्रव्यमान संख्या व परमाणु क्रमांक' }, unit: 'm, m, Int, Int' },
      { symbol: '\\Delta m, m_p, m_n, M_{\\text{nuc}}', meaning: { en: 'Mass defect, m_p (1.00727 u), m_n (1.00866 u) & nuclear mass', hi: 'द्रव्यमान क्षति, m_p (1.00727 u), m_n (1.00866 u) व नाभिक द्रव्यमान' }, unit: 'u or kg' },
      { symbol: '\\text{BE}, c', meaning: { en: 'Binding energy & light speed c (3×10⁸ m/s; 1 u = 931.5 MeV/c²)', hi: 'बंधन ऊर्जा व प्रकाश चाल (3×10⁸ m/s; 1 u = 931.5 MeV/c²)' }, unit: 'MeV or J, m/s' },
    ],
    siUnit: 'm (R), MeV or J (BE)',
    dimensionalFormula: '[M^0 L^1 T^0] (R), [M^1 L^2 T^-2] (BE)',
    conditionsOfApplicability: {
      en: 'R = R₀ A^(1/3) models medium and heavy nuclei (A ≥ 12) as nearly incompressible uniform nuclear matter.',
      hi: 'असंपीड्य समरूप नाभिकीय द्रव्य (A ≥ 12) हेतु मान्य।',
    },
    whenToUse: {
      en: 'For nuclear radius ratios (A1/A2)^(1/3), constant nuclear density (1:1), and mass-defect binding energy.',
      hi: 'नाभिकीय त्रिज्या व घनत्व अनुपात, तथा द्रव्यमान क्षति से बंधन ऊर्जा निकालने में।',
    },
    example: {
      problem: {
        en: 'Find the ratio of radii of ${}^{27}\\text{Al}$ and ${}^{125}\\text{Te}$ nuclei.',
        hi: '${}^{27}\\text{Al}$ और ${}^{125}\\text{Te}$ नाभिकों की त्रिज्याओं का अनुपात ज्ञात करें।',
      },
      solution: {
        en: '$\\frac{R_1}{R_2} = \\left(\\frac{27}{125}\\right)^{1/3} = \\frac{3}{5}$.',
        hi: '$R_1 / R_2 = (27/125)^{1/3} = 3 : 5$।',
      },
    },
    shortcuts: {
      en: ['Density ratio of ANY two nuclei is ALWAYS 1 : 1! Peak binding energy per nucleon is ~8.75 MeV around Fe-56.'],
      hi: ['किन्हीं भी दो नाभिकों के घनत्व का अनुपात सदैव 1 : 1 होता है।'],
    },
    commonMistakes: {
      en: ['Subtracting atomic mass of H atom vs proton mass inconsistently when using atomic masses in Δm.'],
      hi: ['परमाण्विक द्रव्यमान उपयोग करते समय इलेक्ट्रॉनों का द्रव्यमान संतुलित न करना।'],
    },
    specialCases: {
      en: ['Note: Radioactive decay rate formulas (N = N_0 e^-λt, half-life) are deleted in rationalized NMC syllabus.'],
      hi: ['नोट: रेडियोएक्टिव क्षय दर सूत्र वर्तमान NMC पाठ्यक्रम से हटा दिए गए हैं।'],
    },
    relatedFormulaIds: ['f-18-01', 'f-18-05'],
  },
  {
    id: 'f-18-04',
    chapterId: 'unit-18',
    topic: { en: 'Rutherford Alpha Scattering', hi: 'रदरफोर्ड अल्फा प्रकीर्णन' },
    name: { en: 'Distance of Closest Approach & Impact Parameter', hi: 'निकटतम पहुँच की दूरी व संघट्ट प्राचल' },
    latex: 'r_0 = \\frac{1}{4\\pi\\varepsilon_0}\\frac{(2e)(Ze)}{K_\\alpha}, \\qquad b = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Ze^2 \\cot(\\theta/2)}{K_\\alpha}',
    plainText: 'r₀ = (1/4πε₀)(2Ze² / K_α); b = (1/4πε₀)(Ze² cot(θ/2) / K_α)',
    explanation: {
      en: 'In Rutherford’s α-scattering experiment, an α-particle (charge +2e) directed head-on toward a heavy stationary nucleus (+Ze) stops momentarily at distance of closest approach r_0 when all kinetic energy K_α converts to electrostatic potential energy.',
      hi: 'रदरफोर्ड प्रकीर्णन में K_α ऊर्जा से नाभिक की ओर सीधा आ रहा अल्फा कण (आवेश 2e) निकटतम पहुँच की दूरी r₀ पर क्षण भर रुकता है जब पूरी गतिज ऊर्जा स्थितिज ऊर्जा में बदल जाए।',
    },
    variables: [
      { symbol: 'r_0, b', meaning: { en: 'Distance of closest approach & impact parameter', hi: 'निकटतम पहुँच दूरी व संघट्ट प्राचल' }, unit: 'm' },
      { symbol: 'e, Z, K_\\alpha, \\theta', meaning: { en: 'Charge e (1.6×10⁻¹⁹ C), target Z, alpha KE & scattering angle', hi: 'आवेश e (1.6×10⁻¹⁹ C), लक्ष्य Z, अल्फा ऊर्जा व प्रकीर्णन कोण' }, unit: 'C, Int, J, deg/rad' },
      { symbol: '\\varepsilon_0', meaning: { en: 'Free-space permittivity (8.854×10⁻¹²; 1/4πε₀ = 9×10⁹ N·m²/C²)', hi: 'निर्वात विद्युतशीलता (8.854×10⁻¹²; 1/4πε₀ = 9×10⁹)' }, unit: 'C²/(N·m²)' },
    ],
    siUnit: 'm (r_0, b)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Assumes pure Coulomb repulsion outside nuclear force range and a heavy stationary target nucleus (M_nuc ≫ m_α).',
      hi: 'नाभिकीय बल सीमा से बाहर शुद्ध कूलॉम प्रतिकर्षण व स्थिर भारी नाभिक हेतु मान्य।',
    },
    whenToUse: {
      en: 'Calculating r_0 when alpha KE or speed is given, and head-on collision b = 0 ⇒ θ = 180°.',
      hi: 'अल्फा कण की ऊर्जा से निकटतम पहुँच दूरी तथा प्रकीर्णन कोण θ = 180° (b = 0) प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If kinetic energy of an $\\alpha$-particle approaching a gold nucleus is doubled, what happens to distance of closest approach $r_0$?',
        hi: 'नाभिक की ओर आते अल्फा कण की गतिज ऊर्जा दोगुनी करने पर निकटतम पहुँच की दूरी $r_0$ कितनी होगी?',
      },
      solution: {
        en: 'Since $r_0 \\propto 1/K_\\alpha$, doubling kinetic energy halves the distance of closest approach ($r_0/2$).',
        hi: '$r_0 \\propto 1/K_\\alpha$ से $r_0$ आधी रह जाएगी।',
      },
    },
    shortcuts: {
      en: ['Number of scattered alpha particles N(θ) ∝ 1 / sin⁴(θ/2)! Also b = 0 corresponds to θ = 180° (rebound).'],
      hi: ['प्रकीर्णित कणों की संख्या N(θ) ∝ 1 / sin⁴(θ/2) तथा b = 0 के लिए θ = 180° होता है।'],
    },
    commonMistakes: {
      en: ['Writing q1 = e instead of 2e for an α-particle in r_0 = k(2Ze²)/K_α!'],
      hi: ['अल्फा कण का आवेश 2e के स्थान पर e लिख देना।'],
    },
    specialCases: {
      en: ['If impact parameter b is large, scattering angle θ is nearly zero (most α-particles pass straight through gold foil!).'],
      hi: ['अधिकांश अल्फा कण बड़े संघट्ट प्राचल के कारण बिना विक्षेपित हुए सीधे निकल जाते हैं।'],
    },
    relatedFormulaIds: ['f-18-01', 'f-11-04'],
  },
  {
    id: 'f-18-05',
    chapterId: 'unit-18',
    topic: { en: 'Nuclear Fission & Fusion', hi: 'नाभिकीय विखंडन व संलयन' },
    name: { en: 'Q-Value of Nuclear Fission & Fusion Reactions', hi: 'नाभिकीय विखंडन व संलयन का Q-मान' },
    latex: 'Q = (\\sum M_{\\text{reactants}} - \\sum M_{\\text{products}})c^2 = \\sum \\text{BE}_{\\text{products}} - \\sum \\text{BE}_{\\text{reactants}}',
    plainText: 'Q = (M_reactants - M_products)c² = BE_products - BE_reactants',
    explanation: {
      en: 'Energy released (Q > 0, exothermic) in nuclear fission (heavy nucleus splitting) or fusion (light nuclei combining) arises because products have GREATER total binding energy and LESS total rest mass than reactants.',
      hi: 'नाभिकीय विखंडन या संलयन में मुक्त ऊर्जा (Q > 0) इसलिए उत्पन्न होती है क्योंकि उत्पादों का कुल द्रव्यमान अभिकारकों से कम तथा कुल बंधन ऊर्जा अधिक होती है।',
    },
    variables: [
      { symbol: 'Q, c', meaning: { en: 'Nuclear Q-value & light speed c (3×10⁸ m/s; 1 u = 931.5 MeV)', hi: 'नाभिकीय Q-मान व c (3×10⁸ m/s; 1 u = 931.5 MeV)' }, unit: 'MeV or J, m/s' },
      { symbol: 'M_{\\text{reactants}}, M_{\\text{products}}', meaning: { en: 'Total atomic mass before and after reaction', hi: 'अभिकारकों व उत्पादों का कुल परमाणु द्रव्यमान' }, unit: 'u or kg' },
      { symbol: '\\text{BE}_{\\text{reactants}}, \\text{BE}_{\\text{products}}', meaning: { en: 'Total binding energy of reactants & products', hi: 'अभिकारकों व उत्पादों की कुल बंधन ऊर्जा' }, unit: 'MeV' },
    ],
    siUnit: 'J (or MeV)',
    dimensionalFormula: '[M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'Using atomic masses directly in (M_reactants - M_products) works automatically for fusion/fission/β⁻ decay because electron counts cancel.',
      hi: 'विखंडन, संलयन व β⁻ क्षय में परमाण्विक द्रव्यमान सीधे घटाए जा सकते हैं क्योंकि इलेक्ट्रॉनों की संख्या कट जाती है।',
    },
    whenToUse: {
      en: 'Computing energy released from binding energy per nucleon data or from nuclear masses in atomic mass units (u).',
      hi: 'प्रति न्यूक्लिऑन बंधन ऊर्जा या परमाण्विक द्रव्यमान (u) से Q-मान ज्ञात करने में।',
    },
    example: {
      problem: {
        en: 'A heavy nucleus $X$ ($A=240$, $\\text{BE}/A = 7.6\\text{ MeV}$) splits into two identical fragments $Y$ ($A=120$, $\\text{BE}/A = 8.5\\text{ MeV}$). Find energy released.',
        hi: '$A=240$ ($\text{BE}/A = 7.6\\text{ MeV}$) का नाभिक दो $A=120$ ($\text{BE}/A = 8.5\\text{ MeV}$) टुकड़ों में विखंडित होता है। मुक्त ऊर्जा बताएं।',
      },
      solution: {
        en: '$Q = 2(120 \\times 8.5) - (240 \\times 7.6) = 240(8.5 - 7.6) = 240 \\times 0.9 = 216\\text{ MeV}$.',
        hi: '$Q = 240(8.5 - 7.6) = 216\\text{ MeV}$।',
      },
    },
    shortcuts: {
      en: ['For fission into equal/unequal daughters: Q = Σ(A_prod · BE/A_prod) - A_parent · BE/A_parent! Remember 1 MeV = 1.6×10^-13 J.'],
      hi: ['प्रत्येक न्यूक्लिऑन की बंधन ऊर्जा वृद्धि को कुल न्यूक्लिऑन संख्या 240 से गुणा कर सीधे Q प्राप्त करें।'],
    },
    commonMistakes: {
      en: ['Computing Q = BE_reactants - BE_products (reversing the order flips the sign of Q!).'],
      hi: ['बंधन ऊर्जा में अभिकारक में से उत्पाद घटा देना (सही सूत्र: उत्पाद BE - अभिकारक BE)।'],
    },
    specialCases: {
      en: ['Nuclear fusion requires ultra-high temperature (~10^7 K, thermonuclear) to overcome Coulomb repulsion between light nuclei.'],
      hi: ['नाभिकीय संलयन हेतु कूलॉम प्रतिकर्षण पार करने के लिए ~10^7 K अति-उच्च ताप आवश्यक है।'],
    },
    relatedFormulaIds: ['f-18-03'],
  },

  // ================= UNIT 19: ELECTRONIC DEVICES =================
  {
    id: 'f-19-01',
    chapterId: 'unit-19',
    topic: { en: 'Semiconductors & Mass Action Law', hi: 'अर्धचालक व द्रव्यमान क्रिया नियम' },
    name: { en: 'Mass Action Law & Semiconductor Conductivity', hi: 'द्रव्यमान क्रिया नियम व अर्धचालक चालकता' },
    latex: 'n_e n_h = n_i^2, \\qquad \\sigma = e(n_e \\mu_e + n_h \\mu_h), \\qquad I = I_e + I_h',
    plainText: 'n_e n_h = n_i²; σ = e(n_e μ_e + n_h μ_h)',
    explanation: {
      en: 'In thermal equilibrium, the product of electron and hole concentrations equals the square of intrinsic carrier concentration n_i² (independent of doping). Doping with pentavalent donor gives n-type (n_e ≫ n_h); trivalent acceptor gives p-type (n_h ≫ n_e). Both are electrically NEUTRAL overall.',
      hi: 'तापीय साम्यावस्था में इलेक्ट्रॉन व होल सांद्रता का गुणनफल नैज सांद्रता के वर्ग (n_i²) के बराबर रहता है। n-प्रकार में इलेक्ट्रॉन बहुसंख्यक व p-प्रकार में होल बहुसंख्यक होते हैं, पर दोनों ही विद्युत उदासीन होते हैं।',
    },
    variables: [
      { symbol: 'n_e, n_h, n_i', meaning: { en: 'Electron, hole & intrinsic carrier concentrations', hi: 'इलेक्ट्रॉन, कोटर (होल) व नैज वाहक सांद्रता' }, unit: 'm⁻³' },
      { symbol: '\\sigma, e, \\mu_e, \\mu_h', meaning: { en: 'Conductivity, e (1.6×10⁻¹⁹ C) & electron/hole mobilities', hi: 'चालकता, e (1.6×10⁻¹⁹ C) व इलेक्ट्रॉन/होल गतिशीलता' }, unit: 'S/m, C, m²/(V·s)' },
      { symbol: 'I, I_e, I_h', meaning: { en: 'Total current & electron/hole partial currents', hi: 'कुल धारा व इलेक्ट्रॉन/होल धाराएँ' }, unit: 'A' },
    ],
    siUnit: 'm^-3 (n), S/m (σ)',
    dimensionalFormula: '[M^0 L^-3 T^0] (n)',
    conditionsOfApplicability: {
      en: 'Mass action law n_e n_h = n_i² applies strictly under thermal equilibrium for non-degenerate doped semiconductors.',
      hi: 'तापीय साम्यावस्था में सामान्यतः डोपित अर्धचालकों हेतु मान्य।',
    },
    whenToUse: {
      en: 'Calculating minority carrier concentration after doping and comparing conductivity of n-type vs p-type.',
      hi: 'डोपिंग के बाद अल्पसंख्यक वाहक सांद्रता व चालकता निकालने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Pure silicon has $n_i = 1.5\\times 10^{16}\\text{ m}^{-3}$. If doped with donor density $n_e = 4.5\\times 10^{22}\\text{ m}^{-3}$, find hole density $n_h$.',
        hi: 'शुद्ध Si में $n_i = 1.5\\times 10^{16}\\text{ m}^{-3}$ है। $n_e = 4.5\\times 10^{22}\\text{ m}^{-3}$ डोपिंग पर होल सांद्रता $n_h$ बताएं।',
      },
      solution: {
        en: '$n_h = \\frac{n_i^2}{n_e} = \\frac{(1.5\\times 10^{16})^2}{4.5\\times 10^{22}} = \\frac{2.25\\times 10^{32}}{4.5\\times 10^{22}} = 5\\times 10^9\\text{ m}^{-3}$.',
        hi: '$n_h = n_i^2 / n_e = 5 \\times 10^9\\text{ m}^{-3}$।',
      },
    },
    shortcuts: {
      en: ['Both p-type and n-type semiconductors have ZERO net electric charge (electrically neutral!).'],
      hi: ['p-प्रकार व n-प्रकार दोनों अर्धचालक कुल मिलाकर विद्युत रूप से उदासीन होते हैं।'],
    },
    commonMistakes: {
      en: ['Saying n-type is negatively charged or p-type is positively charged!'],
      hi: ['n-प्रकार को ऋणावेशित और p-प्रकार को धनावेशित मान लेना।'],
    },
    specialCases: {
      en: ['Band gap values: Diamond/Insulator (>3 eV), Silicon (1.1 eV), Germanium (0.7 eV), Metals (0 / overlap).'],
      hi: ['ऊर्जा अंतराल: Si ≈ 1.1 eV, Ge ≈ 0.7 eV, कुचालक > 3 eV।'],
    },
    relatedFormulaIds: ['f-19-02', 'f-19-04'],
  },
  {
    id: 'f-19-02',
    chapterId: 'unit-19',
    topic: { en: 'Diodes, Rectifiers & Zener Regulator', hi: 'डायोड, दिष्टकारी व जेनर नियामक' },
    name: { en: 'Rectifier Frequency & Zener Voltage Regulator', hi: 'दिष्टकारी आवृत्ति व जेनर वोल्टता नियामक' },
    latex: 'f_{\\text{HWR}} = f_{\\text{in}}, \\quad f_{\\text{FWR}} = 2 f_{\\text{in}}, \\quad I_S = I_Z + I_L, \\quad I_S = \\frac{V_{\\text{in}} - V_Z}{R_S}, \\quad I_L = \\frac{V_Z}{R_L}',
    plainText: 'f_HWR = f_in; f_FWR = 2 f_in; I_S = I_Z + I_L; I_S = (V_in - V_Z)/R_S',
    explanation: {
      en: 'An ideal p-n diode acts as zero-resistance closed switch in forward bias (V_p > V_n) and open circuit (infinite R) in reverse bias. Full-wave rectifier doubles ripple frequency to 2 f_in. Zener diode operates in reverse breakdown to keep load voltage fixed at V_Z.',
      hi: 'आदर्श डायोड अग्र अभिनति में शून्य प्रतिरोध तथा पश्च अभिनति में खुले परिपथ की तरह कार्य करता है। पूर्ण तरंग दिष्टकारी में निर्गत तरंग आवृत्ति 2f_in होती है। जेनर डायोड पश्च भंजन में लोड पर नियत वोल्टता V_Z बनाए रखता है।',
    },
    variables: [
      { symbol: 'f_{\\text{in}}, f_{\\text{HWR}}, f_{\\text{FWR}}', meaning: { en: 'AC input, half-wave & full-wave ripple frequencies', hi: 'निवेशी AC, अर्ध-तरंग व पूर्ण-तरंग निर्गत आवृत्ति' }, unit: 'Hz' },
      { symbol: 'I_S, I_Z, I_L', meaning: { en: 'Series resistor, Zener diode & load currents', hi: 'श्रेणी प्रतिरोध, जेनर व लोड धाराएँ' }, unit: 'A' },
      { symbol: 'V_{\\text{in}}, V_Z, R_S, R_L', meaning: { en: 'Unregulated input V, Zener breakdown V, series & load resistors', hi: 'निवेशी वोल्टता, जेनर वोल्टता, श्रेणी व लोड प्रतिरोध' }, unit: 'V, V, Ω, Ω' },
    ],
    siUnit: 'Hz (f), A (I), V (V_Z)',
    dimensionalFormula: '[M^0 L^0 T^-1], [M^0 L^0 T^0 A^1], [M^1 L^2 T^-3 A^-1]',
    conditionsOfApplicability: {
      en: 'Zener regulator holds V_out = V_Z ONLY when V_in > V_Z and open-circuit Thevenin voltage V_in · R_L/(R_S + R_L) ≥ V_Z.',
      hi: 'जेनर नियामक तभी V_Z बनाए रखता है जब लोड के पार खुला-परिपथ विभव V_Z से अधिक हो।',
    },
    whenToUse: {
      en: 'For diode-resistor circuits, half/full-wave rectifier ripple frequencies, and Zener current calculations.',
      hi: 'डायोड परिपथ, दिष्टकारी आवृत्ति तथा जेनर धारा I_Z गणना के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A Zener diode ($V_Z = 5\\text{ V}$) regulates a $1\\text{ k}\\Omega$ load from a $15\\text{ V}$ supply via series $R_S = 500\\,\\Omega$. Find Zener current $I_Z$.',
        hi: '$5\\text{ V}$ जेनर डायोड $15\\text{ V}$ स्रोत से $R_S = 500\\,\\Omega$ के साथ $1\\text{ k}\\Omega$ लोड को नियंत्रित करता है। जेनर धारा $I_Z$ बताएं।',
      },
      solution: {
        en: '$I_S = \\frac{15 - 5}{500} = 20\\text{ mA}$, $I_L = \\frac{5}{1000} = 5\\text{ mA} \\implies I_Z = 20 - 5 = 15\\text{ mA}$.',
        hi: '$I_S = 10/500 = 20\\text{ mA}$, $I_L = 5\\text{ mA}$, अतः $I_Z = 20 - 5 = 15\\text{ mA}$।',
      },
    },
    shortcuts: {
      en: ['If V_in changes while Zener is regulating, ΔI_L = 0 (V_Z constant!), so ALL current change flows through the Zener: ΔI_Z = ΔI_S = ΔV_in / R_S!'],
      hi: ['लोड वोल्टता नियत होने से निवेश में सारा धारा परिवर्तन केवल जेनर डायोड से बहता है।'],
    },
    commonMistakes: {
      en: ['Writing full-wave rectifier output frequency equal to input frequency (it is 2 f_in!) or putting Zener in forward bias for regulation.'],
      hi: ['पूर्ण तरंग दिष्टकारी की निर्गत आवृत्ति को f_in के बराबर लिख देना (सही मान 2f_in है)।'],
    },
    specialCases: {
      en: ['Maximum efficiency of Half-Wave Rectifier is 40.6% and Full-Wave Rectifier is 81.2%.'],
      hi: ['अर्ध-तरंग दिष्टकारी की अधिकतम दक्षता 40.6% तथा पूर्ण-तरंग की 81.2% होती है।'],
    },
    relatedFormulaIds: ['f-19-03', 'f-19-04', 'f-20-09'],
  },
  {
    id: 'f-19-03',
    chapterId: 'unit-19',
    topic: { en: 'Logic Gates & Boolean Algebra', hi: 'लॉजिक गेट व बूलियन बीजगणित' },
    name: { en: 'Logic Gates & De Morgan’s Theorems', hi: 'तर्क द्वार व डी-मॉर्गन प्रमेय' },
    latex: 'Y_{\\text{AND}} = A\\cdot B, \\quad Y_{\\text{OR}} = A + B, \\quad Y_{\\text{NOT}} = \\overline{A}, \\quad \\overline{A + B} = \\overline{A}\\cdot\\overline{B}, \\quad \\overline{A\\cdot B} = \\overline{A} + \\overline{B}',
    plainText: 'AND: A·B; OR: A+B; NOT: Ā; De Morgan: (A+B)̄ = Ā·B̄; (A·B)̄ = Ā+B̄',
    explanation: {
      en: 'Digital logic gates follow Boolean algebra. NAND and NOR are universal gates because ANY basic gate (NOT, AND, OR) can be built using only NANDs or only NORs. De Morgan’s theorems convert inverted sums to products and vice versa.',
      hi: 'लॉजिक गेट बूलियन बीजगणित पर कार्य करते हैं। NAND और NOR सार्वत्रिक गेट हैं। डी-मॉर्गन प्रमेय द्वारा जटिल लॉजिक परिपथों को आसानी से सरल बनाया जाता है।',
    },
    variables: [
      { symbol: 'A, B', meaning: { en: 'Binary logic input signals (0 = LOW, 1 = HIGH)', hi: 'द्विआधारी लॉजिक निवेश (0 या 1)' }, unit: 'Logic state' },
      { symbol: 'Y', meaning: { en: 'Boolean logic output state (AND, OR, NOT)', hi: 'लॉजिक गेट निर्गत (आउटपुट)' }, unit: 'Logic state' },
    ],
    siUnit: 'Logic level (0 / 1)',
    dimensionalFormula: '[M^0 L^0 T^0]',
    conditionsOfApplicability: {
      en: 'Applies to two-state binary positive-logic digital circuits (0 = LOW, 1 = HIGH).',
      hi: 'द्वि-अवस्था अंकीय परिपथों (0 = निम्न, 1 = उच्च) हेतु मान्य।',
    },
    whenToUse: {
      en: 'For identifying combined logic gate networks, truth tables, and waveform output questions.',
      hi: 'संयुक्त लॉजिक गेट परिपथ पहचानने व सत्यता सारणी (Truth Table) वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Input $A$ enters a NOT gate and input $B$ enters a NOT-configured NOR gate; both outputs enter a final NOR gate. Identify equivalent gate.',
        hi: 'निवेश $A$ को NOT गेट तथा $B$ को NOT-रूपित NOR गेट में देकर दोनों के निर्गत को एक अंतिम NOR गेट में दिया जाता है। समतुल्य गेट बताएं।',
      },
      solution: {
        en: '$Y = \\overline{\\overline{A} + \\overline{B}} = \\overline{\\overline{A}}\\cdot\\overline{\\overline{B}} = A\\cdot B$, which is an **AND gate**.',
        hi: 'डी-मॉर्गन नियम से $Y = \\overline{\\overline{A} + \\overline{B}} = A\\cdot B$ अर्थात **AND गेट**।',
      },
    },
    shortcuts: {
      en: ['Shortcut: Bubbles at INPUT of an OR gate = NAND gate! Bubbles at INPUT of an AND gate = NOR gate!'],
      hi: ['ट्रिक: OR गेट के निवेशों पर NOT = NAND, तथा AND गेट के निवेशों पर NOT = NOR होता है!'],
    },
    commonMistakes: {
      en: ['Evaluating ¬(A+B) as ¬A + ¬B instead of ¬A · ¬B (break the line, change the sign!).'],
      hi: ['डी-मॉर्गन नियम में (+ को ·) और (· को +) में बदलना भूल जाना।'],
    },
    specialCases: {
      en: ['Note: Transistors (BJT amplifier/switch/oscillator) are DELETED from current NEET-UG syllabus.'],
      hi: ['नोट: ट्रांजिस्टर वर्तमान NEET पाठ्यक्रम से हटा दिया गया है।'],
    },
    relatedFormulaIds: ['f-19-02'],
  },
  {
    id: 'f-19-04',
    chapterId: 'unit-19',
    topic: { en: 'p-n Junction Biasing & Barrier', hi: 'p-n संधि अभिनति व अवरोधक विभव' },
    name: { en: 'p-n Junction Potential Barrier & Bias Current', hi: 'p-n संधि विभव प्राचीर एवं अग्र/पश्च धारा' },
    latex: 'V_{\\text{eff, FB}} = V_{\\text{ext}} - V_B, \\quad V_{\\text{eff, RB}} = V_{\\text{ext}} + V_B, \\quad E_B = \\frac{V_B}{d_{\\text{dep}}}',
    plainText: 'Forward bias lowers barrier: V_B - V_ext; Reverse bias raises barrier: V_B + V_ext',
    explanation: {
      en: 'In an unbiased p-n junction, diffusion leaves immobile ionized cores creating a depletion layer and potential barrier (~0.7 V for Si, ~0.3 V for Ge). Forward bias (p higher than n) shrinks the depletion layer and passes large mA majority current; reverse bias widens it and passes tiny μA minority current.',
      hi: 'p-n संधि पर विसरण से अवक्षय परत और विभव प्राचीर (Si ~0.7 V, Ge ~0.3 V) बनता है। अग्र अभिनति में अवक्षय परत पतली होकर बड़ी बहुसंख्यक धारा (mA) बहती है, जबकि पश्च अभिनति में परत चौड़ी होकर अति अल्प (μA) धारा बहती है।',
    },
    variables: [
      { symbol: 'V_{\\text{eff}}, V_{\\text{ext}}, V_B', meaning: { en: 'Effective barrier, applied V & junction barrier (Si ≈ 0.7 V, Ge ≈ 0.3 V)', hi: 'प्रभावी प्राचीर, आरोपित विभव व संधि प्राचीर (Si ≈ 0.7 V, Ge ≈ 0.3 V)' }, unit: 'V' },
      { symbol: 'E_B, d_{\\text{dep}}', meaning: { en: 'Depletion electric field & depletion region width (~10⁻⁶ m)', hi: 'अवक्षय विद्युत क्षेत्र व अवक्षय परत की चौड़ाई' }, unit: 'V/m, m' },
    ],
    siUnit: 'V (V_B), V/m (E_B)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-1] (V_B)',
    conditionsOfApplicability: {
      en: 'Forward bias requires V_p > V_n; for practical diode problems include knee voltage V_knee (e.g. 0.7 V) if specified, otherwise treat as ideal (0 V drop).',
      hi: 'अग्र अभिनति हेतु V_p > V_n होना आवश्यक है; यदि नी-वोल्टेज न दिया हो तो आदर्श डायोड (0 V पतन) मानें।',
    },
    whenToUse: {
      en: 'Evaluating diode conduction states in resistor circuits and comparing depletion width/barrier height in forward vs reverse bias.',
      hi: 'डायोड परिपथों में अग्र/पश्च अभिनति पहचानने व अवक्षय परत की चौड़ाई तुलना में।',
    },
    example: {
      problem: {
        en: 'A silicon p-n junction has barrier potential $0.7\\text{ V}$ and depletion width $10^{-6}\\text{ m}$. Find barrier electric field.',
        hi: 'सिलिकॉन p-n संधि में विभव प्राचीर $0.7\\text{ V}$ व अवक्षय परत $10^{-6}\\text{ m}$ है। संधि पर विद्युत क्षेत्र बताएं।',
      },
      solution: {
        en: '$E_B = \\frac{V_B}{d_{\\text{dep}}} = \\frac{0.7}{10^{-6}} = 7 \\times 10^5\\text{ V/m}$ (directed from n to p).',
        hi: '$E_B = 0.7 / 10^{-6} = 7 \\times 10^5\\text{ V/m}$ (n से p की ओर)।',
      },
    },
    shortcuts: {
      en: ['Check potentials carefully: -5 V on p-side and -10 V on n-side is FORWARD biased because -5 V > -10 V!'],
      hi: ['यदि p-सिरा -5 V पर और n-सिरा -10 V पर है, तो p उच्च विभव पर होने से डायोड अग्र अभिनति में होगा!'],
    },
    commonMistakes: {
      en: ['Assuming negative voltage on p-side always means reverse bias (always compare V_p vs V_n algebraically!).'],
      hi: ['p-सिरे पर ऋणात्मक विभव देखते ही उसे पश्च अभिनति मान लेना (सदैव V_p और V_n की तुलना करें)।'],
    },
    specialCases: {
      en: ['Dynamic resistance r_d = ΔV / ΔI (low in forward bias, ~10⁶ Ω in reverse bias).'],
      hi: ['गतिक प्रतिरोध ΔV / ΔI अग्र अभिनति में बहुत कम व पश्च में मेगा-ओम कोटि का होता है।'],
    },
    relatedFormulaIds: ['f-19-01', 'f-19-02'],
  },
  {
    id: 'f-19-05',
    chapterId: 'unit-19',
    topic: { en: 'Optoelectronic Diodes', hi: 'प्रकाश-इलेक्ट्रॉनिक डायोड' },
    name: { en: 'LED, Photodiode & Solar Cell Operating Regimes', hi: 'LED, फोटोडायोड व सौर सेल के अभिलक्षण' },
    latex: 'h\\nu \\ge E_g \\; (\\text{Photodiode / Solar Cell}), \\qquad E_{g,\\text{LED}} \\approx 1.8\\text{–}3.0\\text{ eV} \\; (\\text{Visible})',
    plainText: 'Photodiode: Reverse bias (I_reverse ∝ Light Intensity); LED: Forward bias; Solar Cell: 4th Quadrant (0 external bias)',
    explanation: {
      en: 'LEDs operate in forward bias using direct-bandgap semiconductors (e.g. GaAsP) emitting photons of energy ≈ E_g. Photodiodes operate in reverse bias because fractional change in minority carrier current under illumination is easily measurable. Solar cells generate EMF in the 4th I-V quadrant with NO external bias.',
      hi: 'LED सदैव अग्र अभिनति में कार्य करते हैं। फोटोडायोड को पश्च अभिनति में जोड़ा जाता है क्योंकि प्रकाश पड़ने पर अल्पसंख्यक धारा में सापेक्ष परिवर्तन अधिक स्पष्ट मापा जा सकता है। सौर सेल बिना बाहरी बायस के चौथे चतुर्थांश में शक्ति देता है।',
    },
    variables: [
      { symbol: 'h\\nu, E_g', meaning: { en: 'Incident photon energy & semiconductor band gap', hi: 'आपतित फोटॉन ऊर्जा व अर्धचालक वर्जित अंतराल' }, unit: 'eV' },
      { symbol: 'V_{oc}, I_{sc}', meaning: { en: 'Open-circuit voltage & short-circuit current (4th quadrant)', hi: 'सौर सेल की खुले परिपथ वोल्टता व लघुपथ धारा' }, unit: 'V, A' },
    ],
    siUnit: 'eV (E_g)',
    dimensionalFormula: '[M^1 L^2 T^-2] (E_g)',
    conditionsOfApplicability: {
      en: 'Photogeneration occurs ONLY when incident photon energy hν ≥ E_g; visible LEDs require E_g between ~1.8 eV and ~3.0 eV.',
      hi: 'इलेक्ट्रॉन-होल युग्म तभी बनते हैं जब आपतित फोटॉन ऊर्जा hν ≥ E_g हो।',
    },
    whenToUse: {
      en: 'For NEET conceptual and I-V quadrant identification questions on LED, photodiode, and solar cell.',
      hi: 'LED, फोटोडायोड और सौर सेल के बायसिंग व I-V ग्राफ चतुर्थांश संबंधी प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Which semiconductor material ($E_g \\approx 1.5\\text{ eV}$) is preferred for solar cells, and why is a photodiode operated in reverse bias?',
        hi: 'सौर सेल के लिए $E_g \\approx 1.5\\text{ eV}$ वाला पदार्थ क्यों चुना जाता है और फोटोडायोड को पश्च अभिनति में क्यों रखते हैं?',
      },
      solution: {
        en: 'Si ($1.1\\text{ eV}$) and GaAs ($1.43\\text{ eV}$) match peak solar irradiance & high absorption. Reverse bias ensures fractional change in tiny minority reverse current ($\\Delta I / I$) is far larger than in forward current.',
        hi: 'Si व GaAs सूर्य के स्पेक्ट्रम के उच्चतम विकिरण से मेल खाते हैं। पश्च अभिनति में अल्पसंख्यक धारा कम होने से प्रकाश पड़ने पर सापेक्ष परिवर्तन अधिक स्पष्ट होता है।',
      },
    },
    shortcuts: {
      en: ['Biasing quick-check: LED = Forward (Quadrant I); Photodiode & Zener = Reverse (Quadrant III); Solar cell = Unbiased power generator (Quadrant IV)!'],
      hi: ['चतुर्थांश ट्रिक: LED (प्रथम), फोटोडायोड व जेनर (तृतीय), सौर सेल (चतुर्थ)।'],
    },
    commonMistakes: {
      en: ['Thinking photodiodes are forward-biased like LEDs, or thinking solar cells are plotted in Quadrant I.'],
      hi: ['फोटोडायोड को भी अग्र अभिनति में मान लेना या सौर सेल का ग्राफ प्रथम चतुर्थांश में चुन लेना।'],
    },
    specialCases: {
      en: ['If light wavelength exceeds hc/E_g (hν < E_g), a photodiode detects NOTHING regardless of how high the intensity is!'],
      hi: ['यदि hν < E_g हो, तो कितनी भी तीव्रता का प्रकाश होने पर फोटोडायोड कोई संसूचन नहीं करेगा।'],
    },
    relatedFormulaIds: ['f-19-02', 'f-17-01'],
  },

  // ================= UNIT 20: EXPERIMENTAL SKILLS =================
  {
    id: 'f-20-01',
    chapterId: 'unit-20',
    topic: { en: 'Exp 1 & 2: Vernier Calipers & Screw Gauge', hi: 'प्रयोग 1 व 2: वर्नियर कैलिपर्स व स्क्रूगेज' },
    name: { en: 'Vernier & Screw Gauge Zero Error Correction', hi: 'शून्यांक त्रुटि संशोधन व वास्तविक पाठ्यांक' },
    latex: '\\text{True Reading} = \\text{MSR} + (n \\times \\text{LC}) - (\\pm \\text{Zero Error})',
    plainText: 'True Reading = MSR + (n × LC) - (± Zero Error)',
    explanation: {
      en: 'In practical measurements (Experiments 1 & 2), positive zero error (when vernier/circular zero lies ahead/below reference) is SUBTRACTED from observed reading, whereas negative zero error is ADDED.',
      hi: 'प्रयोग 1 व 2 में धनात्मक शून्यांक त्रुटि प्रेक्षित पाठ्यांक से घटाई जाती है तथा ऋणात्मक शून्यांक त्रुटि जोड़ी जाती है।',
    },
    variables: [
      { symbol: '\\text{MSR}', meaning: { en: 'Main scale reading before zero mark', hi: 'मुख्य पैमाना पाठ्यांक' }, unit: 'mm or cm' },
      { symbol: 'n', meaning: { en: 'Coinciding Vernier / Circular scale division number', hi: 'संपाती वर्नियर / वृत्ताकार पैमाना भाग संख्या' }, unit: 'Divisions' },
      { symbol: '\\text{LC}', meaning: { en: 'Instrument least count', hi: 'यंत्र का अल्पतमांक' }, unit: 'mm or cm' },
      { symbol: '\\text{Zero Error}', meaning: { en: 'Signed instrumental offset (+ve or -ve)', hi: 'चिह्न सहित शून्यांक त्रुटि (+ या -)' }, unit: 'mm or cm' },
    ],
    siUnit: 'm (or mm/cm)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Zero error must be measured with jaws/anvil gently closed without forcing before inserting the test object.',
      hi: 'वस्तु रखने से पूर्व जबड़ों को हल्के से बंद करके शून्यांक त्रुटि मापना आवश्यक है।',
    },
    whenToUse: {
      en: 'For Experiment 1 (Vernier internal/external diameter & depth) and Experiment 2 (Screw gauge wire/sheet thickness).',
      hi: 'शून्यांक त्रुटि सहित वर्नियर व स्क्रूगेज के प्रायोगिक प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A screw gauge ($\text{LC} = 0.01\\text{ mm}$) has negative zero error of $-0.04\\text{ mm}$. Observed reading is $2.50\\text{ mm}$. Find true thickness.',
        hi: '$0.01\\text{ mm}$ अल्पतमांक वाले स्क्रूगेज में $-0.04\\text{ mm}$ ऋणात्मक शून्यांक त्रुटि है। प्रेक्षित पाठ्यांक $2.50\\text{ mm}$ है। वास्तविक मोटाई बताएं।',
      },
      solution: {
        en: '$\\text{True} = 2.50 - (-0.04) = 2.54\\text{ mm}$.',
        hi: 'वास्तविक पाठ्यांक $= 2.50 - (-0.04) = 2.54\\text{ mm}$।',
      },
    },
    shortcuts: {
      en: ['For negative zero error on N-division circular scale when k-th mark coincides: Zero Error = -(N - k) × LC!'],
      hi: ['ऋणात्मक शून्यांक त्रुटि में मान -(कुल भाग - संपाती भाग) × LC होता है।'],
    },
    commonMistakes: {
      en: ['Taking negative zero error directly as -k × LC instead of -(N - k) × LC!'],
      hi: ['ऋणात्मक शून्यांक त्रुटि को सीधे -k × LC ले लेना (सही मान -(N-k)×LC होता है)।'],
    },
    specialCases: {
      en: ['Backlash error in screw gauge is avoided by rotating screw in ONE direction only during measurement.'],
      hi: ['पिछड़ापन (Backlash) त्रुटि से बचने के लिए स्क्रू को सदैव एक ही दिशा में घुमाएं।'],
    },
    relatedFormulaIds: ['f-01-02', 'f-01-03'],
  },
  {
    id: 'f-20-02',
    chapterId: 'unit-20',
    topic: { en: 'Exp 8: Speed of Sound (Resonance Tube)', hi: 'प्रयोग 8: अनुनाद नली से ध्वनि की चाल' },
    name: { en: 'Resonance Tube Speed of Sound & End Correction', hi: 'अनुनाद नली से ध्वनि चाल व सिरा संशोधन' },
    latex: 'v = 2f(L_2 - L_1), \\qquad e = \\frac{L_2 - 3L_1}{2} \\approx 0.3D',
    plainText: 'v = 2f(L₂ - L₁); e = (L₂ - 3L₁)/2 ≈ 0.3 D',
    explanation: {
      en: 'In Experiment 8 (Resonance Tube), eliminating end correction e between 1st resonance L1 = λ/4 - e and 2nd resonance L2 = 3λ/4 - e yields λ/2 = L2 - L1, hence v = 2f(L2 - L1).',
      hi: 'प्रयोग 8 (अनुनाद नली) में प्रथम व द्वितीय अनुनाद लंबाइयों L1 व L2 से सिरा संशोधन समाप्त होकर v = 2f(L2 - L1) तथा e = (L2 - 3L1)/2 मिलता है।',
    },
    variables: [
      { symbol: 'v, f', meaning: { en: 'Speed of sound in air & tuning fork frequency', hi: 'वायु में ध्वनि चाल व स्वरित्र आवृत्ति' }, unit: 'm/s, Hz' },
      { symbol: 'L_1, L_2', meaning: { en: 'First & second resonance air-column lengths', hi: 'प्रथम व द्वितीय अनुनाद लंबाइयाँ' }, unit: 'm' },
      { symbol: 'e, D', meaning: { en: 'End correction (~0.3 D) & internal diameter of tube', hi: 'सिरा संशोधन (~0.3 D) व नली का आंतरिक व्यास' }, unit: 'm' },
    ],
    siUnit: 'm/s (v), m (e)',
    dimensionalFormula: '[M^0 L^1 T^-1] (v), [M^0 L^1 T^0] (e)',
    conditionsOfApplicability: {
      en: 'Both resonances must use the same tuning fork of frequency f at constant room temperature.',
      hi: 'दोनों अनुनाद लंबाइयाँ एक ही स्वरित्र आवृत्ति f तथा स्थिर कमरे के ताप पर ली जानी चाहिए।',
    },
    whenToUse: {
      en: 'For resonance tube velocity of sound and end correction e calculations.',
      hi: 'अनुनाद नली के ध्वनि चाल व सिरा संशोधन के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A resonance tube with tuning fork $f = 500\\text{ Hz}$ resonates at $17\\text{ cm}$ and $52\\text{ cm}$. Find speed of sound & end correction.',
        hi: '$500\\text{ Hz}$ के स्वरित्र के साथ अनुनाद नली $17\\text{ cm}$ व $52\\text{ cm}$ पर अनुनादित होती है। ध्वनि की चाल व सिरा संशोधन बताएं।',
      },
      solution: {
        en: '$v = 2(500)(0.52 - 0.17) = 1000(0.35) = 350\\text{ m/s}$; $e = \\frac{52 - 3(17)}{2} = 0.5\\text{ cm}$.',
        hi: '$v = 2 \\times 500 \\times 0.35 = 350\\text{ m/s}$ तथा $e = (52 - 51)/2 = 0.5\\text{ cm}$।',
      },
    },
    shortcuts: {
      en: ['L2 is ALWAYS slightly greater than 3 L1 because L2 + e = 3(L1 + e) ⇒ L2 = 3L1 + 2e!'],
      hi: ['सिरा संशोधन के कारण L₂ सदैव 3L₁ से थोड़ा बड़ा (3L₁ + 2e) होता है।'],
    },
    commonMistakes: {
      en: ['Writing v = 4f L_1 instead of 2f(L2 - L1) when two resonance lengths are given (ignores end correction!).'],
      hi: ['दो अनुनाद लंबाइयाँ दिए होने पर भी बिना सिरा संशोधन हटाए v = 4fL₁ लगा देना।'],
    },
    specialCases: {
      en: ['If tube length is insufficient for 2nd resonance, calculate e = 0.6r and use v = 4f(L1 + 0.6r).'],
      hi: ['दूसरी अनुनाद लंबाई न मिलने पर e = 0.6r से v = 4f(L₁ + 0.6r) निकालें।'],
    },
    relatedFormulaIds: ['f-10-05'],
  },
  {
    id: 'f-20-03',
    chapterId: 'unit-20',
    topic: { en: 'Exp 12 & 15: Galvanometer & Travelling Microscope', hi: 'प्रयोग 12 व 15: धारामापी अर्ध-विक्षेप व चल सूक्ष्मदर्शी' },
    name: { en: 'Half-Deflection Galvanometer & Travelling Microscope Index', hi: 'अर्ध-विक्षेप धारामापी व चल सूक्ष्मदर्शी अपवर्तनांक' },
    latex: 'G = \\frac{R S}{R - S} \\approx S \\; (R \\gg S), \\quad k = \\frac{E}{(R + G)\\theta}, \\quad n = \\frac{\\text{Real Depth}}{\\text{Apparent Depth}} = \\frac{R_3 - R_1}{R_3 - R_2}',
    plainText: 'G = RS/(R-S); k = E / ((R+G)θ); n = (R₃ - R₁)/(R₃ - R₂)',
    explanation: {
      en: 'In Experiment 12 (Half-deflection method), series resistance R gives full deflection θ and parallel shunt S halves it to θ/2, giving G = RS/(R-S) and figure of merit k (current per division). In Experiment 15 (Travelling microscope), readings R1 (mark), R2 (mark with slab), R3 (powder on slab top) give refractive index n = (R3 - R1)/(R3 - R2).',
      hi: 'प्रयोग 12 (अर्ध-विक्षेप विधि) में धारामापी प्रतिरोध G = RS/(R-S) तथा दक्षतांक k = E/[(R+G)θ] होता है। प्रयोग 15 (चल सूक्ष्मदर्शी) में काँच स्लैब का अपवर्तनांक n = (R3 - R1)/(R3 - R2) से निकलता है।',
    },
    variables: [
      { symbol: 'G, R, S', meaning: { en: 'Galvanometer, high series & parallel shunt resistances', hi: 'धारामापी, श्रेणी व शंट प्रतिरोध' }, unit: 'Ω' },
      { symbol: 'k, E, \\theta', meaning: { en: 'Figure of merit, cell EMF & deflection divisions', hi: 'दक्षतांक, सेल वि.वा.ब. व विक्षेप भाग' }, unit: 'A/div, V, div' },
      { symbol: 'n, R_1, R_2, R_3', meaning: { en: 'Refractive index & microscope readings (mark, with slab, top)', hi: 'अपवर्तनांक व चल सूक्ष्मदर्शी पाठ्यांक R₁, R₂, R₃' }, unit: 'Dimless, cm' },
    ],
    siUnit: 'Ω (G), A/div (k)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-2] (G)',
    conditionsOfApplicability: {
      en: 'Half-deflection requires large series resistance R ≫ G so total circuit current stays virtually unchanged when S is closed.',
      hi: 'अर्ध-विक्षेप विधि हेतु R ≫ G होना चाहिए ताकि शंट जोड़ने पर मुख्य धारा लगभग नियत रहे।',
    },
    whenToUse: {
      en: 'For galvanometer half-deflection questions and travelling microscope glass slab index.',
      hi: 'अर्ध-विक्षेप धारामापी व चल सूक्ष्मदर्शी अपवर्तनांक प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'In half-deflection method, $R = 4900\\,\\Omega$ gives deflection $30\\text{ div}$ and shunt $S = 100\\,\\Omega$ gives $15\\text{ div}$. Find $G$.',
        hi: 'अर्ध-विक्षेप विधि में $R = 4900\\,\\Omega$ पर $30\\text{ भाग}$ तथा शंट $S = 100\\,\\Omega$ लगाने पर $15\\text{ भाग}$ विक्षेप आता है। $G$ ज्ञात करें।',
      },
      solution: {
        en: '$G = \\frac{R S}{R - S} = \\frac{4900 \\times 100}{4900 - 100} = \\frac{490000}{4800} \\approx 102.08\\,\\Omega$.',
        hi: '$G = \\frac{4900 \\times 100}{4800} \\approx 102.08\\,\\Omega$।',
      },
    },
    shortcuts: {
      en: ['When R ≫ S, G ≈ S is a fast approximation check before picking exact option RS/(R-S)!'],
      hi: ['जब R ≫ S हो, तो G का मान लगभग S से थोड़ा ही अधिक होता है।'],
    },
    commonMistakes: {
      en: ['Writing G = RS/(R+S) instead of RS/(R-S), or reversing R2 and R1 in travelling microscope formula!'],
      hi: ['G के सूत्र में हर (R - S) के स्थान पर (R + S) लिख देना।'],
    },
    specialCases: {
      en: ['Real thickness of glass slab = R3 - R1; normal shift = R2 - R1.'],
      hi: ['काँच स्लैब की वास्तविक मोटाई = R₃ - R₁ तथा आभासी विस्थापन = R₂ - R₁।'],
    },
    relatedFormulaIds: ['f-13-03', 'f-16-06'],
  },
  {
    id: 'f-20-04',
    chapterId: 'unit-20',
    topic: { en: 'Exp 4 & 5: Metre Scale & Young’s Modulus', hi: 'प्रयोग 4 व 5: मीटर स्केल व यंग गुणांक' },
    name: { en: 'Principle of Moments (Metre Scale) & Searle’s Young’s Modulus', hi: 'मीटर स्केल आघूर्ण सिद्धांत व यंग गुणांक प्रयोग' },
    latex: 'm_1 d_1 = m_2 d_2, \\qquad Y = \\frac{M g L}{\\pi r^2 l}',
    plainText: 'm₁ d₁ = m₂ d₂; Y = M g L / (π r² l)',
    explanation: {
      en: 'In Experiment 4 (Metre Scale), an unknown mass m1 is balanced on a knife-edge fulcrum against a known mass m2 by equating clockwise and anticlockwise torques (m1 g d1 = m2 g d2). In Experiment 5 (Searle’s apparatus), Young’s modulus of a wire of radius r and length L is obtained from extension l under load Mg.',
      hi: 'प्रयोग 4 (मीटर स्केल) में दक्षिणावर्त व वामावर्त बल आघूर्ण बराबर कर अज्ञात द्रव्यमान निकाला जाता है। प्रयोग 5 में भार Mg से तार में विस्तार l द्वारा यंग गुणांक Y = MgL/(πr²l) ज्ञात किया जाता है।',
    },
    variables: [
      { symbol: 'm_1, m_2, d_1, d_2', meaning: { en: 'Balanced masses & lever distances from pivot wedge', hi: 'संतुलित द्रव्यमान व आलंब से दूरियाँ' }, unit: 'g/kg, cm/m' },
      { symbol: 'Y, M, g, L', meaning: { en: 'Young’s modulus, slotted mass, g (9.8 m/s²) & wire length', hi: 'यंग गुणांक, भार द्रव्यमान, g (9.8 m/s²) व तार लंबाई' }, unit: 'Pa, kg, m/s², m' },
      { symbol: 'r, l', meaning: { en: 'Wire radius & measured elongation', hi: 'तार की त्रिज्या व लंबाई में वृद्धि' }, unit: 'm' },
    ],
    siUnit: 'kg (m), Pa (Y)',
    dimensionalFormula: '[M^1 L^0 T^0] (m), [M^1 L^-1 T^-2] (Y)',
    conditionsOfApplicability: {
      en: 'If metre scale is pivoted away from its 50 cm COM mark, include the torque of the scale’s own mass M_scale acting at 50 cm!',
      hi: 'यदि मीटर स्केल 50 cm से हटकर कीलकित हो, तो स्केल के स्वयं के द्रव्यमान का आघूर्ण 50 cm पर अवश्य शामिल करें।',
    },
    whenToUse: {
      en: 'For uneven-pivot metre scale mass balance and percentage error in Searle’s Young’s modulus experiment.',
      hi: 'मीटर स्केल संतुलन तथा यंग गुणांक प्रयोग में त्रुटि व मापन प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A uniform $100\\text{ cm}$ metre scale of mass $100\\text{ g}$ is balanced on a knife-edge at $40\\text{ cm}$ by hanging an unknown mass $m$ at the $20\\text{ cm}$ mark. Find $m$.',
        hi: '$100\\text{ g}$ का एकसमान मीटर स्केल $40\\text{ cm}$ पर संतुलित है जब $20\\text{ cm}$ पर $m$ द्रव्यमान लटकाया जाता है। $m$ बताएं।',
      },
      solution: {
        en: 'Scale weight acts at $50\\text{ cm}$ (distance $10\\text{ cm}$ right of pivot); $m$ is at $20\\text{ cm}$ left: $m(20) = 100(10) \\implies m = 50\\text{ g}$.',
        hi: 'स्केल का भार $50\\text{ cm}$ पर (आलंब से $10\\text{ cm}$ दाएँ) लगता है: $m(20) = 100(10) \\implies m = 50\\text{ g}$।',
      },
    },
    shortcuts: {
      en: ['Max % error in Y = ΔL/L% + Δl/l% + 2(Δr/r)% + ΔM/M% (notice radius r is SQUARED so its error doubles!).'],
      hi: ['यंग गुणांक मापन में त्रिज्या r के वर्ग होने से 2(Δr/r)% त्रुटि जुड़ती है!'],
    },
    commonMistakes: {
      en: ['Forgetting the scale’s own weight at 50 cm when fulcrum is not at 50 cm!'],
      hi: ['जब आलंब 50 cm पर न हो, तब स्केल के स्वयं के भार को भूल जाना।'],
    },
    specialCases: {
      en: ['Searle’s apparatus uses an identical reference wire alongside the test wire to compensate thermal expansion & support sag.'],
      hi: ['सियर्ल उपकरण में तापीय प्रसार त्रुटि हटाने हेतु एक समान संदर्भ तार साथ लगाया जाता है।'],
    },
    relatedFormulaIds: ['f-07-01', 'f-01-01'],
  },
  {
    id: 'f-20-05',
    chapterId: 'unit-20',
    topic: { en: 'Exp 6 & 7: Capillary Surface Tension & Viscosity', hi: 'प्रयोग 6 व 7: केशिकत्व व श्यानता प्रयोग' },
    name: { en: 'Capillary Surface Tension (with Meniscus Correction) & Terminal Viscosity', hi: 'केशिकत्व पृष्ठ तनाव (नवचंद्रक संशोधन सहित) व श्यानता' },
    latex: 'T = \\frac{r\\left(h + \\frac{r}{3}\\right)\\rho g}{2\\cos\\theta}, \\qquad \\eta = \\frac{2 r^2 (\\rho - \\sigma) g}{9 v_T}',
    plainText: 'T = r(h + r/3)ρg / (2 cosθ); η = 2r²(ρ - σ)g / (9 v_T)',
    explanation: {
      en: 'In Experiment 6 (Capillary rise), accounting for the weight of liquid trapped in the curved concave meniscus adds r/3 to column height h; adding detergent reduces surface tension T and hence reduces capillary rise h. In Experiment 7 (Viscosity), terminal velocity v_T of a falling steel sphere yields η.',
      hi: 'प्रयोग 6 (केशिकत्व) में अवतल नवचंद्रक के द्रव भार हेतु h में r/3 जोड़ा जाता है; अपमार्जक मिलाने से पृष्ठ तनाव व ऊँचाई घटती है। प्रयोग 7 में सीमांत वेग v_T मापकर श्यानता गुणांक η निकाला जाता है।',
    },
    variables: [
      { symbol: 'T, r, h, \\theta', meaning: { en: 'Surface tension, bore radius, rise height & contact angle', hi: 'पृष्ठ तनाव, केशनली त्रिज्या, ऊँचाई व संपर्क कोण' }, unit: 'N/m, m, m, rad' },
      { symbol: '\\eta, v_T', meaning: { en: 'Liquid viscosity coefficient & sphere terminal speed', hi: 'श्यानता गुणांक व सीमांत चाल' }, unit: 'Pa·s, m/s' },
      { symbol: '\\rho, \\sigma, g', meaning: { en: 'Sphere/liquid densities & gravity (g = 9.8 m/s²)', hi: 'गोले व द्रव के घनत्व तथा गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'kg/m³, m/s²' },
    ],
    siUnit: 'N/m (T), Pa·s (η)',
    dimensionalFormula: '[M^1 L^0 T^-2] (T), [M^1 L^-1 T^-1] (η)',
    conditionsOfApplicability: {
      en: 'Meniscus correction r/3 applies to clean water-glass (θ ≈ 0°, hemispherical concave meniscus); terminal velocity must be measured well below top surface after acceleration ends.',
      hi: 'शुद्ध जल-काँच (θ ≈ 0°) हेतु r/3 संशोधन; श्यानता में सीमांत वेग त्वरण समाप्त होने के बाद नापा जाता है।',
    },
    whenToUse: {
      en: 'For practical questions on detergent effect in capillaries and measuring terminal speed between equidistant marks.',
      hi: 'अपमार्जक से केशिका ऊँचाई में परिवर्तन व स्टील की गोली के श्यानता प्रयोग के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Adding a drop of soap detergent to water in a capillary tube causes the water column height $h$ to:',
        hi: 'केशनली के जल में साबुन/अपमार्जक मिलाने पर जल स्तंभ की ऊँचाई $h$ पर क्या प्रभाव पड़ता है?',
      },
      solution: {
        en: 'Detergents **decrease surface tension $T$** of water, so capillary rise $h = \\frac{2T\\cos\\theta}{r\\rho g}$ **decreases**.',
        hi: 'अपमार्जक पृष्ठ तनाव $T$ कम करते हैं, अतः केशिका में जल की ऊँचाई **घट जाती है**।',
      },
    },
    shortcuts: {
      en: ['Distance vs Time graph for a sphere dropped in viscous oil starts curved (accelerating) and becomes a STRAIGHT LINE (slope = v_T) once terminal velocity is reached!'],
      hi: ['श्यान द्रव में गिरती गोली का दूरी-समय ग्राफ सीमांत वेग के बाद सीधी रेखा (ढाल = v_T) बन जाता है।'],
    },
    commonMistakes: {
      en: ['Thinking angle of contact increases when detergent is added (detergent wets better ⇒ θ decreases and T decreases sharply, lowering h!).'],
      hi: ['अपमार्जक मिलाने पर केशिका ऊँचाई बढ़ती मान लेना (वास्तव में T बहुत घटने से h घटती है)।'],
    },
    specialCases: {
      en: ['For pure water in clean glass, contact angle θ ≈ 0° (cosθ ≈ 1); for mercury in glass, θ ≈ 135° (capillary depression).'],
      hi: ['स्वच्छ काँच में शुद्ध जल का संपर्क कोण ~0° तथा पारे का ~135° (अवनमन) होता है।'],
    },
    relatedFormulaIds: ['f-07-03', 'f-07-04'],
  },
  {
    id: 'f-20-06',
    chapterId: 'unit-20',
    topic: { en: 'Exp 3 & 9: Pendulum Dissipation & Method of Mixtures', hi: 'प्रयोग 3 व 9: लोलक ऊर्जा क्षय व मिश्रण विधि' },
    name: { en: 'Pendulum Energy Dissipation (A² vs t) & Specific Heat by Mixtures', hi: 'लोलक आयाम वर्ग-समय ग्राफ व मिश्रण विधि विशिष्ट ऊष्मा' },
    latex: 'A^2(t) = A_0^2 e^{-2bt}, \\qquad s_{\\text{solid}} = \\frac{(m_l s_l + m_c s_c)(T_f - T_i)}{m_s (T_s - T_f)}',
    plainText: 'E ∝ A²(t) = A₀² e^(-2bt); s_solid = (m_l s_l + m_c s_c)(T_f - T_i) / [m_s(T_s - T_f)]',
    explanation: {
      en: 'In Experiment 3 (Simple Pendulum), mechanical energy E = ½mω²A² decays exponentially due to air damping, so plotting A² vs time t yields an exponentially decaying curve (ln(A²) vs t is a straight line with negative slope). In Experiment 9 (Method of Mixtures), heat lost by hot solid equals heat gained by calorimeter + liquid.',
      hi: 'प्रयोग 3 में वायु अवमंदन के कारण यांत्रिक ऊर्जा E ∝ A² समय के साथ चरघातांकी रूप से घटती है। प्रयोग 9 (मिश्रण विधि) में गर्म ठोस द्वारा दी गई ऊष्मा = कैलोरीमीटर व द्रव द्वारा ली गई ऊष्मा।',
    },
    variables: [
      { symbol: 'A(t), A_0, b, t', meaning: { en: 'Amplitude at time t, initial amplitude, damping const & time', hi: 't समय पर आयाम, प्रारंभिक आयाम, अवमंदन गुणांक व समय' }, unit: 'm, m, s⁻¹, s' },
      { symbol: 's_{\\text{solid}}, m_s, T_s', meaning: { en: 'Solid specific heat, solid mass & hot solid temp', hi: 'ठोस की विशिष्ट ऊष्मा, द्रव्यमान व प्रारंभिक ताप' }, unit: 'J/(kg·K), kg, °C' },
      { symbol: 'm_l s_l, m_c s_c, T_i, T_f', meaning: { en: 'Liquid/calorimeter heat capacities, initial & final mix temps', hi: 'द्रव व कैलोरीमीटर ऊष्मा धारिता, प्रारंभिक व अंतिम ताप' }, unit: 'J/K, °C' },
    ],
    siUnit: 'm² (A²), J/(kg·K) (s)',
    dimensionalFormula: '[M^0 L^2 T^0] (A²), [M^0 L^2 T^-2 K^-1] (s)',
    conditionsOfApplicability: {
      en: 'Method of mixtures assumes negligible heat loss to surroundings and no phase change or chemical reaction during mixing.',
      hi: 'मिश्रण विधि में परिवेश को ऊष्मा हानि नगण्य तथा कोई अवस्था परिवर्तन न होना आवश्यक है।',
    },
    whenToUse: {
      en: 'Identifying the correct A² vs t dissipation graph and computing specific heat of solid/liquid in calorimetry practicals.',
      hi: 'लोलक ऊर्जा क्षय के A²–t ग्राफ पहचानने व मिश्रण विधि के विशिष्ट ऊष्मा प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'What is the shape of the graph plotted between square of amplitude ($A^2$) and time ($t$) for a simple pendulum swinging in air?',
        hi: 'वायु में दोलन करते सरल लोलक के लिए आयाम के वर्ग ($A^2$) और समय ($t$) के बीच ग्राफ की आकृति कैसी होती है?',
      },
      solution: {
        en: 'Energy $E \\propto A^2$ decreases exponentially due to viscous air drag, giving a **concave-upward exponentially decaying curve** approaching zero asymptotically.',
        hi: 'अवमंदन से ऊर्जा क्षय होने पर $A^2$ व $t$ का ग्राफ **चरघातांकी रूप से घटता वक्र** होता है।',
      },
    },
    shortcuts: {
      en: ['If amplitude drops from A_0 to A_0/n in time t_1, in another equal time t_1 it drops to A_0/n² (geometric progression!).'],
      hi: ['समान समय अंतरालों में आयाम गुणोत्तर श्रेणी (GP) में घटता है।'],
    },
    commonMistakes: {
      en: ['Plotting A² vs t as a straight line with negative slope instead of an exponential decay curve!'],
      hi: ['A² बनाम t ग्राफ को सीधी घटती रेखा मान लेना (यह चरघातांकी क्षय वक्र है)।'],
    },
    specialCases: {
      en: ['To find specific heat of an unknown liquid s_liq using a known solid s_s, equate heat lost by solid to heat gained by liquid + calorimeter.'],
      hi: ['ज्ञात ठोस से अज्ञात द्रव की विशिष्ट ऊष्मा भी इसी मिश्रण समीकरण से ज्ञात की जाती है।'],
    },
    relatedFormulaIds: ['f-10-02', 'f-07-05'],
  },
  {
    id: 'f-20-07',
    chapterId: 'unit-20',
    topic: { en: 'Exp 10 & 11: Metre Bridge Resistivity & Ohm’s Law', hi: 'प्रयोग 10 व 11: मीटर सेतु व ओम नियम प्रयोग' },
    name: { en: 'Metre Bridge Resistivity & Ohm’s Law Slope', hi: 'मीटर सेतु प्रतिरोधकता व ओम नियम V-I ढाल' },
    latex: 'X = R\\left(\\frac{100 - l}{l}\\right), \\qquad \\rho = \\frac{X \\pi D^2}{4 L}, \\qquad R = \\frac{\\Delta V}{\\Delta I} = \\text{slope of } V\\text{ vs }I',
    plainText: 'X = R(100 - l)/l; ρ = X π D² / (4L); R = slope of V vs I (1 / slope of I vs V)',
    explanation: {
      en: 'In Experiment 10, unknown wire resistance X found by metre bridge is combined with screw-gauge diameter D and length L to compute resistivity ρ. In Experiment 11, resistance equals slope of V-versus-I graph (or reciprocal slope of I-versus-V graph).',
      hi: 'प्रयोग 10 में मीटर सेतु से प्रतिरोध X और स्क्रूगेज से व्यास D मापकर प्रतिरोधकता ρ निकाली जाती है। प्रयोग 11 में V-I ग्राफ की ढाल प्रतिरोध R देती है (I-V ग्राफ की ढाल 1/R होती है)।',
    },
    variables: [
      { symbol: 'X, R, l', meaning: { en: 'Unknown wire resistance, known box R & balance length', hi: 'अज्ञात प्रतिरोध, ज्ञात प्रतिरोध व संतुलन लंबाई' }, unit: 'Ω, Ω, cm' },
      { symbol: '\\rho, D, L', meaning: { en: 'Wire resistivity, wire diameter (screw gauge) & length', hi: 'प्रतिरोधकता, तार का व्यास व लंबाई' }, unit: 'Ω·m, m, m' },
      { symbol: '\\Delta V, \\Delta I', meaning: { en: 'Voltage change & current change on Ohm’s law V-I graph', hi: 'ओम नियम ग्राफ पर विभव व धारा अंतर' }, unit: 'V, A' },
    ],
    siUnit: 'Ω·m (ρ), Ω (R)',
    dimensionalFormula: '[M^1 L^3 T^-3 A^-2] (ρ)',
    conditionsOfApplicability: {
      en: 'To minimize end-error and percentage error in metre bridge, adjust known R so balance point l lies near the middle (30 cm to 70 cm).',
      hi: 'मीटर सेतु में त्रुटि न्यूनतम रखने हेतु संतुलन बिंदु मध्य भाग (30–70 cm) के निकट रखा जाता है।',
    },
    whenToUse: {
      en: 'For metre bridge balancing shifts, V-I vs I-V resistance slope questions, and wire resistivity practicals.',
      hi: 'मीटर सेतु संतुलन विस्थापन व V-I या I-V ग्राफ से प्रतिरोध तुलना के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'On an $I$ (y-axis) vs $V$ (x-axis) graph for two conductors at the same temperature, wire A has a steeper slope than wire B. Which has higher resistance?',
        hi: 'I (y-अक्ष) बनाम V (x-अक्ष) ग्राफ में तार A की ढाल तार B से अधिक है। किसका प्रतिरोध अधिक है?',
      },
      solution: {
        en: 'Slope of $I$-$V$ graph $= \\frac{I}{V} = \\frac{1}{R}$. Higher slope means LOWER resistance, so **wire B** has higher resistance.',
        hi: 'I-V ग्राफ की ढाल $1/R$ होती है; कम ढाल वाले **तार B** का प्रतिरोध अधिक होगा।',
      },
    },
    shortcuts: {
      en: ['Check axes labels FIRST in Ohm’s law graphs: Slope(V vs I) = R; Slope(I vs V) = 1/R!'],
      hi: ['ओम नियम ग्राफ में पहले अक्ष देखें: V-I ढाल = R, परंतु I-V ढाल = 1/R!'],
    },
    commonMistakes: {
      en: ['Reading I-V graph slope directly as resistance R without inverting!'],
      hi: ['I-V ग्राफ में अधिक ढाल वाले तार का प्रतिरोध अधिक बता देना।'],
    },
    specialCases: {
      en: ['End correction in metre bridge can be minimized by interchanging R and X and taking the mean value.'],
      hi: ['सिरा त्रुटि हटाने हेतु R व X को परस्पर बदलकर दोनों पाठ्यांकों का माध्य लेते हैं।'],
    },
    relatedFormulaIds: ['f-12-04', 'f-12-02'],
  },
  {
    id: 'f-20-08',
    chapterId: 'unit-20',
    topic: { en: 'Exp 13 & 14: Mirrors/Lens Parallax & Prism Curve', hi: 'प्रयोग 13 व 14: दर्पण-लेंस लंबन व प्रिज्म विचलन वक्र' },
    name: { en: 'Parallax Focal Length (u-v / 1/u-1/v) & Prism δ–i Curve', hi: 'लंबन विधि फोकस दूरी एवं प्रिज्म δ-i वक्र' },
    latex: 'f = \\frac{u v}{u - v} \\; (\\text{lens, signed}), \\quad \\frac{1}{f} = \\text{intercept on } \\frac{1}{v}\\text{-axis}, \\quad \\delta_{\\min} = 2i - A \\; (i = e)',
    plainText: 'Lens: f = uv/(u-v); Prism δ vs i is U-shaped with unique minimum at i = e',
    explanation: {
      en: 'In Experiment 13, focal length of concave mirror and convex lens is found by no-parallax needle alignment (and convex mirror via an auxiliary convex lens, f = R/2). In Experiment 14, plotting deviation δ versus incidence angle i yields an asymmetric U-shaped curve where δ is minimum at unique symmetric angle i = e.',
      hi: 'प्रयोग 13 में लंबन-रहित पिन विधि से दर्पण व उत्तल लेंस की फोकस दूरी मापी जाती है (उत्तल दर्पण हेतु सहायक उत्तल लेंस लगाते हैं)। प्रयोग 14 में δ बनाम i वक्र U-आकार का होता है जिसके न्यूनतम बिंदु पर i = e होता है।',
    },
    variables: [
      { symbol: 'u, v, f', meaning: { en: 'Signed object/image pin distances & focal length', hi: 'बिंब/प्रतिबिंब पिन दूरियाँ व फोकस दूरी' }, unit: 'cm' },
      { symbol: '\\delta_{\\min}, i, e, A', meaning: { en: 'Min deviation, equal incidence/emergence angles & prism angle', hi: 'न्यूनतम विचलन, आपतन/निर्गत कोण व प्रिज्म कोण' }, unit: 'deg' },
    ],
    siUnit: 'cm or m (f), deg (δ)',
    dimensionalFormula: '[M^0 L^1 T^0] (f), [M^0 L^0 T^0] (δ)',
    conditionsOfApplicability: {
      en: 'Parallax method for convex lens requires u > f (so real inverted image forms on the opposite side); for any δ > δ_min there exist TWO incidence angles (i and e) giving the same δ.',
      hi: 'लंबन विधि हेतु वास्तविक प्रतिबिंब बनना आवश्यक है (u > f); δ > δ_min हेतु समान विचलन देने वाले दो आपतन कोण (i व e) होते हैं।',
    },
    whenToUse: {
      en: 'For 1/v vs 1/u graphs, convex mirror focal length using auxiliary convex lens (f_mirror = (v_lens - d_mirror)/2), and prism δ-i graph properties.',
      hi: '1/v बनाम 1/u ग्राफ, सहायक लेंस द्वारा उत्तल दर्पण की फोकस दूरी तथा प्रिज्म δ-i वक्र के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'For a prism with $A = 60^\\circ$, two incidence angles $40^\\circ$ and $55^\\circ$ produce the same deviation $\\delta$. Find $\\delta$.',
        hi: '$60^\\circ$ प्रिज्म के लिए $40^\\circ$ व $55^\\circ$ आपतन कोणों पर समान विचलन $\\delta$ मिलता है। $\\delta$ बताएं।',
      },
      solution: {
        en: 'By reversibility of light, the two angles producing the same $\\delta$ are $i$ and $e$: $\\delta = i + e - A = 40^\\circ + 55^\\circ - 60^\\circ = 35^\\circ$.',
        hi: 'प्रकाश उत्क्रमणीयता से $i = 40^\\circ$ व $e = 55^\\circ$, अतः $\\delta = 40 + 55 - 60 = 35^\\circ$।',
      },
    },
    shortcuts: {
      en: ['On a 1/v vs 1/u plot (with unsigned magnitudes for convex lens): graph is a straight line of slope -1 with both x and y intercepts equal to 1/f!'],
      hi: ['उत्तल लेंस के 1/v बनाम |1/u| ग्राफ की ढाल -1 तथा दोनों अक्षों पर अंतःखंड 1/f होते हैं।'],
    },
    commonMistakes: {
      en: ['Thinking prism δ vs i curve is a symmetric parabola — it is asymmetric (steeper on the small-i side toward grazing incidence)!'],
      hi: ['प्रिज्म का δ-i वक्र सममित परवलय मान लेना (यह असममित होता है)।'],
    },
    specialCases: {
      en: ['Parallax always shifts the farther object in the SAME direction as eye movement, and the closer object in the OPPOSITE direction!'],
      hi: ['आँख घुमाने पर दूर वाली पिन आँख की दिशा में और पास वाली पिन विपरीत दिशा में हिलती है।'],
    },
    relatedFormulaIds: ['f-16-01', 'f-16-02', 'f-16-03'],
  },
  {
    id: 'f-20-09',
    chapterId: 'unit-20',
    topic: { en: 'Exp 16, 17 & 18: Diode Curves & Component ID', hi: 'प्रयोग 16, 17 व 18: डायोड वक्र व अवयव पहचान' },
    name: { en: 'p-n & Zener I-V Characteristics + Component Identification', hi: 'p-n व जेनर I-V अभिलक्षण एवं अवयव पहचान' },
    latex: 'R_{\\text{dc}} = \\frac{V}{I}, \\quad r_{\\text{ac}} = \\frac{\\Delta V}{\\Delta I}, \\quad V_Z \\; (\\text{sharp reverse knee breakdown})',
    plainText: 'Forward current: mA; Reverse current: μA; Component ID via Multimeter continuity/polarity',
    explanation: {
      en: 'Experiments 16 & 17 plot I-V curves: p-n diode conducts steeply past knee voltage (~0.7 V Si, ~0.3 V Ge) in forward bias (mA) and negligible μA in reverse bias; Zener diode exhibits a sharp constant-voltage breakdown at V_Z in reverse bias. Experiment 18 uses a multimeter to identify Diode (one-way continuity, no glow), LED (one-way continuity + emits light), Resistor (equal continuity both ways), and Capacitor (initial kick then steady open-circuit ∞ resistance).',
      hi: 'प्रयोग 16-17 में p-n डायोड अग्र अभिनति (mA) व जेनर डायोड पश्च भंजन वोल्टता V_Z पर नियत विभव दर्शाता है। प्रयोग 18 में मल्टीमीटर द्वारा: डायोड (एकदिशिक चालन), LED (एकदिशिक चालन + प्रकाश), प्रतिरोधक (दोनों ओर समान चालन), संधारित्र (प्रारंभिक विक्षेप फिर शून्य)।',
    },
    variables: [
      { symbol: 'R_{\\text{dc}}, V, I', meaning: { en: 'Static DC resistance, diode voltage & forward current', hi: 'स्थैतिक DC प्रतिरोध, वोल्टता व धारा' }, unit: 'Ω, V, A' },
      { symbol: 'r_{\\text{ac}}, \\Delta V, \\Delta I', meaning: { en: 'Dynamic AC resistance from ΔV/ΔI slope of I-V curve', hi: 'I-V वक्र की ढाल से गतिक प्रतिरोध' }, unit: 'Ω, V, A' },
      { symbol: 'V_Z', meaning: { en: 'Zener sharp reverse breakdown voltage', hi: 'जेनर भंजन वोल्टता' }, unit: 'V' },
    ],
    siUnit: 'Ω (r_ac), V (V_Z)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-2] (r_ac)',
    conditionsOfApplicability: {
      en: 'Zener breakdown test uses a protective series current-limiting resistor to prevent thermal burnout; multimeter identification checks DC resistance mode.',
      hi: 'जेनर डायोड परीक्षण में श्रेणी सुरक्षा प्रतिरोध आवश्यक है; अवयव पहचान मल्टीमीटर के प्रतिरोध मोड से की जाती है।',
    },
    whenToUse: {
      en: 'Identifying components from multimeter deflection descriptions or extracting knee/Zener voltage and dynamic resistance from I-V plots.',
      hi: 'मल्टीमीटर से डायोड/LED/प्रतिरोधक/संधारित्र पहचानने तथा डायोड I-V वक्र प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A two-terminal component connected to a multimeter in resistance mode shows full-scale deflection initially that gradually drops to zero (infinite resistance) in both polarities. Identify the component.',
        hi: 'मल्टीमीटर से जोड़ने पर एक दो-टर्मिनल अवयव दोनों ध्रुवताओं में पहले विक्षेप देता है जो धीरे-धीरे शून्य (अनंत प्रतिरोध) हो जाता है। अवयव पहचानें।',
      },
      solution: {
        en: 'A **capacitor** draws charging current initially and blocks steady DC once charged, so resistance reading rises to infinity.',
        hi: 'यह **संधारित्र (Capacitor)** है जो प्रारंभ में आवेशित होते समय धारा लेता है और पूर्ण आवेशित होने पर DC रोक देता है।',
      },
    },
    shortcuts: {
      en: ['Two-terminal quick key: Unidirectional + dark = Diode; Unidirectional + glow = LED; Bidirectional steady = Resistor; Momentary kick → ∞ = Capacitor!'],
      hi: ['दो-पिन पहचान ट्रिक: एक तरफ = डायोड; एक तरफ + चमक = LED; दोनों तरफ = प्रतिरोधक; क्षणिक विक्षेप = संधारित्र!'],
    },
    commonMistakes: {
      en: ['Confusing Capacitor behavior (momentary deflection decaying to zero) with Resistor (steady constant deflection both ways)!'],
      hi: ['संधारित्र (क्षणिक विक्षेप) और प्रतिरोधक (स्थायी विक्षेप) के मल्टीमीटर प्रेक्षण में भ्रमित होना।'],
    },
    specialCases: {
      en: ['Note: Three-terminal transistor identification is excluded in the current rationalized NMC Unit 20 list (retained items: Diode, LED, Resistor, Capacitor).'],
      hi: ['नोट: वर्तमान NMC प्रयोग 18 में केवल डायोड, LED, प्रतिरोधक और संधारित्र की पहचान निर्धारित है।'],
    },
    relatedFormulaIds: ['f-19-02', 'f-19-04'],
  },
];
