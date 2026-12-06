import { Formula } from '@/types/physics';

/**
 * Verified, deduplicated formulas extracted from Sarvam Career Institute Physics Modules:
 * - Module 1 (PDF pp. 5–267)
 * - Module 2 (PDF pp. 5–268)
 * - Module 3 (PDF pp. 5–34; remaining pages truncated in source input)
 */
export const PDF_BANK_M1_TO_M3: Formula[] = [
  // =========================================================================
  // MODULE 1 — BASIC MATHEMATICS & VECTORS (mapped to Unit 01 & Unit 02)
  // =========================================================================
  {
    id: 'f-pdf-01-01',
    chapterId: 'unit-01',
    topic: { en: 'Basic Mathematics for Physics', hi: 'भौतिकी के लिए आधारभूत गणित' },
    subtopic: { en: 'Logarithms & Base Change', hi: 'लघुगणक एवं आधार परिवर्तन' },
    name: {
      en: 'Logarithm Laws & Natural-to-Base-10 Conversion',
      hi: 'लघुगणक के नियम एवं प्राकृतिक-से-आधार-10 रूपांतरण',
    },
    latex: '\\log(mn) = \\log m + \\log n, \\quad \\log\\left(\\frac{m}{n}\\right) = \\log m - \\log n, \\quad \\ln x = 2.303\\,\\log_{10} x',
    plainText: 'log(mn) = log m + log n; log(m/n) = log m - log n; ln x = 2.303 log10(x)',
    equivalentForms: ['\\log(m^n) = n\\log m', '\\log 1 = 0'],
    explanation: {
      en: 'Logarithms convert products into sums and powers into scalar multiples. In thermodynamics, decay, and pH/decibel calculations, natural logarithms ($\\ln x = \\log_e x$) are converted to base-10 using the factor $2.303$.',
      hi: 'लघुगणक गुणनफल को योग में और घात को गुणक में बदलते हैं। ऊष्मागतिकी, रेडियोधर्मी क्षय और डेसिबल गणनाओं में प्राकृतिक लघुगणक ($\\ln x$) को आधार-10 में बदलने के लिए $2.303$ से गुणा किया जाता है।',
    },
    variables: [
      { symbol: 'm, n', meaning: { en: 'Positive real numbers', hi: 'धनात्मक वास्तविक संख्याएँ' }, unit: 'Dimensionless' },
      { symbol: '\\ln x', meaning: { en: 'Natural logarithm (base e)', hi: 'प्राकृतिक लघुगणक (आधार e)' }, unit: 'Dimensionless' },
      { symbol: '\\log_{10} x', meaning: { en: 'Common logarithm (base 10)', hi: 'सामान्य लघुगणक (आधार 10)' }, unit: 'Dimensionless' },
    ],
    siUnit: 'Dimensionless',
    dimensionalFormula: '[M⁰L⁰T⁰]',
    conditionsOfApplicability: {
      en: 'Arguments $m, n, x$ must be strictly positive ($> 0$).',
      hi: 'लघुगणक के भीतर की राशियाँ $m, n, x$ सदैव धनात्मक ($> 0$) होनी चाहिए।',
    },
    whenToUse: {
      en: 'Isothermal work, radioactive decay, RC/LR transient equations, and sound intensity level problems.',
      hi: 'समतापी कार्य, रेडियोधर्मी क्षय, RC/LR परिपथ और ध्वनि तीव्रता स्तर के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Evaluate $\\ln 3$ given $\\log_{10} 3 = 0.4771$.',
        hi: 'यदि $\\log_{10} 3 = 0.4771$ है, तो $\\ln 3$ का मान ज्ञात करें।',
      },
      solution: {
        en: '$\\ln 3 = 2.303 \\times 0.4771 \\approx 1.099 \\approx 1.1$.',
        hi: '$\\ln 3 = 2.303 \\times 0.4771 \\approx 1.099 \\approx 1.1$।',
      },
    },
    shortcuts: {
      en: ['Remember $\\ln 2 \\approx 0.693$, $\\ln 3 \\approx 1.099$, $\\log_{10} 2 \\approx 0.3010$.'],
      hi: ['याद रखें $\\ln 2 \\approx 0.693$, $\\ln 3 \\approx 1.099$, $\\log_{10} 2 \\approx 0.3010$।'],
    },
    commonMistakes: {
      en: ['Writing $\\log(m + n) = \\log m + \\log n$ (incorrect; sum inside log cannot be split).'],
      hi: ['$\\log(m + n) = \\log m + \\log n$ लिख देना (गलत; योग को अलग नहीं किया जा सकता)।'],
    },
    specialCases: {
      en: ['$\\log_a a = 1$ and $\\log_a 1 = 0$ for any base $a > 0, a \\neq 1$.'],
      hi: ['किसी भी आधार $a > 0, a \\neq 1$ के लिए $\\log_a a = 1$ और $\\log_a 1 = 0$।'],
    },
    relatedFormulaIds: ['f-08-02'],
    sourceModule: 'Module 1',
    sourcePdfPage: 6,
    sourceChapter: 'Basic Mathematics',
    sourceType: 'theory',
    verificationStatus: 'verified',
    syllabusStatus: 'supplementary-foundation',
  },
  {
    id: 'f-pdf-01-02',
    chapterId: 'unit-01',
    topic: { en: 'Basic Mathematics for Physics', hi: 'भौतिकी के लिए आधारभूत गणित' },
    subtopic: { en: 'Trigonometric Approximations & Extrema', hi: 'त्रिकोणमितीय सन्निकटन एवं चरम मान' },
    name: {
      en: 'Small Angle Approximation & Sinusoidal Linear Combination',
      hi: 'लघु कोण सन्निकटन एवं ज्या-कोज्या संयोजन',
    },
    latex: '\\sin\\theta \\approx \\theta, \\; \\tan\\theta \\approx \\theta, \\; \\cos\\theta \\approx 1 \\; (\\theta \\ll 1\\text{ rad}); \\quad |a\\sin\\theta + b\\cos\\theta| \\le \\sqrt{a^2 + b^2}',
    plainText: 'For small θ (in rad): sinθ ≈ θ, tanθ ≈ θ, cosθ ≈ 1; max(a sinθ + b cosθ) = √(a² + b²)',
    equivalentForms: ['a\\sin\\theta + b\\cos\\theta = \\sqrt{a^2+b^2}\\sin(\\theta + \\phi),\\; \\tan\\phi = \\frac{b}{a}'],
    explanation: {
      en: 'When $\\theta < 5^\\circ$ (converted to radians via $\\theta_{\\text{rad}} = \\theta^\\circ \\times \\frac{\\pi}{180}$), $\\sin\\theta$ and $\\tan\\theta$ equal $\\theta$ in radians. Also, any linear combination $a\\sin\\theta + b\\cos\\theta$ varies between $-\\sqrt{a^2+b^2}$ and $+\\sqrt{a^2+b^2}$.',
      hi: 'जब कोण $\\theta < 5^\\circ$ हो (रेडियन में $\\theta_{\\text{rad}} = \\theta^\\circ \\times \\frac{\\pi}{180}$), तो $\\sin\\theta \\approx \\theta$ और $\\tan\\theta \\approx \\theta$ होता है। साथ ही, $a\\sin\\theta + b\\cos\\theta$ का अधिकतम मान $\\sqrt{a^2+b^2}$ और न्यूनतम $-\\sqrt{a^2+b^2}$ होता है।',
    },
    variables: [
      { symbol: '\\theta', meaning: { en: 'Angle in radians', hi: 'रेडियन में कोण' }, unit: 'rad' },
      { symbol: 'a, b', meaning: { en: 'Real coefficients', hi: 'वास्तविक गुणांक' }, unit: 'Same as quantity' },
    ],
    siUnit: 'rad (dimensionless)',
    dimensionalFormula: '[M⁰L⁰T⁰]',
    conditionsOfApplicability: {
      en: 'Small-angle approximation requires $\\theta$ in radians and typically $\\theta \\lesssim 5^\\circ$.',
      hi: 'लघु कोण सन्निकटन के लिए $\\theta$ रेडियन में होना चाहिए और सामान्यतः $\\theta \\lesssim 5^\\circ$।',
    },
    whenToUse: {
      en: 'Simple pendulum SHM, Young’s double slit ($\\sin\\theta \\approx \\tan\\theta$), and finding maximum resultant of two orthogonal harmonic terms.',
      hi: 'सरल लोलक की सरल आवर्त गति, YDSE ($\\sin\\theta \\approx \\tan\\theta$) और दो ज्यावक्रीय पदों का अधिकतम मान निकालने में।',
    },
    example: {
      problem: {
        en: 'Find the maximum and minimum values of $y = 3\\sin x + 4\\cos x$.',
        hi: '$y = 3\\sin x + 4\\cos x$ का अधिकतम और न्यूनतम मान ज्ञात करें।',
      },
      solution: {
        en: '$y_{\\max} = \\sqrt{3^2 + 4^2} = 5$ and $y_{\\min} = -5$.',
        hi: '$y_{\\max} = \\sqrt{3^2 + 4^2} = 5$ तथा $y_{\\min} = -5$।',
      },
    },
    shortcuts: {
      en: ['Always convert degrees to radians before applying $\\sin\\theta \\approx \\theta$: $\\sin 1^\\circ \\approx \\pi/180 \\approx 0.0175$.'],
      hi: ['$\\sin\\theta \\approx \\theta$ लगाने से पहले डिग्री को रेडियन में बदलें: $\\sin 1^\\circ \\approx \\pi/180 \\approx 0.0175$।'],
    },
    commonMistakes: {
      en: ['Substituting $\\theta$ in degrees directly into $\\sin\\theta \\approx \\theta$.'],
      hi: ['कोण को रेडियन में बदले बिना सीधे डिग्री में $\\sin\\theta \\approx \\theta$ रख देना।'],
    },
    specialCases: {
      en: ['Second-order cosine expansion: $\\cos\\theta \\approx 1 - \\frac{\\theta^2}{2}$.'],
      hi: ['द्वितीय कोटि सन्निकटन: $\\cos\\theta \\approx 1 - \\frac{\\theta^2}{2}$।'],
    },
    relatedFormulaIds: ['f-10-03', 'f-16-04'],
    sourceModule: 'Module 1',
    sourcePdfPage: 12,
    sourceChapter: 'Basic Mathematics',
    sourceType: 'theory',
    verificationStatus: 'verified',
    syllabusStatus: 'supplementary-foundation',
  },
  {
    id: 'f-pdf-01-03',
    chapterId: 'unit-01',
    topic: { en: 'Basic Mathematics for Physics', hi: 'भौतिकी के लिए आधारभूत गणित' },
    subtopic: { en: 'Average of a Function (Integration)', hi: 'फलन का औसत मान (समाकलन)' },
    name: {
      en: 'Average Value of a Continuous Function over [a, b]',
      hi: 'अंतराल [a, b] पर सतत फलन का औसत मान',
    },
    latex: 'y_{\\text{avg}} = \\frac{\\int_a^b y\\,dx}{\\int_a^b dx} = \\frac{1}{b - a} \\int_a^b f(x)\\,dx',
    plainText: 'y_avg = (∫[a to b] y dx) / (b - a)',
    explanation: {
      en: 'The mean value of a continuously varying physical quantity $y = f(x)$ over an interval $[a, b]$ equals the area under the $y$-$x$ curve divided by the interval width $(b - a)$.',
      hi: 'अंतराल $[a, b]$ पर किसी सतत परिवर्ती भौतिक राशि $y = f(x)$ का औसत मान वक्र के नीचे के क्षेत्रफल को अंतराल की चौड़ाई $(b - a)$ से भाग देने पर प्राप्त होता है।',
    },
    variables: [
      { symbol: 'y_{\\text{avg}}', meaning: { en: 'Average value of f(x)', hi: 'f(x) का औसत मान' }, unit: 'Same as y' },
      { symbol: 'a, b', meaning: { en: 'Lower and upper limits', hi: 'निम्न एवं उच्च सीमाएँ' }, unit: 'Same as x' },
    ],
    siUnit: 'Same as y',
    dimensionalFormula: 'Same as [y]',
    conditionsOfApplicability: {
      en: '$f(x)$ must be integrable over $[a, b]$ with $b > a$.',
      hi: '$f(x)$ अंतराल $[a, b]$ पर समाकलनीय होना चाहिए और $b > a$।',
    },
    whenToUse: {
      en: 'Finding average AC current over half cycle, average velocity from $v(t)$, or average force over time/position.',
      hi: 'अर्ध-चक्र में औसत प्रत्यावर्ती धारा, $v(t)$ से औसत वेग या औसत बल ज्ञात करने में।',
    },
    example: {
      problem: {
        en: 'Find the average value of $y = \\sin x$ from $x = 0$ to $x = \\pi$.',
        hi: '$x = 0$ से $x = \\pi$ तक $y = \\sin x$ का औसत मान ज्ञात करें।',
      },
      solution: {
        en: '$y_{\\text{avg}} = \\frac{1}{\\pi - 0} \\int_0^\\pi \\sin x\\,dx = \\frac{1}{\\pi}[-\\cos x]_0^\\pi = \\frac{2}{\\pi}$.',
        hi: '$y_{\\text{avg}} = \\frac{1}{\\pi} \\int_0^\\pi \\sin x\\,dx = \\frac{2}{\\pi}$।',
      },
    },
    shortcuts: {
      en: ['Average of $\\sin\\theta$ or $\\cos\\theta$ over a full cycle $[0, 2\\pi]$ is $0$; over $[0, \\pi]$ for $\\sin\\theta$ is $2/\\pi$.'],
      hi: ['पूरे चक्र $[0, 2\\pi]$ पर $\\sin\\theta$ का औसत $0$ होता है; $[0, \\pi]$ पर $2/\\pi$ होता है।'],
    },
    commonMistakes: {
      en: ['Forgetting to divide the definite integral by $(b - a)$.'],
      hi: ['निश्चित समाकलन को $(b - a)$ से भाग देना भूल जाना।'],
    },
    specialCases: {
      en: ['RMS average uses $\\sqrt{\\frac{1}{b-a}\\int_a^b [f(x)]^2\\,dx}$.'],
      hi: ['RMS मान के लिए $\\sqrt{\\frac{1}{b-a}\\int_a^b [f(x)]^2\\,dx}$ का उपयोग होता है।'],
    },
    relatedFormulaIds: ['f-14-04'],
    sourceModule: 'Module 1',
    sourcePdfPage: 22,
    sourceChapter: 'Basic Mathematics',
    sourceType: 'theory',
    verificationStatus: 'verified',
    syllabusStatus: 'supplementary-foundation',
  },

  // =========================================================================
  // MODULE 1 — VECTORS & KINEMATICS (mapped to Unit 02)
  // =========================================================================
  {
    id: 'f-pdf-02-01',
    chapterId: 'unit-02',
    topic: { en: 'Vectors', hi: 'सदिश' },
    subtopic: { en: 'Equal-Magnitude Vector Resultants', hi: 'समान परिमाण वाले सदिशों का परिणामी' },
    name: {
      en: 'Addition & Subtraction of Equal-Magnitude Vectors',
      hi: 'समान परिमाण के दो सदिशों का योग एवं अंतर',
    },
    latex: 'R = |\\vec{A} + \\vec{B}| = 2A_0 \\cos\\left(\\frac{\\theta}{2}\\right), \\qquad S = |\\vec{A} - \\vec{B}| = 2A_0 \\sin\\left(\\frac{\\theta}{2}\\right)',
    plainText: 'For |A| = |B| = A₀ at angle θ: |A + B| = 2A₀ cos(θ/2); |A - B| = 2A₀ sin(θ/2)',
    equivalentForms: ['|\\hat{a} + \\hat{b}| = 2\\cos(\\theta/2)', '|\\hat{a} - \\hat{b}| = 2\\sin(\\theta/2)'],
    explanation: {
      en: 'When two vectors have equal magnitude $A_0$ and angle $\\theta$ between them, the magnitude of their sum simplifies to $2A_0\\cos(\\theta/2)$ (bisecting the angle) and their difference simplifies to $2A_0\\sin(\\theta/2)$.',
      hi: 'जब समान परिमाण $A_0$ वाले दो सदिशों के बीच कोण $\\theta$ हो, तो उनके योग का परिमाण $2A_0\\cos(\\theta/2)$ तथा अंतर का परिमाण $2A_0\\sin(\\theta/2)$ होता है।',
    },
    variables: [
      { symbol: 'A_0', meaning: { en: 'Common magnitude of both vectors', hi: 'दोनों सदिशों का समान परिमाण' }, unit: 'Same as vector' },
      { symbol: '\\theta', meaning: { en: 'Angle between the two vectors', hi: 'दोनों सदिशों के बीच का कोण' }, unit: 'rad or deg' },
    ],
    siUnit: 'Same as vector',
    dimensionalFormula: 'Same as vector',
    conditionsOfApplicability: {
      en: 'Valid only when $|\\vec{A}| = |\\vec{B}| = A_0$.',
      hi: 'केवल तभी मान्य जब $|\\vec{A}| = |\\vec{B}| = A_0$ हो।',
    },
    whenToUse: {
      en: 'Change in velocity in uniform circular motion ($|\\Delta\\vec{v}| = 2v\\sin(\\theta/2)$), unit vector problems, and symmetric force addition.',
      hi: 'एकसमान वृत्तीय गति में वेग परिवर्तन ($|\\Delta\\vec{v}| = 2v\\sin(\\theta/2)$) और इकाई सदिश प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If the sum of two unit vectors is a unit vector, find the magnitude of their difference.',
        hi: 'यदि दो इकाई सदिशों का योग भी एक इकाई सदिश है, तो उनके अंतर का परिमाण ज्ञात करें।',
      },
      solution: {
        en: '$2\\cos(\\theta/2) = 1 \\Rightarrow \\theta/2 = 60^\\circ \\Rightarrow \\theta = 120^\\circ$. Then $|\\hat{a} - \\hat{b}| = 2\\sin 60^\\circ = \\sqrt{3}$.',
        hi: '$2\\cos(\\theta/2) = 1 \\Rightarrow \\theta = 120^\\circ$। अतः $|\\hat{a} - \\hat{b}| = 2\\sin 60^\\circ = \\sqrt{3}$।',
      },
    },
    shortcuts: {
      en: ['At $\\theta = 120^\\circ$, $|\\vec{A} + \\vec{B}| = A_0$; at $\\theta = 60^\\circ$, $|\\vec{A} - \\vec{B}| = A_0$.'],
      hi: ['$\\theta = 120^\\circ$ पर $|\\vec{A} + \\vec{B}| = A_0$ और $\\theta = 60^\\circ$ पर $|\\vec{A} - \\vec{B}| = A_0$ होता है।'],
    },
    commonMistakes: {
      en: ['Using $\\cos\\theta$ instead of $\\cos(\\theta/2)$ in the half-angle formula.'],
      hi: ['अर्ध-कोण सूत्र में $\\cos(\\theta/2)$ के स्थान पर $\\cos\\theta$ लिख देना।'],
    },
    specialCases: {
      en: ['If $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$, then $\\theta = 90^\\circ$.'],
      hi: ['यदि $|\\vec{A} + \\vec{B}| = |\\vec{A} - \\vec{B}|$ हो, तो $\\theta = 90^\\circ$।'],
    },
    relatedFormulaIds: ['f-02-04'],
    sourceModule: 'Module 1',
    sourcePdfPage: 38,
    sourceChapter: 'Vectors',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-02-02',
    chapterId: 'unit-02',
    topic: { en: 'Vectors', hi: 'सदिश' },
    subtopic: { en: '3D Components & Direction Cosines', hi: 'त्रिविमीय घटक एवं दिक्-कोज्या' },
    name: {
      en: 'Direction Cosines Identity in 3D Space',
      hi: 'त्रिविमीय सदिश की दिक्-कोज्या सर्वसमिका',
    },
    latex: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1, \\qquad \\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2',
    plainText: 'cos²α + cos²β + cos²γ = 1; sin²α + sin²β + sin²γ = 2',
    equivalentForms: ['l^2 + m^2 + n^2 = 1', '\\cos\\alpha = \\frac{A_x}{A},\\; \\cos\\beta = \\frac{A_y}{A},\\; \\cos\\gamma = \\frac{A_z}{A}'],
    explanation: {
      en: 'If a vector $\\vec{A} = A_x\\hat{i} + A_y\\hat{j} + A_z\\hat{k}$ makes angles $\\alpha, \\beta, \\gamma$ with the $+x, +y, +z$ axes respectively, the sum of squares of its direction cosines is always $1$.',
      hi: 'यदि कोई सदिश $\\vec{A}$ क्रमशः $+x, +y, +z$ अक्षों से $\\alpha, \\beta, \\gamma$ कोण बनाता है, तो उसकी दिक्-कोज्याओं के वर्गों का योग सदैव $1$ होता है।',
    },
    variables: [
      { symbol: '\\alpha, \\beta, \\gamma', meaning: { en: 'Angles with x, y, z axes', hi: 'x, y, z अक्षों से बने कोण' }, unit: 'rad or deg' },
      { symbol: 'A_x, A_y, A_z', meaning: { en: 'Rectangular components of A', hi: 'सदिश A के आयताकार घटक' }, unit: 'Same as A' },
    ],
    siUnit: 'Dimensionless',
    dimensionalFormula: '[M⁰L⁰T⁰]',
    conditionsOfApplicability: {
      en: 'Valid for any non-zero vector in 3D Cartesian coordinates.',
      hi: 'त्रिविमीय कार्तीय निर्देशांक में किसी भी अशून्य सदिश के लिए मान्य।',
    },
    whenToUse: {
      en: 'Finding the third axis angle when two axis angles are given, or verifying valid 3D angle triplets.',
      hi: 'जब दो अक्षों के कोण दिए हों और तीसरे अक्ष का कोण ज्ञात करना हो।',
    },
    example: {
      problem: {
        en: 'A vector makes $45^\\circ$ with the x-axis and $60^\\circ$ with the y-axis. Find its angle with the z-axis.',
        hi: 'एक सदिश x-अक्ष से $45^\\circ$ तथा y-अक्ष से $60^\\circ$ कोण बनाता है। z-अक्ष से इसका कोण ज्ञात करें।',
      },
      solution: {
        en: '$\\cos^2 45^\\circ + \\cos^2 60^\\circ + \\cos^2\\gamma = 1 \\Rightarrow \\frac{1}{2} + \\frac{1}{4} + \\cos^2\\gamma = 1 \\Rightarrow \\cos\\gamma = \\pm\\frac{1}{2} \\Rightarrow \\gamma = 60^\\circ$ or $120^\\circ$.',
        hi: '$\\frac{1}{2} + \\frac{1}{4} + \\cos^2\\gamma = 1 \\Rightarrow \\cos\\gamma = \\pm\\frac{1}{2} \\Rightarrow \\gamma = 60^\\circ$ या $120^\\circ$।',
      },
    },
    shortcuts: {
      en: ['Remember $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$ directly from $3 - (\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma) = 2$.'],
      hi: ['सीधे याद रखें: $\\sin^2\\alpha + \\sin^2\\beta + \\sin^2\\gamma = 2$।'],
    },
    commonMistakes: {
      en: ['Forgetting the obtuse angle solution ($180^\\circ - \\gamma$) when taking the square root.'],
      hi: ['वर्गमूल लेने पर अधिक कोण ($180^\\circ - \\gamma$) वाले उत्तर को भूल जाना।'],
    },
    specialCases: {
      en: ['If a vector makes equal angles with all three axes, $\\cos\\alpha = \\frac{1}{\\sqrt{3}}$ ($\\alpha \\approx 54.7^\\circ$).'],
      hi: ['यदि सदिश तीनों अक्षों से समान कोण बनाए, तो $\\cos\\alpha = \\frac{1}{\\sqrt{3}}$ ($\\alpha \\approx 54.7^\\circ$)।'],
    },
    relatedFormulaIds: ['f-02-04'],
    sourceModule: 'Module 1',
    sourcePdfPage: 43,
    sourceChapter: 'Vectors',
    sourceType: 'theory',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-02-03',
    chapterId: 'unit-02',
    topic: { en: 'Motion in a Straight Line', hi: 'सरल रेखा में गति' },
    subtopic: { en: 'Average Speed & Free-Fall Ratios', hi: 'औसत चाल एवं मुक्त पतन अनुपात' },
    name: {
      en: 'Harmonic Mean Average Speed & Galileo’s Odd Numbers Law',
      hi: 'हरात्मक माध्य औसत चाल एवं गैलीलियो का विषम संख्या नियम',
    },
    latex: 'v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2} \\; (\\text{equal distances}); \\qquad s_1 : s_2 : s_3 = 1 : 3 : 5 \\; (u=0,\\; a=\\text{const})',
    plainText: 'v_avg = 2v1v2/(v1 + v2) for equal distances; s1:s2:s3 = 1:3:5 for equal time intervals from rest',
    equivalentForms: ['v_{\\text{avg}} = \\frac{v_1 + v_2}{2} \\; (\\text{equal time intervals})', 'h_1 : h_2 : h_3 = 1 : 4 : 9 \\; (\\text{total distance in } t, 2t, 3t)'],
    explanation: {
      en: 'When a body covers two equal distances with speeds $v_1$ and $v_2$, its average speed is the harmonic mean. When starting from rest under constant acceleration (like free fall), distances covered in successive equal time intervals follow the odd-number ratio $1:3:5:\\dots$',
      hi: 'जब कोई कण समान दूरियाँ क्रमशः $v_1$ और $v_2$ चाल से तय करे, तो औसत चाल हरात्मक माध्य होती है। विराम से नियत त्वरण के अंतर्गत समान समयांतरालों में तय दूरियाँ $1:3:5:\\dots$ के अनुपात में होती हैं।',
    },
    variables: [
      { symbol: 'v_1, v_2', meaning: { en: 'Speeds in first and second halves', hi: 'प्रथम एवं द्वितीय भाग में चालें' }, unit: 'm/s' },
      { symbol: 's_1, s_2, s_3', meaning: { en: 'Displacements in successive equal intervals', hi: 'क्रमिक समान समयांतरालों में विस्थापन' }, unit: 'm' },
    ],
    siUnit: 'm/s (average speed)',
    dimensionalFormula: '[M⁰L¹T⁻¹]',
    conditionsOfApplicability: {
      en: 'Harmonic mean applies to equal distances; $1:3:5$ ratio applies when $u = 0$ and acceleration is constant.',
      hi: 'हरात्मक माध्य समान दूरियों के लिए तथा $1:3:5$ अनुपात $u = 0$ और नियत त्वरण के लिए मान्य है।',
    },
    whenToUse: {
      en: 'Half-distance speed problems, freely falling drops/stones, and stopping-distance ratio questions.',
      hi: 'आधी-दूरी चाल प्रश्नों और मुक्त पतन में क्रमिक सेकंडों की दूरी वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A car travels half the distance at $40\\text{ km/h}$ and the remaining half at $60\\text{ km/h}$. Find its average speed.',
        hi: 'एक कार आधी दूरी $40\\text{ km/h}$ से तथा शेष आधी $60\\text{ km/h}$ से तय करती है। औसत चाल ज्ञात करें।',
      },
      solution: {
        en: '$v_{\\text{avg}} = \\frac{2 \\times 40 \\times 60}{40 + 60} = \\frac{4800}{100} = 48\\text{ km/h}$.',
        hi: '$v_{\\text{avg}} = \\frac{2 \\times 40 \\times 60}{40 + 60} = 48\\text{ km/h}$।',
      },
    },
    shortcuts: {
      en: ['Average speed for equal distances is always less than the arithmetic mean $(v_1+v_2)/2$ (for $v_1 \\neq v_2$).'],
      hi: ['समान दूरियों के लिए औसत चाल सदैव समांतर माध्य $(v_1+v_2)/2$ से कम होती है ($v_1 \\neq v_2$)।'],
    },
    commonMistakes: {
      en: ['Taking $(v_1 + v_2)/2$ when equal distances (not equal times) are given.'],
      hi: ['समान दूरी दिए होने पर भी गलती से $(v_1 + v_2)/2$ लगा देना।'],
    },
    specialCases: {
      en: ['For $n$ equal distances: $\\frac{n}{v_{\\text{avg}}} = \\frac{1}{v_1} + \\frac{1}{v_2} + \\dots + \\frac{1}{v_n}$.'],
      hi: ['$n$ समान दूरियों के लिए: $\\frac{n}{v_{\\text{avg}}} = \\sum_{i=1}^n \\frac{1}{v_i}$।'],
    },
    relatedFormulaIds: ['f-02-01', 'f-02-03'],
    sourceModule: 'Module 1',
    sourcePdfPage: 105,
    sourceChapter: 'Motion in a Straight Line',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-02-04',
    chapterId: 'unit-02',
    topic: { en: 'Motion in a Plane', hi: 'समतल में गति' },
    subtopic: { en: 'Projectile Range & Trajectory Forms', hi: 'प्रक्षेप्य परास एवं प्रक्षेप-पथ रूप' },
    name: {
      en: 'Projectile Trajectory in Terms of Range & R = H Condition',
      hi: 'परास के पदों में प्रक्षेप-पथ तथा R = H की शर्त',
    },
    latex: 'y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right); \\qquad \\frac{H}{R} = \\frac{\\tan\\theta}{4} \\implies R = H \\text{ at } \\theta = \\tan^{-1}(4) \\approx 76^\\circ',
    plainText: 'y = x tanθ (1 - x/R); H/R = tanθ / 4; R = H when tanθ = 4',
    equivalentForms: ['y = x\\tan\\theta - \\frac{g x^2}{2u^2\\cos^2\\theta}', 'R_{\\max} = \\frac{u^2}{g} \\; (\\theta = 45^\\circ), \\quad H = \\frac{R_{\\max}}{4}'],
    explanation: {
      en: 'Expressing the parabolic trajectory using horizontal range $R$ eliminates $u$ and $g$, making it ideal when $x, y$, and $R$ are known. Also, the ratio of maximum height $H$ to range $R$ depends solely on launch angle $\\theta$.',
      hi: 'क्षैतिज परास $R$ के पदों में प्रक्षेप-पथ समीकरण $u$ और $g$ को हटा देता है। साथ ही, अधिकतम ऊँचाई $H$ और परास $R$ का अनुपात केवल प्रक्षेपण कोण $\\theta$ पर निर्भर करता है।',
    },
    variables: [
      { symbol: 'x, y', meaning: { en: 'Horizontal and vertical coordinates', hi: 'क्षैतिज एवं ऊर्ध्वाधर निर्देशांक' }, unit: 'm' },
      { symbol: 'R', meaning: { en: 'Horizontal range on level ground', hi: 'समतल पर क्षैतिज परास' }, unit: 'm' },
      { symbol: 'H', meaning: { en: 'Maximum height reached', hi: 'अधिकतम ऊँचाई' }, unit: 'm' },
      { symbol: '\\theta', meaning: { en: 'Angle of projection with horizontal', hi: 'क्षैतिज से प्रक्षेपण कोण' }, unit: 'deg or rad' },
    ],
    siUnit: 'm',
    dimensionalFormula: '[M⁰L¹T⁰]',
    conditionsOfApplicability: {
      en: 'Ground-to-ground projection with negligible air resistance and uniform $g$.',
      hi: 'वायु प्रतिरोध नगण्य होने और एकसमान $g$ के अंतर्गत समतल-से-समतल प्रक्षेपण।',
    },
    whenToUse: {
      en: 'When a projectile just clears a wall at $(x, y)$ and lands at distance $R$, or when $R = nH$ is given.',
      hi: 'जब प्रक्षेप्य $(x, y)$ दीवार को पार करके $R$ दूरी पर गिरे, या जब $R = nH$ दिया हो।',
    },
    example: {
      problem: {
        en: 'A ball thrown at angle $\\theta$ passes through $(4\\text{ m}, 4\\text{ m})$ and lands $14\\text{ m}$ further. Find $\\tan\\theta$.',
        hi: 'एक गेंद $(4\\text{ m}, 4\\text{ m})$ से गुजरती है और उससे $14\\text{ m}$ आगे गिरती है। $\\tan\\theta$ ज्ञात करें।',
      },
      solution: {
        en: 'Total range $R = 4 + 14 = 18\\text{ m}$. Using $y = x\\tan\\theta(1 - x/R)$: $4 = 4\\tan\\theta(1 - 4/18) \\Rightarrow \\tan\\theta = \\frac{9}{7}$.',
        hi: '$R = 4 + 14 = 18\\text{ m}$। $4 = 4\\tan\\theta(1 - 4/18) \\Rightarrow \\tan\\theta = \\frac{9}{7}$।',
      },
    },
    shortcuts: {
      en: ['If $R = nH$, then $\\tan\\theta = 4/n$. For $R = H$, $\\tan\\theta = 4$.'],
      hi: ['यदि $R = nH$ हो, तो $\\tan\\theta = 4/n$। $R = H$ के लिए $\\tan\\theta = 4$।'],
    },
    commonMistakes: {
      en: ['Forgetting that $R$ is total horizontal distance from launch to landing, not distance beyond the obstacle.'],
      hi: ['बाधा के बाद की दूरी को ही गलती से कुल परास $R$ मान लेना।'],
    },
    specialCases: {
      en: ['Complementary angles $\\theta$ and $(90^\\circ - \\theta)$ give the same range $R$ for the same speed $u$.'],
      hi: ['पूरक कोणों $\\theta$ और $(90^\\circ - \\theta)$ पर समान चाल से परास $R$ समान रहता है।'],
    },
    relatedFormulaIds: ['f-02-05'],
    sourceModule: 'Module 1',
    sourcePdfPage: 134,
    sourceChapter: 'Motion in a Plane',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-02-05',
    chapterId: 'unit-02',
    topic: { en: 'Relative Motion in 2D', hi: 'द्विविमीय सापेक्ष गति' },
    subtopic: { en: 'River-Boat Drift & Rain-Man', hi: 'नदी-नाव विस्थापन एवं वर्षा-व्यक्ति' },
    name: {
      en: 'River-Boat Drift & Rain-Man Umbrella Angle',
      hi: 'नदी-नाव अपवाह एवं वर्षा में छाते का कोण',
    },
    latex: 'x_{\\text{drift}} = (v_r - v_{br}\\sin\\theta)\\,\\frac{d}{v_{br}\\cos\\theta}; \\qquad \\tan\\alpha = \\frac{v_m}{v_{\\text{rain}}} \\; (\\text{vertical rain})',
    plainText: 'Drift x = (v_r - v_br sinθ) * d / (v_br cosθ); Umbrella angle tanα = v_m / v_rain',
    equivalentForms: ['t_{\\text{cross}} = \\frac{d}{v_{br}\\cos\\theta}', '\\sin\\theta_{\\text{zero drift}} = \\frac{v_r}{v_{br}} \\; (v_{br} > v_r)'],
    explanation: {
      en: 'When a boat heads at angle $\\theta$ upstream from the perpendicular to a river of width $d$, crossing time depends only on the perpendicular velocity $v_{br}\\cos\\theta$, while downstream drift is the net parallel velocity times crossing time. For vertical rain at $v_{\\text{rain}}$ and man moving at $v_m$, $\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m$ tilts the apparent rain by $\\alpha = \\tan^{-1}(v_m/v_{\\text{rain}})$ forward.',
      hi: 'नदी के लंब से धारा के विपरीत $\\theta$ कोण पर नाव चलाने पर पार करने का समय $d/(v_{br}\\cos\\theta)$ होता है। ऊर्ध्वाधर वर्षा में $v_m$ चाल से चलते व्यक्ति को छाता ऊर्ध्वाधर से $\\tan\\alpha = v_m/v_{\\text{rain}}$ कोण पर आगे की ओर झुकाना पड़ता है।',
    },
    variables: [
      { symbol: 'd', meaning: { en: 'Width of river', hi: 'नदी की चौड़ाई' }, unit: 'm' },
      { symbol: 'v_{br}', meaning: { en: 'Boat speed in still water', hi: 'शांत जल में नाव की चाल' }, unit: 'm/s' },
      { symbol: 'v_r', meaning: { en: 'River flow speed', hi: 'नदी के प्रवाह की चाल' }, unit: 'm/s' },
      { symbol: '\\theta', meaning: { en: 'Angle upstream from normal', hi: 'लंब से धारा के विपरीत कोण' }, unit: 'rad or deg' },
    ],
    siUnit: 'm (drift)',
    dimensionalFormula: '[M⁰L¹T⁰]',
    conditionsOfApplicability: {
      en: 'Uniform river velocity and constant boat speed relative to water.',
      hi: 'नदी का वेग और जल के सापेक्ष नाव की चाल नियत होनी चाहिए।',
    },
    whenToUse: {
      en: 'Calculating drift in minimum-time crossing ($\\theta = 0 \\Rightarrow x = v_r d / v_{br}$) or zero-drift angle.',
      hi: 'न्यूनतम समय में नदी पार करने पर अपवाह ($x = v_r d / v_{br}$) या शून्य-अपवाह कोण निकालने में।',
    },
    example: {
      problem: {
        en: 'A boat moves at $10\\text{ m/s}$ perpendicular to a $400\\text{ m}$ wide river flowing at $2\\text{ m/s}$. Find the drift.',
        hi: 'एक नाव $2\\text{ m/s}$ से बहती $400\\text{ m}$ चौड़ी नदी को लंबवत $10\\text{ m/s}$ से पार करती है। अपवाह ज्ञात करें।',
      },
      solution: {
        en: 'Crossing time $t = 400/10 = 40\\text{ s}$. Drift $x = 2 \\times 40 = 80\\text{ m}$.',
        hi: 'समय $t = 400/10 = 40\\text{ s}$। अपवाह $x = 2 \\times 40 = 80\\text{ m}$।',
      },
    },
    shortcuts: {
      en: ['If $v_r > v_{br}$, zero drift is impossible; minimum drift occurs when $\\sin\\theta = v_{br}/v_r$.'],
      hi: ['यदि $v_r > v_{br}$ हो, तो शून्य अपवाह असंभव है; न्यूनतम अपवाह $\\sin\\theta = v_{br}/v_r$ पर होता है।'],
    },
    commonMistakes: {
      en: ['Confusing angle $\\theta$ measured from the river bank with angle measured from the normal.'],
      hi: ['नदी के किनारे से मापे गए कोण और लंब से मापे गए कोण में भ्रम करना।'],
    },
    specialCases: {
      en: ['For minimum time, $\\theta = 0^\\circ$ (swim perpendicular to current).'],
      hi: ['न्यूनतम समय के लिए $\\theta = 0^\\circ$ (धारा के लंबवत तैरें)।'],
    },
    relatedFormulaIds: ['f-02-07'],
    sourceModule: 'Module 1',
    sourcePdfPage: 151,
    sourceChapter: 'Motion in a Plane',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },

  // =========================================================================
  // MODULE 1 & 2 — LAWS OF MOTION, FRICTION & CIRCULAR MOTION (Unit 03)
  // =========================================================================
  {
    id: 'f-pdf-03-01',
    chapterId: 'unit-03',
    topic: { en: 'Pseudo Force & Non-Inertial Frames', hi: 'छद्म बल एवं अजड़त्वीय फ्रेम' },
    subtopic: { en: 'Block on Accelerating Wedge', hi: 'त्वरित वेज पर गुटका' },
    name: {
      en: 'Acceleration of Wedge to Keep Block Stationary',
      hi: 'वेज पर गुटके को स्थिर रखने हेतु आवश्यक त्वरण',
    },
    latex: 'a = g\\tan\\theta, \\qquad F_{\\text{ext}} = (M + m)g\\tan\\theta',
    plainText: 'a = g tanθ; F_ext = (M + m)g tanθ',
    equivalentForms: ['N = \\frac{mg}{\\cos\\theta}'],
    explanation: {
      en: 'In the non-inertial frame of a smooth wedge of mass $M$ and angle $\\theta$ accelerating horizontally with $a$, a block of mass $m$ experiences a horizontal pseudo force $ma$. Balance along the incline gives $ma\\cos\\theta = mg\\sin\\theta \\Rightarrow a = g\\tan\\theta$.',
      hi: 'क्षैतिज त्वरण $a$ से गतिमान चिकने वेज (कोण $\\theta$) के फ्रेम में गुटके पर छद्म बल $ma$ लगता है। आनत तल के अनुदिश संतुलन से $ma\\cos\\theta = mg\\sin\\theta \\Rightarrow a = g\\tan\\theta$।',
    },
    variables: [
      { symbol: 'a', meaning: { en: 'Horizontal acceleration of wedge', hi: 'वेज का क्षैतिज त्वरण' }, unit: 'm/s²' },
      { symbol: '\\theta', meaning: { en: 'Inclination angle of wedge', hi: 'वेज का आनति कोण' }, unit: 'rad or deg' },
      { symbol: 'M, m', meaning: { en: 'Masses of wedge and block', hi: 'वेज तथा गुटके के द्रव्यमान' }, unit: 'kg' },
    ],
    siUnit: 'm/s²',
    dimensionalFormula: '[M⁰L¹T⁻²]',
    conditionsOfApplicability: {
      en: 'Smooth (frictionless) wedge-block interface and horizontal acceleration.',
      hi: 'वेज और गुटके के बीच घर्षण नगण्य तथा त्वरण क्षैतिज होना चाहिए।',
    },
    whenToUse: {
      en: 'Block-on-wedge problems or pendulum hanging in an accelerating car ($\\tan\\theta = a/g$).',
      hi: 'वेज-गुटका प्रश्नों या त्वरित कार में लटके लोलक ($\\tan\\theta = a/g$) के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A smooth wedge of angle $37^\\circ$ and mass $4\\text{ kg}$ carries a $1\\text{ kg}$ block. What horizontal force keeps the block stationary on the wedge?',
        hi: '$37^\\circ$ कोण वाले $4\\text{ kg}$ वेज पर $1\\text{ kg}$ का गुटका रखा है। गुटके को स्थिर रखने हेतु कितना क्षैतिज बल चाहिए?',
      },
      solution: {
        en: '$F = (4 + 1) \\times 10 \\times \\tan 37^\\circ = 50 \\times \\frac{3}{4} = 37.5\\text{ N}$.',
        hi: '$F = (4 + 1) \\times 10 \\times \\frac{3}{4} = 37.5\\text{ N}$।',
      },
    },
    shortcuts: {
      en: ['If the wedge accelerates in the opposite direction, the block slides down even faster; $N = mg/\\cos\\theta$ holds at equilibrium.'],
      hi: ['संतुलन की स्थिति में अभिलंब प्रतिक्रिया $N = mg/\\cos\\theta$ होती है।'],
    },
    commonMistakes: {
      en: ['Writing $N = mg\\cos\\theta$ instead of $N = mg/\\cos\\theta$ when horizontal pseudo force is present.'],
      hi: ['क्षैतिज छद्म बल की उपस्थिति में भी गलती से $N = mg\\cos\\theta$ लिख देना।'],
    },
    specialCases: {
      en: ['For a pendulum bob in an accelerating car, string tension is $T = m\\sqrt{g^2 + a^2}$.'],
      hi: ['त्वरित कार में लटके लोलक की डोरी में तनाव $T = m\\sqrt{g^2 + a^2}$ होता है।'],
    },
    relatedFormulaIds: ['f-03-02'],
    sourceModule: 'Module 1',
    sourcePdfPage: 210,
    sourceChapter: 'Laws of Motion and Friction',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-03-02',
    chapterId: 'unit-03',
    topic: { en: 'Friction', hi: 'घर्षण' },
    subtopic: { en: 'Hanging Chain & Pulling vs Pushing', hi: 'लटकती जंजीर एवं खींचना बनाम धकेलना' },
    name: {
      en: 'Maximum Hanging Chain Length on Rough Table',
      hi: 'खुरदरी मेज से लटकती जंजीर की अधिकतम लंबाई',
    },
    latex: 'y_{\\max} = \\frac{\\mu L}{1 + \\mu}, \\qquad \\text{Pulling force: } F = \\frac{\\mu mg}{\\cos\\theta + \\mu\\sin\\theta}',
    plainText: 'Max hanging length y_max = μL / (1 + μ); Pulling force at angle θ: F = μmg / (cosθ + μ sinθ)',
    equivalentForms: ['\\text{Minimum force to move block: } F_{\\min} = \\frac{\\mu mg}{\\sqrt{1 + \\mu^2}}'],
    explanation: {
      en: 'For a uniform chain of length $L$ on a rough table (coefficient $\\mu$), the maximum hanging fraction before slipping is $\\mu/(1+\\mu)$. Pulling a block upward at angle $\\theta$ reduces normal reaction ($N = mg - F\\sin\\theta$), making pulling easier than pushing.',
      hi: 'खुरदरी मेज पर रखी $L$ लंबाई की समान जंजीर का अधिकतम $\\frac{\\mu L}{1+\\mu}$ भाग बिना फिसले लटक सकता है। किसी गुटके को $\\theta$ कोण पर ऊपर खींचने से अभिलंब प्रतिक्रिया घटती है, इसलिए खींचना धकेलने से आसान होता है।',
    },
    variables: [
      { symbol: 'L', meaning: { en: 'Total length of uniform chain', hi: 'जंजीर की कुल लंबाई' }, unit: 'm' },
      { symbol: '\\mu', meaning: { en: 'Coefficient of static friction', hi: 'स्थैतिक घर्षण गुणांक' }, unit: 'Dimensionless' },
      { symbol: 'y_{\\max}', meaning: { en: 'Maximum hanging length', hi: 'अधिकतम लटकती लंबाई' }, unit: 'm' },
    ],
    siUnit: 'm',
    dimensionalFormula: '[M⁰L¹T⁰]',
    conditionsOfApplicability: {
      en: 'Uniform linear mass density chain and uniform friction coefficient $\\mu$.',
      hi: 'एकसमान रैखिक द्रव्यमान घनत्व वाली जंजीर और समरूप घर्षण गुणांक $\\mu$।',
    },
    whenToUse: {
      en: 'Chain-over-table edge equilibrium and minimum force angle ($\tan\\theta = \\mu$) problems.',
      hi: 'मेज के किनारे से लटकती जंजीर और न्यूनतम बल के कोण ($\tan\\theta = \\mu$) वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If $\\mu = 0.25$ between a uniform chain of length $2\\text{ m}$ and a table, find the maximum hanging length.',
        hi: 'यदि $2\\text{ m}$ लंबी जंजीर और मेज के बीच $\\mu = 0.25$ है, तो अधिकतम लटकती लंबाई ज्ञात करें।',
      },
      solution: {
        en: '$y_{\\max} = \\frac{0.25 \\times 2}{1 + 0.25} = \\frac{0.5}{1.25} = 0.4\\text{ m}$.',
        hi: '$y_{\\max} = \\frac{0.25 \\times 2}{1.25} = 0.4\\text{ m}$।',
      },
    },
    shortcuts: {
      en: ['At $\\mu = 0.5$, $1/3$ of the chain can hang; at $\\mu = 1$, $1/2$ can hang.'],
      hi: ['$\\mu = 0.5$ पर $1/3$ भाग तथा $\\mu = 1$ पर $1/2$ भाग लटक सकता है।'],
    },
    commonMistakes: {
      en: ['Writing $y_{\\max} = \\mu L$ instead of $\\frac{\\mu L}{1+\\mu}$.'],
      hi: ['$\\frac{\\mu L}{1+\\mu}$ के स्थान पर गलती से $y_{\\max} = \\mu L$ लिख देना।'],
    },
    specialCases: {
      en: ['For pushing at angle $\\theta$ downward, $N = mg + F\\sin\\theta$, so $F = \\frac{\\mu mg}{\\cos\\theta - \\mu\\sin\\theta}$ (impossible if $\\cot\\theta \\le \\mu$).'],
      hi: ['नीचे की ओर धकेलने पर $F = \\frac{\\mu mg}{\\cos\\theta - \\mu\\sin\\theta}$ होता है।'],
    },
    relatedFormulaIds: ['f-03-04'],
    sourceModule: 'Module 1',
    sourcePdfPage: 218,
    sourceChapter: 'Laws of Motion and Friction',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-03-03',
    chapterId: 'unit-03',
    topic: { en: 'Circular Motion Dynamics', hi: 'वृत्तीय गति गतिकी' },
    subtopic: { en: 'Conical Pendulum & Cyclist Bending', hi: 'शंक्वाकार लोलक एवं साइकिल चालक का झुकना' },
    name: {
      en: 'Conical Pendulum Time Period & Cyclist Bending Angle',
      hi: 'शंक्वाकार लोलक का आवर्तकाल एवं साइकिल चालक का झुकाव कोण',
    },
    latex: 'T = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}; \\qquad \\tan\\theta = \\frac{v^2}{rg}',
    plainText: 'Conical pendulum T = 2π √(L cosθ / g); Cyclist leaning angle tanθ = v²/(rg)',
    equivalentForms: ['\\omega = \\sqrt{\\frac{g}{L\\cos\\theta}}', 'N\\cos\\alpha = mg,\\; N\\sin\\alpha = m\\omega^2 R\\sin\\alpha \\implies \\omega = \\sqrt{\\frac{g}{R\\cos\\alpha}}'],
    explanation: {
      en: 'In a conical pendulum of length $L$ making angle $\\theta$ with the vertical, $T\\sin\\theta = m\\omega^2 (L\\sin\\theta)$ and $T\\cos\\theta = mg$. Similarly, a cyclist turning at speed $v$ on radius $r$ leans inward by angle $\\theta = \\tan^{-1}(v^2/rg)$ so net torque about COM is zero.',
      hi: 'ऊर्ध्वाधर से $\\theta$ कोण पर घूमते $L$ लंबाई के शंक्वाकार लोलक का आवर्तकाल $2\\pi\\sqrt{L\\cos\\theta/g}$ होता है। इसी प्रकार $r$ त्रिज्या के मोड़ पर $v$ चाल से मुड़ता साइकिल चालक $\\tan\\theta = v^2/(rg)$ कोण से अंदर झुकता है।',
    },
    variables: [
      { symbol: 'L', meaning: { en: 'Length of pendulum string', hi: 'लोलक की डोरी की लंबाई' }, unit: 'm' },
      { symbol: '\\theta', meaning: { en: 'Semi-vertical cone angle / lean angle', hi: 'अर्ध-शीर्ष कोण / झुकाव कोण' }, unit: 'rad or deg' },
      { symbol: 'r', meaning: { en: 'Radius of circular path', hi: 'वृत्तीय पथ की त्रिज्या' }, unit: 'm' },
    ],
    siUnit: 's (time period)',
    dimensionalFormula: '[M⁰L⁰T¹]',
    conditionsOfApplicability: {
      en: 'Uniform horizontal circular motion with inextensible string.',
      hi: 'अप्रत्यास्थ डोरी के साथ एकसमान क्षैतिज वृत्तीय गति।',
    },
    whenToUse: {
      en: 'Conical pendulum, bead in a rotating hemispherical bowl, and cyclist/biker banking problems.',
      hi: 'शंक्वाकार लोलक, घूमते अर्धगोलाकार कटोरे में मनका और साइकिल चालक के झुकने के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A conical pendulum of length $1\\text{ m}$ makes $60^\\circ$ with the vertical. Find its time period ($g = 10\\text{ m/s}^2$).',
        hi: '$1\\text{ m}$ लंबाई का शंक्वाकार लोलक ऊर्ध्वाधर से $60^\\circ$ कोण बनाता है। आवर्तकाल ज्ञात करें ($g = 10\\text{ m/s}^2$)।',
      },
      solution: {
        en: '$T = 2\\pi\\sqrt{\\frac{1 \\times \\cos 60^\\circ}{10}} = 2\\pi\\sqrt{\\frac{1}{20}} = \\frac{\\pi}{\\sqrt{5}}\\text{ s}$.',
        hi: '$T = 2\\pi\\sqrt{\\frac{1 \\times 0.5}{10}} = \\frac{\\pi}{\\sqrt{5}}\\text{ s}$।',
      },
    },
    shortcuts: {
      en: ['Notice $L\\cos\\theta = h$ (vertical height of cone), so $T = 2\\pi\\sqrt{h/g}$ is independent of string length!'],
      hi: ['$L\\cos\\theta = h$ (शंकु की ऊँचाई), अतः $T = 2\\pi\\sqrt{h/g}$ डोरी की लंबाई पर निर्भर नहीं करता!'],
    },
    commonMistakes: {
      en: ['Using $T = 2\\pi\\sqrt{L/g}$ instead of $2\\pi\\sqrt{L\\cos\\theta/g}$.'],
      hi: ['$2\\pi\\sqrt{L\\cos\\theta/g}$ के स्थान पर सरल लोलक का $2\\pi\\sqrt{L/g}$ लगा देना।'],
    },
    specialCases: {
      en: ['Minimum angular speed for a particle to rise in a rotating bowl of radius $R$ is $\\omega_{\\min} = \\sqrt{g/R}$.'],
      hi: ['$R$ त्रिज्या के घूमते कटोरे में कण के ऊपर उठने हेतु न्यूनतम $\\omega_{\\min} = \\sqrt{g/R}$।'],
    },
    relatedFormulaIds: ['f-03-05', 'f-10-03'],
    sourceModule: 'Module 2',
    sourcePdfPage: 59,
    sourceChapter: 'Circular Motion',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },

  // =========================================================================
  // MODULE 1 & 2 — WORK, ENERGY, POWER & COLLISIONS (Unit 04)
  // =========================================================================
  {
    id: 'f-pdf-04-01',
    chapterId: 'unit-04',
    topic: { en: 'Power', hi: 'शक्ति' },
    subtopic: { en: 'Constant Power Kinematics', hi: 'नियत शक्ति के अंतर्गत गतिकी' },
    name: {
      en: 'Velocity & Displacement Under Constant Power from Rest',
      hi: 'नियत शक्ति के अंतर्गत विराम से गति में वेग एवं विस्थापन',
    },
    latex: 'v = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}, \\qquad s = \\sqrt{\\frac{8P}{9m}}\\,t^{3/2} \\propto t^{3/2}',
    plainText: 'Under constant power P from rest: v = √(2Pt/m) ∝ t^(1/2); s = √(8P/9m) t^(3/2) ∝ t^(3/2)',
    equivalentForms: ['a = \\sqrt{\\frac{P}{2mt}} \\propto t^{-1/2}'],
    explanation: {
      en: 'When an engine delivers constant power $P$ to a body of mass $m$ starting from rest, $P = mv\\frac{dv}{dt} \\implies \\frac{1}{2}mv^2 = Pt$. Integrating $v(t)$ gives $s \\propto t^{3/2}$.',
      hi: 'जब कोई मशीन विराम से प्रारंभ कर $m$ द्रव्यमान के पिंड को नियत शक्ति $P$ प्रदान करती है, तो $Pt = \\frac{1}{2}mv^2$ से $v \\propto t^{1/2}$ तथा समाकलन से $s \\propto t^{3/2}$ प्राप्त होता है।',
    },
    variables: [
      { symbol: 'P', meaning: { en: 'Constant delivered power', hi: 'नियत प्रदत्त शक्ति' }, unit: 'W' },
      { symbol: 'm', meaning: { en: 'Mass of body', hi: 'पिंड का द्रव्यमान' }, unit: 'kg' },
      { symbol: 't', meaning: { en: 'Time elapsed from rest', hi: 'विराम से बीता समय' }, unit: 's' },
    ],
    siUnit: 'm/s (velocity), m (displacement)',
    dimensionalFormula: '[M⁰L¹T⁻¹] / [M⁰L¹T⁰]',
    conditionsOfApplicability: {
      en: 'Body starts from rest ($v = 0$ at $t = 0$) and net power $P$ is constant.',
      hi: 'पिंड विराम से प्रारंभ हो ($t = 0$ पर $v = 0$) और कुल शक्ति $P$ नियत हो।',
    },
    whenToUse: {
      en: 'Frequent NEET questions asking the time-dependence ($t^n$) of $v, s, a$, or $F$ for constant-power vehicles.',
      hi: 'नियत शक्ति से चलते वाहन के लिए $v, s, a$ या $F$ की समय-निर्भरता ($t^n$) वाले NEET प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A body starts from rest under constant power $P$. How does its displacement $s$ vary with time $t$?',
        hi: 'नियत शक्ति $P$ के अंतर्गत विराम से गतिमान पिंड का विस्थापन $s$, समय $t$ के साथ कैसे बदलता है?',
      },
      solution: {
        en: '$v \\propto t^{1/2} \\Rightarrow s = \\int v\\,dt \\propto t^{3/2}$.',
        hi: '$v \\propto t^{1/2} \\Rightarrow s = \\int v\\,dt \\propto t^{3/2}$।',
      },
    },
    shortcuts: {
      en: ['Power exponents from rest: $s \\propto t^{3/2}$, $v \\propto t^{1/2}$, $a \\propto t^{-1/2}$, $F \\propto t^{-1/2}$.'],
      hi: ['विराम से नियत शक्ति: $s \\propto t^{3/2}$, $v \\propto t^{1/2}$, $a \\propto t^{-1/2}$, $F \\propto t^{-1/2}$।'],
    },
    commonMistakes: {
      en: ['Assuming acceleration is constant when power is constant.'],
      hi: ['शक्ति नियत होने पर गलती से त्वरण को भी नियत मान लेना।'],
    },
    specialCases: {
      en: ['In terms of displacement: $v = (3Ps/m)^{1/3} \\propto s^{1/3}$.'],
      hi: ['विस्थापन के पदों में: $v \\propto s^{1/3}$।'],
    },
    relatedFormulaIds: ['f-04-04'],
    sourceModule: 'Module 1',
    sourcePdfPage: 259,
    sourceChapter: 'Work, Energy and Power',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-04-02',
    chapterId: 'unit-04',
    topic: { en: 'Collisions', hi: 'संघट्ट (टक्कर)' },
    subtopic: { en: 'Repeated Rebounds & Oblique Impact', hi: 'बारंबार उछाल एवं तिर्यक टक्कर' },
    name: {
      en: 'Infinite Rebounds Height, Total Distance & Time on Floor',
      hi: 'फर्श से बारंबार टकराकर उछलने में ऊँचाई, कुल दूरी एवं समय',
    },
    latex: 'h_n = e^{2n}h, \\qquad s_{\\text{total}} = h\\left(\\frac{1 + e^2}{1 - e^2}\\right), \\qquad T_{\\text{total}} = \\sqrt{\\frac{2h}{g}}\\left(\\frac{1 + e}{1 - e}\\right)',
    plainText: 'After n bounces: h_n = e^(2n) h; Total distance s = h(1 + e²)/(1 - e²); Total time T = √(2h/g) (1 + e)/(1 - e)',
    equivalentForms: ['v_n = e^n \\sqrt{2gh}', '\\tan\\beta = \\frac{\\tan\\alpha}{e} \\; (\\text{oblique floor impact})'],
    explanation: {
      en: 'A ball dropped from height $h$ onto a fixed horizontal floor with coefficient of restitution $e < 1$ rebounds to $h_1 = e^2 h$, $h_2 = e^4 h$, etc. Summing the infinite geometric progressions yields total distance and total time until rest.',
      hi: '$h$ ऊँचाई से गिराई गई गेंद फर्श (प्रत्यावस्थान गुणांक $e < 1$) से टकराकर $h_n = e^{2n}h$ ऊँचाई तक उछलती है। अनंत गुणोत्तर श्रेणी के योग से कुल तय दूरी और कुल समय प्राप्त होता है।',
    },
    variables: [
      { symbol: 'h', meaning: { en: 'Initial drop height', hi: 'प्रारंभिक ऊँचाई' }, unit: 'm' },
      { symbol: 'e', meaning: { en: 'Coefficient of restitution (0 < e < 1)', hi: 'प्रत्यावस्थान गुणांक' }, unit: 'Dimensionless' },
      { symbol: 'n', meaning: { en: 'Number of rebounds', hi: 'टक्करों की संख्या' }, unit: 'Dimensionless' },
    ],
    siUnit: 'm (height/distance), s (time)',
    dimensionalFormula: '[M⁰L¹T⁰] / [M⁰L⁰T¹]',
    conditionsOfApplicability: {
      en: 'Rigid horizontal floor, constant $e \\in [0, 1)$, and no air resistance.',
      hi: 'दृढ़ क्षैतिज फर्श, नियत $e$ ($0 \\le e < 1$) तथा वायु प्रतिरोध नगण्य।',
    },
    whenToUse: {
      en: 'Bouncing ball total distance/time problems and finding $e$ from rebound height ($e = \\sqrt{h_1/h}$).',
      hi: 'उछलती गेंद द्वारा तय कुल दूरी/समय तथा उछाल ऊँचाई से $e = \\sqrt{h_1/h}$ निकालने में।',
    },
    example: {
      problem: {
        en: 'A ball dropped from $10\\text{ m}$ rebounds to $2.5\\text{ m}$. Find $e$ and the percentage loss in kinetic energy.',
        hi: '$10\\text{ m}$ से गिराई गेंद $2.5\\text{ m}$ तक उछलती है। $e$ तथा गतिज ऊर्जा में प्रतिशत हानि ज्ञात करें।',
      },
      solution: {
        en: '$e = \\sqrt{\\frac{2.5}{10}} = 0.5$. Percentage KE loss $= \\frac{10 - 2.5}{10} \\times 100 = 75\\%$.',
        hi: '$e = \\sqrt{2.5/10} = 0.5$। ऊर्जा हानि $= (1 - e^2) \\times 100\\% = 75\\%$।',
      },
    },
    shortcuts: {
      en: ['Remember: distance has $e^2$ ($\\frac{1+e^2}{1-e^2}$), while time has $e$ ($\\frac{1+e}{1-e}$).'],
      hi: ['दूरी के सूत्र में $e^2$ होता है ($\\frac{1+e^2}{1-e^2}$) जबकि समय में $e$ ($\\frac{1+e}{1-e}$)।'],
    },
    commonMistakes: {
      en: ['Using $e^n h$ instead of $e^{2n} h$ for the $n$-th rebound height.'],
      hi: ['$n$-वें उछाल की ऊँचाई के लिए $e^{2n}h$ के बजाय $e^n h$ लिख देना।'],
    },
    specialCases: {
      en: ['Impulse imparted by floor on first impact: $J = mu(1 + e) = m\\sqrt{2gh}(1 + e)$.'],
      hi: ['प्रथम टक्कर में फर्श द्वारा आवेग: $J = m\\sqrt{2gh}(1 + e)$।'],
    },
    relatedFormulaIds: ['f-04-06'],
    sourceModule: 'Module 2',
    sourcePdfPage: 31,
    sourceChapter: 'Centre of Mass & Collisions',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },

  // =========================================================================
  // MODULE 2 — CENTRE OF MASS & ROTATIONAL MOTION (Unit 05)
  // =========================================================================
  {
    id: 'f-pdf-05-01',
    chapterId: 'unit-05',
    topic: { en: 'Centre of Mass', hi: 'द्रव्यमान केंद्र' },
    subtopic: { en: 'Standard Rigid Bodies & Cavity Method', hi: 'मानक पिंड एवं कोटर (Cavity) विधि' },
    name: {
      en: 'COM of Standard Symmetric Bodies & Cavity Formula',
      hi: 'मानक सममित पिंडों का द्रव्यमान केंद्र एवं कोटर सूत्र',
    },
    latex: 'y_{\\text{ring}} = \\frac{2R}{\\pi}, \\; y_{\\text{disc}} = \\frac{4R}{3\\pi}, \\; y_{\\text{hollow hemi}} = \\frac{R}{2}, \\; y_{\\text{solid hemi}} = \\frac{3R}{8}; \\quad \\vec{r}_{\\text{com}} = \\frac{m_1\\vec{r}_1 - m_2\\vec{r}_2}{m_1 - m_2}',
    plainText: 'y_com from base: Semicircular ring 2R/π, disc 4R/3π, hollow hemisphere R/2, solid hemisphere 3R/8; Cavity: (m1r1 - m2r2)/(m1 - m2)',
    equivalentForms: ['y_{\\text{hollow cone}} = \\frac{h}{3}', 'y_{\\text{solid cone}} = \\frac{h}{4}', 'x_{\\text{com, cavity}} = \\frac{-A_2 x_2}{A_1 - A_2}'],
    explanation: {
      en: 'Standard COM heights measured from the flat base/centre along the symmetry axis. For bodies with a removed cavity, treat the removed part as negative mass $-m_2$ (or negative area $-A_2$ for uniform laminae).',
      hi: 'सममिति अक्ष के अनुदिश आधार/केंद्र से मानक पिंडों के द्रव्यमान केंद्र की ऊँचाई। कोटर (निकाले गए भाग) वाले पिंडों के लिए निकाले गए भाग को ऋणात्मक द्रव्यमान $-m_2$ मानकर गणना की जाती है।',
    },
    variables: [
      { symbol: 'R', meaning: { en: 'Radius of ring, disc, or hemisphere', hi: 'वलय, चकती या अर्धगोले की त्रिज्या' }, unit: 'm' },
      { symbol: 'h', meaning: { en: 'Vertical height of cone/triangle', hi: 'शंकु या त्रिभुज की ऊँचाई' }, unit: 'm' },
      { symbol: 'm_1, m_2', meaning: { en: 'Mass of complete body and removed cavity', hi: 'पूर्ण पिंड तथा निकाले गए भाग का द्रव्यमान' }, unit: 'kg' },
    ],
    siUnit: 'm',
    dimensionalFormula: '[M⁰L¹T⁰]',
    conditionsOfApplicability: {
      en: 'Uniform mass density throughout the body; distances measured from the base/centre.',
      hi: 'पिंड का घनत्व एकसमान होना चाहिए; दूरियाँ आधार/केंद्र से मापी जाती हैं।',
    },
    whenToUse: {
      en: 'Finding COM of semicircular wires/plates, hemispheres, cones, and discs with circular holes.',
      hi: 'अर्धवृत्ताकार वलय/चकती, अर्धगोले, शंकु तथा छिद्र वाली चकती का द्रव्यमान केंद्र निकालने में।',
    },
    example: {
      problem: {
        en: 'A disc of radius $a/2$ is removed from a uniform disc of radius $a$ touching its rim. Find the COM shift.',
        hi: '$a$ त्रिज्या की चकती से किनारे को छूती हुई $a/2$ त्रिज्या की चकती काटी जाती है। द्रव्यमान केंद्र का विस्थापन ज्ञात करें।',
      },
      solution: {
        en: '$x_{\\text{com}} = \\frac{-\\pi(a/2)^2 \\cdot (a/2)}{\\pi a^2 - \\pi(a/2)^2} = \\frac{-a/8}{3/4} = -\\frac{a}{6}$ (away from the cavity).',
        hi: '$x_{\\text{com}} = \\frac{-(a/2)^2 (a/2)}{a^2 - (a/2)^2} = -\\frac{a}{6}$ (कोटर से दूर)।',
      },
    },
    shortcuts: {
      en: ['Notice the denominators: Ring $\\to \\pi$, Disc $\\to 3\\pi$, Hollow Hemi $\\to 2$, Solid Hemi $\\to 8$, Hollow Cone $\\to 3$, Solid Cone $\\to 4$.'],
      hi: ['याद रखें: अर्ध-वलय $2R/\\pi$, चकती $4R/3\\pi$, खोखला अर्धगोला $R/2$, ठोस अर्धगोला $3R/8$।'],
    },
    commonMistakes: {
      en: ['Measuring cone COM from the apex instead of the base (from apex: $2h/3$ hollow, $3h/4$ solid).'],
      hi: ['शंकु का द्रव्यमान केंद्र आधार के बजाय शीर्ष से मान लेना (शीर्ष से $2h/3$ तथा $3h/4$ होता है)।'],
    },
    specialCases: {
      en: ['Two-particle COM shift: $m_1 \\Delta x_1 + m_2 \\Delta x_2 = 0 \\implies m_1 d_1 = m_2 d_2$ (when $F_{\\text{ext}} = 0$).'],
      hi: ['दो कणों के निकाय में बाह्य बल शून्य होने पर $m_1 d_1 = m_2 d_2$।'],
    },
    relatedFormulaIds: ['f-05-01'],
    sourceModule: 'Module 2',
    sourcePdfPage: 10,
    sourceChapter: 'Centre of Mass',
    sourceType: 'theory',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-05-02',
    chapterId: 'unit-05',
    topic: { en: 'Rolling Motion', hi: 'लोटनी गति' },
    subtopic: { en: 'Pure Rolling Friction & Rolling vs Sliding', hi: 'शुद्ध लोटनी गति हेतु न्यूनतम घर्षण एवं फिसलन तुलना' },
    name: {
      en: 'Minimum Friction for Pure Rolling on Incline & Rolling vs Sliding',
      hi: 'आनत तल पर शुद्ध लोटनी गति हेतु न्यूनतम घर्षण एवं फिसलन तुलना',
    },
    latex: '\\mu_{\\min} = \\frac{\\tan\\theta}{1 + \\frac{R^2}{K^2}}; \\qquad \\frac{v_{\\text{slide}}}{v_{\\text{roll}}} = \\frac{t_{\\text{roll}}}{t_{\\text{slide}}} = \\sqrt{1 + \\frac{K^2}{R^2}}',
    plainText: 'μ_min = tanθ / (1 + R²/K²); v_slide / v_roll = t_roll / t_slide = √(1 + K²/R²)',
    equivalentForms: ['f_{\\text{roll}} = \\frac{mg\\sin\\theta}{1 + R^2/K^2}', 'v_{\\text{roll}} = \\sqrt{\\frac{2gh}{1 + K^2/R^2}}'],
    explanation: {
      en: 'For a rigid body of radius of gyration $K$ rolling down an incline of angle $\\theta$ without slipping, static friction $f = \\frac{mg\\sin\\theta}{1 + R^2/K^2}$ must not exceed $\\mu mg\\cos\\theta$. Rolling takes longer and reaches a lower bottom speed than frictionless sliding.',
      hi: 'घूर्णन त्रिज्या $K$ वाले पिंड के $\\theta$ कोण के आनत तल पर बिना फिसले लुढ़कने हेतु आवश्यक घर्षण बल $\\frac{mg\\sin\\theta}{1 + R^2/K^2}$ होता है, जिसके लिए $\\mu \\ge \\frac{\\tan\\theta}{1 + R^2/K^2}$ आवश्यक है।',
    },
    variables: [
      { symbol: '\\theta', meaning: { en: 'Inclination angle of plane', hi: 'आनत तल का कोण' }, unit: 'rad or deg' },
      { symbol: 'K', meaning: { en: 'Radius of gyration about COM', hi: 'द्रव्यमान केंद्र के परितः घूर्णन त्रिज्या' }, unit: 'm' },
      { symbol: 'R', meaning: { en: 'Outer radius of rolling body', hi: 'लुढ़कते पिंड की त्रिज्या' }, unit: 'm' },
    ],
    siUnit: 'Dimensionless',
    dimensionalFormula: '[M⁰L⁰T⁰]',
    conditionsOfApplicability: {
      en: 'Pure rolling ($a = \\alpha R$) down an incline from rest.',
      hi: 'विराम से प्रारंभ कर आनत तल पर शुद्ध लोटनी गति ($a = \\alpha R$)।',
    },
    whenToUse: {
      en: 'Comparing ring, disc, hollow sphere, and solid sphere racing down an incline, or checking if a body slips.',
      hi: 'आनत तल पर वलय, चकती, ठोस व खोखले गोले की दौड़ तुलना तथा फिसलन जांचने में।',
    },
    example: {
      problem: {
        en: 'Find $\\mu_{\\min}$ for a solid sphere ($K^2/R^2 = 2/5$) to roll without slipping on a $37^\\circ$ incline.',
        hi: '$37^\\circ$ के आनत तल पर ठोस गोले ($K^2/R^2 = 2/5$) की शुद्ध लोटनी गति हेतु $\\mu_{\\min}$ ज्ञात करें।',
      },
      solution: {
        en: '$\\mu_{\\min} = \\frac{\\tan 37^\\circ}{1 + 5/2} = \\frac{3/4}{7/2} = \\frac{3}{14} \\approx 0.214$.',
        hi: '$\\mu_{\\min} = \\frac{3/4}{1 + 5/2} = \\frac{3}{14} \\approx 0.214$।',
      },
    },
    shortcuts: {
      en: ['Smaller $K^2/R^2$ wins the race down an incline: Solid sphere ($2/5$) > Disc ($1/2$) > Hollow sphere ($2/3$) > Ring ($1$).'],
      hi: ['कम $K^2/R^2$ वाला पिंड सबसे पहले नीचे पहुँचता है: ठोस गोला > चकती > खोखला गोला > वलय।'],
    },
    commonMistakes: {
      en: ['Inverting $R^2/K^2$ and $K^2/R^2$ in $\\mu_{\\min}$ vs $a_{\\text{roll}}$.'],
      hi: ['$\\mu_{\\min}$ में $R^2/K^2$ और $K^2/R^2$ को आपस में उलट देना।'],
    },
    specialCases: {
      en: ['In pure rolling on flat ground, top point speed is $2v_{\\text{com}}$ and bottom contact point speed is $0$.'],
      hi: ['समतल पर शुद्ध लोटनी गति में शीर्ष बिंदु की चाल $2v_{\\text{com}}$ तथा संपर्क बिंदु की चाल $0$ होती है।'],
    },
    relatedFormulaIds: ['f-05-03', 'f-05-07'],
    sourceModule: 'Module 2',
    sourcePdfPage: 122,
    sourceChapter: 'Rotational Motion',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },

  // =========================================================================
  // MODULE 2 — GRAVITATION (Unit 06)
  // =========================================================================
  {
    id: 'f-pdf-06-01',
    chapterId: 'unit-06',
    topic: { en: 'Variation of Gravity', hi: 'गुरुत्वीय त्वरण में परिवर्तन' },
    subtopic: { en: 'Effect of Earth’s Rotation (Latitude)', hi: 'पृथ्वी के घूर्णन (अक्षांश) का प्रभाव' },
    name: {
      en: 'Variation of g with Latitude due to Earth’s Rotation',
      hi: 'पृथ्वी के घूर्णन के कारण अक्षांश के साथ g में परिवर्तन',
    },
    latex: "g' = g - \\omega^2 R_e \\cos^2\\lambda",
    plainText: "g' = g - ω² R_e cos²λ",
    equivalentForms: ["g_{\\text{pole}} = g \\; (\\lambda = 90^\\circ)", "g_{\\text{equator}} = g - \\omega^2 R_e \\; (\\lambda = 0^\\circ)"],
    explanation: {
      en: 'Due to Earth’s rotation with angular speed $\\omega$, a body at latitude $\\lambda$ experiences centrifugal acceleration $\\omega^2 R_e\\cos\\lambda$ perpendicular to the rotation axis, reducing apparent gravity by $\\omega^2 R_e\\cos^2\\lambda$.',
      hi: 'कोणीय चाल $\\omega$ से पृथ्वी के घूर्णन के कारण $\\lambda$ अक्षांश पर अपकेंद्री त्वरण आभासी गुरुत्वीय त्वरण को $\\omega^2 R_e\\cos^2\\lambda$ से कम कर देता है।',
    },
    variables: [
      { symbol: 'g', meaning: { en: 'True gravitational acceleration (at poles)', hi: 'वास्तविक गुरुत्वीय त्वरण (ध्रुवों पर)' }, unit: 'm/s²' },
      { symbol: '\\omega', meaning: { en: 'Angular speed of Earth rotation', hi: 'पृथ्वी की घूर्णन कोणीय चाल' }, unit: 'rad/s' },
      { symbol: 'R_e', meaning: { en: 'Radius of Earth', hi: 'पृथ्वी की त्रिज्या' }, unit: 'm' },
      { symbol: '\\lambda', meaning: { en: 'Latitude angle', hi: 'अक्षांश कोण' }, unit: 'deg or rad' },
    ],
    siUnit: 'm/s²',
    dimensionalFormula: '[M⁰L¹T⁻²]',
    conditionsOfApplicability: {
      en: 'Spherical Earth of radius $R_e$ rotating with uniform $\\omega$.',
      hi: 'एकसमान कोणीय चाल $\\omega$ से घूमती गोलाकार पृथ्वी।',
    },
    whenToUse: {
      en: 'Weightlessness at the equator ($\\omega = \\sqrt{g/R_e}$) and pole-vs-equator weight comparisons.',
      hi: 'भूमध्य रेखा पर भारहीनता ($\\omega = \\sqrt{g/R_e}$) और ध्रुव बनाम भूमध्य रेखा के भार प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'At what angular speed of Earth will a body at the equator become weightless?',
        hi: 'पृथ्वी की किस कोणीय चाल पर भूमध्य रेखा पर रखी वस्तु भारहीन हो जाएगी?',
      },
      solution: {
        en: 'At equator $\\lambda = 0^\\circ$: $g\' = g - \\omega^2 R_e = 0 \\Rightarrow \\omega = \\sqrt{g/R_e} \\approx 1.25 \\times 10^{-3}\\text{ rad/s}$.',
        hi: 'भूमध्य रेखा ($\lambda = 0^\\circ$) पर $g - \\omega^2 R_e = 0 \\Rightarrow \\omega = \\sqrt{g/R_e} \\approx 1.25 \\times 10^{-3}\\text{ rad/s}$।',
      },
    },
    shortcuts: {
      en: ['If Earth stops rotating, weight increases everywhere except at the poles ($\\lambda = 90^\\circ$).'],
      hi: ['पृथ्वी का घूर्णन रुकने पर ध्रुवों को छोड़कर सभी स्थानों पर भार बढ़ जाता है।'],
    },
    commonMistakes: {
      en: ['Using $\\sin^2\\lambda$ instead of $\\cos^2\\lambda$ when $\\lambda$ is latitude (measured from equator).'],
      hi: ['अक्षांश $\\lambda$ के लिए $\\cos^2\\lambda$ के स्थान पर $\\sin^2\\lambda$ लिख देना।'],
    },
    specialCases: {
      en: ['For weightlessness at equator, Earth’s day would be $\\sim 84.6\\text{ min}$ (17 times faster).'],
      hi: ['भूमध्य रेखा पर भारहीनता हेतु दिन की अवधि $\\sim 84.6\\text{ min}$ (17 गुना तेज) होनी चाहिए।'],
    },
    relatedFormulaIds: ['f-06-02'],
    sourceModule: 'Module 2',
    sourcePdfPage: 149,
    sourceChapter: 'Gravitation',
    sourceType: 'theory',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-06-02',
    chapterId: 'unit-06',
    topic: { en: 'Satellites & Orbits', hi: 'उपग्रह एवं कक्षाएँ' },
    subtopic: { en: 'Density Time Period & Elliptical Orbit Speeds', hi: 'घनत्व के पदों में आवर्तकाल एवं दीर्घवृत्तीय वेग' },
    name: {
      en: 'Satellite Period by Planet Density & Elliptical Orbit Speeds',
      hi: 'ग्रह घनत्व के पदों में उपग्रह आवर्तकाल एवं दीर्घवृत्तीय कक्षीय वेग',
    },
    latex: 'T_{\\text{surface}} = \\sqrt{\\frac{3\\pi}{G\\rho}}; \\qquad v_p = \\sqrt{\\frac{GM}{a}\\left(\\frac{1+e}{1-e}\\right)}, \\quad v_a = \\sqrt{\\frac{GM}{a}\\left(\\frac{1-e}{1+e}\\right)}',
    plainText: 'Close satellite period T = √(3π / (Gρ)); Perigee speed v_p = √((GM/a)(1+e)/(1-e)); Apogee speed v_a = √((GM/a)(1-e)/(1+e))',
    equivalentForms: ['r_{\\min} = a(1-e),\\; r_{\\max} = a(1+e)', 'v_p r_{\\min} = v_a r_{\\max}'],
    explanation: {
      en: 'For a satellite orbiting very close to a spherical planet of mean density $\\rho$, $T = \\sqrt{3\\pi/(G\\rho)}$ is independent of planet radius. In an elliptical orbit of semi-major axis $a$ and eccentricity $e$, angular momentum conservation gives $v_p/v_a = (1+e)/(1-e)$.',
      hi: '$\\rho$ औसत घनत्व वाले ग्रह के ठीक निकट परिक्रमा करते उपग्रह का आवर्तकाल $T = \\sqrt{3\\pi/(G\\rho)}$ ग्रह की त्रिज्या से स्वतंत्र होता है। दीर्घवृत्तीय कक्षा में कोणीय संवेग संरक्षण से $v_p r_{\\min} = v_a r_{\\max}$ होता है।',
    },
    variables: [
      { symbol: '\\rho', meaning: { en: 'Mean density of planet', hi: 'ग्रह का औसत घनत्व' }, unit: 'kg/m³' },
      { symbol: 'a', meaning: { en: 'Semi-major axis of ellipse', hi: 'दीर्घवृत्त का अर्ध-दीर्घ अक्ष' }, unit: 'm' },
      { symbol: 'e', meaning: { en: 'Eccentricity of elliptical orbit', hi: 'दीर्घवृत्तीय कक्षा की उत्केंद्रता' }, unit: 'Dimensionless' },
    ],
    siUnit: 's (period), m/s (speed)',
    dimensionalFormula: '[M⁰L⁰T¹] / [M⁰L¹T⁻¹]',
    conditionsOfApplicability: {
      en: '$T = \\sqrt{3\\pi/(G\\rho)}$ holds for orbit radius $r \\approx R$.',
      hi: '$T = \\sqrt{3\\pi/(G\\rho)}$ सतह के निकट ($r \\approx R$) की कक्षा के लिए मान्य है।',
    },
    whenToUse: {
      en: 'Comparing close-orbit periods of planets of equal density, or finding perigee/apogee speed ratios.',
      hi: 'समान घनत्व वाले ग्रहों के निकट-उपग्रह आवर्तकाल या उपसौर/अपसौर चाल अनुपात निकालने में।',
    },
    example: {
      problem: {
        en: 'Find the ratio of maximum to minimum orbital speed for an elliptical orbit of eccentricity $e = 0.5$.',
        hi: 'उत्केंद्रता $e = 0.5$ वाली दीर्घवृत्तीय कक्षा में अधिकतम और न्यूनतम कक्षीय चाल का अनुपात ज्ञात करें।',
      },
      solution: {
        en: '$\\frac{v_p}{v_a} = \\frac{1 + e}{1 - e} = \\frac{1.5}{0.5} = 3$.',
        hi: '$\\frac{v_p}{v_a} = \\frac{1 + 0.5}{1 - 0.5} = 3$।',
      },
    },
    shortcuts: {
      en: ['Additional speed needed to escape from circular orbit: $\\Delta v = v_e - v_o = (\\sqrt{2} - 1)v_o \\approx 0.414\\,v_o$.'],
      hi: ['वृत्तीय कक्षा से पलायन हेतु अतिरिक्त चाल: $\\Delta v = (\\sqrt{2} - 1)v_o$।'],
    },
    commonMistakes: {
      en: ['Swapping $(1+e)$ and $(1-e)$ between perigee and apogee (speed is maximum at perigee $r_{\\min}$).'],
      hi: ['उपसौर और अपसौर में $(1+e)$ व $(1-e)$ को उलट देना (चाल $r_{\\min}$ पर अधिकतम होती है)।'],
    },
    specialCases: {
      en: ['Total energy of an elliptical orbit depends only on semi-major axis $a$: $E = -\\frac{GMm}{2a}$.'],
      hi: ['दीर्घवृत्तीय कक्षा की कुल ऊर्जा केवल $a$ पर निर्भर करती है: $E = -\\frac{GMm}{2a}$।'],
    },
    relatedFormulaIds: ['f-06-03', 'f-06-05'],
    sourceModule: 'Module 2',
    sourcePdfPage: 169,
    sourceChapter: 'Gravitation',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },

  // =========================================================================
  // MODULE 2 & 3 — PROPERTIES OF SOLIDS, FLUIDS & THERMAL MATTER (Unit 07)
  // =========================================================================
  {
    id: 'f-pdf-07-01',
    chapterId: 'unit-07',
    topic: { en: 'Elasticity of Solids', hi: 'ठोसों की प्रत्यास्थता' },
    subtopic: { en: 'Poisson’s Ratio & Elastic Constants', hi: 'पॉइसन अनुपात एवं प्रत्यास्थता गुणांक संबंध' },
    name: {
      en: 'Poisson’s Ratio, Elastic Constants Relations & Self-Weight Elongation',
      hi: 'पॉइसन अनुपात, प्रत्यास्थता गुणांकों में संबंध एवं स्व-भार से प्रसार',
    },
    latex: '\\sigma = -\\frac{\\Delta r / r}{\\Delta L / L}, \\quad Y = 3K(1 - 2\\sigma) = 2\\eta(1 + \\sigma); \\qquad \\delta_{\\text{self}} = \\frac{MgL}{2AY} = \\frac{\\rho g L^2}{2Y}',
    plainText: 'σ = -(Δr/r)/(ΔL/L); Y = 3K(1 - 2σ) = 2η(1 + σ); Self-weight elongation δ = MgL/(2AY) = ρgL²/(2Y)',
    equivalentForms: ['\\frac{9}{Y} = \\frac{3}{\\eta} + \\frac{1}{K}', '\\frac{\\Delta V}{V} = \\frac{\\Delta L}{L}(1 - 2\\sigma)'],
    explanation: {
      en: 'Poisson’s ratio $\\sigma$ relates lateral contraction to longitudinal extension ($-1 < \\sigma \\le 0.5$ theoretically; $0 \\le \\sigma \\le 0.5$ for real isotropic solids). For a hanging wire stretching under its own weight, the entire weight acts at its midpoint ($L/2$), giving half the elongation of an end-loaded wire.',
      hi: 'पॉइसन अनुपात $\\sigma$ पार्श्व विकृति और अनुदैर्ध्य विकृति का अनुपात है। अपने स्वयं के भार से लटके तार में प्रसार $\\delta = \\frac{MgL}{2AY}$ होता है (समान भार सिरे पर लटकाने से प्राप्त प्रसार का आधा)।',
    },
    variables: [
      { symbol: '\\sigma', meaning: { en: 'Poisson’s ratio', hi: 'पॉइसन अनुपात' }, unit: 'Dimensionless' },
      { symbol: 'Y, K, \\eta', meaning: { en: 'Young’s, Bulk, and Shear moduli', hi: 'यंग, आयतन एवं अपरूपण गुणांक' }, unit: 'N/m² (Pa)' },
      { symbol: '\\delta_{\\text{self}}', meaning: { en: 'Elongation due to own weight', hi: 'स्वयं के भार से लंबाई में वृद्धि' }, unit: 'm' },
    ],
    siUnit: 'Dimensionless (σ), m (δ)',
    dimensionalFormula: '[M⁰L⁰T⁰] / [M⁰L¹T⁰]',
    conditionsOfApplicability: {
      en: 'Isotropic, homogeneous elastic material within Hooke’s limit.',
      hi: 'हुक के नियम की सीमा के भीतर समदैशिक और समांगी प्रत्यास्थ पदार्थ।',
    },
    whenToUse: {
      en: 'Converting between $Y, K, \\eta, \\sigma$, incompressible material checks ($\\sigma = 0.5$), and hanging rod/wire elongation.',
      hi: '$Y, K, \\eta, \\sigma$ के बीच रूपांतरण तथा अपने भार से लटके तार के प्रसार वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'If Young’s modulus $Y = 8 \\times 10^{10}\\text{ N/m}^2$ and bulk modulus $K = 10 \\times 10^{10}\\text{ N/m}^2$, find $\\sigma$.',
        hi: 'यदि $Y = 8 \\times 10^{10}\\text{ N/m}^2$ तथा $K = 10 \\times 10^{10}\\text{ N/m}^2$ है, तो $\\sigma$ ज्ञात करें।',
      },
      solution: {
        en: '$Y = 3K(1 - 2\\sigma) \\Rightarrow 8 = 30(1 - 2\\sigma) \\Rightarrow 1 - 2\\sigma = \\frac{4}{15} \\Rightarrow \\sigma = \\frac{11}{30} \\approx 0.37$.',
        hi: '$8 = 30(1 - 2\\sigma) \\Rightarrow \\sigma = \\frac{11}{30} \\approx 0.37$।',
      },
    },
    shortcuts: {
      en: ['If a material is incompressible ($\\Delta V = 0$), then $\\sigma = 0.5$ and $K = \\infty$.'],
      hi: ['असंपीड्य पदार्थ ($\\Delta V = 0$) के लिए $\\sigma = 0.5$ और $K = \\infty$ होता है।'],
    },
    commonMistakes: {
      en: ['Using $MgL/(AY)$ instead of $MgL/(2AY)$ when the wire stretches under its own weight.'],
      hi: ['स्व-भार के अंतर्गत प्रसार में $2$ से भाग देना भूल जाना।'],
    },
    specialCases: {
      en: ['Maximum hanging length before breaking under own weight: $L_{\\max} = \\frac{\\text{Breaking Stress}}{\\rho g}$.'],
      hi: ['स्व-भार से टूटने से पहले अधिकतम लटकती लंबाई: $L_{\\max} = \\frac{\\text{भंजक प्रतिबल}}{\\rho g}$।'],
    },
    relatedFormulaIds: ['f-07-01', 'f-07-07'],
    sourceModule: 'Module 2',
    sourcePdfPage: 203,
    sourceChapter: 'Mechanical Properties of Solids',
    sourceType: 'theory',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-07-02',
    chapterId: 'unit-07',
    topic: { en: 'Fluid Statics & Mixing', hi: 'द्रव स्थैतिकी एवं मिश्रण' },
    subtopic: { en: 'Mixture Density & Floating Fraction', hi: 'मिश्रण घनत्व एवं प्लवन अंश' },
    name: {
      en: 'Density of Liquid Mixtures & Floating Submerged Fraction',
      hi: 'द्रव मिश्रण का घनत्व एवं तैरते पिंड का डूबा अंश',
    },
    latex: '\\rho_{\\text{eq mass}} = \\frac{2\\rho_1\\rho_2}{\\rho_1 + \\rho_2}, \\quad \\rho_{\\text{eq vol}} = \\frac{\\rho_1 + \\rho_2}{2}; \\qquad \\frac{V_{\\text{in}}}{V} = \\frac{\\rho_{\\text{body}}}{\\rho_{\\text{liquid}}}',
    plainText: 'Equal mass mix: ρ = 2ρ1ρ2/(ρ1 + ρ2); Equal volume mix: ρ = (ρ1 + ρ2)/2; Floating fraction V_in/V = ρ_body / ρ_liq',
    equivalentForms: ['\\rho_{\\text{mix}} = \\frac{m_1 + m_2}{m_1/\\rho_1 + m_2/\\rho_2}', '\\rho_{\\text{mix}} = \\frac{\\rho_1 V_1 + \\rho_2 V_2}{V_1 + V_2}'],
    explanation: {
      en: 'Mixing two non-reacting liquids in equal masses gives the harmonic mean density, whereas mixing in equal volumes gives the arithmetic mean. For a body floating in equilibrium, the submerged volume fraction equals the ratio of body density to liquid density.',
      hi: 'समान द्रव्यमान के दो द्रवों को मिलाने पर मिश्रण का घनत्व हरात्मक माध्य होता है, जबकि समान आयतन मिलाने पर समांतर माध्य। तैरते हुए पिंड के डूबे हुए आयतन का अंश पिंड और द्रव के घनत्वों के अनुपात के बराबर होता है।',
    },
    variables: [
      { symbol: '\\rho_1, \\rho_2', meaning: { en: 'Densities of mixed liquids', hi: 'मिलाए गए द्रवों के घनत्व' }, unit: 'kg/m³' },
      { symbol: 'V_{\\text{in}} / V', meaning: { en: 'Submerged volume fraction', hi: 'डूबे हुए आयतन का अंश' }, unit: 'Dimensionless' },
    ],
    siUnit: 'kg/m³',
    dimensionalFormula: '[M¹L⁻³T⁰]',
    conditionsOfApplicability: {
      en: 'No volume contraction/expansion on mixing; floating requires $\\rho_{\\text{body}} \\le \\rho_{\\text{liquid}}$.',
      hi: 'मिश्रण पर आयतन परिवर्तन न हो; प्लवन के लिए $\\rho_{\\text{body}} \\le \\rho_{\\text{liquid}}$।',
    },
    whenToUse: {
      en: 'Liquid mixture relative density problems and iceberg/wood-block floating fraction questions.',
      hi: 'द्रव मिश्रण के आपेक्षिक घनत्व तथा बर्फ/लकड़ी के डूबे भाग के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Two liquids of densities $\\rho_1$ and $\\rho_2$ give density $4$ in equal volumes and $3$ in equal masses. Find $\\rho_1, \\rho_2$.',
        hi: 'दो द्रवों के समान आयतन मिलाने पर घनत्व $4$ और समान द्रव्यमान मिलाने पर $3$ मिलता है। $\\rho_1, \\rho_2$ ज्ञात करें।',
      },
      solution: {
        en: '$\\frac{\\rho_1 + \\rho_2}{2} = 4 \\Rightarrow \\rho_1 + \\rho_2 = 8$; $\\frac{2\\rho_1\\rho_2}{8} = 3 \\Rightarrow \\rho_1\\rho_2 = 12$. Solving gives $\\rho_1 = 6, \\rho_2 = 2$.',
        hi: '$\\rho_1 + \\rho_2 = 8$ तथा $\\rho_1\\rho_2 = 12$, अतः $\\rho_1 = 6$ और $\\rho_2 = 2$।',
      },
    },
    shortcuts: {
      en: ['When a body floats, its apparent weight is always zero ($W_{\\text{app}} = mg - F_B = 0$).'],
      hi: ['तैरते समय पिंड का आभासी भार सदैव शून्य होता है।'],
    },
    commonMistakes: {
      en: ['Using arithmetic mean when equal masses are mixed.'],
      hi: ['समान द्रव्यमान मिलाने पर गलती से समांतर माध्य लगा देना।'],
    },
    specialCases: {
      en: ['If a floating body sits at the interface of two liquids of densities $\\rho_1, \\rho_2$: $\\rho_{\\text{body}} V = \\rho_1 V_1 + \\rho_2 V_2$.'],
      hi: ['दो अमिश्रणीय द्रवों की सीमा पर तैरने हेतु $\\rho_{\\text{body}} V = \\rho_1 V_1 + \\rho_2 V_2$।'],
    },
    relatedFormulaIds: ['f-07-08'],
    sourceModule: 'Module 2',
    sourcePdfPage: 218,
    sourceChapter: 'Mechanical Properties of Fluids',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-07-03',
    chapterId: 'unit-07',
    topic: { en: 'Surface Tension & Capillarity', hi: 'पृष्ठ तनाव एवं केशिकत्व' },
    subtopic: { en: 'Coalescing Drops Temperature Rise & Inclined Capillary', hi: 'बूंदों के मिलने से ताप वृद्धि एवं झुकी केशनली' },
    name: {
      en: 'Temperature Rise in Coalescing Drops & Inclined Capillary Length',
      hi: 'छोटी बूंदों के संयोजन से ताप वृद्धि एवं झुकी केशनली में द्रव की लंबाई',
    },
    latex: '\\Delta T = \\frac{3T}{J\\,s\\,d}\\left(\\frac{1}{r} - \\frac{1}{R}\\right); \\qquad l = \\frac{h}{\\cos\\alpha} = \\frac{2T\\cos\\theta}{r\\rho g\\cos\\alpha}',
    plainText: 'Coalescing drops ΔT = (3T / (Jsd))(1/r - 1/R); Inclined capillary liquid length l = h / cosα',
    equivalentForms: ['W = 4\\pi R^3 T\\left(\\frac{1}{r} - \\frac{1}{R}\\right)', 'h r = \\text{constant} \\; (\\text{Zurin’s law})'],
    explanation: {
      en: 'When $n$ small droplets of radius $r$ coalesce into one big drop of radius $R = n^{1/3}r$, surface area decreases, releasing energy $W = 4\\pi R^3 T(1/r - 1/R)$ which heats the drop by $\\Delta T$. In an inclined capillary at angle $\\alpha$ to vertical, the vertical height $h$ remains unchanged so liquid fills length $l = h/\\cos\\alpha$.',
      hi: '$r$ त्रिज्या की $n$ छोटी बूंदों के मिलकर $R$ त्रिज्या की बड़ी बूंद बनने पर मुक्त पृष्ठ ऊर्जा से ताप $\\Delta T$ बढ़ता है। ऊर्ध्वाधर से $\\alpha$ कोण पर झुकी केशनली में ऊर्ध्वाधर ऊँचाई $h$ समान रहती है, अतः द्रव स्तंभ की लंबाई $l = h/\\cos\\alpha$ हो जाती है।',
    },
    variables: [
      { symbol: 'T', meaning: { en: 'Surface tension of liquid', hi: 'द्रव का पृष्ठ तनाव' }, unit: 'N/m' },
      { symbol: 'r, R', meaning: { en: 'Radii of small and big drops', hi: 'छोटी एवं बड़ी बूंद की त्रिज्याएँ' }, unit: 'm' },
      { symbol: 's, d', meaning: { en: 'Specific heat and density of liquid', hi: 'द्रव की विशिष्ट ऊष्मा एवं घनत्व' }, unit: 'J/(kg·K), kg/m³' },
      { symbol: '\\alpha', meaning: { en: 'Tilt angle of capillary with vertical', hi: 'ऊर्ध्वाधर से केशनली का झुकाव कोण' }, unit: 'rad or deg' },
    ],
    siUnit: 'K (ΔT), m (l)',
    dimensionalFormula: '[M⁰L⁰T⁰Θ¹] / [M⁰L¹T⁰]',
    conditionsOfApplicability: {
      en: 'Adiabatic coalescence (all surface energy converts to heat); $J = 1$ in SI units ($s$ in J/kg·K).',
      hi: 'रुद्धोष्म संयोजन; SI मात्रक में $J = 1$ तथा $s$ जूल/किग्रा·K में लें।',
    },
    whenToUse: {
      en: 'Drop-coalescence heating problems and tilted/insufficient-length capillary tube questions.',
      hi: 'बूंदों के मिलने पर ताप वृद्धि तथा झुकी या छोटी केशनली वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Water rises to $2\\text{ cm}$ in a vertical capillary. What length of water column is in the tube if it is tilted by $60^\\circ$ from the vertical?',
        hi: 'ऊर्ध्वाधर केशनली में जल $2\\text{ cm}$ चढ़ता है। यदि नली को ऊर्ध्वाधर से $60^\\circ$ झुका दें, तो जल स्तंभ की लंबाई क्या होगी?',
      },
      solution: {
        en: '$l = \\frac{h}{\\cos 60^\\circ} = \\frac{2\\text{ cm}}{0.5} = 4\\text{ cm}$.',
        hi: '$l = \\frac{2}{\\cos 60^\\circ} = 4\\text{ cm}$।',
      },
    },
    shortcuts: {
      en: ['If capillary length $L < h$, water rises to the top and adjusts its meniscus radius $R\' = L r / h$ without overflowing!'],
      hi: ['यदि केशनली की लंबाई $L < h$ हो, तो द्रव बाहर नहीं बहता बल्कि मेनिस्कस की त्रिज्या बढ़ जाती है!'],
    },
    commonMistakes: {
      en: ['Thinking water overflows from a short or tilted capillary tube.'],
      hi: ['छोटी या झुकी केशनली से पानी बाहर बहने की गलती समझ बैठना।'],
    },
    specialCases: {
      en: ['Force to lift a thin ring of radius $r$ from liquid surface: $F = 4\\pi r T + W$ (2 free surfaces).'],
      hi: ['$r$ त्रिज्या के पतले वलय को द्रव से ऊपर उठाने का बल: $F = 4\\pi r T + W$।'],
    },
    relatedFormulaIds: ['f-07-04', 'f-20-05'],
    sourceModule: 'Module 2',
    sourcePdfPage: 245,
    sourceChapter: 'Mechanical Properties of Fluids',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-07-04',
    chapterId: 'unit-07',
    topic: { en: 'Thermal Properties of Matter', hi: 'द्रव्य के तापीय गुण' },
    subtopic: { en: 'Thermometry & Pendulum Clock Error', hi: 'तापमापी पैमाने एवं लोलक घड़ी की त्रुटि' },
    name: {
      en: 'Arbitrary Thermometer Scale & Pendulum Clock Time Loss/Gain',
      hi: 'तापमापी पैमाना रूपांतरण एवं लोलक घड़ी में समय हानि/लाभ',
    },
    latex: '\\frac{X - X_{\\text{ice}}}{X_{\\text{steam}} - X_{\\text{ice}}} = \\frac{C}{100} = \\frac{F - 32}{180}; \\qquad \\Delta t_{\\text{day}} = \\frac{1}{2}\\alpha\\Delta\\theta \\times 86400\\text{ s}',
    plainText: '(X - LFP)/(UFP - LFP) = C/100 = (F - 32)/180; Pendulum clock error per day Δt = ½ α Δθ × 86400 s',
    equivalentForms: ['T_K = T_C + 273.15', '\\frac{\\Delta T}{T} = \\frac{1}{2}\\alpha\\Delta\\theta', '\\Delta\\rho = -\\rho\\gamma\\Delta\\theta'],
    explanation: {
      en: 'Any linear thermometer scale relates linearly to Celsius and Fahrenheit via its ice point (LFP) and steam point (UFP). For a metallic pendulum clock, a temperature rise $\\Delta\\theta$ increases length ($\\Delta L/L = \\alpha\\Delta\\theta$), increasing time period by $\\frac{1}{2}\\alpha\\Delta\\theta$ and making the clock run slow.',
      hi: 'कोई भी रैखिक तापमापी पैमाना अपने हिमांक और भाप बिंदु द्वारा सेल्सियस व फारेनहाइट से संबंधित होता है। धातु के लोलक वाली घड़ी में ताप बढ़ने पर लंबाई बढ़ती है, जिससे आवर्तकाल बढ़ता है और घड़ी प्रतिदिन $\\frac{1}{2}\\alpha\\Delta\\theta \\times 86400\\text{ s}$ सुस्त हो जाती है।',
    },
    variables: [
      { symbol: 'X_{\\text{ice}}, X_{\\text{steam}}', meaning: { en: 'Ice and steam point readings on scale X', hi: 'पैमाने X पर हिमांक व भाप बिंदु पाठ्यांक' }, unit: '°X' },
      { symbol: '\\alpha', meaning: { en: 'Coefficient of linear expansion', hi: 'रैखिक प्रसार गुणांक' }, unit: 'K⁻¹ or °C⁻¹' },
      { symbol: '\\Delta\\theta', meaning: { en: 'Change in temperature', hi: 'तापमान में परिवर्तन' }, unit: 'K or °C' },
    ],
    siUnit: 's (time error)',
    dimensionalFormula: '[M⁰L⁰T¹]',
    conditionsOfApplicability: {
      en: 'Small fractional expansion ($\\alpha\\Delta\\theta \\ll 1$) for binomial approximation.',
      hi: 'द्विपद सन्निकटन हेतु $\\alpha\\Delta\\theta \\ll 1$ होना चाहिए।',
    },
    whenToUse: {
      en: 'Faulty thermometer problems, Celsius-Fahrenheit conversions ($-40^\\circ\\text{C} = -40^\\circ\\text{F}$), and summer/winter pendulum clock errors.',
      hi: 'त्रुटिपूर्ण थर्मामीटर, °C-°F रूपांतरण तथा गर्मी/सर्दी में लोलक घड़ी के तेज/सुस्त होने के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A faulty thermometer reads $20^\\circ$ at freezing point and $150^\\circ$ at boiling point. What will it read at $60^\\circ\\text{C}$?',
        hi: 'एक थर्मामीटर हिमांक पर $20^\\circ$ और क्वथनांक पर $150^\\circ$ पढ़ता है। $60^\\circ\\text{C}$ पर इसका पाठ्यांक क्या होगा?',
      },
      solution: {
        en: '$\\frac{X - 20}{150 - 20} = \\frac{60}{100} \\Rightarrow X = 20 + 0.6 \\times 130 = 98^\\circ$.',
        hi: '$\\frac{X - 20}{130} = \\frac{60}{100} \\Rightarrow X = 98^\\circ$।',
      },
    },
    shortcuts: {
      en: ['Temperature rise ($\\Delta\\theta > 0$) $\\to$ clock loses time (slow); temperature drop $\\to$ clock gains time (fast).'],
      hi: ['ताप बढ़ने पर घड़ी सुस्त होती है (समय खोती है); ताप घटने पर घड़ी तेज होती है।'],
    },
    commonMistakes: {
      en: ['Forgetting the factor of $\\frac{1}{2}$ in $\\frac{\\Delta T}{T} = \\frac{1}{2}\\frac{\\Delta L}{L}$.'],
      hi: ['$\\frac{\\Delta T}{T} = \\frac{1}{2}\\alpha\\Delta\\theta$ में $\\frac{1}{2}$ का गुणक भूल जाना।'],
    },
    specialCases: {
      en: ['Apparent volume expansion of liquid in a vessel: $\\Delta V_{\\text{app}} = V(\\gamma_L - \\gamma_S)\\Delta\\theta$.'],
      hi: ['पात्र में द्रव का आभासी आयतन प्रसार: $\\Delta V_{\\text{app}} = V(\\gamma_L - \\gamma_S)\\Delta\\theta$।'],
    },
    relatedFormulaIds: ['f-07-05'],
    sourceModule: 'Module 3',
    sourcePdfPage: 7,
    sourceChapter: 'Thermal Properties of Matter',
    sourceType: 'theory',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
  {
    id: 'f-pdf-07-05',
    chapterId: 'unit-07',
    topic: { en: 'Heat Transfer (Conduction)', hi: 'ऊष्मा संचरण (चालन)' },
    subtopic: { en: 'Series/Parallel Slabs & Lake Freezing', hi: 'श्रेणी/समानांतर पट्टिकाएँ एवं झील का जमना' },
    name: {
      en: 'Equivalent Thermal Conductivity (Series & Parallel) & Lake Ice Thickness',
      hi: 'तुल्य ऊष्मा चालकता (श्रेणी/समानांतर) एवं झील में बर्फ की मोटाई',
    },
    latex: 'K_{\\text{series}} = \\frac{L_1 + L_2}{\\frac{L_1}{K_1} + \\frac{L_2}{K_2}}, \\quad K_{\\text{parallel}} = \\frac{K_1 A_1 + K_2 A_2}{A_1 + A_2}; \\qquad t = \\frac{\\rho L_f}{2 K \\theta}\\,y^2',
    plainText: 'K_series = (L1+L2)/(L1/K1 + L2/K2); K_parallel = (K1A1 + K2A2)/(A1 + A2); Ice freezing time t = (ρ L_f y²)/(2 K θ)',
    equivalentForms: ['K_{\\text{series}} = \\frac{2K_1K_2}{K_1+K_2} \\; (L_1 = L_2)', '\\theta_{\\text{junction}} = \\frac{K_1\\theta_1/L_1 + K_2\\theta_2/L_2}{K_1/L_1 + K_2/L_2}'],
    explanation: {
      en: 'Thermal resistance $R_{\\text{th}} = L/(KA)$ combines in series ($R = R_1 + R_2$) and parallel ($1/R = 1/R_1 + 1/R_2$) just like electrical resistors. For a lake freezing at $-\\theta^\\circ\\text{C}$ air temperature, the time to form ice of thickness $y$ grows as $y^2$.',
      hi: 'ऊष्मीय प्रतिरोध $R_{\\text{th}} = L/(KA)$ विद्युत प्रतिरोध की तरह श्रेणी व समानांतर में जुड़ते हैं। $-\\theta^\\circ\\text{C}$ पर झील में $y$ मोटाई की बर्फ जमने में लगा समय $t \\propto y^2$ होता है।',
    },
    variables: [
      { symbol: 'K_1, K_2', meaning: { en: 'Thermal conductivities of slabs', hi: 'पट्टिकाओं की ऊष्मा चालकताएँ' }, unit: 'W/(m·K)' },
      { symbol: 'y', meaning: { en: 'Thickness of ice layer formed', hi: 'जमी हुई बर्फ की मोटाई' }, unit: 'm' },
      { symbol: 'L_f', meaning: { en: 'Latent heat of fusion of ice', hi: 'बर्फ की गलन की गुप्त ऊष्मा' }, unit: 'J/kg' },
    ],
    siUnit: 'W/(m·K) (K_eq), s (time)',
    dimensionalFormula: '[M¹L¹T⁻³Θ⁻¹] / [M⁰L⁰T¹]',
    conditionsOfApplicability: {
      en: 'Steady-state 1D conduction with no lateral heat loss; water at $0^\\circ\\text{C}$ under ice.',
      hi: 'स्थायी अवस्था 1D चालन बिना पार्श्व ऊष्मा हानि के; बर्फ के नीचे जल $0^\\circ\\text{C}$ पर।',
    },
    whenToUse: {
      en: 'Composite wall/rod junction temperature problems and time to freeze ice from thickness $y_1$ to $y_2$ ($t \\propto y_2^2 - y_1^2$).',
      hi: 'संयुक्त छड़ के संधि ताप तथा बर्फ की मोटाई $y_1$ से $y_2$ होने में लगे समय ($t \\propto y_2^2 - y_1^2$) के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Two rods of equal length and area with conductivities $K$ and $2K$ are joined in series between $100^\\circ\\text{C}$ and $0^\\circ\\text{C}$. Find the junction temperature.',
        hi: 'समान लंबाई व क्षेत्रफल की दो छड़ें ($K$ और $2K$) $100^\\circ\\text{C}$ व $0^\\circ\\text{C}$ के बीच श्रेणीक्रम में हैं। संधि ताप ज्ञात करें।',
      },
      solution: {
        en: '$\\theta_j = \\frac{K(100) + 2K(0)}{K + 2K} = \\frac{100}{3} \\approx 33.3^\\circ\\text{C}$.',
        hi: '$\\theta_j = \\frac{100K}{3K} = 33.3^\\circ\\text{C}$।',
      },
    },
    shortcuts: {
      en: ['Time ratio to freeze $0\\to 1\\text{ cm}$, $1\\to 2\\text{ cm}$, $2\\to 3\\text{ cm}$ is $1 : 3 : 5$ (since $t \\propto y_2^2 - y_1^2$).'],
      hi: ['$0\\to 1\\text{ cm}$, $1\\to 2\\text{ cm}$, $2\\to 3\\text{ cm}$ बर्फ जमने के समय का अनुपात $1 : 3 : 5$ होता है।'],
    },
    commonMistakes: {
      en: ['Using $t \\propto y$ instead of $t \\propto y^2$ for lake freezing time.'],
      hi: ['झील जमने के समय के लिए $t \\propto y^2$ के बजाय गलती से $t \\propto y$ मान लेना।'],
    },
    specialCases: {
      en: ['Water equivalent of a calorimeter: $W = m s$ (in grams when $s$ is in cal/g·°C).'],
      hi: ['कैलोरीमीटर का जल तुल्यांक: $W = m s$।'],
    },
    relatedFormulaIds: ['f-07-06'],
    sourceModule: 'Module 3',
    sourcePdfPage: 32,
    sourceChapter: 'Thermal Properties of Matter',
    sourceType: 'derived',
    verificationStatus: 'verified',
    syllabusStatus: 'current-neet',
  },
];
