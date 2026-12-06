import { Formula } from '@/types/physics';

export const FORMULAS_06_TO_10: Formula[] = [
  // ================= UNIT 6: GRAVITATION =================
  {
    id: 'f-06-01',
    chapterId: 'unit-06',
    topic: { en: 'Universal Law & Acceleration Due to Gravity', hi: 'सार्वत्रिक गुरुत्वाकर्षण नियम व g' },
    name: { en: 'Newton’s Gravitation Law & Surface Gravity', hi: 'गुरुत्वाकर्षण बल एवं गुरुत्वीय त्वरण' },
    latex: 'F = \\frac{G m_1 m_2}{r^2}, \\qquad g = \\frac{GM}{R^2} = \\frac{4}{3}\\pi G \\rho R',
    plainText: 'F = Gm₁m₂/r²; g = GM/R² = (4/3)πGρR',
    explanation: {
      en: 'Every two point masses attract each other along the line joining them with force proportional to product of masses and inversely proportional to square of distance. On a spherical planet of mass M, radius R, and density ρ, surface gravity g = GM/R².',
      hi: 'दो बिंदु द्रव्यमानों के बीच आकर्षण बल उनके द्रव्यमानों के गुणनफल के अनुक्रमानुपाती तथा दूरी के वर्ग के व्युत्क्रमानुपाती होता है। ग्रह की सतह पर g = GM/R² होता है।',
    },
    variables: [
      { symbol: 'F', meaning: { en: 'Gravitational attractive force', hi: 'गुरुत्वाकर्षण बल' }, unit: 'N' },
      { symbol: 'G', meaning: { en: 'Universal gravitational constant (6.67×10⁻¹¹ N·m²/kg²)', hi: 'सार्वत्रिक गुरुत्वीय नियतांक (6.67×10⁻¹¹ N·m²/kg²)' }, unit: 'N·m²/kg²' },
      { symbol: 'm_1, m_2, r', meaning: { en: 'Two point masses & distance between centres', hi: 'दो द्रव्यमान व केंद्रों के बीच की दूरी' }, unit: 'kg, m' },
      { symbol: 'g, M, R, \\rho', meaning: { en: 'Surface gravity (9.8 m/s²), planet mass (M_E=5.97×10²⁴ kg), radius & density', hi: 'गुरुत्वीय त्वरण (9.8 m/s²), ग्रह द्रव्यमान, त्रिज्या व घनत्व' }, unit: 'm/s², kg, m, kg/m³' },
    ],
    siUnit: 'N (F), m/s² (g)',
    dimensionalFormula: '[M^-1 L^3 T^-2] (G), [M^0 L^1 T^-2] (g)',
    conditionsOfApplicability: {
      en: 'Valid for point masses or spherically symmetric mass distributions outside their surfaces; central force independent of intervening medium.',
      hi: 'बिंदु द्रव्यमानों या गोलीय सममित पिंडों के बाहर लागू; यह माध्यम से स्वतंत्र एक केंद्रीय बल है।',
    },
    whenToUse: {
      en: 'Comparing g on different planets when mass/radius or density/radius ratios are given.',
      hi: 'विभिन्न ग्रहों पर गुरुत्वीय त्वरण g की तुलना करने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If a planet has twice the mass and twice the radius of Earth, find its surface gravity in terms of $g$.',
        hi: 'यदि किसी ग्रह का द्रव्यमान व त्रिज्या पृथ्वी से दोगुने हों, तो उसकी सतह पर गुरुत्वीय त्वरण बताएं।',
      },
      solution: {
        en: '$g\' = \\frac{G(2M)}{(2R)^2} = \\frac{2}{4} \\frac{GM}{R^2} = \\frac{g}{2}$.',
        hi: '$g\' = \\frac{2}{4} g = \\frac{g}{2}$।',
      },
    },
    shortcuts: {
      en: ['If density ρ is constant, g ∝ R. If mass M is constant, g ∝ 1/R².'],
      hi: ['समान घनत्व पर g ∝ R, तथा समान द्रव्यमान पर g ∝ 1/R² होता है।'],
    },
    commonMistakes: {
      en: ['Using g ∝ 1/R² when a problem keeps density constant and scales radius.'],
      hi: ['समान घनत्व वाले प्रश्न में g ∝ 1/R² लगा देना (वहाँ g ∝ R लगता है)।'],
    },
    specialCases: {
      en: ['Inside a uniform hollow spherical shell, gravitational field intensity is ZERO everywhere.'],
      hi: ['एकसमान खोखले गोलीय कोश के अंदर हर बिंदु पर गुरुत्वीय क्षेत्र शून्य होता है।'],
    },
    relatedFormulaIds: ['f-06-02', 'f-06-06'],
  },
  {
    id: 'f-06-02',
    chapterId: 'unit-06',
    topic: { en: 'Variation of g', hi: 'g के मान में परिवर्तन' },
    name: { en: 'Variation of g with Altitude and Depth', hi: 'ऊँचाई व गहराई के साथ g में परिवर्तन' },
    latex: 'g_h = \\frac{g}{\\left(1 + \\frac{h}{R}\\right)^2} \\approx g\\left(1 - \\frac{2h}{R}\\right) \\; (h \\ll R), \\qquad g_d = g\\left(1 - \\frac{d}{R}\\right)',
    plainText: 'g_h = g / (1 + h/R)² ≈ g(1 - 2h/R); g_d = g(1 - d/R)',
    explanation: {
      en: 'Acceleration due to gravity decreases both when going above the Earth’s surface (altitude h) and when going below the Earth’s surface (depth d), reaching zero at the centre of the Earth (d = R).',
      hi: 'पृथ्वी की सतह से ऊपर (ऊँचाई h) या नीचे (गहराई d) जाने दोनों ही स्थितियों में g का मान घटता है, तथा पृथ्वी के केंद्र (d = R) पर शून्य हो जाता है।',
    },
    variables: [
      { symbol: 'g, g_h, g_d', meaning: { en: 'Gravity at surface (9.8 m/s²), height h & depth d', hi: 'सतह पर g (9.8 m/s²), ऊँचाई h व गहराई d पर g' }, unit: 'm/s²' },
      { symbol: 'h, d', meaning: { en: 'Altitude above & depth below surface', hi: 'सतह से ऊँचाई व गहराई' }, unit: 'm' },
      { symbol: 'R', meaning: { en: 'Radius of Earth (≈ 6400 km = 6.4×10⁶ m)', hi: 'पृथ्वी की त्रिज्या (≈ 6400 km = 6.4×10⁶ m)' }, unit: 'm' },
    ],
    siUnit: 'm/s²',
    dimensionalFormula: '[M^0 L^1 T^-2]',
    conditionsOfApplicability: {
      en: 'Linear approximation g(1 - 2h/R) requires h ≪ R; depth formula g(1 - d/R) assumes uniform spherical Earth density.',
      hi: 'सन्निकट सूत्र h ≪ R हेतु मान्य है; गहराई सूत्र एकसमान घनत्व की पृथ्वी मानता है।',
    },
    whenToUse: {
      en: 'Use exact formula g/(1+h/R)² whenever h is comparable to R (like h = R or R/2); use binomial approximation ONLY if h ≪ R.',
      hi: 'यदि h का मान R की तुलना में बड़ा हो तो सटीक सूत्र g/(1+h/R)² लगाएं; h ≪ R पर ही सन्निकट सूत्र उपयोग करें।',
    },
    example: {
      problem: {
        en: 'At what height above Earth’s surface is $g$ reduced to $1/9$ of its surface value?',
        hi: 'पृथ्वी की सतह से किस ऊँचाई पर $g$ का मान सतह के मान का $1/9$ रह जाता है?',
      },
      solution: {
        en: '$\\frac{g}{9} = \\frac{g}{(1 + h/R)^2} \\implies 1 + \\frac{h}{R} = 3 \\implies h = 2R$.',
        hi: '$1 + h/R = 3 \\implies h = 2R$।',
      },
    },
    shortcuts: {
      en: ['For small heights & depths, same decrease in g occurs when d = 2h!'],
      hi: ['कम ऊँचाई व गहराई के लिए g में समान कमी तब होती है जब d = 2h हो।'],
    },
    commonMistakes: {
      en: ['Applying g(1 - 2h/R) when h = R/2 or h = R — it gives completely wrong negative/zero values!'],
      hi: ['h = R या R/2 जैसे बड़े मानों पर भी g(1 - 2h/R) लगा देना।'],
    },
    specialCases: {
      en: ['Weight at centre of Earth is zero (g = 0), though mass remains unchanged.'],
      hi: ['पृथ्वी के केंद्र पर भार शून्य होता है परंतु द्रव्यमान अपरिवर्तित रहता है।'],
    },
    relatedFormulaIds: ['f-06-01'],
  },
  {
    id: 'f-06-03',
    chapterId: 'unit-06',
    topic: { en: 'Kepler’s Laws', hi: 'केप्लर के नियम' },
    name: { en: 'Kepler’s Second & Third Laws', hi: 'केप्लर का द्वितीय व तृतीय नियम' },
    latex: '\\frac{dA}{dt} = \\frac{L}{2m} = \\text{constant}, \\qquad T^2 = \\frac{4\\pi^2}{GM} r^3 \\implies T^2 \\propto r^3',
    plainText: 'dA/dt = L/(2m) = const; T² ∝ r³',
    explanation: {
      en: 'Kepler’s 2nd law (law of equal areas) follows directly from conservation of angular momentum (L = mvr_perp = const). Kepler’s 3rd law states that the square of orbital time period is proportional to the cube of semi-major axis.',
      hi: 'केप्लर का द्वितीय नियम कोणीय संवेग संरक्षण पर आधारित है। तृतीय नियम के अनुसार परिक्रमण काल का वर्ग अर्ध-दीर्घ अक्ष के घन के अनुक्रमानुपाती होता है।',
    },
    variables: [
      { symbol: 'dA/dt, L, m', meaning: { en: 'Areal velocity, angular momentum & planet mass', hi: 'क्षेत्रीय चाल, कोणीय संवेग व ग्रह का द्रव्यमान' }, unit: 'm²/s, kg·m²/s, kg' },
      { symbol: 'T, r', meaning: { en: 'Orbital time period & semi-major axis/radius', hi: 'परिक्रमण काल व कक्षीय त्रिज्या' }, unit: 's, m' },
      { symbol: 'G, M', meaning: { en: 'Gravitational constant (6.67×10⁻¹¹) & Sun/central mass', hi: 'गुरुत्वीय नियतांक (6.67×10⁻¹¹) व सूर्य/केंद्र द्रव्यमान' }, unit: 'N·m²/kg², kg' },
    ],
    siUnit: 'm²/s (dA/dt), s (T)',
    dimensionalFormula: '[M^0 L^2 T^-1], [M^0 L^0 T^1]',
    conditionsOfApplicability: {
      en: 'Valid for two-body central inverse-square gravitational orbits around the same central body M (with m ≪ M).',
      hi: 'समान केंद्रीय पिंड M के परितः घूमते ग्रहों/उपग्रहों (m ≪ M) हेतु लागू।',
    },
    whenToUse: {
      en: 'For comparing time periods of two satellites/planets at different radii, and speeds at aphelion vs perihelion.',
      hi: 'उपग्रहों/ग्रहों के आवर्तकालों की तुलना एवं उपसौर-अपसौर पर चाल के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Distance of a planet from Sun is 4 times Earth’s distance. Find its time period in years.',
        hi: 'एक ग्रह की सूर्य से दूरी पृथ्वी की दूरी की 4 गुनी है। इसका आवर्तकाल वर्षों में ज्ञात करें।',
      },
      solution: {
        en: '$(T_p / 1)^2 = (4)^3 = 64 \\implies T_p = 8\\text{ years}$.',
        hi: '$T_p = 4^{3/2} = 8\\text{ वर्ष}$।',
      },
    },
    shortcuts: {
      en: ['In elliptical orbit: v_max r_min = v_min r_max (angular momentum conservation at perihelion & aphelion).'],
      hi: ['दीर्घवृत्ताकार कक्षा में v_max r_min = v_min r_max होता है।'],
    },
    commonMistakes: {
      en: ['Measuring r from Earth’s surface (h) instead of Earth’s centre (R + h) in T² ∝ r³!'],
      hi: ['सतह से ऊँचाई h को ही r मान लेना (सही कक्षीय त्रिज्या R + h होती है)।'],
    },
    specialCases: {
      en: ['Time period of a near-Earth surface satellite is ~84.6 minutes (T = 2π√(R/g)).'],
      hi: ['पृथ्वी सतह के निकटतम उपग्रह का आवर्तकाल ~84.6 मिनट होता है।'],
    },
    relatedFormulaIds: ['f-06-05', 'f-06-06'],
  },
  {
    id: 'f-06-04',
    chapterId: 'unit-06',
    topic: { en: 'Gravitational Potential & Energy', hi: 'गुरुत्वीय विभव एवं स्थितिज ऊर्जा' },
    name: { en: 'Gravitational Potential & Potential Energy', hi: 'गुरुत्वीय विभव एवं स्थितिज ऊर्जा' },
    latex: 'V = -\\frac{GM}{r}, \\qquad U = -\\frac{GMm}{r}, \\qquad \\Delta U = \\frac{mgh}{1 + h/R}',
    plainText: 'V = -GM/r; U = -GMm/r; ΔU = mgh / (1 + h/R)',
    explanation: {
      en: 'Gravitational potential energy is always negative for bound systems (taking zero at infinity). To lift mass m from Earth’s surface to height h, exact change in potential energy is mgh / (1 + h/R).',
      hi: 'अनंत पर शून्य मानने पर बद्ध निकायों की गुरुत्वीय स्थितिज ऊर्जा सदैव ऋणात्मक होती है। सतह से h ऊँचाई तक उठाने में ऊर्जा परिवर्तन mgh/(1 + h/R) होता है।',
    },
    variables: [
      { symbol: 'V, U, \\Delta U', meaning: { en: 'Gravitational potential, PE & gain in PE at height h', hi: 'गुरुत्वीय विभव, स्थितिज ऊर्जा व h ऊँचाई पर ऊर्जा वृद्धि' }, unit: 'J/kg, J' },
      { symbol: 'G, M, m', meaning: { en: 'Gravitational constant (6.67×10⁻¹¹), source mass & test mass', hi: 'गुरुत्वीय नियतांक (6.67×10⁻¹¹), स्रोत व परीक्षण द्रव्यमान' }, unit: 'N·m²/kg², kg' },
      { symbol: 'r, R, h, g', meaning: { en: 'Radial dist, planet radius (6400 km Earth), height & g (9.8 m/s²)', hi: 'दूरी r, त्रिज्या R (6400 km), ऊँचाई h व g (9.8 m/s²)' }, unit: 'm, m/s²' },
    ],
    siUnit: 'J/kg (V), J (U)',
    dimensionalFormula: '[M^0 L^2 T^-2] (V), [M^1 L^2 T^-2] (U)',
    conditionsOfApplicability: {
      en: 'Zero reference taken at infinity (r → ∞); applies outside spherical mass M (r ≥ R).',
      hi: 'शून्य संदर्भ अनंत पर मानने पर गोले के बाहर (r ≥ R) लागू।',
    },
    whenToUse: {
      en: 'For work done raising a body to heights comparable to R, and escape speed via energy conservation.',
      hi: 'किसी पिंड को बड़ी ऊँचाई तक ले जाने में किए गए कार्य के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Find work done in lifting a body of mass $m$ from Earth’s surface to a height $h = 2R$.',
        hi: '$m$ द्रव्यमान के पिंड को पृथ्वी सतह से $h = 2R$ ऊँचाई तक ले जाने में किया गया कार्य बताएं।',
      },
      solution: {
        en: '$W = \\Delta U = \\frac{mg(2R)}{1 + 2R/R} = \\frac{2}{3}mgR$.',
        hi: '$W = \\frac{mg(2R)}{1 + 2} = \\frac{2}{3}mgR$।',
      },
    },
    shortcuts: {
      en: ['For height h = nR: ΔU = (n / (n + 1)) mgR. For h = R, ΔU = ½mgR!'],
      hi: ['h = nR ऊँचाई के लिए किया गया कार्य = [n/(n+1)] mgR होता है।'],
    },
    commonMistakes: {
      en: ['Using ΔU = mgh when h is comparable to Earth’s radius R.'],
      hi: ['बड़ी ऊँचाई h के लिए भी सीधे mgh सूत्र लगा देना।'],
    },
    specialCases: {
      en: ['At the centre of a uniform solid sphere, potential V_center = -(3/2) GM/R = 1.5 V_surface.'],
      hi: ['ठोस गोले के केंद्र पर गुरुत्वीय विभव सतह के विभव का 1.5 गुना (-3GM/2R) होता है।'],
    },
    relatedFormulaIds: ['f-06-05', 'f-06-06'],
  },
  {
    id: 'f-06-05',
    chapterId: 'unit-06',
    topic: { en: 'Escape & Orbital Velocity', hi: 'पलायन एवं कक्षीय वेग' },
    name: { en: 'Escape Velocity, Orbital Speed & Satellite Energy', hi: 'पलायन वेग, कक्षीय वेग एवं उपग्रह ऊर्जा' },
    latex: 'v_e = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2gR}, \\quad v_o = \\sqrt{\\frac{GM}{r}}, \\quad E_{\\text{total}} = -K = \\frac{U}{2} = -\\frac{GMm}{2r}',
    plainText: 'v_e = √(2GM/R) = √(2gR); v_o = √(GM/r); E = -K = U/2 = -GMm/(2r)',
    explanation: {
      en: 'Escape velocity is the minimum speed from surface to reach infinity with zero speed (~11.2 km/s for Earth), independent of mass or launch angle. Close to surface, v_e = √2 v_o. Total mechanical energy of a circular satellite is negative of its kinetic energy.',
      hi: 'पलायन वेग वह न्यूनतम वेग है जिससे फेंकने पर वस्तु अनंत पर पहुँच जाए (~11.2 km/s)। सतह के निकट v_e = √2 v_o तथा उपग्रह की कुल ऊर्जा E = -K = U/2 होती है।',
    },
    variables: [
      { symbol: 'v_e, v_o', meaning: { en: 'Escape velocity (11.2 km/s Earth) & orbital speed (7.9 km/s LEO)', hi: 'पलायन वेग (पृथ्वी: 11.2 km/s) व कक्षीय वेग' }, unit: 'm/s' },
      { symbol: 'G, M, m', meaning: { en: 'Gravitational constant (6.67×10⁻¹¹), planet & satellite masses', hi: 'गुरुत्वीय नियतांक (6.67×10⁻¹¹), ग्रह व उपग्रह द्रव्यमान' }, unit: 'N·m²/kg², kg' },
      { symbol: 'R, r, g', meaning: { en: 'Planet radius (6.4×10⁶ m Earth), orbital radius & surface g (9.8 m/s²)', hi: 'ग्रह त्रिज्या (6.4×10⁶ m), कक्षीय त्रिज्या व सतह g (9.8 m/s²)' }, unit: 'm, m/s²' },
      { symbol: 'E_{\\text{total}}, K, U', meaning: { en: 'Total, kinetic & potential energy of orbit', hi: 'कक्षा में कुल, गतिज व स्थितिज ऊर्जा' }, unit: 'J' },
    ],
    siUnit: 'm/s (v), J (E)',
    dimensionalFormula: '[M^0 L^1 T^-1], [M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'v_o and E_total apply specifically to circular orbits of radius r = R + h around planet M (with m ≪ M) ignoring atmospheric drag.',
      hi: 'v_o तथा E_total वायु प्रतिरोध रहित वृत्तीय कक्षा (r = R + h, m ≪ M) हेतु मान्य हैं।',
    },
    whenToUse: {
      en: 'Whenever a body is launched faster than v_e (find v_∞) or for satellite kinetic/potential/binding energy.',
      hi: 'पलायन वेग से अधिक वेग से फेंकने पर अनंत पर वेग, या उपग्रह की ऊर्जा वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If a body is projected vertically from Earth with $2v_e$ ($22.4\\text{ km/s}$), find its speed far away at infinity.',
        hi: 'यदि किसी पिंड को $2v_e$ ($22.4\\text{ km/s}$) वेग से फेंका जाए, तो अनंत पर इसका वेग क्या होगा?',
      },
      solution: {
        en: '$v_\\infty = \\sqrt{v^2 - v_e^2} = \\sqrt{(2v_e)^2 - v_e^2} = \\sqrt{3}\\,v_e = 11.2\\sqrt{3}\\text{ km/s}$.',
        hi: '$v_\\infty = \\sqrt{(2v_e)^2 - v_e^2} = \\sqrt{3}\\,v_e = 11.2\\sqrt{3}\\text{ km/s}$।',
      },
    },
    shortcuts: {
      en: ['If launched with speed v > v_e, speed at infinity is simply v_∞ = √(v² - v_e²)! Binding energy of satellite = +GMm/(2r) = K.'],
      hi: ['अनंत पर शेष वेग का सीधा सूत्र: v_∞ = √(v² - v_e²)।'],
    },
    commonMistakes: {
      en: ['Assuming v_e depends on mass of projectile or direction of projection.'],
      hi: ['पलायन वेग को वस्तु के द्रव्यमान या प्रक्षेपण कोण पर निर्भर मान लेना।'],
    },
    specialCases: {
      en: ['Increasing orbital speed of a near-Earth satellite by 41.4% (×√2) causes it to escape!'],
      hi: ['निकट-पृथ्वी उपग्रह की चाल 41.4% (√2 गुना) बढ़ाने पर वह पलायन कर जाता है।'],
    },
    relatedFormulaIds: ['f-06-03', 'f-06-04'],
  },
  {
    id: 'f-06-06',
    chapterId: 'unit-06',
    topic: { en: 'Gravitational Field & Geostationary Satellites', hi: 'गुरुत्वीय क्षेत्र व भू-स्थिर उपग्रह' },
    name: { en: 'Field of Shell/Sphere & Geostationary Orbit', hi: 'कोश/ठोस गोले का गुरुत्वीय क्षेत्र व भू-स्थिर उपग्रह' },
    latex: 'E_{\\text{shell, in}} = 0, \\quad E_{\\text{solid, in}} = \\frac{GMr}{R^3}, \\quad T_{\\text{geo}} = 24\\text{ h}, \\quad r_{\\text{geo}} \\approx 42,200\\text{ km}',
    plainText: 'E_shell,in = 0; E_solid,in = GMr/R³; T_geo = 24 h; h_geo ≈ 35,800 km',
    explanation: {
      en: 'Inside a uniform spherical shell, gravitational field is zero everywhere; inside a uniform solid sphere it grows linearly with r from 0 at centre to GM/R² at surface. A geostationary satellite orbits in the equatorial plane from West to East with a 24-hour period.',
      hi: 'एकसमान गोलीय कोश के अंदर गुरुत्वीय क्षेत्र शून्य होता है, जबकि ठोस गोले के भीतर यह r के समानुपाती होता है। भू-स्थिर उपग्रह विषुवत तल में पश्चिम से पूर्व 24 घंटे के आवर्तकाल से घूमता है।',
    },
    variables: [
      { symbol: 'E_{\\text{shell}}, E_{\\text{solid}}', meaning: { en: 'Gravitational field inside hollow shell & solid sphere', hi: 'खोखले कोश व ठोस गोले के भीतर गुरुत्वीय क्षेत्र' }, unit: 'N/kg (m/s²)' },
      { symbol: 'G, M, R, r', meaning: { en: 'Gravitational const (6.67×10⁻¹¹), sphere mass, outer radius & dist r', hi: 'गुरुत्वीय नियतांक (6.67×10⁻¹¹), द्रव्यमान, त्रिज्या व दूरी r' }, unit: 'N·m²/kg², kg, m' },
      { symbol: 'T_{\\text{geo}}, r_{\\text{geo}}', meaning: { en: 'Geostationary satellite period (24 h = 86400 s) & radius (≈ 42,200 km)', hi: 'भू-स्थिर उपग्रह का आवर्तकाल (24 h) व कक्षीय त्रिज्या (≈ 42,200 km)' }, unit: 'h, km' },
    ],
    siUnit: 'N/kg (E), s or h (T)',
    dimensionalFormula: '[M^0 L^1 T^-2] (E)',
    conditionsOfApplicability: {
      en: 'Geostationary orbit requires circular equatorial orbit (inclination 0°), West-to-East sense, and T = 24 h exactly.',
      hi: 'भू-स्थिर उपग्रह विषुवतीय तल में पश्चिम से पूर्व दिशा में 24 घंटे आवर्तकाल वाली वृत्तीय कक्षा में होना चाहिए।',
    },
    whenToUse: {
      en: 'For graphs of gravitational field/potential vs r and properties of geostationary vs polar satellites.',
      hi: 'गोले के अंदर-बाहर क्षेत्र-विभव ग्राफ एवं भू-स्थिर उपग्रह के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'At what distance from the centre of a uniform solid sphere of radius $R$ is gravitational field half its surface value?',
        hi: '$R$ त्रिज्या के ठोस गोले के केंद्र से किस दूरी पर गुरुत्वीय क्षेत्र सतह के मान का आधा होगा?',
      },
      solution: {
        en: 'Inside ($r < R$): $E = \\frac{r}{R}E_s \\implies r = \\frac{R}{2}$. Outside ($r > R$): $E = \\frac{R^2}{r^2}E_s = \\frac{E_s}{2} \\implies r = \\sqrt{2}R$.',
        hi: 'गोले के अंदर $r = R/2$ पर तथा बाहर $r = \\sqrt{2}R$ पर क्षेत्र आधा होगा।',
      },
    },
    shortcuts: {
      en: ['Both inside AND outside give E = E_surface / n: at r = R/n (inside) and r = √n R (outside)!'],
      hi: ['सतह से 1/n गुना क्षेत्र के दो बिंदु: भीतर r = R/n तथा बाहर r = √n R।'],
    },
    commonMistakes: {
      en: ['Giving only the outer point r = √2 R and forgetting the inner point r = R/2 inside a solid sphere!'],
      hi: ['ठोस गोले के भीतर स्थित बिंदु r = R/2 को भूल जाना।'],
    },
    specialCases: {
      en: ['Inside a hollow shell, potential V = -GM/R is CONSTANT and non-zero even though field E = 0!'],
      hi: ['खोखले कोश के भीतर क्षेत्र शून्य होते हुए भी विभव -GM/R (नियत व अशून्य) होता है।'],
    },
    relatedFormulaIds: ['f-06-01', 'f-06-03'],
  },

  // ================= UNIT 7: PROPERTIES OF SOLIDS AND LIQUIDS =================
  {
    id: 'f-07-01',
    chapterId: 'unit-07',
    topic: { en: 'Elasticity & Elastic Energy', hi: 'प्रत्यास्थता एवं प्रत्यास्थ ऊर्जा' },
    name: { en: 'Young’s Modulus, Bulk Modulus & Elastic Energy Density', hi: 'यंग गुणांक, आयतन गुणांक व ऊर्जा घनत्व' },
    latex: 'Y = \\frac{FL}{A\\Delta L}, \\quad B = -\\frac{\\Delta P}{\\Delta V / V}, \\quad u = \\frac{1}{2}\\times\\text{Stress}\\times\\text{Strain} = \\frac{1}{2}Y\\epsilon^2',
    plainText: 'Y = FL/(AΔL); B = -ΔP/(ΔV/V); u = ½ × Stress × Strain',
    explanation: {
      en: 'Within the elastic limit, stress is proportional to strain (Hooke’s law). Elastic potential energy stored in a stretched wire is U = ½ F ΔL, and energy per unit volume is ½ × stress × strain.',
      hi: 'प्रत्यास्थ सीमा के भीतर प्रतिबल, विकृति के अनुक्रमानुपाती होता है (हुक का नियम)। खींचे गए तार में संचित ऊर्जा U = ½ F ΔL तथा ऊर्जा घनत्व = ½ × प्रतिबल × विकृति होता है।',
    },
    variables: [
      { symbol: 'Y, B', meaning: { en: 'Young’s modulus & Bulk modulus', hi: 'यंग गुणांक व आयतन प्रत्यास्थता गुणांक' }, unit: 'N/m² (Pa)' },
      { symbol: 'F, A, L, \\Delta L', meaning: { en: 'Tensile force, cross-sectional area, length & extension', hi: 'बल, अनुप्रस्थ क्षेत्रफल, लंबाई व विस्तार' }, unit: 'N, m², m' },
      { symbol: '\\Delta P, \\Delta V/V', meaning: { en: 'Excess pressure & volumetric strain', hi: 'दाब परिवर्तन व आयतन विकृति' }, unit: 'Pa, Dimensionless' },
      { symbol: 'u, \\epsilon', meaning: { en: 'Elastic energy density & tensile strain (ΔL/L)', hi: 'ऊर्जा घनत्व व अनुदैर्ध्य विकृति' }, unit: 'J/m³, Dimensionless' },
    ],
    siUnit: 'N/m² or Pa',
    dimensionalFormula: '[M^1 L^-1 T^-2]',
    conditionsOfApplicability: {
      en: 'Valid strictly within the proportional/elastic limit where Hooke’s law holds linearly and material is isotropic.',
      hi: 'केवल प्रत्यास्थ सीमा (हुक नियम की रैखिक सीमा) के भीतर मान्य।',
    },
    whenToUse: {
      en: 'For wire stretching under load, thermal compressive force F = YAαΔT, and compressibility = 1/B.',
      hi: 'तार के खिंचाव, तापीय प्रतिबल बल F = YAαΔT एवं आयतन प्रत्यास्थता के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A metallic bar ($Y = 0.5\\times 10^{11}\\text{ Pa}$, $\\alpha = 10^{-5}\\text{ }^\\circ\\text{C}^{-1}$, $A = 10^{-3}\\text{ m}^2$) is rigidly clamped and heated by $100^\\circ\\text{C}$. Find compressive force.',
        hi: 'एक धातु की छड़ ($Y = 0.5\\times 10^{11}\\text{ Pa}$, $\\alpha = 10^{-5}/^\\circ\\text{C}$, $A = 10^{-3}\\text{ m}^2$) को जकड़कर $100^\\circ\\text{C}$ गर्म किया जाता है। संपीडन बल ज्ञात करें।',
      },
      solution: {
        en: '$F = Y A \\alpha \\Delta T = (0.5\\times 10^{11})(10^{-3})(10^{-5})(100) = 5 \\times 10^3\\text{ N}$.',
        hi: '$F = Y A \\alpha \\Delta T = 5 \\times 10^3\\text{ N}$।',
      },
    },
    shortcuts: {
      en: ['Thermal stress YαΔT is INDEPENDENT of the length of the rod!'],
      hi: ['तापीय प्रतिबल YαΔT छड़ की लंबाई से स्वतंत्र होता है।'],
    },
    commonMistakes: {
      en: ['Forgetting the factor of 1/2 in stored elastic energy U = ½ Mgl.'],
      hi: ['खिंचे तार में संचित ऊर्जा में 1/2 गुणांक भूल जाना (U = ½ Mgl)।'],
    },
    specialCases: {
      en: ['Elongation of a wire under its own weight: ΔL = MgL / (2YA) = ρgL² / (2Y).'],
      hi: ['स्वयं के भार से तार के खिंचाव का मान ΔL = MgL / (2YA) होता है।'],
    },
    relatedFormulaIds: ['f-07-05', 'f-07-07'],
  },
  {
    id: 'f-07-02',
    chapterId: 'unit-07',
    topic: { en: 'Fluid Statics & Dynamics', hi: 'द्रव स्थैतिकी व गतिकी' },
    name: { en: 'Hydrostatic Pressure, Continuity & Bernoulli’s Equation', hi: 'द्रव दाब, सातत्य समीकरण व बर्नौली प्रमेय' },
    latex: 'P = P_0 + \\rho g h, \\quad A_1 v_1 = A_2 v_2, \\quad P + \\frac{1}{2}\\rho v^2 + \\rho g h = \\text{constant}',
    plainText: 'P = P₀ + ρgh; A₁v₁ = A₂v₂; P + ½ρv² + ρgh = constant',
    explanation: {
      en: 'Equation of continuity expresses conservation of mass for incompressible fluids. Bernoulli’s theorem expresses conservation of mechanical energy for steady, non-viscous, incompressible streamline flow — Venturimeter works directly on this principle.',
      hi: 'सातत्य समीकरण असंपीड्य द्रव के द्रव्यमान संरक्षण को, तथा बर्नौली प्रमेय श्यानताहीन धारा-रेखीय प्रवाह में ऊर्जा संरक्षण को दर्शाती है। वेंचुरीमीटर बर्नौली के सिद्धांत पर कार्य करता है।',
    },
    variables: [
      { symbol: 'P, P_0', meaning: { en: 'Absolute pressure at depth h & atmospheric surface pressure', hi: 'h गहराई पर दाब व वायुमंडलीय दाब' }, unit: 'Pa' },
      { symbol: 'A_1, A_2, v_1, v_2', meaning: { en: 'Pipe cross-sectional areas & fluid flow speeds', hi: 'पाइप अनुप्रस्थ क्षेत्रफल व प्रवाह वेग' }, unit: 'm², m/s' },
      { symbol: '\\rho, g, h', meaning: { en: 'Fluid density (water=1000 kg/m³), gravity (9.8 m/s²) & depth', hi: 'द्रव घनत्व (जल: 1000 kg/m³), g (9.8 m/s²) व गहराई' }, unit: 'kg/m³, m/s², m' },
    ],
    siUnit: 'Pa (N/m²)',
    dimensionalFormula: '[M^1 L^-1 T^-2]',
    conditionsOfApplicability: {
      en: 'Bernoulli’s theorem requires steady (streamline), incompressible, non-viscous, irrotational fluid flow.',
      hi: 'बर्नौली प्रमेय केवल स्थायी धारा-रेखीय, असंपीड्य, अश्यान व अघूर्णी प्रवाह पर लागू होती है।',
    },
    whenToUse: {
      en: 'For U-tube manometers, Venturimeter, aerofoil lift, and pipe cross-section change.',
      hi: 'मैनोमीटर, वेंचुरीमीटर, वायुयान पंख उत्थापन तथा पाइप अनुप्रस्थ काट परिवर्तन में।',
    },
    example: {
      problem: {
        en: 'Water flows in a pipe of area $4\\text{ cm}^2$ at $2\\text{ m/s}$ into a constriction of area $1\\text{ cm}^2$. Find exit speed.',
        hi: '$4\\text{ cm}^2$ क्षेत्रफल वाले पाइप में पानी $2\\text{ m/s}$ से बहकर $1\\text{ cm}^2$ के संकीर्ण भाग में जाता है। वहाँ चाल बताएं।',
      },
      solution: {
        en: '$v_2 = \\frac{A_1 v_1}{A_2} = \\frac{4 \\times 2}{1} = 8\\text{ m/s}$.',
        hi: '$v_2 = (4 \\times 2)/1 = 8\\text{ m/s}$।',
      },
    },
    shortcuts: {
      en: ['Where speed is higher (narrower pipe), static pressure is LOWER (dynamic pressure ½ρv² rises).'],
      hi: ['संकीर्ण भाग में वेग अधिक होने पर स्थैतिक दाब कम हो जाता है।'],
    },
    commonMistakes: {
      en: ['Forgetting atmospheric pressure P_0 when question asks for ABSOLUTE pressure instead of gauge pressure.'],
      hi: ['निरपेक्ष दाब (Absolute pressure) पूछे जाने पर P₀ जोड़ना भूल जाना।'],
    },
    specialCases: {
      en: ['Hydrostatic paradox: liquid pressure at depth h depends ONLY on vertical height h, not on container shape or volume!'],
      hi: ['द्रव स्थैतिक दाब केवल ऊर्ध्वाधर गहराई h पर निर्भर करता है, बर्तन की आकृति पर नहीं।'],
    },
    relatedFormulaIds: ['f-07-08', 'f-07-09'],
  },
  {
    id: 'f-07-03',
    chapterId: 'unit-07',
    topic: { en: 'Viscosity & Stokes’ Law', hi: 'श्यानता व स्टोक का नियम' },
    name: { en: 'Viscous Drag & Terminal Velocity', hi: 'श्यान बल व सीमांत वेग' },
    latex: 'F_v = 6\\pi\\eta r v, \\qquad v_T = \\frac{2 r^2 (\\rho - \\sigma) g}{9 \\eta}',
    plainText: 'F_v = 6πηrv; v_T = 2r²(ρ - σ)g / (9η)',
    explanation: {
      en: 'A small sphere of radius r and density ρ falling through a viscous fluid of viscosity η and density σ accelerates until upward viscous force plus buoyancy balances weight, attaining constant terminal velocity v_T ∝ r².',
      hi: 'श्यान द्रव में गिरता छोटा गोला तब नियत सीमांत वेग v_T प्राप्त करता है जब ऊपर की ओर श्यान बल और उत्प्लावन बल मिलकर उसके भार को संतुलित कर लें। यहाँ v_T ∝ r² होता है।',
    },
    variables: [
      { symbol: 'F_v', meaning: { en: 'Viscous drag force (Stokes’ law)', hi: 'श्यान कर्षण बल (स्टोक्स नियम)' }, unit: 'N' },
      { symbol: '\\eta', meaning: { en: 'Coefficient of viscosity of fluid', hi: 'द्रव का श्यानता गुणांक' }, unit: 'Pa·s (N·s/m²)' },
      { symbol: 'r, v, v_T', meaning: { en: 'Sphere radius, speed & terminal velocity', hi: 'गोले की त्रिज्या, वेग व सीमांत वेग' }, unit: 'm, m/s' },
      { symbol: '\\rho, \\sigma, g', meaning: { en: 'Densities of sphere & fluid, and gravity (g = 9.8 m/s²)', hi: 'गोले व द्रव के घनत्व तथा g (9.8 m/s²)' }, unit: 'kg/m³, m/s²' },
    ],
    siUnit: 'Pa·s or Poiseuille (η), m/s (v_T)',
    dimensionalFormula: '[M^1 L^-1 T^-1] (η)',
    conditionsOfApplicability: {
      en: 'Stokes’ law holds for small smooth spheres moving at low speeds in an infinite homogeneous viscous fluid (laminar regime).',
      hi: 'स्टोक नियम अनंत समांगी श्यान माध्यम में धीमी गति से चलते छोटे चिकने गोले (स्तरीय प्रवाह) हेतु मान्य है।',
    },
    whenToUse: {
      en: 'For raindrops falling at constant speed, coalescing drops (8 small drops → 1 big drop), and oil-drop experiments.',
      hi: 'वर्षा की बूंदों के सीमांत वेग एवं छोटी बूंदों के मिलकर बड़ी बूंद बनने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: '8 identical small spherical drops each with terminal velocity $v$ coalesce into one large drop. Find new terminal velocity.',
        hi: '$v$ सीमांत वेग वाली 8 समान छोटी बूंदें मिलकर एक बड़ी बूंद बनाती हैं। नई बूंद का सीमांत वेग बताएं।',
      },
      solution: {
        en: 'Volume conservation: $R = 8^{1/3} r = 2r$. Since $v_T \\propto r^2$, $v_{\\text{new}} = 2^2 v = 4v$.',
        hi: 'आयतन संरक्षण से $R = 2r$। चूँकि $v_T \\propto r^2$, अतः $v_{\\text{new}} = 4v$।',
      },
    },
    shortcuts: {
      en: ['When N identical drops coalesce into 1 big drop: R = N^(1/3) r and v_T,new = N^(2/3) v_T!'],
      hi: ['N छोटी बूंदें मिलकर बड़ी बूंद बनाएं तो नया सीमांत वेग N^(2/3) गुना हो जाता है।'],
    },
    commonMistakes: {
      en: ['Scaling v_T linearly with r instead of r², or forgetting fluid density σ if air bubble rises upward (ρ < σ).'],
      hi: ['सीमांत वेग को r² के बजाय r के अनुक्रमानुपाती मान लेना।'],
    },
    specialCases: {
      en: ['1 Pa·s = 10 poise (CGS unit). Viscosity of liquids decreases with temperature, while that of gases increases with temperature.'],
      hi: ['1 Pa·s = 10 पॉइज़। ताप बढ़ने पर द्रव की श्यानता घटती है जबकि गैस की बढ़ती है।'],
    },
    relatedFormulaIds: ['f-07-04', 'f-20-05'],
  },
  {
    id: 'f-07-04',
    chapterId: 'unit-07',
    topic: { en: 'Surface Tension & Capillarity', hi: 'पृष्ठ तनाव व केशिकत्व' },
    name: { en: 'Surface Energy, Excess Pressure & Capillary Rise', hi: 'पृष्ठ ऊर्जा, दाब आधिक्य व केशिकत्व उन्नयन' },
    latex: 'W = T\\Delta A, \\quad \\Delta P_{\\text{drop}} = \\frac{2T}{R}, \\quad \\Delta P_{\\text{bubble}} = \\frac{4T}{R}, \\quad h = \\frac{2T\\cos\\theta}{r\\rho g}',
    plainText: 'W = TΔA; ΔP_drop = 2T/R; ΔP_bubble = 4T/R; h = 2T cosθ / (rρg)',
    explanation: {
      en: 'Surface tension T acts to minimize surface area. A soap bubble has TWO free air-liquid interfaces, giving excess pressure 4T/R and work 8πR²T to blow a bubble. Capillary rise height h is inversely proportional to tube radius r (Jurin’s law: hr = constant).',
      hi: 'पृष्ठ तनाव क्षेत्रफल को न्यूनतम करने का प्रयास करता है। साबुन के बुलबुले में 2 मुक्त पृष्ठ होने से दाब आधिक्य 4T/R होता है। केशनली में द्रव की ऊँचाई h त्रिज्या r के व्युत्क्रमानुपाती होती है।',
    },
    variables: [
      { symbol: 'W, \\Delta A, T', meaning: { en: 'Work done, increase in surface area & surface tension', hi: 'कार्य, पृष्ठीय क्षेत्रफल वृद्धि व पृष्ठ तनाव' }, unit: 'J, m², N/m' },
      { symbol: '\\Delta P, R', meaning: { en: 'Excess pressure inside drop/bubble & radius', hi: 'दाब आधिक्य व बूंद/बुलबुले की त्रिज्या' }, unit: 'Pa, m' },
      { symbol: 'h, r, \\theta', meaning: { en: 'Capillary rise, tube radius & contact angle', hi: 'केशिकत्व ऊँचाई, नली त्रिज्या व संपर्क कोण' }, unit: 'm, m, deg/rad' },
      { symbol: '\\rho, g', meaning: { en: 'Liquid density & acceleration due to gravity (9.8 m/s²)', hi: 'द्रव का घनत्व व गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'kg/m³, m/s²' },
    ],
    siUnit: 'N/m (T), m (h)',
    dimensionalFormula: '[M^1 L^0 T^-2] (T)',
    conditionsOfApplicability: {
      en: 'Jurin’s capillary rise assumes narrow uniform circular bore (r ≪ h) and isothermal surface tension; meniscus radius R_m = r / cosθ.',
      hi: 'केशनली उन्नयन पतली समरूप वृत्ताकार नली (r ≪ h) व नियत पृष्ठ तनाव हेतु मान्य है।',
    },
    whenToUse: {
      en: 'For splitting/coalescing liquid drops, blowing soap bubbles, capillary mass m ∝ r, and angle of contact.',
      hi: 'बूंदों के टूटने/मिलने, बुलबुला फुलाने व केशिका नली वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Find work required to blow a soap bubble of radius $R$ from a soap solution of surface tension $T$.',
        hi: '$T$ पृष्ठ तनाव वाले साबुन के घोल से $R$ त्रिज्या का बुलबुला बनाने में किया गया कार्य ज्ञात करें।',
      },
      solution: {
        en: 'Soap bubble has 2 surfaces: $\\Delta A = 2 \\times 4\\pi R^2 = 8\\pi R^2$, so $W = T\\Delta A = 8\\pi R^2 T$.',
        hi: 'दो मुक्त पृष्ठ होने से $\\Delta A = 8\\pi R^2$, अतः $W = 8\\pi R^2 T$।',
      },
    },
    shortcuts: {
      en: ['When a drop of radius R splits into n small drops: W = 4πR²T (n^(1/3) - 1). Mass of water in capillary m = πr²hρ ∝ r!'],
      hi: ['R त्रिज्या की बूंद n छोटी बूंदों में टूटे तो कार्य W = 4πR²T(n^(1/3) - 1); केशनली में चढ़े जल का द्रव्यमान m ∝ r होता है!'],
    },
    commonMistakes: {
      en: ['Using 2T/R for a soap bubble in air (it is 4T/R!), or forgetting that an air bubble INSIDE liquid has only 1 surface (2T/R)!'],
      hi: ['द्रव के अंदर वायु के बुलबुले में भी 4T/R लगा देना (द्रव के अंदर केवल 1 पृष्ठ होता है, अतः 2T/R लगेगा)।'],
    },
    specialCases: {
      en: ['In weightlessness (satellite/free fall), liquid rises to the full length of capillary tube without overflowing!'],
      hi: ['भारहीनता की स्थिति में द्रव केशनली के ऊपरी सिरे तक भर जाता है पर बाहर नहीं गिरता।'],
    },
    relatedFormulaIds: ['f-07-03', 'f-20-05'],
  },
  {
    id: 'f-07-05',
    chapterId: 'unit-07',
    topic: { en: 'Calorimetry & Thermal Expansion', hi: 'कैलोरीमिति व तापीय प्रसार' },
    name: { en: 'Thermal Expansion, Specific Heat & Latent Heat', hi: 'तापीय प्रसार, विशिष्ट ऊष्मा व गुप्त ऊष्मा' },
    latex: '\\Delta L = L\\alpha\\Delta T, \\quad \\gamma = 3\\alpha = \\frac{3}{2}\\beta, \\quad Q = ms\\Delta T, \\quad Q_{\\text{phase}} = mL',
    plainText: 'ΔL = LαΔT; α:β:γ = 1:2:3; Q = msΔT; Q_phase = mL',
    explanation: {
      en: 'Solids expand linearly (α), in area (β = 2α), and in volume (γ = 3α). Heat causes temperature rise msΔT within one phase, or isothermal phase change mL at melting/boiling points.',
      hi: 'तापीय प्रसार में α:β:γ = 1:2:3 होता है। एक अवस्था में ताप बढ़ाने के लिए Q = msΔT तथा नियत ताप पर अवस्था परिवर्तन के लिए गुप्त ऊष्मा Q = mL लगती है।',
    },
    variables: [
      { symbol: 'L, \\Delta L, \\Delta T', meaning: { en: 'Original length, expansion & temperature change', hi: 'प्रारंभिक लंबाई, प्रसार व ताप परिवर्तन' }, unit: 'm, m, K' },
      { symbol: '\\alpha, \\beta, \\gamma', meaning: { en: 'Linear, areal & volume thermal expansion coefficients', hi: 'रेखीय, क्षेत्रीय व आयतन प्रसार गुणांक' }, unit: 'K⁻¹ or °C⁻¹' },
      { symbol: 'Q, Q_{\\text{phase}}', meaning: { en: 'Sensible heat & phase-change latent heat', hi: 'संवेदी ऊष्मा व अवस्था-परिवर्तन ऊष्मा' }, unit: 'J' },
      { symbol: 'm, s, L', meaning: { en: 'Mass, specific heat capacity & latent heat', hi: 'द्रव्यमान, विशिष्ट ऊष्मा व गुप्त ऊष्मा' }, unit: 'kg, J/(kg·K), J/kg' },
    ],
    siUnit: 'J (Q), K^-1 (α)',
    dimensionalFormula: '[M^0 L^0 T^0 K^-1] (α), [M^0 L^2 T^-2 K^-1] (s)',
    conditionsOfApplicability: {
      en: 'Thermal expansion relations β=2α, γ=3α assume an isotropic solid and small fractional change (αΔT ≪ 1).',
      hi: 'समदैशिक ठोस व अल्प प्रसार (αΔT ≪ 1) हेतु मान्य।',
    },
    whenToUse: {
      en: 'For ice-water-steam mixing calorimetry and clock pendulum time-period shifts (ΔT/T = ½αΔθ).',
      hi: 'बर्फ-पानी-भाप मिश्रण प्रश्नों तथा तापीय प्रसार से लोलक घड़ी की त्रुटि निकालने में।',
    },
    example: {
      problem: {
        en: 'Find heat needed to convert $10\\text{ g}$ of ice at $0^\\circ\\text{C}$ to water at $50^\\circ\\text{C}$ ($L_f = 80\\text{ cal/g}$, $s_w = 1\\text{ cal/g}^\\circ\\text{C}$).',
        hi: '$0^\\circ\\text{C}$ की $10\\text{ g}$ बर्फ को $50^\\circ\\text{C}$ के पानी में बदलने हेतु आवश्यक ऊष्मा बताएं।',
      },
      solution: {
        en: '$Q = mL_f + ms_w\\Delta T = 10(80) + 10(1)(50) = 800 + 500 = 1300\\text{ cal}$.',
        hi: '$Q = 10(80) + 10(1)(50) = 1300\\text{ कैलोरी}$।',
      },
    },
    shortcuts: {
      en: ['When equal masses of ice (0°C) and steam (100°C) mix, final mixture is 100°C water + leftover steam!'],
      hi: ['0°C बर्फ और 100°C भाप के समान द्रव्यमान मिलाने पर अंतिम ताप 100°C ही रहता है।'],
    },
    commonMistakes: {
      en: ['Forgetting latent heat during ice melting (80 cal/g) or steam condensation (540 cal/g).'],
      hi: ['गलन (80 cal/g) या वाष्पन (540 cal/g) की गुप्त ऊष्मा को जोड़ना भूल जाना।'],
    },
    specialCases: {
      en: ['Density variation with temperature: ρ\' ≈ ρ(1 - γΔT). Water shows anomalous expansion between 0°C and 4°C (max density at 4°C).'],
      hi: ['जल 4°C पर अधिकतम घनत्व दर्शाता है।'],
    },
    relatedFormulaIds: ['f-07-06', 'f-20-06'],
  },
  {
    id: 'f-07-06',
    chapterId: 'unit-07',
    topic: { en: 'Heat Transfer: Conduction', hi: 'ऊष्मा संचरण: चालन' },
    name: { en: 'Thermal Conduction & Thermal Resistance', hi: 'ऊष्मा चालन व तापीय प्रतिरोध' },
    latex: 'H = \\frac{dQ}{dt} = \\frac{kA(T_1 - T_2)}{L} = \\frac{\\Delta T}{R_{\\text{th}}}, \\qquad R_{\\text{th}} = \\frac{L}{kA}',
    plainText: 'H = dQ/dt = kAΔT / L = ΔT / R_th; R_th = L/(kA)',
    explanation: {
      en: 'Steady-state heat current through a conducting slab of thermal conductivity k, area A, and thickness L obeys an Ohm’s-law-like relation with thermal resistance R_th = L/(kA), allowing series and parallel rod combinations.',
      hi: 'स्थायी अवस्था में ऊष्मा प्रवाह दर H = ΔT / R_th होती है, जहाँ तापीय प्रतिरोध R_th = L/(kA) विद्युत प्रतिरोध के समतुल्य है जिससे श्रेणी व समानांतर संयोजन हल किए जाते हैं।',
    },
    variables: [
      { symbol: 'H = dQ/dt', meaning: { en: 'Heat current (rate of heat flow)', hi: 'ऊष्मा प्रवाह दर (ऊष्मा धारा)' }, unit: 'W (J/s)' },
      { symbol: 'k', meaning: { en: 'Thermal conductivity of material', hi: 'पदार्थ की ऊष्मा चालकता' }, unit: 'W/(m·K)' },
      { symbol: 'A, L', meaning: { en: 'Cross-sectional area & length of conductor', hi: 'अनुप्रस्थ क्षेत्रफल व छड़ की लंबाई' }, unit: 'm², m' },
      { symbol: 'T_1, T_2, \\Delta T', meaning: { en: 'End temperatures & temperature difference', hi: 'सिरों के ताप व तापांतर' }, unit: 'K or °C' },
      { symbol: 'R_{\\text{th}}', meaning: { en: 'Thermal resistance (L / kA)', hi: 'तापीय प्रतिरोध' }, unit: 'K/W' },
    ],
    siUnit: 'W/(m·K) for k',
    dimensionalFormula: '[M^1 L^1 T^-3 K^-1] (k)',
    conditionsOfApplicability: {
      en: 'Applies strictly in steady state (constant temperature gradient along uniform cross-section) with zero lateral heat loss.',
      hi: 'पार्श्व ऊष्मा हानि रहित स्थायी अवस्था (steady state) में लागू।',
    },
    whenToUse: {
      en: 'For composite slabs in series/parallel, junction temperature calculations, and melting ice rates.',
      hi: 'श्रेणी/समानांतर संयुक्त छड़ों में संधि का ताप एवं ऊष्मा प्रवाह दर निकालने में।',
    },
    example: {
      problem: {
        en: 'Two identical rods of conductivities $k_1$ and $k_2$ are joined in series. Find equivalent thermal conductivity.',
        hi: '$k_1$ व $k_2$ ऊष्मा चालकता वाली दो समान छड़ें श्रेणी क्रम में जुड़ी हैं। तुल्य चालकता ज्ञात करें।',
      },
      solution: {
        en: '$R_{\\text{eq}} = R_1 + R_2 \\implies \\frac{2L}{k_{\\text{eq}}A} = \\frac{L}{k_1 A} + \\frac{L}{k_2 A} \\implies k_{\\text{eq}} = \\frac{2k_1 k_2}{k_1 + k_2}$.',
        hi: 'श्रेणी संयोजन में $k_{\\text{eq}} = \\frac{2k_1 k_2}{k_1 + k_2}$ तथा समानांतर में $(k_1+k_2)/2$ होता है।',
      },
    },
    shortcuts: {
      en: ['Equal dimensions: Series k_eq = 2k1k2/(k1+k2) (harmonic mean); Parallel k_eq = (k1+k2)/2 (arithmetic mean).'],
      hi: ['समान आकार की छड़ों में श्रेणी: 2k1k2/(k1+k2); समानांतर: (k1+k2)/2।'],
    },
    commonMistakes: {
      en: ['Using series resistor formula directly for k instead of R_th = L/(kA).'],
      hi: ['तापीय प्रतिरोध R_th के बजाय सीधे चालकता k को जोड़ देना।'],
    },
    specialCases: {
      en: ['Junction temperature with identical geometry: T_j = (k1 T1 + k2 T2)/(k1 + k2).'],
      hi: ['समान छड़ों की संधि का ताप T_j = (k1 T1 + k2 T2)/(k1 + k2) होता है।'],
    },
    relatedFormulaIds: ['f-07-05', 'f-07-10'],
  },
  {
    id: 'f-07-07',
    chapterId: 'unit-07',
    topic: { en: 'Modulus of Rigidity & Compressibility', hi: 'दृढ़ता गुणांक व संपीड्यता' },
    name: { en: 'Shear Modulus (Rigidity) & Compressibility', hi: 'दृढ़ता गुणांक एवं संपीड्यता' },
    latex: '\\eta = \\frac{\\text{Shearing Stress}}{\\text{Shearing Strain}} = \\frac{F/A}{\\theta}, \\qquad \\kappa = \\frac{1}{B} = -\\frac{1}{V}\\frac{\\Delta V}{\\Delta P}',
    plainText: 'η = (F/A) / θ; Compressibility κ = 1/B',
    explanation: {
      en: 'Modulus of rigidity η (shear modulus) measures resistance of a solid to shape change under tangential force, while compressibility κ is the reciprocal of bulk modulus B.',
      hi: 'स्पर्शरेखीय बल के अंतर्गत आकार परिवर्तन के प्रति प्रतिरोध को दृढ़ता गुणांक η कहते हैं, तथा आयतन गुणांक का व्युत्क्रम संपीड्यता κ कहलाता है।',
    },
    variables: [
      { symbol: '\\eta', meaning: { en: 'Modulus of rigidity (shear modulus)', hi: 'दृढ़ता गुणांक' }, unit: 'N/m² (Pa)' },
      { symbol: 'F, A, \\theta', meaning: { en: 'Tangential force, face area & shear angle strain', hi: 'स्पर्शी बल, पृष्ठ क्षेत्रफल व अपरूपण कोण' }, unit: 'N, m², rad' },
      { symbol: '\\kappa, B', meaning: { en: 'Compressibility & Bulk modulus', hi: 'संपीड्यता व आयतन गुणांक' }, unit: 'Pa⁻¹, Pa' },
      { symbol: 'V, \\Delta V, \\Delta P', meaning: { en: 'Volume, volume change & applied excess pressure', hi: 'आयतन, आयतन परिवर्तन व दाब वृद्धि' }, unit: 'm³, m³, Pa' },
    ],
    siUnit: 'Pa (η), Pa^-1 (κ)',
    dimensionalFormula: '[M^1 L^-1 T^-2] (η), [M^-1 L^1 T^2] (κ)',
    conditionsOfApplicability: {
      en: 'Modulus of rigidity η exists ONLY for solids (liquids and gases have η = 0); bulk modulus B exists for all three states of matter.',
      hi: 'दृढ़ता गुणांक η केवल ठोसों का गुण है (द्रव व गैस के लिए शून्य), जबकि आयतन गुणांक ठोस, द्रव व गैस तीनों में होता है।',
    },
    whenToUse: {
      en: 'For shearing force on metal plates/cubes and comparing compressibility across solids, liquids, and gases.',
      hi: 'धातु प्लेटों के अपरूपण बल तथा ठोस-द्रव-गैस की संपीड्यता की तुलना वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A square lead slab of side $50\\text{ cm}$ and thickness $10\\text{ cm}$ is subjected to a shearing force of $9\\times 10^4\\text{ N}$ on its narrow face ($\\eta = 5.6\\times 10^9\\text{ Pa}$). Find lateral displacement $\\Delta x$.',
        hi: '$50\\text{ cm}$ भुजा व $10\\text{ cm}$ मोटाई की सीसे की पट्टिका पर $9\\times 10^4\\text{ N}$ अपरूपण बल लगता है ($\\eta = 5.6\\times 10^9\\text{ Pa}$)। पार्श्व विस्थापन ज्ञात करें।',
      },
      solution: {
        en: 'Area of narrow face $A = 0.50 \\times 0.10 = 0.05\\text{ m}^2$, $L = 0.50\\text{ m}$. $\\Delta x = \\frac{F L}{\\eta A} = \\frac{(9\\times 10^4)(0.50)}{(5.6\\times 10^9)(0.05)} \\approx 1.6\\times 10^{-4}\\text{ m}$.',
        hi: '$A = 0.05\\text{ m}^2$, अतः $\\Delta x = \\frac{FL}{\\eta A} \\approx 0.16\\text{ mm}$।',
      },
    },
    shortcuts: {
      en: ['Order of Bulk modulus: B_solid > B_liquid > B_gas (so Compressibility κ_gas ≫ κ_liquid > κ_solid).'],
      hi: ['संपीड्यता क्रम: गैस ≫ द्रव > ठोस।'],
    },
    commonMistakes: {
      en: ['Using face area 0.5×0.5 instead of the narrow edge area 0.5×0.1 where the tangential force is applied!'],
      hi: ['स्पर्शरेखीय बल लगने वाले संकीर्ण फलक के क्षेत्रफल के बजाय बड़े फलक का क्षेत्रफल ले लेना।'],
    },
    specialCases: {
      en: ['Steel is more elastic than rubber because Y_steel > Y_rubber (smaller strain for the same stress!).'],
      hi: ['समान प्रतिबल पर कम विकृति होने से स्टील, रबर की तुलना में अधिक प्रत्यास्थ है।'],
    },
    relatedFormulaIds: ['f-07-01'],
  },
  {
    id: 'f-07-08',
    chapterId: 'unit-07',
    topic: { en: 'Pascal’s Law & Buoyancy', hi: 'पास्कल नियम व उत्प्लावन' },
    name: { en: 'Pascal’s Hydraulic Lift & Archimedes’ Buoyant Force', hi: 'पास्कल हाइड्रोलिक लिफ्ट एवं आर्किमिडीज उत्प्लावन बल' },
    latex: '\\frac{F_1}{A_1} = \\frac{F_2}{A_2}, \\qquad F_B = V_{\\text{sub}} \\rho_{\\text{liq}} g, \\qquad W_{\\text{app}} = W\\left(1 - \\frac{\\rho_{\\text{liq}}}{\\rho_{\\text{body}}}\\right)',
    plainText: 'F₁/A₁ = F₂/A₂; F_B = V_sub ρ_liq g; W_app = W(1 - ρ_liq/ρ_body)',
    explanation: {
      en: 'Pascal’s law states pressure applied to an enclosed incompressible fluid transmits undiminished everywhere, amplifying force by area ratio A2/A1. Archimedes’ principle gives upward buoyancy equal to weight of displaced fluid.',
      hi: 'पास्कल नियम के अनुसार बंद द्रव पर लगाया गया दाब सभी दिशाओं में समान रूप से संचरित होता है। आर्किमिडीज के अनुसार उत्प्लावन बल विस्थापित द्रव के भार के बराबर होता है।',
    },
    variables: [
      { symbol: 'F_1, F_2, A_1, A_2', meaning: { en: 'Forces & piston cross-sectional areas (Pascal’s lift)', hi: 'पिस्टनों पर बल व क्षेत्रफल (पास्कल नियम)' }, unit: 'N, m²' },
      { symbol: 'F_B, V_{\\text{sub}}, g', meaning: { en: 'Buoyant upthrust, submerged volume & gravity (9.8 m/s²)', hi: 'उत्प्लावन बल, डूबा आयतन व g (9.8 m/s²)' }, unit: 'N, m³, m/s²' },
      { symbol: '\\rho_{\\text{liq}}, \\rho_{\\text{body}}', meaning: { en: 'Densities of liquid and immersed body', hi: 'द्रव व पिंड के घनत्व' }, unit: 'kg/m³' },
      { symbol: 'W, W_{\\text{app}}', meaning: { en: 'Actual weight in air & apparent weight in liquid', hi: 'वास्तविक भार व द्रव में आभासी भार' }, unit: 'N' },
    ],
    siUnit: 'N (Force, Buoyancy)',
    dimensionalFormula: '[M^1 L^1 T^-2]',
    conditionsOfApplicability: {
      en: 'Pascal’s law assumes an enclosed incompressible static fluid; effective gravity g_eff replaces g inside accelerating lifts.',
      hi: 'बंद असंपीड्य स्थिर द्रव पर लागू; त्वरित लिफ्ट में g के स्थान पर g_eff (g ± a) प्रयोग करें।',
    },
    whenToUse: {
      en: 'For hydraulic press force multiplication, floating ice melting level changes, and fraction submerged.',
      hi: 'हाइड्रोलिक लिफ्ट, तैरती बर्फ के पिघलने पर जल स्तर, व डूबे हुए आयतन के अंश हेतु।',
    },
    example: {
      problem: {
        en: 'An iceberg of density $0.9\\text{ g/cm}^3$ floats in sea water of density $1.03\\text{ g/cm}^3$. What fraction of its volume is submerged?',
        hi: '$0.9\\text{ g/cm}^3$ घनत्व वाला हिमखंड $1.03\\text{ g/cm}^3$ घनत्व के समुद्री जल में तैरता है। इसका कितना अंश डूबा रहेगा?',
      },
      solution: {
        en: '$\\frac{V_{\\text{sub}}}{V} = \\frac{\\rho_{\\text{ice}}}{\\rho_{\\text{water}}} = \\frac{0.9}{1.03} \\approx 87.4\\%$.',
        hi: '$V_{\\text{sub}}/V = 0.9 / 1.03 \\approx 87.4\\%$।',
      },
    },
    shortcuts: {
      en: ['When a floating block of ice melts in pure water, water level stays UNCHANGED; if ice holds an air bubble, level stays unchanged; if ice holds a heavy stone (ρ > ρ_w), level FALLS!'],
      hi: ['शुद्ध जल में तैरती बर्फ पिघलने पर स्तर नहीं बदलता; पर यदि उसमें भारी पत्थर हो तो स्तर गिर जाता है।'],
    },
    commonMistakes: {
      en: ['Assuming buoyant force changes when an object goes deeper in an incompressible liquid (F_B depends ONLY on V_sub, not depth!).'],
      hi: ['असंपीड्य द्रव में अधिक गहराई पर जाने से उत्प्लावन बल बढ़ता मान लेना (यह केवल डूबे आयतन पर निर्भर करता है)।'],
    },
    specialCases: {
      en: ['In free fall (g_eff = 0), buoyant force becomes ZERO!'],
      hi: ['मुक्त पतन (g_eff = 0) में उत्प्लावन बल शून्य हो जाता है।'],
    },
    relatedFormulaIds: ['f-07-02'],
  },
  {
    id: 'f-07-09',
    chapterId: 'unit-07',
    topic: { en: 'Bernoulli Applications', hi: 'बर्नौली के अनुप्रयोग' },
    name: { en: 'Torricelli’s Efflux Speed & Venturimeter Flow Rate', hi: 'टॉरिसेली बहिःस्राव वेग व वेंचुरीमीटर प्रवाह दर' },
    latex: 'v = \\sqrt{2gh}, \\qquad R_{\\text{jet}} = 2\\sqrt{h(H - h)}, \\qquad Q = A_1 A_2 \\sqrt{\\frac{2gh_{\\text{man}}}{A_1^2 - A_2^2}}',
    plainText: 'v = √(2gh); R_jet = 2√(h(H-h)); Q_venturi = A₁A₂ √(2gh_man / (A₁² - A₂²))',
    explanation: {
      en: 'By Torricelli’s theorem, fluid emerging from an orifice at depth h below the free surface has speed √(2gh) (same as free fall from height h). Venturimeter volume flow rate Q uses the manometer height difference h_man.',
      hi: 'टॉरिसेली प्रमेय के अनुसार मुक्त पृष्ठ से h गहराई पर छिद्र से निकलते द्रव की चाल √(2gh) होती है। वेंचुरीमीटर में मैनोमीटर दाब अंतर से प्रवाह दर Q ज्ञात होती है।',
    },
    variables: [
      { symbol: 'v, h, H', meaning: { en: 'Efflux speed, orifice depth & total liquid height', hi: 'बहिःस्राव वेग, छिद्र गहराई व कुल ऊँचाई' }, unit: 'm/s, m, m' },
      { symbol: 'R_{\\text{jet}}', meaning: { en: 'Horizontal range of liquid jet on ground', hi: 'धार की क्षैतिज परास' }, unit: 'm' },
      { symbol: 'Q, A_1, A_2', meaning: { en: 'Volume flow rate & venturimeter tube areas', hi: 'प्रवाह दर व वेंचुरीमीटर नली क्षेत्रफल' }, unit: 'm³/s, m²' },
      { symbol: 'h_{\\text{man}}, g', meaning: { en: 'Liquid column height difference & gravity (9.8 m/s²)', hi: 'दाबांतर ऊँचाई व गुरुत्वीय त्वरण (9.8 m/s²)' }, unit: 'm, m/s²' },
    ],
    siUnit: 'm/s (v), m³/s (Q)',
    dimensionalFormula: '[M^0 L^1 T^-1] (v), [M^0 L^3 T^-1] (Q)',
    conditionsOfApplicability: {
      en: 'Torricelli v = √(2gh) assumes orifice area a ≪ tank area A and both free surface and hole are open to atmospheric pressure.',
      hi: 'छिद्र का क्षेत्रफल टंकी के क्षेत्रफल से बहुत छोटा (a ≪ A) होना चाहिए और दोनों सिरे वायुमंडलीय दाब पर खुले हों।',
    },
    whenToUse: {
      en: 'For tank draining problems, horizontal range of liquid jet, and Venturimeter discharge calculations.',
      hi: 'टंकी से निकलती जलधार की क्षैतिज परास व वेंचुरीमीटर प्रवाह दर के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A tank of height $H = 10\\text{ m}$ is full of water. A small hole is made at depth $h = 2\\text{ m}$ from top. Find horizontal range of jet on ground.',
        hi: '$H = 10\\text{ m}$ ऊँची भरी टंकी में ऊपर से $h = 2\\text{ m}$ गहराई पर छिद्र है। जमीन पर जलधार की परास बताएं।',
      },
      solution: {
        en: '$R = 2\\sqrt{h(H-h)} = 2\\sqrt{2(10-2)} = 2\\sqrt{16} = 8\\text{ m}$.',
        hi: '$R = 2\\sqrt{2 \\times 8} = 8\\text{ m}$।',
      },
    },
    shortcuts: {
      en: ['Two holes at depths h and (H - h) produce the EXACT same horizontal range! Max range R_max = H occurs at h = H/2.'],
      hi: ['h तथा (H - h) गहराई पर बने दो छिद्रों से समान परास मिलती है; अधिकतम परास H/2 पर (= H) होती है।'],
    },
    commonMistakes: {
      en: ['Measuring h from the bottom of the tank instead of from the TOP free liquid surface in v = √(2gh).'],
      hi: ['h को ऊपर के मुक्त पृष्ठ के बजाय टंकी की तली से माप लेना।'],
    },
    specialCases: {
      en: ['If tank is sealed at top with gauge pressure P_g above liquid: v = √[2(gh + P_g/ρ)].'],
      hi: ['ऊपर से बंद टंकी में अतिरिक्त दाब P_g होने पर v = √[2(gh + P_g/ρ)] होता है।'],
    },
    relatedFormulaIds: ['f-07-02'],
  },
  {
    id: 'f-07-10',
    chapterId: 'unit-07',
    topic: { en: 'Heat Transfer: Radiation', hi: 'ऊष्मा संचरण: विकिरण' },
    name: { en: 'Stefan-Boltzmann Law & Wien’s Displacement Law', hi: 'स्टीफन-बोल्ट्ज़मान नियम व वीन का विस्थापन नियम' },
    latex: 'P_{\\text{rad}} = e \\sigma A T^4, \\qquad P_{\\text{net}} = e \\sigma A (T^4 - T_0^4), \\qquad \\lambda_m T = b',
    plainText: 'P = eσAT⁴; P_net = eσA(T⁴ - T₀⁴); λ_m T = b (Wien constant)',
    explanation: {
      en: 'Every body above 0 K radiates thermal energy proportional to T⁴ (in Kelvin). Wien’s law shows that peak emission wavelength λ_m shifts inversely with absolute temperature T (hotter stars appear bluer!).',
      hi: '0 K से ऊपर प्रत्येक वस्तु T⁴ के समानुपाती तापीय विकिरण उत्सर्जित करती है। वीन के विस्थापन नियम के अनुसार अधिकतम उत्सर्जन की तरंगदैर्ध्य λ_m परम ताप के व्युत्क्रमानुपाती होती है।',
    },
    variables: [
      { symbol: 'P_{\\text{rad}}, P_{\\text{net}}', meaning: { en: 'Emitted power & net radiative heat loss rate', hi: 'उत्सर्जित व शुद्ध विकिरण शक्ति' }, unit: 'W' },
      { symbol: 'e, \\sigma', meaning: { en: 'Emissivity (0 to 1) & Stefan constant (5.67×10⁻⁸ W/(m²·K⁴))', hi: 'उत्सर्जकता व स्टीफन नियतांक (5.67×10⁻⁸ W/(m²·K⁴))' }, unit: 'Dimless, W/(m²·K⁴)' },
      { symbol: 'A, T, T_0', meaning: { en: 'Surface area, body temp & surroundings temp (Kelvin)', hi: 'पृष्ठ क्षेत्रफल, वस्तु व परिवेश का परम ताप (K)' }, unit: 'm², K' },
      { symbol: '\\lambda_m, b', meaning: { en: 'Peak wavelength & Wien constant (b = 2.898×10⁻³ ≈ 2.9×10⁻³ m·K)', hi: 'अधिकतम तीव्रता तरंगदैर्ध्य व वीन नियतांक (2.898×10⁻³ m·K)' }, unit: 'm, m·K' },
    ],
    siUnit: 'W (Power), m·K (Wien constant b)',
    dimensionalFormula: '[M^1 L^0 T^-3 K^-4] (σ), [M^0 L^1 T^0 K^1] (b)',
    conditionsOfApplicability: {
      en: 'T and T_0 MUST be absolute temperatures in Kelvin (K); Wien’s constant b ≈ 2.898 × 10^-3 m·K.',
      hi: 'T और T₀ सदैव केल्विन (K) में होने चाहिए।',
    },
    whenToUse: {
      en: 'For stellar temperature/radius ratios (L = 4πR²σT⁴), blackbody radiation power, and colour-temperature shifts.',
      hi: 'तारों की त्रिज्या-ताप-दीप्ति तुलना, कृष्णिका विकिरण शक्ति व वीन के नियम प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If absolute temperature of a blackbody is doubled, by what factor does its radiated power increase and peak wavelength change?',
        hi: 'किसी कृष्णिका का परम ताप दोगुना करने पर विकिरण शक्ति व अधिकतम तरंगदैर्ध्य में क्या परिवर्तन होगा?',
      },
      solution: {
        en: '$P \\propto T^4 \\implies P\' = 2^4 P = 16P$. By Wien’s law $\\lambda_m \\propto 1/T \\implies \\lambda_m\' = \\lambda_m / 2$.',
        hi: '$P \\propto T^4$ से विकिरण शक्ति $16$ गुनी तथा वीन नियम से $\\lambda_m$ आधी रह जाएगी।',
      },
    },
    shortcuts: {
      en: ['Rate of cooling by radiation alone: -dT/dt = eσA(T⁴ - T_0⁴) / (ms) ∝ Area/Mass ∝ 1/R (for solid spheres of same material)!'],
      hi: ['समान पदार्थ के गोलों में विकिरण से ठंडे होने की दर 1/R के समानुपाती होती है।'],
    },
    commonMistakes: {
      en: ['Plugging Celsius temperature into T⁴ without adding 273! Note: Newton’s law of cooling is omitted in current NEET syllabus.'],
      hi: ['T⁴ में डिग्री सेल्सियस ताप रख देना (हमेशा केल्विन में बदलें)।'],
    },
    specialCases: {
      en: ['Kirchhoff’s radiation law: Good absorbers are good emitters (a_λ = e_λ).'],
      hi: ['किरचॉफ नियम: अच्छे अवशोषक ही अच्छे उत्सर्जक होते हैं।'],
    },
    relatedFormulaIds: ['f-07-06'],
  },

  // ================= UNIT 8: THERMODYNAMICS =================
  {
    id: 'f-08-01',
    chapterId: 'unit-08',
    topic: { en: 'First Law of Thermodynamics', hi: 'ऊष्मागतिकी का प्रथम नियम' },
    name: { en: 'First Law & Internal Energy Change', hi: 'ऊष्मागतिकी का प्रथम नियम व आंतरिक ऊर्जा' },
    latex: '\\Delta Q = \\Delta U + \\Delta W, \\qquad \\Delta U = n C_V \\Delta T, \\qquad \\Delta W = \\int P\\,dV',
    plainText: 'ΔQ = ΔU + ΔW; ΔU = n C_V ΔT; ΔW = ∫P dV',
    explanation: {
      en: 'First Law is conservation of energy: heat supplied (ΔQ) equals change in internal energy (ΔU, a state function) plus work done by the system (ΔW, a path function equal to area under P-V curve).',
      hi: 'ऊष्मागतिकी का प्रथम नियम ऊर्जा संरक्षण है: दी गई ऊष्मा (ΔQ) आंतरिक ऊर्जा परिवर्तन (ΔU) तथा निकाय द्वारा किए गए कार्य (ΔW) के योग के बराबर होती है। ΔU अवस्था फलन है जबकि ΔW पथ फलन है।',
    },
    variables: [
      { symbol: '\\Delta Q, \\Delta U, \\Delta W', meaning: { en: 'Heat absorbed, internal energy change & work done by gas', hi: 'अवशोषित ऊष्मा, आंतरिक ऊर्जा परिवर्तन व गैस द्वारा कार्य' }, unit: 'J' },
      { symbol: 'n, C_V, \\Delta T', meaning: { en: 'Moles, molar Cv & temperature change', hi: 'मोल, मोलर विशिष्ट ऊष्मा Cv व तापांतर' }, unit: 'mol, J/(mol·K), K' },
      { symbol: 'P, dV', meaning: { en: 'Gas pressure & infinitesimal volume change', hi: 'गैस का दाब व सूक्ष्म आयतन परिवर्तन' }, unit: 'Pa, m³' },
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'First Law ΔQ = ΔU + ΔW holds for ALL thermodynamic systems and processes; ΔU = nC_VΔT holds specifically for ideal gases.',
      hi: 'प्रथम नियम सभी ऊष्मागतिक प्रक्रमों पर लागू होता है; ΔU = nC_VΔT केवल आदर्श गैसों के लिए मान्य है।',
    },
    whenToUse: {
      en: 'Universal law for all thermodynamic processes and cyclic P-V graphs.',
      hi: 'सभी ऊष्मागतिक प्रक्रमों एवं चक्रीय P-V आरेखों के लिए।',
    },
    example: {
      problem: {
        en: 'A thermodynamic system takes an isochoric path from $(400\\text{ cm}^3, 100\\text{ kPa})$ to $(400\\text{ cm}^3, 300\\text{ kPa})$. Find work done.',
        hi: 'एक निकाय समआयतनिक पथ पर $(400\\text{ cm}^3, 100\\text{ kPa})$ से $(400\\text{ cm}^3, 300\\text{ kPa})$ जाता है। कार्य ज्ञात करें।',
      },
      solution: {
        en: 'Since volume stays constant ($\\Delta V = 0$), work done $\\Delta W = P\\Delta V = 0\\text{ J}$.',
        hi: 'आयतन नियत ($\Delta V = 0$) होने के कारण कार्य $\\Delta W = 0\\text{ J}$ होगा।',
      },
    },
    shortcuts: {
      en: ['In ANY cyclic process: ΔU = 0 ⇒ ΔQ = ΔW = enclosed area on P-V graph (+ve if clockwise, -ve if anticlockwise)!'],
      hi: ['चक्रीय प्रक्रम में ΔU = 0, अतः ΔQ = ΔW = P-V लूप का क्षेत्रफल (दक्षिणावर्त में +ve)।'],
    },
    commonMistakes: {
      en: ['Taking ΔW > 0 during compression or forgetting ΔU = nC_VΔT holds for ALL processes of an ideal gas (even isobaric)!'],
      hi: ['समदाबी प्रक्रम में ΔU के लिए C_V के बजाय C_P रख देना (ΔU हमेशा nC_VΔT होता है)।'],
    },
    specialCases: {
      en: ['In free expansion into vacuum: ΔW = 0, ΔQ = 0 ⇒ ΔU = 0 (temperature of ideal gas unchanged).'],
      hi: ['निर्वात में मुक्त प्रसार में ΔQ = 0, ΔW = 0 ⇒ ΔU = 0 होता है।'],
    },
    relatedFormulaIds: ['f-08-02', 'f-08-03', 'f-08-05'],
  },
  {
    id: 'f-08-02',
    chapterId: 'unit-08',
    topic: { en: 'Isothermal Process', hi: 'समतापीय प्रक्रम' },
    name: { en: 'Isothermal Relation & Work Done', hi: 'समतापीय प्रक्रम समीकरण व कार्य' },
    latex: 'PV = \\text{constant} \\; (T = \\text{const}), \\quad W = nRT \\ln\\left(\\frac{V_2}{V_1}\\right) = 2.303\\,nRT\\log_{10}\\left(\\frac{P_1}{P_2}\\right)',
    plainText: 'PV = const; W = nRT ln(V₂/V₁) = 2.303 nRT log₁₀(P₁/P₂)',
    explanation: {
      en: 'An isothermal process occurs at constant temperature (slow process in conducting walls). For an ideal gas, internal energy depends only on T, so ΔU = 0 and all supplied heat converts to work (ΔQ = ΔW).',
      hi: 'समतापीय प्रक्रम में ताप नियत रहता है। आदर्श गैस की आंतरिक ऊर्जा केवल ताप पर निर्भर करती है, अतः ΔU = 0 तथा ΔQ = ΔW होता है।',
    },
    variables: [
      { symbol: 'P, V, W', meaning: { en: 'Pressure, volume & isothermal work done', hi: 'दाब, आयतन व समतापीय कार्य' }, unit: 'Pa, m³, J' },
      { symbol: 'n, R, T', meaning: { en: 'Moles, gas const (R = 8.314 J/(mol·K)) & constant temp', hi: 'मोल, गैस नियतांक (8.314 J/(mol·K)) व नियत परम ताप' }, unit: 'mol, J/(mol·K), K' },
      { symbol: 'P_1, P_2, V_1, V_2', meaning: { en: 'Initial & final pressures and volumes', hi: 'प्रारंभिक व अंतिम दाब तथा आयतन' }, unit: 'Pa, m³' },
    ],
    siUnit: 'J (Work)',
    dimensionalFormula: '[M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'Requires quasi-static (very slow) process for an ideal gas in perfect thermal contact with a constant-temperature reservoir.',
      hi: 'सुचालक दीवारों में अत्यंत धीमे स्थैतिककल्प (quasi-static) प्रक्रम एवं आदर्श गैस हेतु मान्य।',
    },
    whenToUse: {
      en: 'When temperature stays constant or process occurs very slowly in a thermally conducting cylinder.',
      hi: 'जब ताप नियत रहे या प्रक्रम सुचालक दीवारों में अत्यंत धीमा हो।',
    },
    example: {
      problem: {
        en: '$1\\text{ mol}$ ideal gas expands isothermally at $300\\text{ K}$ from $V$ to $2V$. Find work done ($\\ln 2 = 0.693$, $R = 8.3\\text{ J/mol K}$).',
        hi: '$300\\text{ K}$ पर $1\\text{ mol}$ आदर्श गैस समतापीय रूप से $V$ से $2V$ तक फैलती है। कार्य ज्ञात करें।',
      },
      solution: {
        en: '$W = nRT\\ln(2) = 1 \\times 8.3 \\times 300 \\times 0.693 \\approx 1726\\text{ J}$.',
        hi: '$W = 8.3 \\times 300 \\times 0.693 \\approx 1726\\text{ J}$।',
      },
    },
    shortcuts: {
      en: ['Isothermal bulk modulus B_iso = P; slope of P-V curve is dP/dV = -P/V.'],
      hi: ['समतापीय आयतन प्रत्यास्थता गुणांक B = P तथा P-V वक्र की ढाल = -P/V होती है।'],
    },
    commonMistakes: {
      en: ['Using °C instead of Kelvin for T, or forgetting the 2.303 factor when using log₁₀.'],
      hi: ['T को केल्विन में न बदलना या log₁₀ के साथ 2.303 गुणा भूल जाना।'],
    },
    specialCases: {
      en: ['Molar specific heat of an isothermal process is infinite (C = ΔQ/(nΔT) = ∞).'],
      hi: ['समतापीय प्रक्रम की विशिष्ट ऊष्मा अनंत होती है।'],
    },
    relatedFormulaIds: ['f-08-01', 'f-08-03'],
  },
  {
    id: 'f-08-03',
    chapterId: 'unit-08',
    topic: { en: 'Adiabatic Process', hi: 'रुद्धोष्म प्रक्रम' },
    name: { en: 'Adiabatic Equations & Work Done', hi: 'रुद्धोष्म समीकरण व कार्य' },
    latex: 'PV^\\gamma = \\text{const}, \\quad TV^{\\gamma - 1} = \\text{const}, \\quad P^{1-\\gamma}T^\\gamma = \\text{const}, \\quad W = \\frac{nR(T_1 - T_2)}{\\gamma - 1} = \\frac{P_1 V_1 - P_2 V_2}{\\gamma - 1}',
    plainText: 'PV^γ = const; TV^(γ-1) = const; W = nR(T₁ - T₂)/(γ - 1)',
    explanation: {
      en: 'In an adiabatic process (fast process or insulated walls), no heat enters or leaves (ΔQ = 0). By First Law, work done during expansion comes strictly at the expense of internal energy (ΔW = -ΔU), causing cooling.',
      hi: 'रुद्धोष्म प्रक्रम में ऊष्मा का आदान-प्रदान शून्य (ΔQ = 0) होता है। अतः प्रसार में कार्य आंतरिक ऊर्जा की कीमत पर होता है जिससे गैस ठंडी होती है।',
    },
    variables: [
      { symbol: 'P_1, V_1, T_1', meaning: { en: 'Initial pressure, volume & Kelvin temperature', hi: 'प्रारंभिक दाब, आयतन व परम ताप' }, unit: 'Pa, m³, K' },
      { symbol: 'P_2, V_2, T_2', meaning: { en: 'Final pressure, volume & Kelvin temperature', hi: 'अंतिम दाब, आयतन व परम ताप' }, unit: 'Pa, m³, K' },
      { symbol: '\\gamma, n, R, W', meaning: { en: 'Adiabatic ratio (Cp/Cv), moles, gas const (8.314 J/(mol·K)) & work', hi: 'रुद्धोष्म अनुपात, मोल, गैस नियतांक (8.314) व कार्य' }, unit: 'Dimless, mol, J/(mol·K), J' },
    ],
    siUnit: 'J (Work)',
    dimensionalFormula: '[M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'Requires reversible adiabatic expansion/compression (ΔQ = 0, quasi-static) of an ideal gas with constant γ.',
      hi: 'नियत γ वाली आदर्श गैस के उत्क्रमणीय रुद्धोष्म प्रक्रम (ΔQ = 0) हेतु मान्य।',
    },
    whenToUse: {
      en: 'For sudden tyre bursts, sound wave propagation, insulated compression/expansion, and slope comparison on P-V plots.',
      hi: 'अचानक टायर फटने, ध्वनि तरंग संचरण तथा ऊष्मारोधी प्रक्रम के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A monoatomic gas ($\\gamma = 5/3$) is compressed adiabatically to $1/8$ of its initial volume. Find final pressure if initial pressure is $P_0$.',
        hi: 'एकपरमाणुक गैस ($\gamma = 5/3$) को रुद्धोष्म रूप से प्रारंभिक आयतन के $1/8$ तक दबाया जाता है। अंतिम दाब बताएं।',
      },
      solution: {
        en: '$P_2 = P_0 (V_1/V_2)^{5/3} = P_0 (8)^{5/3} = P_0 (2^3)^{5/3} = 32 P_0$.',
        hi: '$P_2 = P_0 (8)^{5/3} = 32 P_0$।',
      },
    },
    shortcuts: {
      en: ['Adiabatic slope = γ × (Isothermal slope) = -γP/V, so adiabatic curve is STEEPER than isothermal! Adiabatic bulk modulus B_ad = γP.'],
      hi: ['रुद्धोष्म वक्र की ढाल समतापीय वक्र की ढाल की γ गुनी (अधिक तीव्र) होती है।'],
    },
    commonMistakes: {
      en: ['Using W = nR(T2 - T1)/(γ - 1) with wrong sign during expansion (W is positive when T1 > T2!).'],
      hi: ['कार्य के सूत्र में (T1 - T2) के स्थान पर (T2 - T1) लिखकर चिन्ह गलत कर देना।'],
    },
    specialCases: {
      en: ['Molar specific heat in adiabatic process is ZERO (C = 0).'],
      hi: ['रुद्धोष्म प्रक्रम की मोलर विशिष्ट ऊष्मा शून्य होती है।'],
    },
    relatedFormulaIds: ['f-08-01', 'f-08-02', 'f-08-04'],
  },
  {
    id: 'f-08-04',
    chapterId: 'unit-08',
    topic: { en: 'Molar Specific Heats & Isobaric/Isochoric', hi: 'विशिष्ट ऊष्मा व मेयर संबंध' },
    name: { en: 'Mayer’s Formula & Isobaric/Isochoric Work', hi: 'मेयर संबंध, समदाबी व समआयतनिक कार्य' },
    latex: 'C_P - C_V = R, \\quad \\gamma = \\frac{C_P}{C_V}, \\quad W_{\\text{isobaric}} = P\\Delta V = nR\\Delta T, \\quad W_{\\text{isochoric}} = 0',
    plainText: 'C_P - C_V = R; γ = C_P / C_V; W_isobaric = PΔV = nRΔT; W_isochoric = 0',
    explanation: {
      en: 'Mayer’s relation states that C_P exceeds C_V by universal gas constant R because at constant pressure part of heat does external expansion work. At constant pressure, fraction of heat going to work is ΔW/ΔQ = (γ-1)/γ = 1 - 1/γ.',
      hi: 'मेयर सूत्र C_P - C_V = R दर्शाता है कि नियत दाब पर दी गई ऊष्मा का कुछ भाग बाह्य कार्य में व्यय होता है। समदाबी प्रक्रम में ΔW/ΔQ = 1 - 1/γ होता है।',
    },
    variables: [
      { symbol: 'C_P, C_V', meaning: { en: 'Molar specific heats at constant P and constant V', hi: 'नियत दाब व आयतन पर मोलर विशिष्ट ऊष्माएँ' }, unit: 'J/(mol·K)' },
      { symbol: 'R, \\gamma', meaning: { en: 'Universal gas const (8.314 J/(mol·K) ≈ 2 cal/(mol·K)) & γ = Cp/Cv', hi: 'सार्वत्रिक गैस नियतांक (8.314 J/(mol·K) ≈ 2 cal) व γ' }, unit: 'J/(mol·K), Dimless' },
      { symbol: 'P, \\Delta V, n, \\Delta T', meaning: { en: 'Pressure, volume change, moles & temp change', hi: 'दाब, आयतन परिवर्तन, मोल व तापांतर' }, unit: 'Pa, m³, mol, K' },
      { symbol: 'W_{\\text{isobaric}}, W_{\\text{isochoric}}', meaning: { en: 'Work at constant P and constant V (= 0)', hi: 'समदाबी कार्य व समआयतनिक कार्य (= 0)' }, unit: 'J' },
    ],
    siUnit: 'J/(mol·K)',
    dimensionalFormula: '[M^1 L^2 T^-2 K^-1 mol^-1]',
    conditionsOfApplicability: {
      en: 'C_P - C_V = R holds for 1 mole of an ideal gas (for mass specific heats c_p - c_v = R/M).',
      hi: 'यह संबंध 1 मोल आदर्श गैस हेतु सत्य है (ग्राम/किग्रा विशिष्ट ऊष्मा में R/M होता है)।',
    },
    whenToUse: {
      en: 'Whenever heat/work/internal energy fractions in an isobaric process or Cp, Cv values are requested.',
      hi: 'समदाबी प्रक्रम में कार्य, ऊष्मा तथा Cp-Cv गणना के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'For a diatomic gas ($\gamma = 7/5$) heated at constant pressure, what fraction of heat goes into work?',
        hi: 'नियत दाब पर द्विपरमाणुक गैस ($\gamma = 7/5$) को दी गई ऊष्मा का कितना अंश कार्य में जाता है?',
      },
      solution: {
        en: '$\\frac{\\Delta W}{\\Delta Q} = 1 - \\frac{1}{\\gamma} = 1 - \\frac{5}{7} = \\frac{2}{7}$.',
        hi: '$\\frac{\\Delta W}{\\Delta Q} = 1 - \\frac{5}{7} = \\frac{2}{7}$।',
      },
    },
    shortcuts: {
      en: ['Isobaric fractions: ΔU/ΔQ = 1/γ and ΔW/ΔQ = 1 - 1/γ. Super fast for NEET MCQs!'],
      hi: ['समदाबी प्रक्रम में ΔU/ΔQ = 1/γ तथा ΔW/ΔQ = (γ-1)/γ सीधे याद रखें।'],
    },
    commonMistakes: {
      en: ['Applying C_P - C_V = R to specific heats (per gram/kg) instead of molar specific heats (per kg, it is R/M).'],
      hi: ['ग्राम/किग्रा विशिष्ट ऊष्मा के लिए भी Cp - Cv = R लिख देना (यहाँ R/M होता है)।'],
    },
    specialCases: {
      en: ['For any polytropic process PV^x = constant: molar heat capacity C = C_V + R / (1 - x).'],
      hi: ['पॉलीट्रॉपिक प्रक्रम PV^x = नियतांक के लिए C = C_V + R/(1-x) होता है।'],
    },
    relatedFormulaIds: ['f-08-01', 'f-09-03'],
  },
  {
    id: 'f-08-05',
    chapterId: 'unit-08',
    topic: { en: 'Zeroth Law & State Variables', hi: 'शून्यवां नियम व अवस्था फलन' },
    name: { en: 'Zeroth Law & Polytropic Molar Heat Capacity', hi: 'शून्यवां नियम व पॉलीट्रॉपिक मोलर ऊष्मा धारिता' },
    latex: 'T_A = T_C \\;\\&\\; T_B = T_C \\implies T_A = T_B, \\qquad C_{\\text{poly}} = C_V + \\frac{R}{1 - x} \\; (PV^x = \\text{const})',
    plainText: 'T_A = T_C & T_B = T_C ⇒ T_A = T_B; C = C_V + R/(1 - x) for PV^x = const',
    explanation: {
      en: 'Zeroth law defines temperature: systems separately in thermal equilibrium with a third system are in thermal equilibrium with each other. For any general polytropic process PV^x = constant, molar specific heat is C_V + R/(1-x).',
      hi: 'शून्यवां नियम तापीय साम्य के आधार पर ताप की अवधारणा परिभाषित करता है। किसी भी व्यापक प्रक्रम PV^x = नियतांक के लिए मोलर विशिष्ट ऊष्मा C = C_V + R/(1 - x) होती है।',
    },
    variables: [
      { symbol: 'T_A, T_B, T_C', meaning: { en: 'Temperatures of systems A, B, C (Zeroth Law)', hi: 'निकायों A, B, C के ताप (शून्यवां नियम)' }, unit: 'K' },
      { symbol: 'C_{\\text{poly}}, C_V', meaning: { en: 'Polytropic molar heat capacity & molar Cv', hi: 'पॉलीट्रॉपिक व नियत आयतन मोलर विशिष्ट ऊष्मा' }, unit: 'J/(mol·K)' },
      { symbol: 'R, x', meaning: { en: 'Gas constant (8.314 J/(mol·K)) & polytropic exponent x', hi: 'गैस नियतांक (8.314) व पॉलीट्रॉपिक घातांक x' }, unit: 'J/(mol·K), Dimless' },
    ],
    siUnit: 'K (Temperature), J/(mol·K) (C)',
    dimensionalFormula: '[M^0 L^0 T^0 K^1], [M^1 L^2 T^-2 K^-1 mol^-1]',
    conditionsOfApplicability: {
      en: 'C_poly applies to ideal gases undergoing reversible quasi-static processes obeying PV^x = constant (x ≠ 1).',
      hi: 'PV^x = नियतांक (x ≠ 1) का पालन करने वाले आदर्श गैस के उत्क्रमणीय प्रक्रम हेतु मान्य।',
    },
    whenToUse: {
      en: 'When NEET asks molar specific heat for unusual processes like P = αV (x = -1), PV² = const (x = 2), or conceptual Zeroth law questions.',
      hi: 'जब प्रश्न में P ∝ V या PV² = नियतांक जैसे प्रक्रम की मोलर विशिष्ट ऊष्मा पूछी जाए।',
    },
    example: {
      problem: {
        en: 'One mole of a monoatomic gas expands along process $PV^2 = \\text{constant}$. Find its molar heat capacity $C$.',
        hi: 'एक मोल एकपरमाणुक गैस $PV^2 = \\text{नियतांक}$ प्रक्रम से फैलती है। इसकी मोलर ऊष्मा धारिता ज्ञात करें।',
      },
      solution: {
        en: 'Here $x = 2$ and $C_V = \\frac{3}{2}R$: $C = \\frac{3}{2}R + \\frac{R}{1 - 2} = 1.5R - R = \\frac{R}{2}$.',
        hi: 'यहाँ $x = 2$ तथा $C_V = 1.5R$: $C = 1.5R + R/(1-2) = 0.5R$।',
      },
    },
    shortcuts: {
      en: ['Check special cases from one formula: x=0 ⇒ C_P; x=γ ⇒ 0 (adiabatic); x=1 ⇒ ∞ (isothermal); x→∞ ⇒ C_V!'],
      hi: ['एक ही सूत्र से चारों प्रक्रम: x=0 (C_P), x=γ (0), x=1 (∞), x→∞ (C_V)।'],
    },
    commonMistakes: {
      en: ['Writing x = 1 for P = aV instead of rewriting as P V^-1 = const (so x = -1!).'],
      hi: ['P = aV में x = +1 मान लेना (इसे PV⁻¹ = नियतांक लिखने पर x = -1 आता है)।'],
    },
    specialCases: {
      en: ['If C comes out negative (e.g. PV^(1.2) = const), gas cools even when heat is supplied or warms while losing heat!'],
      hi: ['C ऋणात्मक होने पर ऊष्मा देने के बावजूद गैस का ताप गिर सकता है।'],
    },
    relatedFormulaIds: ['f-08-01', 'f-08-04'],
  },
  {
    id: 'f-08-06',
    chapterId: 'unit-08',
    topic: { en: 'Second Law of Thermodynamics', hi: 'ऊष्मागतिकी का द्वितीय नियम' },
    name: { en: 'Reversible vs Irreversible Processes & Entropy Change', hi: 'उत्क्रमणीय-अनुत्क्रमणीय प्रक्रम व एन्ट्रॉपी परिवर्तन' },
    latex: '\\Delta S = \\int \\frac{dQ_{\\text{rev}}}{T}, \\qquad \\Delta S_{\\text{universe}} \\ge 0',
    plainText: 'ΔS = ∫ dQ_rev / T; ΔS_universe ≥ 0',
    explanation: {
      en: 'The Second Law defines the natural direction of heat flow (spontaneously from hot to cold) and distinguishes reversible ideal processes (ΔS_universe = 0, quasi-static without friction/dissipation) from real irreversible processes (ΔS_universe > 0).',
      hi: 'ऊष्मागतिकी का द्वितीय नियम ऊष्मा प्रवाह की प्राकृतिक दिशा (उच्च ताप से निम्न ताप की ओर) निर्धारित करता है तथा उत्क्रमणीय (ΔS_कुल = 0) व अनुत्क्रमणीय (ΔS_कुल > 0) प्रक्रमों में अंतर स्पष्ट करता है।',
    },
    variables: [
      { symbol: '\\Delta S, \\Delta S_{\\text{universe}}', meaning: { en: 'Entropy change of system & total entropy change', hi: 'निकाय व ब्रह्मांड की एन्ट्रॉपी में परिवर्तन' }, unit: 'J/K' },
      { symbol: 'dQ_{\\text{rev}}', meaning: { en: 'Reversible heat transferred', hi: 'उत्क्रमणीय ऊष्मा विनिमय' }, unit: 'J' },
      { symbol: 'T', meaning: { en: 'Absolute temperature in Kelvin', hi: 'केल्विन में परम ताप' }, unit: 'K' },
    ],
    siUnit: 'J/K',
    dimensionalFormula: '[M^1 L^2 T^-2 K^-1]',
    conditionsOfApplicability: {
      en: 'ΔS_universe = 0 strictly holds only for idealized frictionless quasi-static reversible processes; real spontaneous processes satisfy ΔS_universe > 0.',
      hi: 'ΔS_कुल = 0 केवल आदर्श घर्षणरहित उत्क्रमणीय प्रक्रम हेतु सत्य है; सभी वास्तविक प्रक्रमों में ΔS_कुल > 0 होता है।',
    },
    whenToUse: {
      en: 'For conceptual NEET questions on Second Law, reversible vs irreversible processes, and isothermal phase-change entropy ΔS = mL/T.',
      hi: 'द्वितीय नियम, उत्क्रमणीय बनाम अनुत्क्रमणीय प्रक्रम व अवस्था परिवर्तन की एन्ट्रॉपी के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Find the change in entropy when $1\\text{ kg}$ of ice melts at $0^\\circ\\text{C}$ ($L_f = 3.36 \\times 10^5\\text{ J/kg}$).',
        hi: '$0^\\circ\\text{C}$ पर $1\\text{ kg}$ बर्फ पिघलने पर एन्ट्रॉपी परिवर्तन ज्ञात करें ($L_f = 3.36\\times 10^5\\text{ J/kg}$)।',
      },
      solution: {
        en: '$\\Delta S = \\frac{mL_f}{T} = \\frac{1 \\times 3.36\\times 10^5}{273} \\approx 1231\\text{ J/K}$.',
        hi: '$\\Delta S = \\frac{3.36\\times 10^5}{273} \\approx 1231\\text{ J/K}$।',
      },
    },
    shortcuts: {
      en: ['Reversible adiabatic process is ISENTROPIC (ΔQ = 0 ⇒ ΔS = 0)!'],
      hi: ['उत्क्रमणीय रुद्धोष्म प्रक्रम सम-एन्ट्रॉपिक (ΔS = 0) होता है।'],
    },
    commonMistakes: {
      en: ['Note: Carnot engine, refrigerator, and heat pump formulas were removed in the rationalized NMC NEET syllabus.'],
      hi: ['नोट: कार्नो इंजन व प्रशीतक के सूत्र वर्तमान NEET पाठ्यक्रम से हटा दिए गए हैं।'],
    },
    specialCases: {
      en: ['A process can only be reversible if it is quasi-static AND completely free of dissipative forces (friction, viscosity, electrical resistance).'],
      hi: ['उत्क्रमणीय प्रक्रम के लिए स्थैतिककल्प तथा घर्षण/श्यानता से पूर्णतः मुक्त होना आवश्यक है।'],
    },
    relatedFormulaIds: ['f-08-01', 'f-08-03'],
  },

  // ================= UNIT 9: KINETIC THEORY OF GASES =================
  {
    id: 'f-09-01',
    chapterId: 'unit-09',
    topic: { en: 'Ideal Gas & Kinetic Pressure', hi: 'आदर्श गैस व अणुगति दाब' },
    name: { en: 'Ideal Gas Equation & Kinetic Pressure Formula', hi: 'आदर्श गैस समीकरण व दाब सूत्र' },
    latex: 'PV = nRT = \\frac{\\rho R T V}{M}, \\qquad P = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{2}{3} E_{\\text{trans, vol}}',
    plainText: 'PV = nRT; P = (ρRT)/M; P = (1/3)ρ v_rms² = (2/3) E_trans/V',
    explanation: {
      en: 'Ideal gas equation relates pressure, volume, and absolute temperature (and density via P = ρRT/M). Kinetic theory shows pressure equals one-third of density times mean square speed, i.e., two-thirds of translational KE per unit volume.',
      hi: 'आदर्श गैस समीकरण दाब, आयतन, घनत्व व परम ताप को जोड़ता है। अणुगति सिद्धांत के अनुसार गैस का दाब प्रति एकांक आयतन स्थानांतरीय गतिज ऊर्जा का दो-तिहाई होता है।',
    },
    variables: [
      { symbol: 'P, V, T', meaning: { en: 'Gas pressure, volume & Kelvin temperature', hi: 'गैस का दाब, आयतन व परम ताप' }, unit: 'Pa, m³, K' },
      { symbol: 'n, R', meaning: { en: 'Number of moles & gas constant (R = 8.314 J/(mol·K))', hi: 'मोल संख्या व गैस नियतांक (8.314 J/(mol·K))' }, unit: 'mol, J/(mol·K)' },
      { symbol: '\\rho, M', meaning: { en: 'Gas density & molar mass (in kg/mol)', hi: 'गैस घनत्व व मोलर द्रव्यमान' }, unit: 'kg/m³, kg/mol' },
      { symbol: 'v_{\\text{rms}}, E_{\\text{trans, vol}}', meaning: { en: 'RMS molecular speed & translational KE per unit vol', hi: 'वर्ग माध्य मूल चाल व एकांक आयतन गतिज ऊर्जा' }, unit: 'm/s, J/m³' },
    ],
    siUnit: 'Pa (P), kg/m³ (ρ)',
    dimensionalFormula: '[M^1 L^-1 T^-2]',
    conditionsOfApplicability: {
      en: 'Ideal gas assumption: negligible molecular volume compared to vessel and zero intermolecular attraction (valid at low P, high T).',
      hi: 'अल्प दाब व उच्च ताप पर आदर्श गैस परिकल्पना (अणुओं का आयतन व आकर्षण नगण्य) हेतु मान्य।',
    },
    whenToUse: {
      en: 'For finding density/pressure/temperature of gases in cylinders or relating pressure to kinetic energy density.',
      hi: 'सिलिंडर में गैस का घनत्व, दाब या गतिज ऊर्जा घनत्व ज्ञात करने में।',
    },
    example: {
      problem: {
        en: 'A cylinder contains $\\text{H}_2$ ($M = 2\\text{ g/mol}$) at $249\\text{ kPa}$ and $27^\\circ\\text{C}$ ($R = 8.3\\text{ J/mol K}$). Find density.',
        hi: 'एक सिलिंडर में $249\\text{ kPa}$ दाब और $27^\\circ\\text{C}$ ताप पर $\\text{H}_2$ गैस है। घनत्व ज्ञात करें।',
      },
      solution: {
        en: '$\\rho = \\frac{PM}{RT} = \\frac{(249\\times 10^3)(2\\times 10^{-3})}{8.3 \\times 300} = \\frac{498}{2490} = 0.2\\text{ kg/m}^3$.',
        hi: '$\\rho = \\frac{498}{2490} = 0.2\\text{ kg/m}^3$।',
      },
    },
    shortcuts: {
      en: ['Always convert molar mass M to kg/mol (e.g., H2 = 2×10^-3 kg/mol) and temperature T to Kelvin!'],
      hi: ['M को हमेशा kg/mol (जैसे H2 = 2×10^-3) तथा T को केल्विन में बदलें।'],
    },
    commonMistakes: {
      en: ['Plugging M = 2 g/mol directly instead of 2 × 10^-3 kg/mol into SI equations.'],
      hi: ['मोलर द्रव्यमान को ग्राम के बजाय किग्रा में न बदलना।'],
    },
    specialCases: {
      en: ['Average translational KE of ONE gas molecule = (3/2) k_B T — depends ONLY on temperature, NOT on gas species!'],
      hi: ['प्रत्येक गैस अणु की औसत स्थानांतरीय गतिज ऊर्जा (3/2)k_B T केवल ताप पर निर्भर करती है।'],
    },
    relatedFormulaIds: ['f-09-02', 'f-09-03', 'f-09-05'],
  },
  {
    id: 'f-09-02',
    chapterId: 'unit-09',
    topic: { en: 'Molecular Speeds', hi: 'अणुओं की चालें' },
    name: { en: 'RMS, Average & Most Probable Speeds', hi: 'RMS, औसत व अधिकतम संभाव्य चाल' },
    latex: 'v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}} = \\sqrt{\\frac{3k_B T}{m}}, \\quad v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M}}, \\quad v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M}}',
    plainText: 'v_rms = √(3RT/M); v_avg = √(8RT/πM); v_mp = √(2RT/M)',
    explanation: {
      en: 'Gas molecules have a Maxwell-Boltzmann speed distribution characterized by three speeds: v_rms > v_avg > v_mp in the fixed ratio √3 : √(8/π) : √2 ≈ 1.73 : 1.60 : 1.41.',
      hi: 'मैक्सवेल वितरण के अनुसार गैस अणुओं की तीन चालें होती हैं जिनमें क्रम सदैव v_rms > v_avg > v_mp तथा अनुपात √3 : √(8/π) : √2 रहता है।',
    },
    variables: [
      { symbol: 'v_{\\text{rms}}, v_{\\text{avg}}, v_{\\text{mp}}', meaning: { en: 'RMS, average & most probable molecular speeds', hi: 'RMS, औसत व अधिकतम संभाव्य अणु चाल' }, unit: 'm/s' },
      { symbol: 'R, T', meaning: { en: 'Gas constant (8.314 J/(mol·K)) & absolute temp (K)', hi: 'गैस नियतांक (8.314 J/(mol·K)) व परम ताप' }, unit: 'J/(mol·K), K' },
      { symbol: 'M, m', meaning: { en: 'Molar mass & mass of 1 gas molecule', hi: 'मोलर द्रव्यमान व एक अणु का द्रव्यमान' }, unit: 'kg/mol, kg' },
      { symbol: 'k_B', meaning: { en: 'Boltzmann constant (1.38×10⁻²³ J/K)', hi: 'बोल्ट्ज़मान नियतांक (1.38×10⁻²³ J/K)' }, unit: 'J/K' },
    ],
    siUnit: 'm/s',
    dimensionalFormula: '[M^0 L^1 T^-1]',
    conditionsOfApplicability: {
      en: 'Derived from Maxwell-Boltzmann distribution for an ideal gas in thermal equilibrium at absolute temperature T (K).',
      hi: 'तापीय साम्यावस्था में परम ताप T (K) पर आदर्श गैस के मैक्सवेल-बोल्ट्ज़मान वितरण हेतु मान्य।',
    },
    whenToUse: {
      en: 'Comparing RMS speeds across different temperatures or different gases (O2 vs H2 vs He).',
      hi: 'भिन्न ताप या भिन्न गैसों (जैसे H2 व O2) की RMS चालों की तुलना करने में।',
    },
    example: {
      problem: {
        en: 'At what temperature is the RMS speed of $\\text{O}_2$ equal to that of $\\text{H}_2$ at $27^\\circ\\text{C}$?',
        hi: 'किस ताप पर $\\text{O}_2$ की RMS चाल, $27^\\circ\\text{C}$ पर $\\text{H}_2$ की RMS चाल के बराबर होगी?',
      },
      solution: {
        en: '$v_{\\text{rms}} \\propto \\sqrt{T/M} \\implies \\frac{T_{\\text{O}_2}}{32} = \\frac{300}{2} \\implies T_{\\text{O}_2} = 4800\\text{ K}$.',
        hi: '$T_{\\text{O}_2} / 32 = 300 / 2 \\implies T = 4800\\text{ K}$।',
      },
    },
    shortcuts: {
      en: ['v_rms : v_avg : v_mp = 1.732 : 1.596 : 1.414 = 1 : 0.92 : 0.816. Speed of sound in gas v_sound = √(γRT/M) < v_rms always!'],
      hi: ['v_rms > v_avg > v_mp > v_sound हमेशा याद रखें।'],
    },
    commonMistakes: {
      en: ['Multiplying Celsius temperature by 4 instead of Kelvin temperature when doubling v_rms!'],
      hi: ['चाल दोगुनी करने पर डिग्री सेल्सियस ताप को 4 गुना कर देना (परम ताप K को 4 गुना करें)।'],
    },
    specialCases: {
      en: ['For discrete particle speeds v1, v2, ..., vN: v_rms = √[(v1² + v2² + ... + vN²)/N].'],
      hi: ['विविक्त चालों के लिए v_rms = √[(v1² + v2² + ...)/N]।'],
    },
    relatedFormulaIds: ['f-09-01'],
  },
  {
    id: 'f-09-03',
    chapterId: 'unit-09',
    topic: { en: 'Degrees of Freedom & Equipartition', hi: 'स्वातंत्र्य कोटि व समविभाजन' },
    name: { en: 'Equipartition of Energy, Cv, Cp & Gamma', hi: 'ऊर्जा समविभाजन, Cv, Cp व γ' },
    latex: 'U = \\frac{f}{2}nRT, \\quad C_V = \\frac{f}{2}R, \\quad C_P = \\left(\\frac{f}{2} + 1\\right)R, \\quad \\gamma = 1 + \\frac{2}{f}',
    plainText: 'U = (f/2)nRT; C_V = (f/2)R; C_P = (f/2 + 1)R; γ = 1 + 2/f',
    explanation: {
      en: 'Each quadratic degree of freedom contributes ½ k_B T per molecule (½ RT per mole) to internal energy. Monoatomic f=3 (γ=5/3), Diatomic rigid f=5 (γ=7/5), Polyatomic non-linear rigid f=6 (γ=4/3).',
      hi: 'ऊर्जा समविभाजन नियम के अनुसार प्रत्येक स्वातंत्र्य कोटि ½ RT ऊर्जा योगदान देती है। एकपरमाणुक f=3 (γ=5/3), द्विपरमाणुक f=5 (γ=7/5), बहुपरमाणुक f=6 (γ=4/3)।',
    },
    variables: [
      { symbol: 'U, n, T, R', meaning: { en: 'Internal energy, moles, temp & gas const (R = 8.314 J/(mol·K))', hi: 'आंतरिक ऊर्जा, मोल, परम ताप व गैस नियतांक (8.314)' }, unit: 'J, mol, K, J/(mol·K)' },
      { symbol: 'f', meaning: { en: 'Degrees of freedom (3 mono, 5 dia, 6 nonlinear poly)', hi: 'स्वातंत्र्य कोटि (3, 5, 6)' }, unit: 'Dimensionless' },
      { symbol: 'C_V, C_P, \\gamma', meaning: { en: 'Molar specific heats & adiabatic index (Cp/Cv)', hi: 'मोलर विशिष्ट ऊष्माएँ व रुद्धोष्म अनुपात' }, unit: 'J/(mol·K), Dimless' },
    ],
    siUnit: 'J/(mol·K) (C_V, C_P)',
    dimensionalFormula: '[M^1 L^2 T^-2 K^-1 mol^-1]',
    conditionsOfApplicability: {
      en: 'Classical equipartition holds at moderate/high temperatures (not cryogenic) where quadratic energy modes are fully excited.',
      hi: 'मध्यम व उच्च ताप पर लागू जहाँ सभी स्वातंत्र्य कोटियाँ सक्रिय हों।',
    },
    whenToUse: {
      en: 'For gas mixtures (n1, n2 moles) and finding γ, C_V, or internal energy of mono/di/polyatomic gases.',
      hi: 'एकल या मिश्रित गैसों के लिए γ, Cv व आंतरिक ऊर्जा निकालने में।',
    },
    example: {
      problem: {
        en: '$2\\text{ mol}$ of monoatomic gas ($\\gamma_1 = 5/3$) is mixed with $2\\text{ mol}$ of diatomic gas ($\\gamma_2 = 7/5$). Find $\\gamma_{\\text{mix}}$.',
        hi: '$2\\text{ mol}$ एकपरमाणुक गैस और $2\\text{ mol}$ द्विपरमाणुक गैस मिलाने पर मिश्रण का $\\gamma_{\\text{mix}}$ ज्ञात करें।',
      },
      solution: {
        en: '$C_{V,\\text{mix}} = \\frac{2(1.5R) + 2(2.5R)}{4} = 2R$, so $C_{P,\\text{mix}} = 3R \\implies \\gamma_{\\text{mix}} = \\frac{3}{2} = 1.5$.',
        hi: '$C_{V,\\text{mix}} = 2R$, $C_{P,\\text{mix}} = 3R$, अतः $\\gamma_{\\text{mix}} = 1.5$।',
      },
    },
    shortcuts: {
      en: ['For gas mixture: (n1 + n2)/(γ_mix - 1) = n1/(γ1 - 1) + n2/(γ2 - 1).'],
      hi: ['गैस मिश्रण सूत्र: (n1+n2)/(γ_mix - 1) = n1/(γ1 - 1) + n2/(γ2 - 1)।'],
    },
    commonMistakes: {
      en: ['Averaging γ1 and γ2 directly as (γ1 + γ2)/2 instead of averaging C_V first!'],
      hi: ['γ का सीधा औसत (γ1 + γ2)/2 निकाल देना (पहले C_V का औसत निकालें)।'],
    },
    specialCases: {
      en: ['At high temperatures when vibrational mode is active, rigid diatomic f=5 becomes f=7 (γ = 9/7).'],
      hi: ['उच्च ताप पर कंपन कोटि जुड़ने से द्विपरमाणुक गैस में f = 7 हो जाता है।'],
    },
    relatedFormulaIds: ['f-08-04', 'f-09-04'],
  },
  {
    id: 'f-09-04',
    chapterId: 'unit-09',
    topic: { en: 'Mean Free Path', hi: 'माध्य मुक्त पथ' },
    name: { en: 'Mean Free Path of Gas Molecules', hi: 'गैस अणुओं का माध्य मुक्त पथ' },
    latex: '\\lambda = \\frac{1}{\\sqrt{2}\\,\\pi n d^2} = \\frac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}',
    plainText: 'λ = 1 / (√2 π n d²) = k_B T / (√2 π d² P)',
    explanation: {
      en: 'Mean free path λ is the average distance travelled by a gas molecule between two successive collisions. It depends inversely on number density n and square of molecular diameter d.',
      hi: 'दो क्रमागत टक्करों के बीच अणु द्वारा तय औसत दूरी को माध्य मुक्त पथ कहते हैं। यह अणु संख्या घनत्व n तथा आणविक व्यास d के वर्ग के व्युत्क्रमानुपाती होता है।',
    },
    variables: [
      { symbol: '\\lambda', meaning: { en: 'Mean free path between successive collisions', hi: 'दो क्रमिक टक्करों के बीच माध्य मुक्त पथ' }, unit: 'm' },
      { symbol: 'n, d', meaning: { en: 'Number density (molecules/volume) & molecular diameter', hi: 'अणु संख्या घनत्व व अणु व्यास' }, unit: 'm⁻³, m' },
      { symbol: 'k_B, T, P', meaning: { en: 'Boltzmann constant (1.38×10⁻²³ J/K), Kelvin temp & pressure', hi: 'बोल्ट्ज़मान नियतांक (1.38×10⁻²³), परम ताप व दाब' }, unit: 'J/K, K, Pa' },
    ],
    siUnit: 'm (Metre)',
    dimensionalFormula: '[M^0 L^1 T^0]',
    conditionsOfApplicability: {
      en: 'Models gas molecules as hard elastic spheres of diameter d following Maxwell speed distribution in a dilute gas.',
      hi: 'तनु गैस में d व्यास के कठोर प्रत्यास्थ गोलों के रूप में अणुओं हेतु मान्य।',
    },
    whenToUse: {
      en: 'For NEET conceptual/ratio questions on how λ varies with diameter d, number density n, pressure P, and temperature T.',
      hi: 'माध्य मुक्त पथ का व्यास, दाब, ताप या घनत्व पर निर्भरता पूछने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If molecular diameter is doubled while keeping number density constant, how does mean free path change?',
        hi: 'संख्या घनत्व नियत रखते हुए आणविक व्यास दोगुना करने पर माध्य मुक्त पथ कितना हो जाएगा?',
      },
      solution: {
        en: '$\\lambda \\propto \\frac{1}{d^2}$, so doubling $d$ reduces $\\lambda$ to $1/4$ of its original value.',
        hi: '$\\lambda \\propto 1/d^2$ होने से यह एक-चौथाई ($1/4$) रह जाएगा।',
      },
    },
    shortcuts: {
      en: ['At constant V, λ is independent of T. At constant P, λ ∝ T and λ ∝ 1/P.'],
      hi: ['नियत आयतन पर λ ताप से स्वतंत्र है; नियत दाब पर λ ∝ T/P।'],
    },
    commonMistakes: {
      en: ['Using radius r instead of diameter d (since π d² = 4 π r²).'],
      hi: ['व्यास d के स्थान पर त्रिज्या r रख देना।'],
    },
    specialCases: {
      en: ['Collision frequency f_coll = v_avg / λ.'],
      hi: ['टक्कर आवृत्ति = v_avg / λ होती है।'],
    },
    relatedFormulaIds: ['f-09-01'],
  },
  {
    id: 'f-09-05',
    chapterId: 'unit-09',
    topic: { en: 'Equation of State & Avogadro Relation', hi: 'अवस्था समीकरण व आवोगाद्रो संबंध' },
    name: { en: 'Boltzmann Constant, Avogadro Number & Gas Compression Work', hi: 'बोल्ट्ज़मान नियतांक, आवोगाद्रो संख्या व गैस संपीडन कार्य' },
    latex: 'R = N_A k_B, \\quad N = n N_A = \\frac{m}{M} N_A, \\quad W_{\\text{comp}} = \\int_{V_1}^{V_2} P\\,dV < 0 \\; (V_2 < V_1)',
    plainText: 'R = N_A k_B; N = n N_A; W_compression = ∫ P dV',
    explanation: {
      en: 'Universal gas constant R equals the product of Avogadro’s number N_A (6.022×10²³ mol⁻¹) and Boltzmann constant k_B. Compressing a gas reduces volume (dV < 0), so work done BY the gas is negative (work done ON the gas is positive).',
      hi: 'सार्वत्रिक गैस नियतांक R = N_A × k_B होता है। गैस को संपीडित करने पर आयतन घटता है (V2 < V1), अतः गैस द्वारा किया गया कार्य ऋणात्मक और गैस पर किया गया कार्य धनात्मक होता है।',
    },
    variables: [
      { symbol: 'R, N_A, k_B', meaning: { en: 'Gas const (8.314), Avogadro (6.022×10²³) & Boltzmann (1.38×10⁻²³)', hi: 'गैस नियतांक (8.314), आवोगाद्रो (6.022×10²³) व बोल्ट्ज़मान (1.38×10⁻²³)' }, unit: 'J/(mol·K), mol⁻¹, J/K' },
      { symbol: 'N, n, m, M', meaning: { en: 'Total molecules, moles, sample mass & molar mass', hi: 'कुल अणु, मोल, नमूने का द्रव्यमान व मोलर द्रव्यमान' }, unit: 'Count, mol, g, g/mol' },
      { symbol: 'W_{\\text{comp}}, P, V_1, V_2', meaning: { en: 'Compression work, pressure & initial/final volumes', hi: 'संपीडन कार्य, दाब व प्रारंभिक/अंतिम आयतन' }, unit: 'J, Pa, m³' },
    ],
    siUnit: 'J/K (k_B), mol^-1 (N_A)',
    dimensionalFormula: '[M^1 L^2 T^-2 K^-1] (k_B)',
    conditionsOfApplicability: {
      en: 'Valid for all ideal gases; PV = N k_B T gives direct relation in terms of total molecule count N.',
      hi: 'सभी आदर्श गैसों के लिए कुल अणु संख्या N के रूप में PV = N k_B T सदैव मान्य।',
    },
    whenToUse: {
      en: 'When number of molecules N (instead of moles n) is given or asked, or when computing work in isothermal/isobaric compression.',
      hi: 'जब मोल के बजाय अणुओं की संख्या N दी/पूछी हो या संपीडन कार्य निकालना हो।',
    },
    example: {
      problem: {
        en: 'Find the number of molecules in $1\\text{ cm}^3$ of an ideal gas at $27^\\circ\\text{C}$ and $1\\text{ atm}$ ($10^5\\text{ Pa}$, $k_B = 1.38\\times 10^{-23}\\text{ J/K}$).',
        hi: '$27^\\circ\\text{C}$ व $10^5\\text{ Pa}$ पर $1\\text{ cm}^3$ आदर्श गैस में अणुओं की संख्या बताएं।',
      },
      solution: {
        en: '$N = \\frac{PV}{k_B T} = \\frac{10^5 \\times 10^{-6}}{1.38\\times 10^{-23} \\times 300} = \\frac{0.1}{4.14\\times 10^{-21}} \\approx 2.4 \\times 10^{19}$.',
        hi: '$N = PV / (k_B T) \\approx 2.4 \\times 10^{19}$ अणु।',
      },
    },
    shortcuts: {
      en: ['Average KE per molecule = (3/2) k_B T; average KE per mole = (3/2) R T; total internal energy = (f/2) N k_B T!'],
      hi: ['प्रति अणु ऊर्जा में k_B व प्रति मोल ऊर्जा में R आता है।'],
    },
    commonMistakes: {
      en: ['Converting 1 cm³ as 10^-2 m³ instead of 10^-6 m³!'],
      hi: ['1 cm³ को 10^-6 m³ के बजाय 10^-2 या 10^-4 लिख देना।'],
    },
    specialCases: {
      en: ['At STP (273.15 K, 1 atm), 1 mole of any ideal gas occupies 22.4 L (Loschmidt number ≈ 2.69×10^25 molecules/m³).'],
      hi: ['STP पर 1 मोल आदर्श गैस का आयतन 22.4 लीटर होता है।'],
    },
    relatedFormulaIds: ['f-09-01', 'f-09-02'],
  },

  // ================= UNIT 10: OSCILLATIONS AND WAVES =================
  {
    id: 'f-10-01',
    chapterId: 'unit-10',
    topic: { en: 'SHM Equations & Phase', hi: 'सरल आवर्त गति समीकरण व कला' },
    name: { en: 'Displacement, Velocity & Acceleration in SHM', hi: 'SHM में विस्थापन, वेग व त्वरण' },
    latex: 'x = A\\sin(\\omega t + \\phi), \\quad v = \\omega\\sqrt{A^2 - x^2}, \\quad a = -\\omega^2 x, \\quad v_{\\max} = \\omega A, \\quad a_{\\max} = \\omega^2 A',
    plainText: 'x = A sin(ωt + φ); v = ω√(A² - x²); a = -ω²x',
    explanation: {
      en: 'In SHM, restoring acceleration is proportional and opposite to displacement from mean position. Velocity leads displacement by π/2 rad, acceleration leads velocity by π/2 rad, and acceleration differs from displacement by π rad (180°).',
      hi: 'सरल आवर्त गति में त्वरण सदैव माध्य स्थिति से विस्थापन के समानुपाती व विपरीत दिशा में होता है। वेग विस्थापन से π/2 आगे और त्वरण विस्थापन से π रेडियन विपरीत कला में होता है।',
    },
    variables: [
      { symbol: 'x, v, a', meaning: { en: 'Instantaneous displacement, velocity & acceleration', hi: 'तात्क्षणिक विस्थापन, वेग व त्वरण' }, unit: 'm, m/s, m/s²' },
      { symbol: 'A, \\omega, t, \\phi', meaning: { en: 'Amplitude, angular frequency, time & initial phase', hi: 'आयाम, कोणीय आवृत्ति, समय व प्रारंभिक कला' }, unit: 'm, rad/s, s, rad' },
      { symbol: 'v_{\\max}, a_{\\max}', meaning: { en: 'Maximum speed (at mean) & max acceleration (at extreme)', hi: 'अधिकतम चाल व अधिकतम त्वरण' }, unit: 'm/s, m/s²' },
    ],
    siUnit: 'm (x), m/s (v), m/s² (a)',
    dimensionalFormula: '[M^0 L^1 T^0], [M^0 L^1 T^-1], [M^0 L^1 T^-2]',
    conditionsOfApplicability: {
      en: 'Valid for small-amplitude linear restoring oscillations obeying F = -kx with zero damping.',
      hi: 'अवमंदन रहित रैखिक प्रत्यानयन बल F = -kx के अंतर्गत छोटे दोलनों हेतु मान्य।',
    },
    whenToUse: {
      en: 'For finding phase differences, maximum speed/acceleration, or amplitude of superposed SHMs like A sin(ωt) + B cos(ωt).',
      hi: 'कलांतर, अधिकतम वेग-त्वरण, तथा दो SHM के अध्यारोपण से नया आयाम निकालने में।',
    },
    example: {
      problem: {
        en: 'For $y = A_0 + A\\sin(\\omega t) + B\\cos(\\omega t)$, find the amplitude of oscillation.',
        hi: '$y = A_0 + A\\sin(\\omega t) + B\\cos(\\omega t)$ से दोलन करने वाले कण का आयाम बताएं।',
      },
      solution: {
        en: '$A_0$ merely shifts the mean position; $A\\sin(\\omega t) + B\\cos(\\omega t)$ has amplitude $\\sqrt{A^2 + B^2}$.',
        hi: '$A_0$ केवल माध्य स्थिति को विस्थापित करता है; आयाम $= \\sqrt{A^2 + B^2}$ होगा।',
      },
    },
    shortcuts: {
      en: ['Time from x=0 to x=A/2 is T/12; from x=A/2 to x=A is T/6 (twice as slow near extremes!).'],
      hi: ['x=0 से A/2 जाने में T/12 तथा A/2 से A जाने में T/6 समय लगता है।'],
    },
    commonMistakes: {
      en: ['Including DC offset A_0 inside the amplitude formula √(A_0² + A² + B²).'],
      hi: ['अचर पद A_0 को भी आयाम में जोड़ देना।'],
    },
    specialCases: {
      en: ['v-x graph is an ellipse: (v/ωA)² + (x/A)² = 1; a-x graph is a straight line with slope -ω².'],
      hi: ['v-x ग्राफ दीर्घवृत्त तथा a-x ग्राफ ऋणात्मक ढाल (-ω²) वाली सरल रेखा होती है।'],
    },
    relatedFormulaIds: ['f-10-02', 'f-10-03'],
  },
  {
    id: 'f-10-02',
    chapterId: 'unit-10',
    topic: { en: 'Energy in SHM', hi: 'SHM में ऊर्जा' },
    name: { en: 'Kinetic, Potential & Total Mechanical Energy in SHM', hi: 'SHM में गतिज, स्थितिज व कुल ऊर्जा' },
    latex: 'K = \\frac{1}{2}m\\omega^2(A^2 - x^2), \\quad U = \\frac{1}{2}m\\omega^2 x^2, \\quad E = K + U = \\frac{1}{2}m\\omega^2 A^2 = 2\\pi^2 m f^2 A^2',
    plainText: 'K = ½mω²(A² - x²); U = ½mω²x²; E = ½mω²A²',
    explanation: {
      en: 'Total energy E in undamped SHM is constant and proportional to m, f², and A². Kinetic and potential energies oscillate at frequency 2f (twice the oscillation frequency!).',
      hi: 'सरल आवर्त गति में कुल यांत्रिक ऊर्जा नियत रहती है और आयाम के वर्ग व आवृत्ति के वर्ग के अनुक्रमानुपाती होती है। गतिज और स्थितिज ऊर्जा दोलन आवृत्ति की दोगुनी आवृत्ति (2f) से बदलती हैं।',
    },
    variables: [
      { symbol: 'K, U, E', meaning: { en: 'Kinetic, potential & total mechanical energy in SHM', hi: 'SHM में गतिज, स्थितिज व कुल ऊर्जा' }, unit: 'J' },
      { symbol: 'm, \\omega, f', meaning: { en: 'Particle mass, angular frequency (2πf) & frequency', hi: 'द्रव्यमान, कोणीय आवृत्ति व आवृत्ति' }, unit: 'kg, rad/s, Hz' },
      { symbol: 'x, A', meaning: { en: 'Instantaneous displacement & amplitude', hi: 'विस्थापन व आयाम' }, unit: 'm' },
    ],
    siUnit: 'J (Joule)',
    dimensionalFormula: '[M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'Assumes undamped ideal SHM with zero potential energy at the equilibrium position (U_0 = 0).',
      hi: 'अवमंदन रहित SHM जिसमें माध्य स्थिति पर स्थितिज ऊर्जा शून्य मानी गई हो।',
    },
    whenToUse: {
      en: 'To find position x where KE = PE, or energy ratios at x = A/2.',
      hi: 'वह स्थिति x ज्ञात करने में जहाँ गतिज व स्थितिज ऊर्जा बराबर हों।',
    },
    example: {
      problem: {
        en: 'At what displacement $x$ from mean position is kinetic energy equal to potential energy in SHM of amplitude $A$?',
        hi: '$A$ आयाम की SHM में माध्य स्थिति से किस विस्थापन पर गतिज ऊर्जा स्थितिज ऊर्जा के बराबर होती है?',
      },
      solution: {
        en: '$\\frac{1}{2}m\\omega^2(A^2 - x^2) = \\frac{1}{2}m\\omega^2 x^2 \\implies A^2 = 2x^2 \\implies x = \\pm \\frac{A}{\\sqrt{2}}$.',
        hi: '$A^2 - x^2 = x^2 \\implies x = \\pm A/\\sqrt{2}$।',
      },
    },
    shortcuts: {
      en: ['At x = A/2: PE is 25% (E/4) and KE is 75% (3E/4). Over one cycle, ⟨KE⟩ = ⟨PE⟩ = E/2.'],
      hi: ['x = A/2 पर स्थितिज ऊर्जा 25% व गतिज ऊर्जा 75% होती है।'],
    },
    commonMistakes: {
      en: ['Saying frequency of KE/PE is f instead of 2f!'],
      hi: ['गतिज ऊर्जा के दोलन की आवृत्ति को f लिख देना (सही मान 2f है)।'],
    },
    specialCases: {
      en: ['If there is minimum potential energy U_0 at equilibrium, E_total = U_0 + ½mω²A².'],
      hi: ['माध्य स्थिति पर स्थितिज ऊर्जा U_0 होने पर कुल ऊर्जा U_0 + ½mω²A² होती है।'],
    },
    relatedFormulaIds: ['f-10-01', 'f-10-03'],
  },
  {
    id: 'f-10-03',
    chapterId: 'unit-10',
    topic: { en: 'Spring & Simple Pendulum', hi: 'स्प्रिंग व सरल लोलक' },
    name: { en: 'Time Period of Spring-Mass & Simple Pendulum', hi: 'स्प्रिंग-द्रव्यमान व सरल लोलक का आवर्तकाल' },
    latex: 'T_{\\text{spring}} = 2\\pi\\sqrt{\\frac{m}{k}}, \\qquad T_{\\text{pendulum}} = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}',
    plainText: 'T_spring = 2π√(m/k); T_pendulum = 2π√(L/g_eff)',
    explanation: {
      en: 'Time period of a spring-mass oscillator is independent of g (works identically on Moon or in lift), whereas simple pendulum depends on effective gravity g_eff = |g_vec - a_frame|. Series springs combine via 1/k_eq = 1/k1 + 1/k2; parallel via k_eq = k1 + k2.',
      hi: 'स्प्रिंग-द्रव्यमान का आवर्तकाल g से स्वतंत्र होता है, जबकि सरल लोलक का आवर्तकाल प्रभावी गुरुत्वीय त्वरण g_eff पर निर्भर करता है। श्रेणी में 1/k_eq = 1/k1 + 1/k2 व समानांतर में k_eq = k1 + k2 होता है।',
    },
    variables: [
      { symbol: 'T_{\\text{spring}}, T_{\\text{pendulum}}', meaning: { en: 'Time periods of spring-mass & simple pendulum', hi: 'स्प्रिंग व सरल लोलक का आवर्तकाल' }, unit: 's' },
      { symbol: 'm, k', meaning: { en: 'Oscillating mass & spring stiffness constant', hi: 'दोलनशील द्रव्यमान व स्प्रिंग नियतांक' }, unit: 'kg, N/m' },
      { symbol: 'L, g_{\\text{eff}}', meaning: { en: 'Pendulum length & effective gravity (g = 9.8 m/s² at rest)', hi: 'लोलक की प्रभावी लंबाई व प्रभावी g (विराम पर 9.8 m/s²)' }, unit: 'm, m/s²' },
    ],
    siUnit: 's (Seconds)',
    dimensionalFormula: '[M^0 L^0 T^1]',
    conditionsOfApplicability: {
      en: 'Simple pendulum formula requires small angular amplitude (θ < 10° so sinθ ≈ θ), massless inextensible string, and point bob.',
      hi: 'सरल लोलक सूत्र छोटे कोणीय आयाम (θ < 10°), भारहीन अवितान्य डोरी व बिंदु गोलक हेतु मान्य है।',
    },
    whenToUse: {
      en: 'For cut springs (k ∝ 1/length), accelerating lifts/carts with pendulums, and seconds pendulum (T = 2 s).',
      hi: 'स्प्रिंग काटने, त्वरित लिफ्ट/गाड़ी में लोलक, तथा सेकंड लोलक के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A spring of force constant $k$ is cut into two equal halves. What is the force constant of each half?',
        hi: '$k$ बल नियतांक की स्प्रिंग को दो बराबर भागों में काटने पर प्रत्येक भाग का बल नियतांक क्या होगा?',
      },
      solution: {
        en: 'Since $k \\propto 1/L$, halving length doubles spring constant: $k\' = 2k$.',
        hi: '$k \\propto 1/L$ होने से प्रत्येक आधे भाग का नियतांक $2k$ होगा।',
      },
    },
    shortcuts: {
      en: ['Pendulum in horizontal acceleration a: g_eff = √(g² + a²). Pendulum in lift moving down at a: g_eff = g - a.'],
      hi: ['क्षैतिज त्वरण a वाली गाड़ी में g_eff = √(g² + a²)।'],
    },
    commonMistakes: {
      en: ['Thinking spring period changes when taken to Moon or placed vertically on Earth!'],
      hi: ['स्प्रिंग को ऊर्ध्वाधर लटकाने या चंद्रमा पर ले जाने पर आवर्तकाल बदलता मान लेना (नहीं बदलता)।'],
    },
    specialCases: {
      en: ['If pendulum length is comparable to Earth radius R (e.g. infinite L): T = 2π√[1 / (g(1/L + 1/R))], max T = 84.6 min!'],
      hi: ['अनंत लंबाई के सरल लोलक का आवर्तकाल 2π√(R/g) ≈ 84.6 मिनट होता है।'],
    },
    relatedFormulaIds: ['f-04-03', 'f-10-06'],
  },
  {
    id: 'f-10-04',
    chapterId: 'unit-10',
    topic: { en: 'Progressive Waves', hi: 'प्रगामी तरंगें' },
    name: { en: 'Wave Equation, Speed & String Wave Velocity', hi: 'प्रगामी तरंग समीकरण, तरंग चाल व डोरी में चाल' },
    latex: 'y = A\\sin(\\omega t - kx), \\quad v = f\\lambda = \\frac{\\omega}{k}, \\quad v_{\\text{string}} = \\sqrt{\\frac{T}{\\mu}}, \\quad v_{\\text{sound}} = \\sqrt{\\frac{\\gamma RT}{M}}',
    plainText: 'y = A sin(ωt - kx); v = ω/k = fλ; v_string = √(T/μ); v_sound = √(γRT/M)',
    explanation: {
      en: 'A travelling wave moving in +x direction has opposite signs between ωt and kx. Wave velocity equals ω/k. Transverse wave speed on a taut string depends on tension T and linear mass density μ = m/L.',
      hi: '+x दिशा में चलती प्रगामी तरंग में ωt और kx के चिन्ह विपरीत होते हैं। तरंग चाल ω/k होती है। तनी डोरी में अनुप्रस्थ तरंग चाल √(T/μ) व गैस में ध्वनि की चाल √(γRT/M) होती है।',
    },
    variables: [
      { symbol: 'y, A, x, t', meaning: { en: 'Transverse displacement, amplitude, position & time', hi: 'विस्थापन, आयाम, स्थिति व समय' }, unit: 'm, m, m, s' },
      { symbol: '\\omega, k, f, \\lambda', meaning: { en: 'Angular frequency, wave number (2π/λ), frequency & wavelength', hi: 'कोणीय आवृत्ति, तरंग संचरण नियतांक, आवृत्ति व तरंगदैर्ध्य' }, unit: 'rad/s, m⁻¹, Hz, m' },
      { symbol: 'v, T, \\mu', meaning: { en: 'Wave speed, string tension & linear mass density (m/L)', hi: 'तरंग चाल, डोरी तनाव व रैखिक द्रव्यमान घनत्व' }, unit: 'm/s, N, kg/m' },
      { symbol: '\\gamma, R, T_{\\text{abs}}, M', meaning: { en: 'Adiabatic ratio, gas const (8.314 J/(mol·K)), Kelvin temp & molar mass', hi: 'रुद्धोष्म अनुपात, गैस नियतांक (8.314), परम ताप व मोलर द्रव्यमान' }, unit: 'Dimless, J/(mol·K), K, kg/mol' },
    ],
    siUnit: 'm/s (v)',
    dimensionalFormula: '[M^0 L^1 T^-1]',
    conditionsOfApplicability: {
      en: 'Valid for non-dispersive linear harmonic waves; Laplace sound formula √(γRT/M) models sound propagation as adiabatic.',
      hi: 'अपरिक्षेपी रैखिक आवर्त तरंगों हेतु; ध्वनि चाल लाप्लास सूत्र रुद्धोष्म संचरण मानता है।',
    },
    whenToUse: {
      en: 'Extracting amplitude, wavelength, frequency, and velocity directly from y = A sin(ωt ± kx), and string/sound speed ratios.',
      hi: 'तरंग समीकरण से वेग/तरंगदैर्ध्य निकालने व डोरी/ध्वनि चाल के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'For wave $y = 0.005\\sin(80\\pi t - 4\\pi x)$, find the wave velocity ($x,y$ in m, $t$ in s).',
        hi: 'तरंग $y = 0.005\\sin(80\\pi t - 4\\pi x)$ की चाल ज्ञात कीजिए।',
      },
      solution: {
        en: '$\\omega = 80\\pi$, $k = 4\\pi \\implies v = \\frac{\\omega}{k} = \\frac{80\\pi}{4\\pi} = 20\\text{ m/s}$ along $+x$.',
        hi: '$v = \\omega / k = 80\\pi / 4\\pi = 20\\text{ m/s}$।',
      },
    },
    shortcuts: {
      en: ['Phase difference Δφ = (2π/λ) Δx = (2π/T) Δt. Maximum particle velocity v_p,max = ωA (distinct from wave speed ω/k!).'],
      hi: ['कण का अधिकतम वेग = ωA होता है, जबकि तरंग चाल = ω/k होती है।'],
    },
    commonMistakes: {
      en: ['Confusing particle velocity (dy/dt) with wave propagation speed (v = ω/k).'],
      hi: ['कण के वेग (ωA) और तरंग वेग (ω/k) में भ्रमित होना।'],
    },
    specialCases: {
      en: ['Speed of sound in air is independent of pressure at constant temperature!'],
      hi: ['नियत ताप पर गैस में ध्वनि की चाल दाब से स्वतंत्र होती है।'],
    },
    relatedFormulaIds: ['f-10-05', 'f-10-07'],
  },
  {
    id: 'f-10-05',
    chapterId: 'unit-10',
    topic: { en: 'Standing Waves & Beats', hi: 'अप्रगामी तरंगें व विस्पंद' },
    name: { en: 'Organ Pipes, Stretched String Harmonics & Beat Frequency', hi: 'ऑर्गन पाइप, डोरी के संनादी व विस्पंद आवृत्ति' },
    latex: 'f_{\\text{string}} = \\frac{n v}{2L}, \\quad f_{\\text{open}} = \\frac{n v}{2L} \\; (n=1,2,3..), \\quad f_{\\text{closed}} = \\frac{(2n-1)v}{4L} \\; (\\text{odd only}), \\quad f_{\\text{beat}} = |f_1 - f_2|',
    plainText: 'f_open = nv/(2L); f_closed = (2n-1)v/(4L) (odd harmonics); f_beat = |f₁ - f₂|',
    explanation: {
      en: 'Open organ pipes and stretched strings produce ALL harmonics (1:2:3:4...), whereas closed organ pipes (one end closed) produce ONLY odd harmonics (1:3:5...). Beats occur when two close frequencies interfere, with beat frequency |f1 - f2|.',
      hi: 'खुले ऑर्गन पाइप व डोरी में सभी संनादी (1:2:3...) बनते हैं, जबकि बंद ऑर्गन पाइप में केवल विषम संनादी (1:3:5...) बनते हैं। दो निकटवर्ती आवृत्तियों के अध्यारोपण से विस्पंद उत्पन्न होते हैं जिनकी आवृत्ति |f1 - f2| होती है।',
    },
    variables: [
      { symbol: 'f_{\\text{string}}, f_{\\text{open}}, f_{\\text{closed}}', meaning: { en: 'Harmonic frequencies of string, open & closed pipes', hi: 'डोरी, खुले व बंद ऑर्गन पाइप की आवृत्तियाँ' }, unit: 'Hz' },
      { symbol: 'n, L, v', meaning: { en: 'Harmonic integer (1,2,3..), length & wave speed', hi: 'संनादी संख्या n, लंबाई व तरंग चाल' }, unit: 'Int, m, m/s' },
      { symbol: 'f_{\\text{beat}}, f_1, f_2', meaning: { en: 'Beat frequency & frequencies of interfering waves', hi: 'विस्पंद आवृत्ति व दो तरंगों की आवृत्तियाँ' }, unit: 'Hz' },
    ],
    siUnit: 'Hz (s^-1)',
    dimensionalFormula: '[M^0 L^0 T^-1]',
    conditionsOfApplicability: {
      en: 'Beats are distinctly audible when |f1 - f2| ≤ 10 Hz; organ pipe formulas neglect end correction unless pipe radius r is explicitly given.',
      hi: 'स्पष्ट विस्पंद हेतु |f1 - f2| ≤ 10 Hz होना चाहिए; पाइप त्रिज्या न दी हो तो सिरा संशोधन नगण्य माना जाता है।',
    },
    whenToUse: {
      en: 'For open vs closed organ pipe frequencies, resonance tube experiments, and tuning fork waxing/filing beat problems.',
      hi: 'खुले व बंद ऑर्गन पाइप, अनुनाद नली तथा स्वरित्र द्विभुज के विस्पंद प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Two organ pipes (one open, one closed) of equal length $L$ have fundamental frequencies $f_o$ and $f_c$. Find ratio $f_o : f_c$.',
        hi: 'समान लंबाई $L$ के खुले व बंद ऑर्गन पाइप की मूल आवृत्तियों का अनुपात ज्ञात करें।',
      },
      solution: {
        en: '$f_o = \\frac{v}{2L}$ and $f_c = \\frac{v}{4L} \\implies f_o : f_c = 2 : 1$.',
        hi: '$f_o : f_c = (v/2L) : (v/4L) = 2 : 1$।',
      },
    },
    shortcuts: {
      en: ['Waxing/loading a tuning fork DECREASES its frequency; filing/polishing INCREASES its frequency!'],
      hi: ['स्वरित्र पर मोम लगाने से आवृत्ति घटती है, और रेतने (filing) से आवृत्ति बढ़ती है।'],
    },
    commonMistakes: {
      en: ['Writing 2nd overtone of closed pipe as 3f_1 (2nd overtone of closed pipe is 5f_1 — 5th harmonic!).'],
      hi: ['बंद पाइप का दूसरा अधिस्वरक (overtone) 3f₁ मान लेना (पहला अधिस्वरक 3f₁ और दूसरा 5f₁ होता है)।'],
    },
    specialCases: {
      en: ['With end correction e ≈ 0.6r: L_eff = L + e (closed) and L + 2e (open). Note: Doppler effect is deleted in current NEET syllabus.'],
      hi: ['सिरा संशोधन e जोड़ने पर बंद पाइप की प्रभावी लंबाई L+e और खुले की L+2e होती है।'],
    },
    relatedFormulaIds: ['f-10-04', 'f-20-02'],
  },
  {
    id: 'f-10-06',
    chapterId: 'unit-10',
    topic: { en: 'Spring Combinations & Reduced Mass', hi: 'स्प्रिंग संयोजन व समानित द्रव्यमान' },
    name: { en: 'Series/Parallel Springs & Two-Body Oscillator', hi: 'श्रेणी/समानांतर स्प्रिंग व द्वि-पिंड दोलक' },
    latex: '\\frac{1}{k_{\\text{series}}} = \\frac{1}{k_1} + \\frac{1}{k_2}, \\quad k_{\\text{parallel}} = k_1 + k_2, \\quad T = 2\\pi\\sqrt{\\frac{\\mu}{k}}, \\; \\mu = \\frac{m_1 m_2}{m_1 + m_2}',
    plainText: '1/k_series = 1/k₁ + 1/k₂; k_parallel = k₁ + k₂; T = 2π√(μ/k)',
    explanation: {
      en: 'Springs in series share the same tension (1/k_eq = 1/k1 + 1/k2), while springs on opposite sides or side-by-side displacing together are in parallel (k_eq = k1 + k2). Two masses m1, m2 joined by a single spring oscillate with reduced mass μ.',
      hi: 'श्रेणी क्रम की स्प्रिंगों में तनाव समान रहता है (1/k_eq = 1/k1 + 1/k2), जबकि समानांतर में k_eq = k1 + k2 होता है। एक स्प्रिंग से जुड़े दो द्रव्यमान समानित द्रव्यमान μ से दोलन करते हैं।',
    },
    variables: [
      { symbol: 'k_1, k_2, k_{\\text{series}}, k_{\\text{parallel}}', meaning: { en: 'Individual & equivalent series/parallel spring constants', hi: 'अलग व श्रेणी/समानांतर तुल्य स्प्रिंग नियतांक' }, unit: 'N/m' },
      { symbol: 'T, k', meaning: { en: 'Time period & connecting spring constant', hi: 'आवर्तकाल व स्प्रिंग नियतांक' }, unit: 's, N/m' },
      { symbol: '\\mu, m_1, m_2', meaning: { en: 'Reduced mass & masses of the two coupled bodies', hi: 'समानित द्रव्यमान व दोनों पिंडों के द्रव्यमान' }, unit: 'kg' },
    ],
    siUnit: 'N/m (k), s (T)',
    dimensionalFormula: '[M^1 L^0 T^-2] (k), [M^0 L^0 T^1] (T)',
    conditionsOfApplicability: {
      en: 'Applies to massless ideal springs obeying Hooke’s law; block attached between two fixed walls acts as parallel springs!',
      hi: 'भारहीन आदर्श स्प्रिंगों हेतु; दो दीवारों के बीच बंधे ब्लॉक के लिए स्प्रिंगें समानांतर (k₁+k₂) मानी जाती हैं।',
    },
    whenToUse: {
      en: 'For composite spring networks, blocks sandwiched between two springs, and diatomic vibrational/two-mass oscillations.',
      hi: 'दो स्प्रिंगों के बीच स्थित ब्लॉक तथा एक स्प्रिंग से जुड़े दो द्रव्यमानों के दोलन हेतु।',
    },
    example: {
      problem: {
        en: 'Two blocks of mass $m$ each are connected to opposite ends of a spring of constant $k$ on a smooth floor. Find time period.',
        hi: 'चिकनी सतह पर $k$ नियतांक की स्प्रिंग के दोनों सिरों से $m$ द्रव्यमान के दो ब्लॉक जुड़े हैं। आवर्तकाल ज्ञात करें।',
      },
      solution: {
        en: 'Reduced mass $\\mu = \\frac{m \\cdot m}{m + m} = \\frac{m}{2}$, so $T = 2\\pi\\sqrt{\\frac{m}{2k}}$.',
        hi: 'समानित द्रव्यमान $\\mu = m/2$, अतः $T = 2\\pi\\sqrt{\\frac{m}{2k}}$।',
      },
    },
    shortcuts: {
      en: ['If a block is attached between two springs anchored to walls on left and right, they are ALWAYS in PARALLEL: k_eq = k1 + k2!'],
      hi: ['यदि ब्लॉक के दोनों तरफ की स्प्रिंगें दीवारों से बंधी हों, तो वे सदैव समानांतर (k₁ + k₂) होती हैं।'],
    },
    commonMistakes: {
      en: ['Treating two springs on opposite sides of a block (both fixed to walls) as series instead of parallel!'],
      hi: ['ब्लॉक के दोनों ओर दीवार से जुड़ी स्प्रिंगों को श्रेणी में मान लेना (सही उत्तर k₁+k₂ है)।'],
    },
    specialCases: {
      en: ['Time period of liquid oscillating in a U-tube of total liquid column length L: T = 2π√(L/(2g)).'],
      hi: ['U-नली में L लंबाई के द्रव स्तंभ के दोलन का आवर्तकाल 2π√(L/2g) होता है।'],
    },
    relatedFormulaIds: ['f-10-03'],
  },
  {
    id: 'f-10-07',
    chapterId: 'unit-10',
    topic: { en: 'Superposition & Wave Reflection', hi: 'तरंगों का अध्यारोपण व परावर्तन' },
    name: { en: 'Wave Superposition, Phase Difference & Rigid/Free Reflection', hi: 'अध्यारोपण, कलांतर व दृढ़/मुक्त सिरे से परावर्तन' },
    latex: 'y = y_1 + y_2, \\quad \\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x, \\quad y_{\\text{rigid refl}} = -A\\sin(\\omega t + kx), \\quad y_{\\text{free refl}} = +A\\sin(\\omega t + kx)',
    plainText: 'y = y₁ + y₂; Δφ = (2π/λ)Δx; Rigid reflection adds π phase; Free reflection adds 0 phase',
    explanation: {
      en: 'By the principle of superposition, net displacement equals algebraic sum of overlapping waves. Reflection from a rigid (denser) boundary introduces a π rad (180°) phase reversal, whereas reflection from a free (rarer) boundary causes zero phase shift.',
      hi: 'अध्यारोपण सिद्धांत के अनुसार परिणामी विस्थापन सभी तरंगों के विस्थापनों का सदिश योग होता है। दृढ़ सिरे से परावर्तन में π रेडियन का कला परिवर्तन होता है जबकि मुक्त सिरे से परावर्तन में शून्य कला परिवर्तन होता है।',
    },
    variables: [
      { symbol: 'y, y_1, y_2', meaning: { en: 'Net resultant & individual wave displacements', hi: 'परिणामी व व्यक्तिगत तरंग विस्थापन' }, unit: 'm' },
      { symbol: '\\Delta\\phi, \\Delta x, \\lambda', meaning: { en: 'Phase difference, path difference & wavelength', hi: 'कलांतर, पथांतर व तरंगदैर्ध्य' }, unit: 'rad, m, m' },
      { symbol: 'A, \\omega, k, x, t', meaning: { en: 'Amplitude, angular freq, wave number, pos & time', hi: 'आयाम, कोणीय आवृत्ति, तरंग नियतांक, स्थिति व समय' }, unit: 'm, rad/s, m⁻¹, m, s' },
    ],
    siUnit: 'rad (Δφ), m (y)',
    dimensionalFormula: '[M^0 L^0 T^0] (Δφ), [M^0 L^1 T^0] (y)',
    conditionsOfApplicability: {
      en: 'Linear superposition holds strictly for small-amplitude waves in linear media; node forms at rigid boundary, antinode at free boundary.',
      hi: 'रैखिक माध्यम में छोटे आयाम की तरंगों हेतु मान्य; दृढ़ सिरे पर निस्पंद व मुक्त सिरे पर प्रस्पंद बनता है।',
    },
    whenToUse: {
      en: 'For converting path difference to phase difference, writing reflected wave equations, and standing wave node/antinode spacing.',
      hi: 'पथांतर को कलांतर में बदलने, परावर्तित तरंग समीकरण लिखने व निस्पंद-प्रस्पंद दूरी निकालने में।',
    },
    example: {
      problem: {
        en: 'An incident wave $y_i = A\\sin(\\omega t - kx)$ reflects from a rigid wall at $x = 0$. Write the reflected wave equation.',
        hi: 'तरंग $y_i = A\\sin(\\omega t - kx)$ एक दृढ़ दीवार ($x=0$) से परावर्तित होती है। परावर्तित तरंग का समीकरण लिखें।',
      },
      solution: {
        en: 'Direction reverses ($-kx \\to +kx$) and rigid end adds $\\pi$ phase ($\\sin(\\theta + \\pi) = -\\sin\\theta$): $y_r = -A\\sin(\\omega t + kx)$.',
        hi: 'दिशा पलटने व दृढ़ सिरे से $\\pi$ कलांतर के कारण $y_r = -A\\sin(\\omega t + kx)$।',
      },
    },
    shortcuts: {
      en: ['Distance between two consecutive nodes (or antinodes) = λ/2; between adjacent node and antinode = λ/4!'],
      hi: ['दो क्रमागत निस्पंदों के बीच दूरी λ/2 तथा निस्पंद-प्रस्पंद के बीच λ/4 होती है।'],
    },
    commonMistakes: {
      en: ['Adding π phase shift to reflection from a free open end (only rigid/fixed end flips sign!).'],
      hi: ['खुले/मुक्त सिरे से परावर्तन में भी तरंग का चिन्ह उलट देना।'],
    },
    specialCases: {
      en: ['Standing wave equation: y = 2A sin(kx) cos(ωt) has zero net energy transfer across nodes!'],
      hi: ['अप्रगामी तरंग y = 2A sin(kx) cos(ωt) में ऊर्जा का संचरण नहीं होता।'],
    },
    relatedFormulaIds: ['f-10-04', 'f-10-05'],
  },
];
