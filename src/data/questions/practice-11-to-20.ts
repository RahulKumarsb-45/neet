import { Question } from '@/types/physics';

/**
 * Original NEET-Pattern Practice Questions (Units 11 to 20).
 * Strictly separated from verified PYQs and aligned to official NMC syllabus.
 */
export const PRACTICE_11_TO_20: Question[] = [
  // UNIT 11
  {
    id: 'prac-11-01',
    chapterId: 'unit-11',
    topic: { en: 'Capacitors & Dielectrics', hi: 'संधारित्र व परावैद्युत' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A parallel plate air capacitor of capacitance $C$ is charged to potential $V$ and then disconnected from the battery. Now a dielectric slab of dielectric constant $K = 4$ is inserted to completely fill the space between the plates. The final electrostatic energy stored becomes:',
      hi: '$C$ धारिता के एक समानांतर पट्ट वायु संधारित्र को $V$ विभव तक आवेशित कर बैटरी से अलग कर दिया जाता है। अब प्लेटों के बीच $K = 4$ का परावैद्युत पूरी तरह भरने पर संचित ऊर्जा हो जाएगी:',
    },
    options: {
      en: ['$2 C V^2$', '$\\frac{1}{2} C V^2$', '$\\frac{1}{8} C V^2$', '$\\frac{1}{4} C V^2$'],
      hi: ['$2 C V^2$', '$\\frac{1}{2} C V^2$', '$\\frac{1}{8} C V^2$', '$\\frac{1}{4} C V^2$'],
    },
    correctIndex: 2,
    solution: {
      en: 'With battery disconnected, charge $Q = CV$ remains constant while $C\' = KC = 4C$. Final energy $U\' = \\frac{Q^2}{2C\'} = \\frac{(CV)^2}{2(4C)} = \\frac{1}{8}CV^2$.',
      hi: 'बैटरी हटी होने पर आवेश $Q = CV$ नियत रहता है और $C\' = 4C$ हो जाता है। अतः $U\' = \\frac{Q^2}{2C\'} = \\frac{1}{8}CV^2$।',
    },
    formulaUsedText: 'U = Q² / (2C); C′ = K C',
    formulaUsedIds: ['f-11-05'],
  },
  {
    id: 'prac-11-02',
    chapterId: 'unit-11',
    topic: { en: 'Electric Potential & Field', hi: 'विद्युत विभव व क्षेत्र' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Sixty-four identical spherical liquid drops each charged to a potential of $5\\text{ V}$ coalesce to form a single big drop. The electric potential at the surface of the big drop is:',
      hi: '$5\\text{ V}$ विभव तक आवेशित $64$ समान गोलाकार बूंदें मिलकर एक बड़ी बूंद बनाती हैं। बड़ी बूंद की सतह पर विद्युत विभव है:',
    },
    options: {
      en: ['$20\\text{ V}$', '$40\\text{ V}$', '$80\\text{ V}$', '$320\\text{ V}$'],
      hi: ['$20\\text{ V}$', '$40\\text{ V}$', '$80\\text{ V}$', '$320\\text{ V}$'],
    },
    correctIndex: 2,
    solution: {
      en: 'For $N$ drops coalescing: $V_{\\text{big}} = N^{2/3} V_0 = (64)^{2/3} \\times 5 = 16 \\times 5 = 80\\text{ V}$.',
      hi: 'बड़ी बूंद का विभव $V_{\\text{big}} = N^{2/3} V_0 = (64)^{2/3} \\times 5 = 16 \\times 5 = 80\\text{ V}$।',
    },
    formulaUsedText: 'V_big = N^(2/3) V₀',
    formulaUsedIds: ['f-11-04'],
  },

  // UNIT 12
  {
    id: 'prac-12-01',
    chapterId: 'unit-12',
    topic: { en: 'Resistance & Stretching', hi: 'प्रतिरोध व तार का खिंचाव' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A copper wire of resistance $10\\,\\Omega$ is stretched uniformly at constant volume so that its length becomes three times its original length. The new resistance of the wire is:',
      hi: '$10\\,\\Omega$ प्रतिरोध के एक ताँबे के तार को नियत आयतन पर एकसमान रूप से खींचकर लंबाई प्रारंभिक से तीन गुनी कर दी जाती है। तार का नया प्रतिरोध होगा:',
    },
    options: {
      en: ['$30\\,\\Omega$', '$60\\,\\Omega$', '$90\\,\\Omega$', '$10/9\\,\\Omega$'],
      hi: ['$30\\,\\Omega$', '$60\\,\\Omega$', '$90\\,\\Omega$', '$10/9\\,\\Omega$'],
    },
    correctIndex: 2,
    solution: {
      en: 'At constant volume $AL = \\text{const}$, $R \\propto L^2$. Stretching length $3$ times gives $R\' = 3^2 \\times 10 = 90\\,\\Omega$.',
      hi: 'नियत आयतन पर $R \\propto L^2$ होता है, अतः लंबाई $3$ गुनी करने पर $R\' = 3^2 \\times 10 = 90\\,\\Omega$।',
    },
    formulaUsedText: 'R′ = n² R (constant volume)',
    formulaUsedIds: ['f-12-01', 'f-12-02'],
  },
  {
    id: 'prac-12-02',
    chapterId: 'unit-12',
    topic: { en: 'Metre Bridge', hi: 'मीटर सेतु' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'In a metre bridge experiment, the null point is obtained at $40\\text{ cm}$ from the left end with resistances $X$ and $Y$ in the left and right gaps respectively. When a $12\\,\\Omega$ resistor is connected in parallel with $Y$, the null point shifts to $50\\text{ cm}$. Find $X$:',
      hi: 'मीटर सेतु प्रयोग में बाएँ व दाएँ अंतराल में क्रमशः $X$ व $Y$ होने पर शून्य विक्षेप बिंदु $40\\text{ cm}$ पर मिलता है। जब $Y$ के समानांतर $12\\,\\Omega$ का प्रतिरोध जोड़ते हैं, तो संतुलन बिंदु $50\\text{ cm}$ पर आ जाता है। $X$ का मान ज्ञात करें:',
    },
    options: {
      en: ['$4\\,\\Omega$', '$6\\,\\Omega$', '$8\\,\\Omega$', '$12\\,\\Omega$'],
      hi: ['$4\\,\\Omega$', '$6\\,\\Omega$', '$8\\,\\Omega$', '$12\\,\\Omega$'],
    },
    correctIndex: 0,
    solution: {
      en: 'Initially $\\frac{X}{Y} = \\frac{40}{60} = \\frac{2}{3} \\implies Y = 1.5X$. After shunting $Y$ with $12\\,\\Omega$, null point is $50\\text{ cm}$, so $X = Y_{\\text{eq}} = \\frac{12 Y}{12 + Y}$. Substituting $Y = 1.5X$: $X(12 + 1.5X) = 18X \\implies 1.5X = 6 \\implies X = 4\\,\\Omega$.',
      hi: 'प्रारंभ में $X/Y = 40/60 \\implies Y = 1.5X$। बाद में $50\\text{ cm}$ पर $X = \\frac{12 Y}{12+Y} \\implies 12 + 1.5X = 18 \\implies X = 4\\,\\Omega$।',
    },
    formulaUsedText: 'X / Y = l / (100 - l)',
    formulaUsedIds: ['f-12-04'],
  },

  // UNIT 13
  {
    id: 'prac-13-01',
    chapterId: 'unit-13',
    topic: { en: 'Motion of Charge in Magnetic Field', hi: 'चुंबकीय क्षेत्र में आवेश गति' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A proton and an alpha particle enter a uniform magnetic field perpendicularly with the same kinetic energy. The ratio of the radii of their circular paths ($r_p : r_\\alpha$) is:',
      hi: 'एक प्रोटॉन और एक अल्फा कण समान गतिज ऊर्जा के साथ एकसमान चुंबकीय क्षेत्र में लंबवत प्रवेश करते हैं। उनके वृत्तीय पथों की त्रिज्याओं का अनुपात ($r_p : r_\\alpha$) है:',
    },
    options: {
      en: ['$1 : 2$', '$2 : 1$', '$1 : 1$', '$1 : \\sqrt{2}$'],
      hi: ['$1 : 2$', '$2 : 1$', '$1 : 1$', '$1 : \\sqrt{2}$'],
    },
    correctIndex: 2,
    solution: {
      en: '$r = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{m}}{q}$. For proton ($m=1, q=1$) and alpha ($m=4, q=2$): $\\frac{r_p}{r_\\alpha} = \\frac{\\sqrt{1}/1}{\\sqrt{4}/2} = \\frac{1}{1} = 1 : 1$.',
      hi: '$r \\propto \\frac{\\sqrt{m}}{q}$। प्रोटॉन ($1,1$) और अल्फा ($4,2$) के लिए अनुपात $\\frac{1}{2/2} = 1 : 1$ होगा।',
    },
    formulaUsedText: 'r = √(2mK) / (qB)',
    formulaUsedIds: ['f-13-02'],
  },
  {
    id: 'prac-13-02',
    chapterId: 'unit-13',
    topic: { en: 'Galvanometer Conversion', hi: 'धारामापी का रूपांतरण' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A galvanometer of coil resistance $90\\,\\Omega$ gives full-scale deflection for a current of $10\\text{ mA}$. To convert it into an ammeter of range $1\\text{ A}$, the shunt resistance required is:',
      hi: '$90\\,\\Omega$ प्रतिरोध का धारामापी $10\\text{ mA}$ पर पूर्ण विक्षेप देता है। इसे $1\\text{ A}$ परास के अमीटर में बदलने हेतु आवश्यक शंट प्रतिरोध है:',
    },
    options: {
      en: ['$0.909\\,\\Omega$', '$9.09\\,\\Omega$', '$1.0\\,\\Omega$', '$10\\,\\Omega$'],
      hi: ['$0.909\\,\\Omega$', '$9.09\\,\\Omega$', '$1.0\\,\\Omega$', '$10\\,\\Omega$'],
    },
    correctIndex: 0,
    solution: {
      en: 'Shunt $S = \\frac{I_g G}{I - I_g} = \\frac{0.01 \\times 90}{1 - 0.01} = \\frac{0.9}{0.99} = \\frac{10}{11} \\approx 0.909\\,\\Omega$ connected in parallel.',
      hi: 'शंट $S = \\frac{I_g G}{I - I_g} = \\frac{0.01 \\times 90}{0.99} = \\frac{10}{11} \\approx 0.909\\,\\Omega$।',
    },
    formulaUsedText: 'S = I_g G / (I - I_g)',
    formulaUsedIds: ['f-13-03'],
  },

  // UNIT 14
  {
    id: 'prac-14-01',
    chapterId: 'unit-14',
    topic: { en: 'Motional & Induced EMF', hi: 'गतिक एवं प्रेरित वि.वा.ब.' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A metal wheel with $10$ metallic spokes each of length $0.5\\text{ m}$ rotates at $120\\text{ rpm}$ in a plane perpendicular to a uniform magnetic field of $0.4\\text{ G}$ ($4 \\times 10^{-5}\\text{ T}$). The induced EMF between the axle and the rim is:',
      hi: '$0.5\\text{ m}$ लंबी $10$ धातु की तीलियों वाला पहिया $4 \\times 10^{-5}\\text{ T}$ के लंबवत चुंबकीय क्षेत्र में $120\\text{ rpm}$ से घूमता है। धुरी और रिम के बीच प्रेरित वि.वा.ब. है:',
    },
    options: {
      en: ['$2\\pi \\times 10^{-5}\\text{ V}$', '$2\\pi \\times 10^{-4}\\text{ V}$', '$10^{-5}\\text{ V}$', '$4\\pi \\times 10^{-5}\\text{ V}$'],
      hi: ['$2\\pi \\times 10^{-5}\\text{ V}$', '$2\\pi \\times 10^{-4}\\text{ V}$', '$10^{-5}\\text{ V}$', '$4\\pi \\times 10^{-5}\\text{ V}$'],
    },
    correctIndex: 0,
    solution: {
      en: 'Spokes are connected in parallel between axle and rim, so EMF is independent of the number of spokes! Frequency $f = 120/60 = 2\\text{ Hz}$, $\\omega = 2\\pi(2) = 4\\pi\\text{ rad/s}$. $e = \\frac{1}{2}B\\omega L^2 = \\frac{1}{2}(4\\times 10^{-5})(4\\pi)(0.5)^2 = 2\\pi\\times 10^{-5}\\text{ V}$.',
      hi: 'सभी तीलियाँ समानांतर में होती हैं अतः वि.वा.ब. तीलियों की संख्या से स्वतंत्र रहता है। $e = \\frac{1}{2}B\\omega L^2 = \\frac{1}{2}(4\\times 10^{-5})(4\\pi)(0.25) = 2\\pi \\times 10^{-5}\\text{ V}$।',
    },
    formulaUsedText: 'e = ½ B ω L²',
    formulaUsedIds: ['f-14-01'],
  },

  // UNIT 15
  {
    id: 'prac-15-01',
    chapterId: 'unit-15',
    topic: { en: 'Displacement Current', hi: 'विस्थापन धारा' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A parallel plate capacitor of capacitance $20\\,\\mu\\text{F}$ is being charged by a voltage source whose potential changes at the rate of $3\\text{ V/s}$. The displacement current through the capacitor is:',
      hi: '$20\\,\\mu\\text{F}$ धारिता वाले समानांतर पट्ट संधारित्र को ऐसे स्रोत से आवेशित किया जा रहा है जिसका विभव $3\\text{ V/s}$ की दर से बदल रहा है। संधारित्र में विस्थापन धारा है:',
    },
    options: {
      en: ['$60\\text{ A}$', '$60\\,\\mu\\text{A}$', '$6\\text{ mA}$', 'Zero'],
      hi: ['$60\\text{ A}$', '$60\\,\\mu\\text{A}$', '$6\\text{ mA}$', 'शून्य'],
    },
    correctIndex: 1,
    solution: {
      en: '$I_d = C \\frac{dV}{dt} = (20 \\times 10^{-6}\\text{ F}) \\times (3\\text{ V/s}) = 60 \\times 10^{-6}\\text{ A} = 60\\,\\mu\\text{A}$.',
      hi: '$I_d = C(dV/dt) = (20\\times 10^{-6}) \\times 3 = 60\\,\\mu\\text{A}$।',
    },
    formulaUsedText: 'I_d = C (dV/dt)',
    formulaUsedIds: ['f-15-01'],
  },
  {
    id: 'prac-15-02',
    chapterId: 'unit-15',
    topic: { en: 'EM Wave E & B Vectors', hi: 'EM तरंग में E व B सदिश' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A plane electromagnetic wave propagates along the $+z$-direction. If at a given instant its electric field vector is $\\vec{E} = 90\\hat{i}\\text{ V/m}$, the corresponding magnetic field vector $\\vec{B}$ is:',
      hi: 'एक समतल विद्युतचुंबकीय तरंग $+z$ दिशा में संचरित हो रही है। यदि किसी क्षण इसका विद्युत क्षेत्र $\\vec{E} = 90\\hat{i}\\text{ V/m}$ है, तो संगत चुंबकीय क्षेत्र $\\vec{B}$ होगा:',
    },
    options: {
      en: ['$3 \\times 10^{-7}\\hat{j}\\text{ T}$', '$-3 \\times 10^{-7}\\hat{j}\\text{ T}$', '$3 \\times 10^{-7}\\hat{k}\\text{ T}$', '$2.7 \\times 10^{10}\\hat{j}\\text{ T}$'],
      hi: ['$3 \\times 10^{-7}\\hat{j}\\text{ T}$', '$-3 \\times 10^{-7}\\hat{j}\\text{ T}$', '$3 \\times 10^{-7}\\hat{k}\\text{ T}$', '$2.7 \\times 10^{10}\\hat{j}\\text{ T}$'],
    },
    correctIndex: 0,
    solution: {
      en: 'Magnitude $B = \\frac{E}{c} = \\frac{90}{3 \\times 10^8} = 3 \\times 10^{-7}\\text{ T}$. Propagation direction is $\\hat{E} \\times \\hat{B} = +\\hat{k}$. Since $\\hat{i} \\times \\hat{j} = +\\hat{k}$, $\\vec{B}$ points along $+\\hat{j}$.',
      hi: '$B = E/c = 90 / (3\\times 10^8) = 3\\times 10^{-7}\\text{ T}$। संचरण दिशा $\\hat{E} \\times \\hat{B} = +\\hat{k}$ होने से $\\hat{i} \\times \\hat{j} = \\hat{k}$, अतः $\\vec{B} = 3\\times 10^{-7}\\hat{j}\\text{ T}$।',
    },
    formulaUsedText: 'B = E/c; Propagation along E × B',
    formulaUsedIds: ['f-15-02'],
  },

  // UNIT 16
  {
    id: 'prac-16-01',
    chapterId: 'unit-16',
    topic: { en: 'Lens Maker’s Formula', hi: 'लेंस मेकर सूत्र' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A biconvex lens of refractive index $1.5$ has focal length $15\\text{ cm}$ in air. When immersed completely in a liquid of refractive index $1.65$, the lens behaves as:',
      hi: '$1.5$ अपवर्तनांक वाले उभयोत्तल लेंस की वायु में फोकस दूरी $15\\text{ cm}$ है। जब इसे $1.65$ अपवर्तनांक के द्रव में पूरी तरह डुबाया जाता है, तो यह व्यवहार करेगा:',
    },
    options: {
      en: ['A converging lens of larger focal length', 'A diverging lens', 'A plane glass plate', 'A converging lens of smaller focal length'],
      hi: ['अधिक फोकस दूरी के अभिसारी लेंस की तरह', 'अपसारी लेंस की तरह', 'समतल काँच की पट्टिका की तरह', 'कम फोकस दूरी के अभिसारी लेंस की तरह'],
    },
    correctIndex: 1,
    solution: {
      en: 'By lens-maker’s formula, $\\frac{1}{f} = \\left(\\frac{n_L}{n_m} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$. Because $n_m (1.65) > n_L (1.5)$, $(n_L/n_m - 1) < 0$, reversing the sign of $f$ so the convex lens acts as a **diverging (concave) lens**.',
      hi: 'चूँकि माध्यम का अपवर्तनांक ($1.65$) लेंस ($1.5$) से अधिक है, $(n_L/n_m - 1)$ ऋणात्मक हो जाता है और उत्तल लेंस **अपसारी लेंस** की तरह कार्य करने लगता है।',
    },
    formulaUsedText: '1/f = (n_L/n_m - 1)(1/R₁ - 1/R₂)',
    formulaUsedIds: ['f-16-02'],
  },

  // UNIT 17
  {
    id: 'prac-17-01',
    chapterId: 'unit-17',
    topic: { en: 'Photoelectric Effect', hi: 'प्रकाश-विद्युत प्रभाव' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Photons of energy $4.5\\text{ eV}$ are incident on a metallic surface of work function $2.5\\text{ eV}$. The stopping potential required to stop the fastest photoelectrons is:',
      hi: '$2.5\\text{ eV}$ कार्यफलन वाली धातु की सतह पर $4.5\\text{ eV}$ ऊर्जा के फोटॉन आपतित होते हैं। तीव्रतम प्रकाश-इलेक्ट्रॉनों को रोकने के लिए आवश्यक निरोधी विभव है:',
    },
    options: {
      en: ['$7.0\\text{ V}$', '$2.0\\text{ V}$', '$4.5\\text{ V}$', '$2.5\\text{ V}$'],
      hi: ['$7.0\\text{ V}$', '$2.0\\text{ V}$', '$4.5\\text{ V}$', '$2.5\\text{ V}$'],
    },
    correctIndex: 1,
    solution: {
      en: '$eV_s = h\\nu - \\phi_0 = 4.5\\text{ eV} - 2.5\\text{ eV} = 2.0\\text{ eV} \\implies V_s = 2.0\\text{ V}$.',
      hi: '$eV_s = E - \\phi_0 = 4.5 - 2.5 = 2.0\\text{ eV}$, अतः निरोधी विभव $V_s = 2.0\\text{ V}$।',
    },
    formulaUsedText: 'e V_s = hν - φ₀',
    formulaUsedIds: ['f-17-01'],
  },
  {
    id: 'prac-17-02',
    chapterId: 'unit-17',
    topic: { en: 'de Broglie Wavelength', hi: 'डी-ब्रॉग्ली तरंगदैर्ध्य' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'An electron is accelerated from rest through a potential difference of $144\\text{ V}$. Its de Broglie wavelength is approximately:',
      hi: 'एक इलेक्ट्रॉन को विराम से $144\\text{ V}$ विभवांतर से त्वरित किया जाता है। इसकी डी-ब्रॉग्ली तरंगदैर्ध्य लगभग है:',
    },
    options: {
      en: ['$1.02\\text{ \\AA}$', '$12.27\\text{ \\AA}$', '$0.102\\text{ \\AA}$', '$2.04\\text{ \\AA}$'],
      hi: ['$1.02\\text{ \\AA}$', '$12.27\\text{ \\AA}$', '$0.102\\text{ \\AA}$', '$2.04\\text{ \\AA}$'],
    },
    correctIndex: 0,
    solution: {
      en: 'Using $\\lambda_e \\approx \\frac{12.27}{\\sqrt{V}}\\text{ \\AA} = \\frac{12.27}{\\sqrt{144}} = \\frac{12.27}{12} \\approx 1.02\\text{ \\AA}$.',
      hi: '$\\lambda_e \\approx \\frac{12.27}{\\sqrt{144}} = \\frac{12.27}{12} \\approx 1.02\\text{ \\AA}$।',
    },
    formulaUsedText: 'λ_e ≈ 12.27 / √V Å',
    formulaUsedIds: ['f-17-02'],
  },

  // UNIT 18
  {
    id: 'prac-18-01',
    chapterId: 'unit-18',
    topic: { en: 'Nuclear Size & Density', hi: 'नाभिक का आकार व घनत्व' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'If the radius of ${}^{27}\\text{Al}$ nucleus is $3.6\\text{ fm}$, the radius of ${}^{125}\\text{Te}$ nucleus is:',
      hi: 'यदि ${}^{27}\\text{Al}$ नाभिक की त्रिज्या $3.6\\text{ fm}$ हो, तो ${}^{125}\\text{Te}$ नाभिक की त्रिज्या होगी:',
    },
    options: {
      en: ['$4.8\\text{ fm}$', '$6.0\\text{ fm}$', '$7.2\\text{ fm}$', '$5.0\\text{ fm}$'],
      hi: ['$4.8\\text{ fm}$', '$6.0\\text{ fm}$', '$7.2\\text{ fm}$', '$5.0\\text{ fm}$'],
    },
    correctIndex: 1,
    solution: {
      en: '$R = R_0 A^{1/3} \\implies \\frac{R_2}{R_1} = \\left(\\frac{125}{27}\\right)^{1/3} = \\frac{5}{3} \\implies R_2 = \\frac{5}{3} \\times 3.6 = 6.0\\text{ fm}$.',
      hi: '$R_2 = R_1 (125/27)^{1/3} = (5/3) \\times 3.6 = 6.0\\text{ fm}$।',
    },
    formulaUsedText: 'R = R₀ A^(1/3)',
    formulaUsedIds: ['f-18-03'],
  },
  {
    id: 'prac-18-02',
    chapterId: 'unit-18',
    topic: { en: 'Hydrogen Spectrum', hi: 'हाइड्रोजन स्पेक्ट्रम' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'An electron in a hydrogen atom jumps from $n = 4$ to the ground state $n = 1$. The maximum number of distinct spectral lines that can be emitted in this process (considering an ensemble of atoms) is:',
      hi: 'हाइड्रोजन परमाणु के समूह में इलेक्ट्रॉन $n = 4$ से मूल अवस्था $n = 1$ में लौटते हैं। उत्सर्जित हो सकने वाली अधिकतम स्पेक्ट्रम रेखाओं की संख्या है:',
    },
    options: {
      en: ['$3$', '$4$', '$6$', '$10$'],
      hi: ['$3$', '$4$', '$6$', '$10$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Maximum possible emission lines $= \\frac{n(n - 1)}{2} = \\frac{4 \\times 3}{2} = 6$.',
      hi: 'अधिकतम उत्सर्जित रेखाएँ $= \\frac{n(n-1)}{2} = \\frac{4\\times 3}{2} = 6$।',
    },
    formulaUsedText: 'N_lines = n(n - 1) / 2',
    formulaUsedIds: ['f-18-02'],
  },

  // UNIT 19
  {
    id: 'prac-19-01',
    chapterId: 'unit-19',
    topic: { en: 'Semiconductors', hi: 'अर्धचालक' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'In a full-wave rectifier circuit operating from a $50\\text{ Hz}$ AC mains supply, the fundamental frequency in the ripple of the output voltage is:',
      hi: '$50\\text{ Hz}$ AC मेन्स से चलने वाले पूर्ण तरंग दिष्टकारी के निर्गत विभव में उर्मिका (ripple) की मूल आवृत्ति है:',
    },
    options: {
      en: ['$25\\text{ Hz}$', '$50\\text{ Hz}$', '$100\\text{ Hz}$', '$200\\text{ Hz}$'],
      hi: ['$25\\text{ Hz}$', '$50\\text{ Hz}$', '$100\\text{ Hz}$', '$200\\text{ Hz}$'],
    },
    correctIndex: 2,
    solution: {
      en: 'In a full-wave rectifier, both positive and negative half-cycles produce unidirectional pulses, doubling the ripple frequency: $f_{\\text{FWR}} = 2 f_{\\text{in}} = 2 \\times 50 = 100\\text{ Hz}$.',
      hi: 'पूर्ण तरंग दिष्टकारी में प्रत्येक आधे चक्र पर निर्गत मिलता है, अतः आवृत्ति दोगुनी $= 2 \\times 50 = 100\\text{ Hz}$ होती है।',
    },
    formulaUsedText: 'f_FWR = 2 f_in',
    formulaUsedIds: ['f-19-02'],
  },
  {
    id: 'prac-19-02',
    chapterId: 'unit-19',
    topic: { en: 'Zener Diode Regulator', hi: 'जेनर डायोड नियामक' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A Zener diode with breakdown voltage $V_Z = 6\\text{ V}$ is connected across a load resistor $R_L = 2\\text{ k}\\Omega$ in a regulator circuit powered by $V_{\\text{in}} = 16\\text{ V}$ through a series resistor $R_S = 500\\,\\Omega$. The current flowing through the Zener diode is:',
      hi: '$V_Z = 6\\text{ V}$ का एक जेनर डायोड $R_L = 2\\text{ k}\\Omega$ लोड के समानांतर जुड़ा है और $R_S = 500\\,\\Omega$ श्रेणी प्रतिरोध के साथ $V_{\\text{in}} = 16\\text{ V}$ स्रोत से जुड़ा है। जेनर डायोड से प्रवाहित धारा है:',
    },
    options: {
      en: ['$3\\text{ mA}$', '$17\\text{ mA}$', '$20\\text{ mA}$', '$23\\text{ mA}$'],
      hi: ['$3\\text{ mA}$', '$17\\text{ mA}$', '$20\\text{ mA}$', '$23\\text{ mA}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Series current $I_S = \\frac{V_{\\text{in}} - V_Z}{R_S} = \\frac{16 - 6}{500} = 0.02\\text{ A} = 20\\text{ mA}$. Load current $I_L = \\frac{V_Z}{R_L} = \\frac{6}{2000} = 3\\text{ mA}$. Zener current $I_Z = I_S - I_L = 20 - 3 = 17\\text{ mA}$.',
      hi: 'श्रेणी धारा $I_S = (16-6)/500 = 20\\text{ mA}$, लोड धारा $I_L = 6/2000 = 3\\text{ mA}$। अतः $I_Z = 20 - 3 = 17\\text{ mA}$।',
    },
    formulaUsedText: 'I_Z = (V_in - V_Z)/R_S - V_Z/R_L',
    formulaUsedIds: ['f-19-02'],
  },

  // UNIT 20
  {
    id: 'prac-20-01',
    chapterId: 'unit-20',
    topic: { en: 'Resonance Tube Experiment', hi: 'अनुनाद नली प्रयोग' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'In a resonance column experiment using a tuning fork of frequency $512\\text{ Hz}$, the first and second resonance lengths are observed at $16.0\\text{ cm}$ and $50.0\\text{ cm}$ respectively. The speed of sound in air at room temperature is:',
      hi: '$512\\text{ Hz}$ आवृत्ति के स्वरित्र के साथ अनुनाद स्तंभ प्रयोग में प्रथम व द्वितीय अनुनाद लंबाइयाँ क्रमशः $16.0\\text{ cm}$ और $50.0\\text{ cm}$ मिलती हैं। कमरे के ताप पर वायु में ध्वनि की चाल है:',
    },
    options: {
      en: ['$327.68\\text{ m/s}$', '$348.16\\text{ m/s}$', '$332.0\\text{ m/s}$', '$354.5\\text{ m/s}$'],
      hi: ['$327.68\\text{ m/s}$', '$348.16\\text{ m/s}$', '$332.0\\text{ m/s}$', '$354.5\\text{ m/s}$'],
    },
    correctIndex: 1,
    solution: {
      en: '$v = 2f(L_2 - L_1) = 2 \\times 512 \\times (0.50 - 0.16) = 1024 \\times 0.34 = 348.16\\text{ m/s}$.',
      hi: '$v = 2f(L_2 - L_1) = 2 \\times 512 \\times 0.34 = 348.16\\text{ m/s}$।',
    },
    formulaUsedText: 'v = 2 f (L₂ - L₁)',
    formulaUsedIds: ['f-20-02'],
  },
  {
    id: 'prac-20-02',
    chapterId: 'unit-20',
    topic: { en: 'Half-Deflection Galvanometer', hi: 'अर्ध-विक्षेप धारामापी' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'While determining galvanometer resistance by half-deflection method, a series resistance $R = 9900\\,\\Omega$ produces deflection $20\\text{ divisions}$, and a parallel shunt $S = 100\\,\\Omega$ reduces deflection to $10\\text{ divisions}$. The resistance of the galvanometer is:',
      hi: 'अर्ध-विक्षेप विधि से धारामापी का प्रतिरोध ज्ञात करने में श्रेणी प्रतिरोध $R = 9900\\,\\Omega$ पर $20$ भाग विक्षेप तथा शंट $S = 100\\,\\Omega$ लगाने पर $10$ भाग विक्षेप मिलता है। धारामापी का प्रतिरोध है:',
    },
    options: {
      en: ['$99\\,\\Omega$', '$100\\,\\Omega$', '$101.02\\,\\Omega$', '$98.02\\,\\Omega$'],
      hi: ['$99\\,\\Omega$', '$100\\,\\Omega$', '$101.02\\,\\Omega$', '$98.02\\,\\Omega$'],
    },
    correctIndex: 2,
    solution: {
      en: '$G = \\frac{R S}{R - S} = \\frac{9900 \\times 100}{9900 - 100} = \\frac{990000}{9800} = \\frac{9900}{98} \\approx 101.02\\,\\Omega$.',
      hi: '$G = \\frac{R S}{R - S} = \\frac{9900 \\times 100}{9800} \\approx 101.02\\,\\Omega$।',
    },
    formulaUsedText: 'G = RS / (R - S)',
    formulaUsedIds: ['f-20-03'],
  },
  {
    id: 'prac-11-03',
    chapterId: 'unit-11',
    topic: { en: 'Electric Dipole Torque', hi: 'विद्युत द्विध्रुव बल आघूर्ण' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'An electric dipole with dipole moment $4 \\times 10^{-9}\\text{ C}\\cdot\\text{m}$ is aligned at $30^\\circ$ with a uniform electric field of magnitude $5 \\times 10^4\\text{ N/C}$. The magnitude of torque acting on the dipole is:',
      hi: '$4 \\times 10^{-9}\\text{ C}\\cdot\\text{m}$ द्विध्रुव आघूर्ण का एक विद्युत द्विध्रुव $5 \\times 10^4\\text{ N/C}$ के एकसमान विद्युत क्षेत्र से $30^\\circ$ कोण पर स्थित है। द्विध्रुव पर लगने वाले बल आघूर्ण का परिमाण है:',
    },
    options: {
      en: ['$10^{-4}\\text{ N}\\cdot\\text{m}$', '$2 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$', '$1.73 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$', '$0.5 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$'],
      hi: ['$10^{-4}\\text{ N}\\cdot\\text{m}$', '$2 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$', '$1.73 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$', '$0.5 \\times 10^{-4}\\text{ N}\\cdot\\text{m}$'],
    },
    correctIndex: 0,
    solution: {
      en: '$\\tau = p E \\sin\\theta = (4 \\times 10^{-9})(5 \\times 10^4)\\sin 30^\\circ = 2 \\times 10^{-4} \\times 0.5 = 10^{-4}\\text{ N}\\cdot\\text{m}$.',
      hi: '$\\tau = p E \\sin 30^\\circ = (4 \\times 10^{-9})(5 \\times 10^4)(0.5) = 10^{-4}\\text{ N}\\cdot\\text{m}$।',
    },
    formulaUsedText: 'τ = p E sinθ',
    formulaUsedIds: ['f-11-02'],
  },
  {
    id: 'prac-12-03',
    chapterId: 'unit-12',
    topic: { en: 'Parallel Grouping of Cells', hi: 'सेलों का समानांतर संयोजन' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Two cells of EMFs $6\\text{ V}$ and $4\\text{ V}$ having internal resistances $1\\,\\Omega$ and $2\\,\\Omega$ respectively are connected in parallel with like polarities joined together. Their equivalent EMF and internal resistance are respectively:',
      hi: '$6\\text{ V}, 1\\,\\Omega$ तथा $4\\text{ V}, 2\\,\\Omega$ के दो सेल समान ध्रुवता से समानांतर क्रम में जुड़े हैं। संयोजन का तुल्य वि.वा.ब. व आंतरिक प्रतिरोध क्रमशः हैं:',
    },
    options: {
      en: ['$\\frac{14}{3}\\text{ V},\\; \\frac{2}{3}\\,\\Omega$', '$\\frac{16}{3}\\text{ V},\\; \\frac{2}{3}\\,\\Omega$', '$5\\text{ V},\\; 3\\,\\Omega$', '$\\frac{16}{3}\\text{ V},\\; \\frac{3}{2}\\,\\Omega$'],
      hi: ['$\\frac{14}{3}\\text{ V},\\; \\frac{2}{3}\\,\\Omega$', '$\\frac{16}{3}\\text{ V},\\; \\frac{2}{3}\\,\\Omega$', '$5\\text{ V},\\; 3\\,\\Omega$', '$\\frac{16}{3}\\text{ V},\\; \\frac{3}{2}\\,\\Omega$'],
    },
    correctIndex: 1,
    solution: {
      en: '$E_{\\text{eq}} = \\frac{E_1 r_2 + E_2 r_1}{r_1 + r_2} = \\frac{6(2) + 4(1)}{1 + 2} = \\frac{16}{3}\\text{ V}$, and $r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2} = \\frac{1 \\times 2}{1 + 2} = \\frac{2}{3}\\,\\Omega$.',
      hi: '$E_{\\text{eq}} = \\frac{6(2) + 4(1)}{3} = \\frac{16}{3}\\text{ V}$ तथा $r_{\\text{eq}} = \\frac{1 \\times 2}{3} = \\frac{2}{3}\\,\\Omega$।',
    },
    formulaUsedText: 'E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂)',
    formulaUsedIds: ['f-12-03'],
  },
  {
    id: 'prac-13-03',
    chapterId: 'unit-13',
    topic: { en: 'Circular Motion in Magnetic Field', hi: 'चुंबकीय क्षेत्र में वृत्तीय गति' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A proton and an $\\alpha$-particle enter a uniform magnetic field perpendicularly with the same kinetic energy. The ratio of the radii of their circular paths $r_p : r_\\alpha$ is:',
      hi: 'एक प्रोटॉन और एक $\\alpha$-कण समान गतिज ऊर्जा के साथ एकसमान चुंबकीय क्षेत्र में लंबवत प्रवेश करते हैं। उनके वृत्ताकार पथों की त्रिज्याओं का अनुपात $r_p : r_\\alpha$ होगा:',
    },
    options: {
      en: ['$1 : 2$', '$2 : 1$', '$1 : 1$', '$1 : 4$'],
      hi: ['$1 : 2$', '$2 : 1$', '$1 : 1$', '$1 : 4$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Radius $r = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{m}}{q}$ for fixed $K, B$. Since $m_\\alpha = 4m_p$ and $q_\\alpha = 2q_p$, $\\frac{r_p}{r_\\alpha} = \\frac{\\sqrt{1}}{1} \\Big/ \\frac{\\sqrt{4}}{2} = 1 : 1$.',
      hi: '$r = \\frac{\\sqrt{2mK}}{qB} \\propto \\frac{\\sqrt{m}}{q}$। चूँकि $m_\\alpha = 4m_p$ व $q_\\alpha = 2q_p$, अतः $r_p : r_\\alpha = 1 : 1$।',
    },
    formulaUsedText: 'r = √(2mK) / (qB)',
    formulaUsedIds: ['f-13-02'],
  },
  {
    id: 'prac-13-04',
    chapterId: 'unit-13',
    topic: { en: 'Ammeter Conversion', hi: 'अमीटर में रूपांतरण' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A galvanometer coil of resistance $99\\,\\Omega$ gives full-scale deflection for a current of $1\\text{ mA}$. The shunt resistance required to convert it into an ammeter of range $100\\text{ mA}$ is:',
      hi: '$99\\,\\Omega$ प्रतिरोध का धारामापी $1\\text{ mA}$ धारा पर पूर्ण पैमाने का विक्षेप देता है। इसे $100\\text{ mA}$ परास के अमीटर में बदलने हेतु आवश्यक शंट प्रतिरोध है:',
    },
    options: {
      en: ['$0.1\\,\\Omega$', '$1.0\\,\\Omega$', '$9.9\\,\\Omega$', '$0.99\\,\\Omega$'],
      hi: ['$0.1\\,\\Omega$', '$1.0\\,\\Omega$', '$9.9\\,\\Omega$', '$0.99\\,\\Omega$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Required shunt $S = \\frac{I_g G}{I - I_g} = \\frac{1\\text{ mA} \\times 99\\,\\Omega}{100\\text{ mA} - 1\\text{ mA}} = \\frac{99}{99} = 1.0\\,\\Omega$.',
      hi: 'शंट $S = \\frac{I_g G}{I - I_g} = \\frac{1 \\times 99}{100 - 1} = 1.0\\,\\Omega$।',
    },
    formulaUsedText: 'S = I_g G / (I - I_g)',
    formulaUsedIds: ['f-13-03'],
  },
  {
    id: 'prac-14-02',
    chapterId: 'unit-14',
    topic: { en: 'AC Waveform & RMS Value', hi: 'प्रत्यावर्ती धारा व RMS मान' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'An alternating current is represented by $I = 10\\sin(100\\pi t)\\text{ A}$. Its RMS current and frequency are respectively:',
      hi: 'प्रत्यावर्ती धारा समीकरण $I = 10\\sin(100\\pi t)\\text{ A}$ द्वारा दी गई है। इसका वर्ग-माध्य-मूल (RMS) मान तथा आवृत्ति क्रमशः हैं:',
    },
    options: {
      en: ['$10\\text{ A},\\; 50\\text{ Hz}$', '$5\\sqrt{2}\\text{ A},\\; 50\\text{ Hz}$', '$5\\sqrt{2}\\text{ A},\\; 100\\text{ Hz}$', '$10\\sqrt{2}\\text{ A},\\; 50\\text{ Hz}$'],
      hi: ['$10\\text{ A},\\; 50\\text{ Hz}$', '$5\\sqrt{2}\\text{ A},\\; 50\\text{ Hz}$', '$5\\sqrt{2}\\text{ A},\\; 100\\text{ Hz}$', '$10\\sqrt{2}\\text{ A},\\; 50\\text{ Hz}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Peak current $I_0 = 10\\text{ A} \\implies I_{\\text{rms}} = \\frac{10}{\\sqrt{2}} = 5\\sqrt{2}\\text{ A}$. Angular frequency $\\omega = 2\\pi f = 100\\pi \\implies f = 50\\text{ Hz}$.',
      hi: '$I_{\\text{rms}} = 10/\\sqrt{2} = 5\\sqrt{2}\\text{ A}$ तथा $2\\pi f = 100\\pi \\implies f = 50\\text{ Hz}$।',
    },
    formulaUsedText: 'I_rms = I₀/√2; ω = 2πf',
    formulaUsedIds: ['f-14-03', 'f-14-05'],
  },
  {
    id: 'prac-14-03',
    chapterId: 'unit-14',
    topic: { en: 'Self-Inductance & Energy', hi: 'स्व-प्रेरकत्व व चुंबकीय ऊर्जा' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'When the current in a coil drops steadily from $5\\text{ A}$ to $1\\text{ A}$ in $0.1\\text{ s}$, an average EMF of $8\\text{ V}$ is induced. The self-inductance $L$ and the initial magnetic energy stored at $5\\text{ A}$ are respectively:',
      hi: 'किसी कुंडली में धारा $0.1\\text{ s}$ में $5\\text{ A}$ से घटकर $1\\text{ A}$ हो जाती है जिससे $8\\text{ V}$ का औसत वि.वा.ब. प्रेरित होता है। कुंडली का स्व-प्रेरकत्व व $5\\text{ A}$ पर संचित ऊर्जा क्रमशः हैं:',
    },
    options: {
      en: ['$0.2\\text{ H},\\; 2.5\\text{ J}$', '$0.4\\text{ H},\\; 5.0\\text{ J}$', '$0.2\\text{ H},\\; 5.0\\text{ J}$', '$0.16\\text{ H},\\; 2.0\\text{ J}$'],
      hi: ['$0.2\\text{ H},\\; 2.5\\text{ J}$', '$0.4\\text{ H},\\; 5.0\\text{ J}$', '$0.2\\text{ H},\\; 5.0\\text{ J}$', '$0.16\\text{ H},\\; 2.0\\text{ J}$'],
    },
    correctIndex: 0,
    solution: {
      en: '$|\\varepsilon| = L\\frac{\\Delta I}{\\Delta t} \\implies 8 = L\\frac{5 - 1}{0.1} = 40L \\implies L = 0.2\\text{ H}$. Energy stored at $5\\text{ A}$: $U = \\frac{1}{2}LI^2 = \\frac{1}{2}(0.2)(5)^2 = 2.5\\text{ J}$.',
      hi: '$8 = L\\frac{4}{0.1} \\implies L = 0.2\\text{ H}$, तथा संचित ऊर्जा $U = \\frac{1}{2}(0.2)(25) = 2.5\\text{ J}$।',
    },
    formulaUsedText: 'e = L dI/dt; U = ½ L I²',
    formulaUsedIds: ['f-14-02'],
  },
  {
    id: 'prac-15-03',
    chapterId: 'unit-15',
    topic: { en: 'Displacement Current', hi: 'विस्थापन धारा' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A parallel-plate capacitor of capacitance $2\\,\\mu\\text{F}$ is being charged such that the potential difference across it rises at a steady rate of $10^4\\text{ V/s}$. The displacement current between the plates is:',
      hi: '$2\\,\\mu\\text{F}$ धारिता के समानांतर प्लेट संधारित्र को इस प्रकार आवेशित किया जा रहा है कि विभवांतर $10^4\\text{ V/s}$ की दर से बढ़ रहा है। प्लेटों के मध्य विस्थापन धारा है:',
    },
    options: {
      en: ['$2\\text{ mA}$', '$20\\text{ mA}$', '$200\\text{ mA}$', '$0.2\\text{ mA}$'],
      hi: ['$2\\text{ mA}$', '$20\\text{ mA}$', '$200\\text{ mA}$', '$0.2\\text{ mA}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Displacement current $I_d = C\\frac{dV}{dt} = (2 \\times 10^{-6}\\text{ F})(10^4\\text{ V/s}) = 2 \\times 10^{-2}\\text{ A} = 20\\text{ mA}$.',
      hi: 'विस्थापन धारा $I_d = C\\frac{dV}{dt} = 2 \\times 10^{-6} \\times 10^4 = 0.02\\text{ A} = 20\\text{ mA}$।',
    },
    formulaUsedText: 'I_d = ε₀ dΦ_E/dt = C dV/dt',
    formulaUsedIds: ['f-15-01'],
  },
  {
    id: 'prac-16-02',
    chapterId: 'unit-16',
    topic: { en: 'Lens-Maker’s Formula', hi: 'लेंस-मेकर सूत्र' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A double convex lens made of glass ($\\mu = 1.5$) has both faces of radii of curvature $20\\text{ cm}$ each. Its focal length in air is:',
      hi: 'काँच ($\\mu = 1.5$) से बने द्वि-उत्तल लेंस के दोनों पृष्ठों की वक्रता त्रिज्याएँ $20\\text{ cm}$ हैं। वायु में इसकी फोकस दूरी है:',
    },
    options: {
      en: ['$+10\\text{ cm}$', '$+20\\text{ cm}$', '$+40\\text{ cm}$', '$-20\\text{ cm}$'],
      hi: ['$+10\\text{ cm}$', '$+20\\text{ cm}$', '$+40\\text{ cm}$', '$-20\\text{ cm}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'By sign convention $R_1 = +20\\text{ cm}$ and $R_2 = -20\\text{ cm}$. $\\frac{1}{f} = (\\mu - 1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right) = (1.5 - 1)\\left(\\frac{1}{20} + \\frac{1}{20}\\right) = 0.5 \\times \\frac{1}{10} = \\frac{1}{20} \\implies f = +20\\text{ cm}$.',
      hi: '$R_1 = +20\\text{ cm}, R_2 = -20\\text{ cm}$ से $\\frac{1}{f} = (1.5 - 1)(2/20) = 1/20 \\implies f = +20\\text{ cm}$।',
    },
    formulaUsedText: '1/f = (μ - 1)(1/R₁ - 1/R₂)',
    formulaUsedIds: ['f-16-02'],
  },
  {
    id: 'prac-16-03',
    chapterId: 'unit-16',
    topic: { en: 'Astronomical Telescope', hi: 'खगोलीय दूरदर्शी' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'An astronomical telescope in normal adjustment has an objective of focal length $100\\text{ cm}$ and an eyepiece of focal length $5\\text{ cm}$. The magnitude of angular magnification and length of the telescope tube are respectively:',
      hi: 'सामान्य समायोजन में एक खगोलीय दूरदर्शी के अभिदृश्यक की फोकस दूरी $100\\text{ cm}$ तथा नेत्रिका की फोकस दूरी $5\\text{ cm}$ है। कोणीय आवर्धन का परिमाण और नली की लंबाई क्रमशः हैं:',
    },
    options: {
      en: ['$20,\\; 105\\text{ cm}$', '$20,\\; 95\\text{ cm}$', '$24,\\; 105\\text{ cm}$', '$20,\\; 100\\text{ cm}$'],
      hi: ['$20,\\; 105\\text{ cm}$', '$20,\\; 95\\text{ cm}$', '$24,\\; 105\\text{ cm}$', '$20,\\; 100\\text{ cm}$'],
    },
    correctIndex: 0,
    solution: {
      en: 'In normal adjustment (final image at $\\infty$), $|m| = \\frac{f_o}{f_e} = \\frac{100}{5} = 20$ and tube length $L = f_o + f_e = 100 + 5 = 105\\text{ cm}$.',
      hi: 'सामान्य समायोजन में $|m| = f_o/f_e = 100/5 = 20$ तथा लंबाई $L = f_o + f_e = 105\\text{ cm}$।',
    },
    formulaUsedText: '|m| = f_o / f_e; L = f_o + f_e',
    formulaUsedIds: ['f-16-07'],
  },
  {
    id: 'prac-17-03',
    chapterId: 'unit-17',
    topic: { en: 'Photoelectric Stopping Potential', hi: 'निरोधी विभव' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Light of wavelength $400\\text{ nm}$ is incident on a metal surface whose work function is $2.1\\text{ eV}$. Taking $hc = 1240\\text{ eV}\\cdot\\text{nm}$, the stopping potential is:',
      hi: '$2.1\\text{ eV}$ कार्यफलन वाली धातु पर $400\\text{ nm}$ तरंगदैर्ध्य का प्रकाश आपतित होता है ($hc = 1240\\text{ eV}\\cdot\\text{nm}$)। निरोधी विभव होगा:',
    },
    options: {
      en: ['$0.5\\text{ V}$', '$1.0\\text{ V}$', '$1.5\\text{ V}$', '$3.1\\text{ V}$'],
      hi: ['$0.5\\text{ V}$', '$1.0\\text{ V}$', '$1.5\\text{ V}$', '$3.1\\text{ V}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Incident photon energy $E = \\frac{1240}{400} = 3.1\\text{ eV}$. By Einstein’s equation, $eV_0 = E - \\phi_0 = 3.1 - 2.1 = 1.0\\text{ eV} \\implies V_0 = 1.0\\text{ V}$.',
      hi: 'फोटॉन ऊर्जा $E = 1240/400 = 3.1\\text{ eV}$। अतः निरोधी विभव $V_0 = (3.1 - 2.1)\\text{ V} = 1.0\\text{ V}$।',
    },
    formulaUsedText: 'eV₀ = hc/λ - φ₀',
    formulaUsedIds: ['f-17-01'],
  },
  {
    id: 'prac-18-03',
    chapterId: 'unit-18',
    topic: { en: 'Nuclear Radius', hi: 'नाभिकीय त्रिज्या' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'What is the ratio of the nuclear radius of ${}^{27}_{13}\\text{Al}$ to that of ${}^{125}_{52}\\text{Te}$?',
      hi: '${}^{27}_{13}\\text{Al}$ तथा ${}^{125}_{52}\\text{Te}$ की नाभिकीय त्रिज्याओं का अनुपात क्या है?',
    },
    options: {
      en: ['$3 : 5$', '$5 : 3$', '$9 : 25$', '$27 : 125$'],
      hi: ['$3 : 5$', '$5 : 3$', '$9 : 25$', '$27 : 125$'],
    },
    correctIndex: 0,
    solution: {
      en: 'Nuclear radius $R = R_0 A^{1/3}$, so $\\frac{R_1}{R_2} = \\left(\\frac{27}{125}\\right)^{1/3} = \\frac{3}{5}$.',
      hi: '$R = R_0 A^{1/3}$ से $\\frac{R_1}{R_2} = (27/125)^{1/3} = 3 : 5$।',
    },
    formulaUsedText: 'R = R₀ A^(1/3)',
    formulaUsedIds: ['f-18-03'],
  },
  {
    id: 'prac-19-03',
    chapterId: 'unit-19',
    topic: { en: 'Semiconductor Mass Action Law', hi: 'अर्धचालक द्रव्यमान क्रिया नियम' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Pure silicon has intrinsic carrier concentration $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$. When doped with phosphorus, the electron density becomes $n_e = 4.5 \\times 10^{22}\\text{ m}^{-3}$. The hole concentration $n_h$ is:',
      hi: 'शुद्ध सिलिकॉन में $n_i = 1.5 \\times 10^{16}\\text{ m}^{-3}$ है। फॉस्फोरस से डोपिंग पर इलेक्ट्रॉन घनत्व $4.5 \\times 10^{22}\\text{ m}^{-3}$ हो जाता है। कोटर (hole) सांद्रता $n_h$ है:',
    },
    options: {
      en: ['$3.0 \\times 10^9\\text{ m}^{-3}$', '$5.0 \\times 10^9\\text{ m}^{-3}$', '$5.0 \\times 10^{10}\\text{ m}^{-3}$', '$1.5 \\times 10^9\\text{ m}^{-3}$'],
      hi: ['$3.0 \\times 10^9\\text{ m}^{-3}$', '$5.0 \\times 10^9\\text{ m}^{-3}$', '$5.0 \\times 10^{10}\\text{ m}^{-3}$', '$1.5 \\times 10^9\\text{ m}^{-3}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Using mass action law $n_e n_h = n_i^2$: $n_h = \\frac{(1.5 \\times 10^{16})^2}{4.5 \\times 10^{22}} = \\frac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5.0 \\times 10^9\\text{ m}^{-3}$.',
      hi: 'द्रव्यमान क्रिया नियम $n_e n_h = n_i^2$ से $n_h = \\frac{2.25 \\times 10^{32}}{4.5 \\times 10^{22}} = 5.0 \\times 10^9\\text{ m}^{-3}$।',
    },
    formulaUsedText: 'n_e n_h = n_i²',
    formulaUsedIds: ['f-19-01'],
  },
  {
    id: 'prac-20-03',
    chapterId: 'unit-20',
    topic: { en: 'Screw Gauge Zero Error Correction', hi: 'स्क्रूगेज शून्यांक त्रुटि संशोधन' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A screw gauge of least count $0.01\\text{ mm}$ has a negative zero error of $-0.04\\text{ mm}$. When measuring a wire diameter, the main scale reads $2\\text{ mm}$ and circular scale reads $46\\text{ divisions}$. The corrected diameter is:',
      hi: '$0.01\\text{ mm}$ अल्पतमांक वाले स्क्रूगेज में $-0.04\\text{ mm}$ की ऋणात्मक शून्यांक त्रुटि है। तार मापते समय MSR $2\\text{ mm}$ और CSR $46$ प्राप्त होता है। वास्तविक (संशोधित) व्यास है:',
    },
    options: {
      en: ['$2.42\\text{ mm}$', '$2.46\\text{ mm}$', '$2.50\\text{ mm}$', '$2.54\\text{ mm}$'],
      hi: ['$2.42\\text{ mm}$', '$2.46\\text{ mm}$', '$2.50\\text{ mm}$', '$2.54\\text{ mm}$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Observed reading $= 2\\text{ mm} + 46 \\times 0.01\\text{ mm} = 2.46\\text{ mm}$. Corrected reading $= \\text{Observed} - (\\text{Zero Error}) = 2.46 - (-0.04) = 2.50\\text{ mm}$.',
      hi: 'प्रेक्षित मान $= 2 + 0.46 = 2.46\\text{ mm}$। वास्तविक पाठ्यांक $= \\text{प्रेक्षित} - \\text{त्रुटि} = 2.46 - (-0.04) = 2.50\\text{ mm}$।',
    },
    formulaUsedText: 'True = Observed - Zero Error',
    formulaUsedIds: ['f-20-01'],
  },
  {
    id: 'prac-20-04',
    chapterId: 'unit-20',
    topic: { en: 'Metre Bridge Resistance', hi: 'मीटर सेतु प्रतिरोध प्रयोग' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'In a metre bridge experiment, an unknown resistance $X$ is placed in the left gap and a standard resistor $S = 6\\,\\Omega$ in the right gap. The null point is obtained at $40\\text{ cm}$ from the left end. The value of $X$ is:',
      hi: 'मीटर सेतु प्रयोग में बाएँ अंतराल में अज्ञात प्रतिरोध $X$ तथा दाएँ अंतराल में मानक प्रतिरोध $S = 6\\,\\Omega$ रखा गया है। शून्य विक्षेप बिंदु बाएँ सिरे से $40\\text{ cm}$ पर मिलता है। $X$ का मान है:',
    },
    options: {
      en: ['$4\\,\\Omega$', '$9\\,\\Omega$', '$2.4\\,\\Omega$', '$6\\,\\Omega$'],
      hi: ['$4\\,\\Omega$', '$9\\,\\Omega$', '$2.4\\,\\Omega$', '$6\\,\\Omega$'],
    },
    correctIndex: 0,
    solution: {
      en: 'At balance length $l = 40\\text{ cm}$, $\\frac{X}{S} = \\frac{l}{100 - l} \\implies \\frac{X}{6} = \\frac{40}{60} = \\frac{2}{3} \\implies X = 4\\,\\Omega$.',
      hi: 'संतुलन बिंदु $l = 40\\text{ cm}$ पर $X = S\\frac{l}{100 - l} = 6 \\times \\frac{40}{60} = 4\\,\\Omega$।',
    },
    formulaUsedText: 'X = S l / (100 - l)',
    formulaUsedIds: ['f-20-07', 'f-12-04'],
  },
  {
    id: 'prac-20-05',
    chapterId: 'unit-20',
    topic: { en: 'Travelling Microscope Refractive Index', hi: 'चल सूक्ष्मदर्शी द्वारा अपवर्तनांक' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Using a travelling microscope, an ink mark at the bottom of an empty beaker focuses at $2.00\\text{ cm}$. After pouring a transparent liquid, the mark refocuses at $3.20\\text{ cm}$, and lycopodium powder sprinkled on top of the liquid focuses at $5.60\\text{ cm}$. The refractive index of the liquid is:',
      hi: 'चल सूक्ष्मदर्शी से खाली बीकर की तली के स्याही चिह्न पर पाठ्यांक $2.00\\text{ cm}$ है। द्रव भरने पर चिह्न $3.20\\text{ cm}$ पर तथा द्रव की ऊपरी सतह पर लाइकोपोडियम चूर्ण $5.60\\text{ cm}$ पर फोकस होता है। द्रव का अपवर्तनांक है:',
    },
    options: {
      en: ['$1.33$', '$1.50$', '$1.60$', '$1.75$'],
      hi: ['$1.33$', '$1.50$', '$1.60$', '$1.75$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Real depth $= R_3 - R_1 = 5.60 - 2.00 = 3.60\\text{ cm}$; apparent depth $= R_3 - R_2 = 5.60 - 3.20 = 2.40\\text{ cm}$. Therefore $\\mu = \\frac{3.60}{2.40} = 1.50$.',
      hi: 'वास्तविक गहराई $= 5.60 - 2.00 = 3.60\\text{ cm}$ तथा आभासी गहराई $= 5.60 - 3.20 = 2.40\\text{ cm}$। अतः $\\mu = 3.60 / 2.40 = 1.50$।',
    },
    formulaUsedText: 'μ = (R₃ - R₁) / (R₃ - R₂)',
    formulaUsedIds: ['f-20-03'],
  },
  {
    id: 'prac-20-06',
    chapterId: 'unit-20',
    topic: { en: 'Resonance Tube End Correction', hi: 'अनुनाद नली सिरा संशोधन' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'In a resonance column experiment, the first and second resonance air-column lengths for a tuning fork are measured as $L_1 = 16.5\\text{ cm}$ and $L_2 = 51.5\\text{ cm}$ respectively. The end correction $e$ of the resonance tube is:',
      hi: 'अनुनाद स्तंभ प्रयोग में एक स्वरित्र हेतु प्रथम व द्वितीय अनुनाद लंबाइयाँ क्रमशः $L_1 = 16.5\\text{ cm}$ और $L_2 = 51.5\\text{ cm}$ मापी जाती हैं। नली का सिरा संशोधन $e$ है:',
    },
    options: {
      en: ['$0.5\\text{ cm}$', '$1.0\\text{ cm}$', '$1.5\\text{ cm}$', '$2.0\\text{ cm}$'],
      hi: ['$0.5\\text{ cm}$', '$1.0\\text{ cm}$', '$1.5\\text{ cm}$', '$2.0\\text{ cm}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Since $L_1 + e = \\lambda/4$ and $L_2 + e = 3\\lambda/4$, eliminating $\\lambda$ gives $e = \\frac{L_2 - 3L_1}{2} = \\frac{51.5 - 3(16.5)}{2} = \\frac{51.5 - 49.5}{2} = 1.0\\text{ cm}$.',
      hi: '$L_1 + e = \\lambda/4$ व $L_2 + e = 3\\lambda/4$ से $e = \\frac{L_2 - 3L_1}{2} = \\frac{51.5 - 49.5}{2} = 1.0\\text{ cm}$।',
    },
    formulaUsedText: 'e = (L₂ - 3L₁) / 2',
    formulaUsedIds: ['f-20-02'],
  },
];
