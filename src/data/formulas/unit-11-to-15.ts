import { Formula } from '@/types/physics';

export const FORMULAS_11_TO_15: Formula[] = [
  // ================= UNIT 11: ELECTROSTATICS =================
  {
    id: 'f-11-01',
    chapterId: 'unit-11',
    topic: { en: 'Coulomb’s Law & Electric Field', hi: 'कूलॉम का नियम एवं विद्युत क्षेत्र' },
    name: { en: 'Coulomb Force & Point Charge Electric Field', hi: 'कूलॉम बल एवं बिंदु आवेश का विद्युत क्षेत्र' },
    latex: 'F = \\frac{1}{4\\pi\\varepsilon_0 K}\\frac{|q_1 q_2|}{r^2}, \\qquad E = \\frac{F}{q_0} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r^2}',
    plainText: 'F = (1/4πε₀K) |q₁q₂|/r²; E = (1/4πε₀) Q/r²',
    explanation: {
      en: 'Electrostatic force between two stationary point charges decreases by dielectric constant K when immersed in a dielectric medium. Electric field E is force per unit positive test charge.',
      hi: 'दो स्थिर बिंदु आवेशों के मध्य बल माध्यम के परावैद्युतांक K गुना कम हो जाता है। विद्युत क्षेत्र एकांक धनावेश पर लगने वाला बल है।',
    },
    variables: [
      { symbol: 'F, E', meaning: { en: 'Electrostatic force & electric field strength', hi: 'स्थिरवैद्युत बल व विद्युत क्षेत्र तीव्रता' }, unit: 'N, N/C' },
      { symbol: 'q_1, q_2, Q, q_0', meaning: { en: 'Point charges, source charge & test charge', hi: 'बिंदु आवेश, स्रोत आवेश व परीक्षण आवेश' }, unit: 'C' },
      { symbol: 'r', meaning: { en: 'Distance between charges', hi: 'आवेशों के मध्य दूरी' }, unit: 'm' },
      { symbol: '\\varepsilon_0, K', meaning: { en: 'Free-space permittivity (8.854×10⁻¹² C²/N·m²) & dielectric constant K', hi: 'निर्वात की विद्युतशीलता (8.854×10⁻¹² C²/N·m²) व परावैद्युतांक K' }, unit: 'C²/(N·m²), Dimless' },
    ],
    siUnit: 'N (F), N/C or V/m (E)',
    dimensionalFormula: '[M^1 L^1 T^-2] (F), [M^1 L^1 T^-3 A^-1] (E)',
    conditionsOfApplicability: {
      en: 'Valid for stationary point charges in vacuum or an infinite homogeneous linear isotropic dielectric medium.',
      hi: 'स्थिर बिंदु आवेशों हेतु निर्वात अथवा अनंत समांगी परावैद्युत माध्यम में लागू।',
    },
    whenToUse: {
      en: 'For charge equilibrium (null point between two charges) and medium force comparison.',
      hi: 'दो आवेशों के मध्य शून्य-क्षेत्र बिंदु (null point) तथा परावैद्युत माध्यम में बल के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Two charges $+q$ and $+4q$ are separated by distance $d$. Where is the net electric field zero?',
        hi: '$+q$ व $+4q$ आवेश $d$ दूरी पर हैं। किस बिंदु पर परिणामी विद्युत क्षेत्र शून्य होगा?',
      },
      solution: {
        en: 'Between the like charges at distance $x$ from $+q$: $x = \\frac{d}{1 + \\sqrt{4}} = \\frac{d}{3}$.',
        hi: 'समान चिन्ह के आवेशों के बीच छोटे आवेश से दूरी $x = \\frac{d}{1 + \\sqrt{4/1}} = \\frac{d}{3}$।',
      },
    },
    shortcuts: {
      en: ['Null point distance from smaller charge q1: x = d / (1 + √(q2/q1)) for like charges (inside); d / (√(q2/q1) - 1) for unlike charges (outside).'],
      hi: ['समान आवेशों के लिए शून्य बिंदु की छोटे आवेश से दूरी = d / (1 + √(q2/q1))।'],
    },
    commonMistakes: {
      en: ['Placing null point outside like charges or between unlike charges.'],
      hi: ['विपरीत चिन्ह के आवेशों के बीच में उदासीन बिंदु मान लेना (यह बाहर छोटे आवेश की ओर होता है)।'],
    },
    specialCases: {
      en: ['For a uniformly charged ring on its axis: E = k Q x / (R² + x²)^(3/2), maximum at x = ±R/√2.'],
      hi: ['आवेशित वलय की अक्ष पर अधिकतम विद्युत क्षेत्र केंद्र से R/√2 दूरी पर होता है।'],
    },
    relatedFormulaIds: ['f-11-02', 'f-11-03'],
  },
  {
    id: 'f-11-02',
    chapterId: 'unit-11',
    topic: { en: 'Electric Dipole', hi: 'विद्युत द्विध्रुव' },
    name: { en: 'Dipole Field, Potential, Torque & Potential Energy', hi: 'द्विध्रुव क्षेत्र, विभव, बल आघूर्ण व ऊर्जा' },
    latex: 'E_{\\text{axial}} = \\frac{2kp}{r^3}, \\; E_{\\text{eq}} = \\frac{kp}{r^3}, \\; V = \\frac{kp\\cos\\theta}{r^2}, \\; \\tau = pE\\sin\\theta, \\; U = -pE\\cos\\theta',
    plainText: 'E_axial = 2kp/r³; E_eq = kp/r³; V = kp cosθ / r²; τ = pE sinθ; U = -pE cosθ',
    explanation: {
      en: 'An electric dipole has dipole moment p = q·(2a) directed from -q to +q. For a short dipole (r ≫ a), axial field is double the equatorial field and opposite in direction. Torque aligns p with E.',
      hi: 'विद्युत द्विध्रुव आघूर्ण p = q·2a (-q से +q की ओर) होता है। छोटे द्विध्रुव के लिए अक्षीय विद्युत क्षेत्र निरक्षीय क्षेत्र का दोगुना होता है और बल आघूर्ण τ = pE sinθ लगता है।',
    },
    variables: [
      { symbol: 'p = q(2a)', meaning: { en: 'Electric dipole moment (charge × separation)', hi: 'विद्युत द्विध्रुव आघूर्ण' }, unit: 'C·m' },
      { symbol: 'k, r', meaning: { en: 'Coulomb constant (k = 9×10⁹ N·m²/C²) & distance from dipole centre', hi: 'कूलॉम नियतांक (k = 9×10⁹ N·m²/C²) व केंद्र से दूरी' }, unit: 'N·m²/C², m' },
      { symbol: 'E, V, \\tau, U', meaning: { en: 'Field strength, potential, torque & potential energy', hi: 'विद्युत क्षेत्र, विभव, बल आघूर्ण व स्थितिज ऊर्जा' }, unit: 'N/C, V, N·m, J' },
      { symbol: '\\theta', meaning: { en: 'Angle between dipole p and position/field E', hi: 'द्विध्रुव p व क्षेत्र E के बीच कोण' }, unit: 'rad/deg' },
    ],
    siUnit: 'C·m (p), N·m (τ), J (U)',
    dimensionalFormula: '[M^0 L^1 T^1 A^1] (p)',
    conditionsOfApplicability: {
      en: 'E_axial, E_eq, and V formulas apply to short/ideal dipoles (r ≫ a); τ and U apply in a UNIFORM external electric field.',
      hi: 'E तथा V सूत्र छोटे द्विध्रुव (r ≫ a) हेतु मान्य हैं; τ व U एकसमान बाह्य विद्युत क्षेत्र हेतु मान्य हैं।',
    },
    whenToUse: {
      en: 'For torque on dipole in uniform E, work done rotating dipole W = pE(cosθ1 - cosθ2), and far-field E/V dependence.',
      hi: 'एकसमान क्षेत्र में द्विध्रुव पर बल आघूर्ण, घूर्णन कार्य तथा अक्षीय/निरक्षीय क्षेत्र के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A dipole of length $2\\text{ cm}$ at $30^\\circ$ to $E = 2\\times 10^5\\text{ N/C}$ experiences torque $4\\text{ N}\\cdot\\text{m}$. Find charge $q$.',
        hi: '$2\\text{ cm}$ लंबाई का द्विध्रुव $2\\times 10^5\\text{ N/C}$ क्षेत्र से $30^\\circ$ पर $4\\text{ N}\\cdot\\text{m}$ बल आघूर्ण अनुभव करता है। आवेश $q$ बताएं।',
      },
      solution: {
        en: '$\\tau = q(2a)E\\sin 30^\\circ \\implies 4 = q(0.02)(2\\times 10^5)(0.5) = 2000q \\implies q = 2\\times 10^{-3}\\text{ C} = 2\\text{ mC}$.',
        hi: '$4 = q \\times 0.02 \\times 2\\times 10^5 \\times 0.5 \\implies q = 2\\text{ mC}$।',
      },
    },
    shortcuts: {
      en: ['Work to rotate from stable equilibrium (θ=0) to unstable equilibrium (θ=180°) is W = 2pE.'],
      hi: ['स्थायी (θ=0°) से अस्थायी (θ=180°) साम्य तक घुमाने में कार्य = 2pE होता है।'],
    },
    commonMistakes: {
      en: ['Confusing axial E ∝ 1/r³ with dipole potential V ∝ 1/r², or using 1 cm instead of total dipole length 2a = 2 cm!'],
      hi: ['विभव (1/r²) और क्षेत्र (1/r³) में भ्रम होना, या द्विध्रुव की कुल लंबाई 2a को 2 से गुणा कर देना।'],
    },
    specialCases: {
      en: ['Net force on a dipole in a UNIFORM electric field is always zero, but non-zero in a non-uniform field (such as a point charge field!).'],
      hi: ['एकसमान क्षेत्र में द्विध्रुव पर कुल बल शून्य होता है, पर असमान क्षेत्र में अशून्य होता है।'],
    },
    relatedFormulaIds: ['f-11-01'],
  },
  {
    id: 'f-11-03',
    chapterId: 'unit-11',
    topic: { en: 'Gauss’s Law & Applications', hi: 'गॉस का नियम व अनुप्रयोग' },
    name: { en: 'Gauss’s Law & Standard Electric Fields', hi: 'गॉस नियम एवं तार, चादर व कोश का क्षेत्र' },
    latex: '\\Phi = \\oint \\vec{E}\\cdot d\\vec{A} = \\frac{q_{\\text{in}}}{\\varepsilon_0}, \\quad E_{\\text{wire}} = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}, \\quad E_{\\text{sheet}} = \\frac{\\sigma}{2\\varepsilon_0}',
    plainText: 'Φ = q_in/ε₀; E_wire = λ/(2πε₀r); E_sheet = σ/(2ε₀)',
    explanation: {
      en: 'Total electric flux through any closed surface depends solely on enclosed net charge q_in and is completely independent of surface shape, size, or outside charges. Infinite sheet field σ/(2ε0) is independent of distance!',
      hi: 'किसी बंद पृष्ठ से गुजरने वाला कुल विद्युत फ्लक्स केवल भीतर बंद आवेश पर निर्भर करता है, पृष्ठ के आकार या बाहरी आवेशों पर नहीं। अनंत समतल चादर का विद्युत क्षेत्र दूरी से स्वतंत्र होता है।',
    },
    variables: [
      { symbol: '\\Phi, q_{\\text{in}}', meaning: { en: 'Total electric flux & net charge enclosed', hi: 'कुल विद्युत फ्लक्स व परिबद्ध कुल आवेश' }, unit: 'N·m²/C, C' },
      { symbol: '\\vec{E}, d\\vec{A}', meaning: { en: 'Electric field vector & differential area vector', hi: 'विद्युत क्षेत्र सदिश व सूक्ष्म क्षेत्रफल सदिश' }, unit: 'N/C, m²' },
      { symbol: '\\lambda, \\sigma, r', meaning: { en: 'Linear/surface charge density & radial distance', hi: 'रेखीय/पृष्ठीय आवेश घनत्व व दूरी' }, unit: 'C/m, C/m², m' },
      { symbol: '\\varepsilon_0', meaning: { en: 'Permittivity of free space (8.854×10⁻¹² C²/(N·m²))', hi: 'निर्वात की विद्युतशीलता (8.854×10⁻¹² C²/(N·m²))' }, unit: 'C²/(N·m²)' },
    ],
    siUnit: 'N·m²/C (Φ)',
    dimensionalFormula: '[M^1 L^3 T^-3 A^-1] (Φ)',
    conditionsOfApplicability: {
      en: 'Gauss’s law holds for ANY closed surface in vacuum/air; closed-form E expressions apply only under high symmetry (wire, infinite sheet, spherical shell).',
      hi: 'गॉस का नियम प्रत्येक बंद पृष्ठ पर लागू है; सरल E सूत्र केवल सममित आवेश वितरणों हेतु मान्य हैं।',
    },
    whenToUse: {
      en: 'For flux through cubes/spheres/hemispheres, field inside vs outside spherical shells, and infinite wire/sheet fields.',
      hi: 'घन/गोले से फ्लक्स, गोलीय कोश के अंदर-बाहर क्षेत्र व अनंत तार/चादर के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A charge $q$ is placed at the centre of a cube of side $a$. Find electric flux passing through ONE face.',
        hi: '$a$ भुजा के घन के केंद्र पर $q$ आवेश रखा है। किसी एक फलक से गुजरने वाला फ्लक्स ज्ञात करें।',
      },
      solution: {
        en: 'Total flux $= q/\\varepsilon_0$. By symmetry across 6 faces, flux per face $= \\frac{q}{6\\varepsilon_0}$.',
        hi: 'कुल फ्लक्स $q/\\varepsilon_0$ है, अतः 6 सममित फलकों में से एक फलक से $\\frac{q}{6\\varepsilon_0}$ होगा।',
      },
    },
    shortcuts: {
      en: ['Charge at corner of cube: shared by 8 cubes (flux through cube = q/(8ε0)); only 3 faces not touching corner carry flux = q/(24ε0) each!'],
      hi: ['घन के कोने पर आवेश हो तो घन से कुल फ्लक्स = q/(8ε0) होता है।'],
    },
    commonMistakes: {
      en: ['Writing E_conductor_surface = σ/(2ε0) instead of σ/ε0 for a thick conducting plate!'],
      hi: ['चालक सतह के बाहर क्षेत्र σ/ε0 होता है, जबकि पतली अचालक चादर के लिए σ/(2ε0) होता है।'],
    },
    specialCases: {
      en: ['For a uniformly charged thin spherical shell: E_inside = 0 everywhere; V_inside = V_surface = kQ/R (constant!).'],
      hi: ['आवेशित गोलीय कोश के भीतर E = 0 तथा विभव V नियत (kQ/R) रहता है।'],
    },
    relatedFormulaIds: ['f-11-01', 'f-11-04', 'f-11-06'],
  },
  {
    id: 'f-11-04',
    chapterId: 'unit-11',
    topic: { en: 'Potential & Potential Energy', hi: 'विद्युत विभव एवं स्थितिज ऊर्जा' },
    name: { en: 'Electrostatic Potential, Field-Potential Gradient & System Energy', hi: 'विद्युत विभव, क्षेत्र-विभव संबंध व निकाय ऊर्जा' },
    latex: 'V = \\frac{1}{4\\pi\\varepsilon_0}\\frac{Q}{r}, \\quad \\vec{E} = -\\nabla V \\; \\left(E_x = -\\frac{\\partial V}{\\partial x}\\right), \\quad U = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r}',
    plainText: 'V = kQ/r; E_x = -∂V/∂x; U = k q₁q₂ / r',
    explanation: {
      en: 'Electric potential V is scalar work per unit charge. Electric field always points toward decreasing potential and is perpendicular to equipotential surfaces (work along an equipotential surface is always zero).',
      hi: 'विद्युत विभव एक अदिश राशि है। विद्युत क्षेत्र सदैव विभव घटने की दिशा में तथा समविभव पृष्ठ के लंबवत होता है। समविभव पृष्ठ पर आवेश को चलाने में किया गया कार्य शून्य होता है।',
    },
    variables: [
      { symbol: 'V, \\vec{E}', meaning: { en: 'Electric potential & electric field (-∇V)', hi: 'विद्युत विभव व विद्युत क्षेत्र (-∇V)' }, unit: 'V (J/C), V/m' },
      { symbol: 'Q, q_1, q_2', meaning: { en: 'Source charge & pair of interacting charges', hi: 'स्रोत आवेश व आवेश युग्म' }, unit: 'C' },
      { symbol: 'r, x', meaning: { en: 'Distance & spatial coordinate', hi: 'दूरी व स्थान निर्देशांक' }, unit: 'm' },
      { symbol: 'U, \\varepsilon_0', meaning: { en: 'Potential energy & permittivity ε₀ (8.854×10⁻¹²; 1/4πε₀ = 9×10⁹)', hi: 'स्थितिज ऊर्जा व विद्युतशीलता ε₀ (8.854×10⁻¹²; 1/4πε₀ = 9×10⁹)' }, unit: 'J, C²/(N·m²)' },
    ],
    siUnit: 'V (Volt)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-1] (V)',
    conditionsOfApplicability: {
      en: 'Valid exclusively for conservative electrostatic fields (curl E = 0, i.e., stationary charges with V(∞) = 0 reference).',
      hi: 'केवल संरक्षी स्थिरवैद्युत क्षेत्र (स्थिर आवेश, अनंत पर V=0 संदर्भ) हेतु मान्य।',
    },
    whenToUse: {
      en: 'To find E from potential function V(x,y,z), work W = q(V_f - V_i), and assembling 2 or 3 charge triangles/squares.',
      hi: 'V(x,y,z) से विद्युत क्षेत्र E निकालने, तथा आवेश निकाय की स्थितिज ऊर्जा ज्ञात करने में।',
    },
    example: {
      problem: {
        en: 'If $V(x) = 5x^2 + 10x - 9\\text{ V}$, find electric field at $x = 1\\text{ m}$.',
        hi: 'यदि $V(x) = 5x^2 + 10x - 9\\text{ V}$ हो, तो $x = 1\\text{ m}$ पर विद्युत क्षेत्र ज्ञात करें।',
      },
      solution: {
        en: '$E_x = -\\frac{dV}{dx} = -(10x + 10) = -(10(1)+10) = -20\\text{ V/m}$.',
        hi: '$E_x = -dV/dx = -(10x + 10) = -20\\text{ V/m}$।',
      },
    },
    shortcuts: {
      en: ['When N identical charged drops of potential V_0 coalesce: R = N^(1/3) r and V_big = N^(2/3) V_0!'],
      hi: ['V_0 विभव की N समान बूंदें मिलकर बड़ी बूंद बनाएं तो नया विभव N^(2/3) V_0 होगा।'],
    },
    commonMistakes: {
      en: ['Forgetting the minus sign in E = -dV/dx or forgetting signs of charges q1, q2 in scalar V and U!'],
      hi: ['विभव V और ऊर्जा U की गणना में आवेशों के (+ / -) चिन्ह न रखना।'],
    },
    specialCases: {
      en: ['Inside a solid non-conducting uniform sphere: V_center = (3/2) V_surface.'],
      hi: ['एकसमान आवेशित ठोस अचालक गोले के केंद्र पर विभव सतह का 1.5 गुना होता है।'],
    },
    relatedFormulaIds: ['f-11-01', 'f-11-05'],
  },
  {
    id: 'f-11-05',
    chapterId: 'unit-11',
    topic: { en: 'Capacitors & Dielectrics', hi: 'संधारित्र एवं परावैद्युत' },
    name: { en: 'Parallel Plate Capacitance, Dielectrics & Stored Energy', hi: 'संधारित्र की धारिता, परावैद्युत व संचित ऊर्जा' },
    latex: 'C = \\frac{\\varepsilon_0 A}{d}, \\quad C_{\\text{slab}} = \\frac{\\varepsilon_0 A}{d - t + \\frac{t}{K}}, \\quad U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV',
    plainText: 'C = ε₀A/d; C_slab = ε₀A / (d - t + t/K); U = ½CV² = Q²/(2C)',
    explanation: {
      en: 'Capacitance depends purely on geometry and dielectric medium. Inserting a dielectric slab of thickness t reduces effective air gap to d - t + t/K, increasing capacitance. Full-gap dielectric multiplies capacitance by K.',
      hi: 'धारिता केवल ज्यामिति और माध्यम पर निर्भर करती है। t मोटाई की परावैद्युत पट्टिका रखने से धारिता बढ़ जाती है तथा पूरा स्थान भरने पर धारिता K गुना हो जाती है।',
    },
    variables: [
      { symbol: 'C, C_{\\text{slab}}', meaning: { en: 'Air capacitance & capacitance with dielectric slab', hi: 'वायु व परावैद्युत पट्टिका सहित धारिता' }, unit: 'F (Farad)' },
      { symbol: 'A, d, t, K', meaning: { en: 'Plate area, separation, slab thickness & dielectric const', hi: 'प्लेट क्षेत्रफल, दूरी, मोटाई व परावैद्युतांक' }, unit: 'm², m, m, Dimless' },
      { symbol: 'U, Q, V, \\varepsilon_0', meaning: { en: 'Stored energy, charge, voltage & ε₀ (8.854×10⁻¹² C²/N·m²)', hi: 'संचित ऊर्जा, आवेश, विभवांतर व ε₀ (8.854×10⁻¹²)' }, unit: 'J, C, V, C²/(N·m²)' },
    ],
    siUnit: 'F (Farad)',
    dimensionalFormula: '[M^-1 L^-2 T^4 A^2] (C)',
    conditionsOfApplicability: {
      en: 'Parallel plate formula neglects edge fringing fields (valid when plate dimensions ≫ separation d).',
      hi: 'समानांतर पट्ट सूत्र तब मान्य है जब प्लेटों का आकार उनके बीच की दूरी d से बहुत बड़ा हो।',
    },
    whenToUse: {
      en: 'For partial dielectric/conducting slabs (for metal slab K = ∞ ⇒ t/K = 0!), battery connected vs disconnected problems.',
      hi: 'आंशिक परावैद्युत/धातु पट्टिका (धातु हेतु K=∞) व बैटरी जुड़े/हटे रहने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A parallel plate capacitor ($C = 10\\,\\mu\\text{F}$) has a metal sheet of thickness $d/2$ inserted between plates. Find new capacitance.',
        hi: '$10\\,\\mu\\text{F}$ संधारित्र की प्लेटों के मध्य $d/2$ मोटाई की धातु की शीट रखने पर नई धारिता ज्ञात करें।',
      },
      solution: {
        en: 'For metal $K = \\infty \\implies t/K = 0$: $C\' = \\frac{\\varepsilon_0 A}{d - d/2} = 2\\frac{\\varepsilon_0 A}{d} = 20\\,\\mu\\text{F}$.',
        hi: 'धातु हेतु $K = \\infty$ रखने पर धारिता दोगुनी $= 20\\,\\mu\\text{F}$ हो जाएगी।',
      },
    },
    shortcuts: {
      en: ['Battery connected + dielectric K inserted: V const, C→KC, Q→KQ, U→KU, E const. Battery disconnected: Q const, C→KC, V→V/K, U→U/K, E→E/K.'],
      hi: ['बैटरी जुड़ी होने पर U बढ़ती है (KU), हटी होने पर U घटती है (U/K)।'],
    },
    commonMistakes: {
      en: ['Mixing up series/parallel capacitor formulas with resistor formulas — capacitors add in PARALLEL and reciprocate in SERIES!'],
      hi: ['संधारित्रों में प्रतिरोध वाला सूत्र लगा देना (संधारित्र समानांतर में सीधे जुड़ते हैं)।'],
    },
    specialCases: {
      en: ['Capacitance of an isolated spherical conductor of radius R: C = 4πε0 R (Earth ≈ 711 μF).'],
      hi: ['विलगित गोलीय चालक की धारिता C = 4πε₀R होती है।'],
    },
    relatedFormulaIds: ['f-11-04', 'f-11-07', 'f-11-08'],
  },
  {
    id: 'f-11-06',
    chapterId: 'unit-11',
    topic: { en: 'Conductors & Electrostatic Shielding', hi: 'चालक एवं स्थिरवैद्युत परिरक्षण' },
    name: { en: 'Conductors in Equilibrium & Surface Charge Field', hi: 'स्थिरवैद्युत में चालक व पृष्ठ आवेश क्षेत्र' },
    latex: 'E_{\\text{inside conductor}} = 0, \\quad V_{\\text{conductor}} = \\text{constant}, \\quad E_{\\text{just outside}} = \\frac{\\sigma}{\\varepsilon_0}\\hat{n}, \\quad P_{\\text{es}} = \\frac{\\sigma^2}{2\\varepsilon_0}',
    plainText: 'E_inside = 0; V_surface = constant; E_outside = σ/ε₀; P_es = σ²/(2ε₀)',
    explanation: {
      en: 'In electrostatic equilibrium, excess charge resides strictly on the outer surface of a conductor, interior electric field is zero everywhere, potential is uniform throughout, and electric field lines meet the surface normally (90°).',
      hi: 'स्थिरवैद्युत साम्यावस्था में चालक के भीतर विद्युत क्षेत्र शून्य होता है, संपूर्ण आयतन समविभव रहता है, समस्त अतिरिक्त आवेश बाहरी सतह पर रहता है तथा बल रेखाएँ पृष्ठ के लंबवत होती हैं।',
    },
    variables: [
      { symbol: 'E, V', meaning: { en: 'Electric field & electrostatic potential', hi: 'विद्युत क्षेत्र व स्थिरवैद्युत विभव' }, unit: 'N/C, V' },
      { symbol: '\\sigma, \\hat{n}', meaning: { en: 'Surface charge density & outward unit normal vector', hi: 'पृष्ठीय आवेश घनत्व व बाह्य एकांक अभिलंब' }, unit: 'C/m², Dimless' },
      { symbol: 'P_{\\text{es}}, \\varepsilon_0', meaning: { en: 'Outward electrostatic pressure & ε₀ (8.854×10⁻¹² C²/N·m²)', hi: 'बाह्य स्थिरवैद्युत दाब व ε₀ (8.854×10⁻¹²)' }, unit: 'N/m², C²/(N·m²)' },
    ],
    siUnit: 'N/C (E), Pa (P_es)',
    dimensionalFormula: '[M^1 L^1 T^-3 A^-1] (E), [M^1 L^-1 T^-2] (P_es)',
    conditionsOfApplicability: {
      en: 'Holds strictly under static equilibrium when no electric currents flow inside the conductor.',
      hi: 'केवल स्थिरवैद्युत साम्यावस्था (जब चालक में कोई धारा न बहे) हेतु मान्य।',
    },
    whenToUse: {
      en: 'For Faraday cage shielding, concentric conducting shells charge redistribution, and electrostatic pressure on soap bubbles.',
      hi: 'स्थिरवैद्युत परिरक्षण (फैराडे पिंजरा), संकेंद्री चालक कोशों तथा आवेशित बुलबुले के दाब के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Two conducting spheres of radii $R_1 = 2\\text{ cm}$ and $R_2 = 4\\text{ cm}$ are connected by a wire to equal potential. Find ratio of surface charge densities $\\sigma_1 : \\sigma_2$.',
        hi: '$2\\text{ cm}$ व $4\\text{ cm}$ त्रिज्या के दो चालक गोले तार से जोड़कर समान विभव पर लाए जाते हैं। $\\sigma_1 : \\sigma_2$ ज्ञात करें।',
      },
      solution: {
        en: '$V = \\frac{kQ}{R} = \\frac{k(4\\pi R^2\\sigma)}{R} \\propto \\sigma R = \\text{const} \\implies \\frac{\\sigma_1}{\\sigma_2} = \\frac{R_2}{R_1} = \\frac{4}{2} = 2 : 1$.',
        hi: 'समान विभव पर $\\sigma \\propto 1/R$, अतः $\\sigma_1 : \\sigma_2 = 2 : 1$।',
      },
    },
    shortcuts: {
      en: ['At constant potential V, σ ∝ 1/R (sharp points have highest charge density and highest E!).'],
      hi: ['समान विभव पर पृष्ठ आवेश घनत्व σ ∝ 1/R (तीक्ष्ण सिरों पर आवेश घनत्व सर्वाधिक)।'],
    },
    commonMistakes: {
      en: ['Thinking an external charge creates an electric field inside a hollow conductor cavity (shielding keeps cavity field ZERO if cavity has no inner charge!).'],
      hi: ['खोखले चालक की कोटर के भीतर बाहरी आवेश से विद्युत क्षेत्र उत्पन्न मान लेना (कोटर में कोई आवेश न हो तो E = 0 रहता है)।'],
    },
    specialCases: {
      en: ['When a conductor shell is earthed/grounded, its potential becomes V = 0 (not necessarily zero charge!).'],
      hi: ['भूसंपर्कित (Grounded) करने पर चालक का विभव शून्य हो जाता है, आवेश का शून्य होना आवश्यक नहीं।'],
    },
    relatedFormulaIds: ['f-11-03', 'f-11-04'],
  },
  {
    id: 'f-11-07',
    chapterId: 'unit-11',
    topic: { en: 'Capacitor Energy Density & Force', hi: 'संधारित्र ऊर्जा घनत्व व प्लेटों के बीच बल' },
    name: { en: 'Electrostatic Energy Density & Attraction Force Between Plates', hi: 'विद्युत ऊर्जा घनत्व एवं प्लेटों के बीच आकर्षण बल' },
    latex: 'u_E = \\frac{1}{2}\\varepsilon_0 K E^2, \\qquad F_{\\text{plate}} = \\frac{Q^2}{2\\varepsilon_0 A} = \\frac{1}{2}QE = \\frac{CV^2}{2d}',
    plainText: 'u_E = ½ ε₀ K E²; F_plate = Q²/(2ε₀A) = ½QE = CV²/(2d)',
    explanation: {
      en: 'Energy stored in a capacitor resides inside the electric field between plates with volumetric energy density ½ε₀KE². One plate pulls the other with electrostatic attraction equal to ½QE (factor of ½ arises because a plate does not exert force on itself!).',
      hi: 'संधारित्र की ऊर्जा प्लेटों के बीच विद्युत क्षेत्र में संचित होती है जिसका ऊर्जा घनत्व ½ε₀KE² होता है। एक प्लेट दूसरी प्लेट पर ½QE आकर्षण बल लगाती है।',
    },
    variables: [
      { symbol: 'u_E, E, K', meaning: { en: 'Electric energy density, field & dielectric constant', hi: 'विद्युत ऊर्जा घनत्व, क्षेत्र व परावैद्युतांक' }, unit: 'J/m³, V/m, Dimless' },
      { symbol: 'F_{\\text{plate}}', meaning: { en: 'Attractive force between capacitor plates', hi: 'संधारित्र प्लेटों के बीच आकर्षण बल' }, unit: 'N' },
      { symbol: 'Q, C, V, A, d, \\varepsilon_0', meaning: { en: 'Charge, cap, voltage, area, gap & ε₀ (8.854×10⁻¹² C²/N·m²)', hi: 'आवेश, धारिता, वोल्टता, क्षेत्रफल, दूरी व ε₀ (8.854×10⁻¹²)' }, unit: 'C, F, V, m², m' },
    ],
    siUnit: 'J/m³ (u_E), N (F)',
    dimensionalFormula: '[M^1 L^-1 T^-2] (u_E), [M^1 L^1 T^-2] (F)',
    conditionsOfApplicability: {
      en: 'Uniform electric field E = σ / (ε₀ K) between large parallel plates.',
      hi: 'बड़ी समानांतर प्लेटों के मध्य एकसमान विद्युत क्षेत्र हेतु मान्य।',
    },
    whenToUse: {
      en: 'When NEET asks force between capacitor plates or work done pulling plates apart slowly.',
      hi: 'प्लेटों के बीच आकर्षण बल या प्लेटों को धीरे-धीरे दूर खींचने में कार्य निकालने के लिए।',
    },
    example: {
      problem: {
        en: 'A parallel plate air capacitor ($C = 4\\,\\mu\\text{F}$, separation $d = 2\\text{ mm}$) is charged to $100\\text{ V}$. Find attractive force between plates.',
        hi: '$4\\,\\mu\\text{F}$ व $2\\text{ mm}$ दूरी वाले वायु संधारित्र को $100\\text{ V}$ तक आवेशित किया गया है। प्लेटों के बीच बल ज्ञात करें।',
      },
      solution: {
        en: '$F = \\frac{CV^2}{2d} = \\frac{(4\\times 10^{-6})(100)^2}{2(2\\times 10^{-3})} = \\frac{0.04}{0.004} = 10\\text{ N}$.',
        hi: '$F = \\frac{CV^2}{2d} = \\frac{4\\times 10^{-6} \\times 10^4}{4\\times 10^{-3}} = 10\\text{ N}$।',
      },
    },
    shortcuts: {
      en: ['Force between isolated charged plates is INDEPENDENT of plate separation d (F = Q²/(2ε₀A))!'],
      hi: ['नियत आवेश पर प्लेटों के मध्य बल दूरी d से स्वतंत्र होता है!'],
    },
    commonMistakes: {
      en: ['Writing F = QE = Q(σ/ε₀) instead of ½QE = Q(σ/2ε₀) — remember the field produced by ONE plate alone is σ/(2ε₀)!'],
      hi: ['बल को QE लिख देना (एक प्लेट द्वारा दूसरी पर आरोपित क्षेत्र केवल σ/(2ε₀) होता है, अतः F = ½QE)।'],
    },
    specialCases: {
      en: ['Energy density u_E has exact same units & dimensions as Pressure [ML⁻¹T⁻²]!'],
      hi: ['ऊर्जा घनत्व व दाब के मात्रक और विमाएँ समान होती हैं।'],
    },
    relatedFormulaIds: ['f-11-05', 'f-11-08'],
  },
  {
    id: 'f-11-08',
    chapterId: 'unit-11',
    topic: { en: 'Combination of Capacitors', hi: 'संधारित्रों का संयोजन' },
    name: { en: 'Series/Parallel Combinations, Common Potential & Energy Loss', hi: 'श्रेणी/समानांतर संयोजन, उभयनिष्ठ विभव व ऊर्जा हानि' },
    latex: '\\frac{1}{C_{\\text{ser}}} = \\sum \\frac{1}{C_i}, \\quad C_{\\text{par}} = \\sum C_i, \\quad V_{\\text{com}} = \\frac{C_1 V_1 + C_2 V_2}{C_1 + C_2}, \\quad \\Delta H = \\frac{1}{2}\\frac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2',
    plainText: '1/C_ser = Σ 1/C_i; C_par = Σ C_i; V_com = (C₁V₁+C₂V₂)/(C₁+C₂); ΔH = ½[C₁C₂/(C₁+C₂)](V₁-V₂)²',
    explanation: {
      en: 'Capacitors in series hold identical charge Q and divide voltage inversely to C; capacitors in parallel share identical voltage V and sum their capacitances. Connecting two charged capacitors redistributes charge to common potential V_com, dissipating heat ΔH.',
      hi: 'श्रेणी क्रम में आवेश समान व समानांतर क्रम में विभवांतर समान रहता है। दो आवेशित संधारित्रों को आपस में जोड़ने पर वे उभयनिष्ठ विभव V_com पर आ जाते हैं और कुछ ऊर्जा ऊष्मा ΔH के रूप में क्षय होती है।',
    },
    variables: [
      { symbol: 'C_{\\text{ser}}, C_{\\text{par}}, C_i', meaning: { en: 'Series, parallel equivalent & individual capacitances', hi: 'श्रेणी, समानांतर तुल्य व व्यक्तिगत धारिताएँ' }, unit: 'F' },
      { symbol: 'V_1, V_2, V_{\\text{com}}', meaning: { en: 'Initial potentials & final common potential', hi: 'प्रारंभिक विभव व उभयनिष्ठ अंतिम विभव' }, unit: 'V' },
      { symbol: '\\Delta H', meaning: { en: 'Energy dissipated as heat during charge sharing', hi: 'आवेश पुनर्वितरण में ऊष्मा के रूप में ऊर्जा हानि' }, unit: 'J' },
    ],
    siUnit: 'F (C), V (V_com), J (ΔH)',
    dimensionalFormula: '[M^-1 L^-2 T^4 A^2] (C)',
    conditionsOfApplicability: {
      en: 'For V_com, use C1V1 - C2V2 in numerator if opposite-polarity plates (+ to -) are connected together.',
      hi: 'यदि विपरीत ध्रुवता की प्लेटें (+ से -) जोड़ी जाएं तो अंश में (C₁V₁ - C₂V₂) तथा ऊर्जा हानि में (V₁ + V₂)² लिखें।',
    },
    whenToUse: {
      en: 'For mixed capacitor networks, Wheatstone capacitor bridges, and connecting charged + uncharged capacitors.',
      hi: 'संधारित्र संयोजन, व्हीटस्टोन सेतु और आवेशित व अनावेशित संधारित्र जोड़ने के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A $4\\,\\mu\\text{F}$ capacitor charged to $100\\text{ V}$ is connected in parallel to an uncharged $4\\,\\mu\\text{F}$ capacitor. Find energy lost.',
        hi: '$100\\text{ V}$ से आवेशित $4\\,\\mu\\text{F}$ संधारित्र को अनावेशित $4\\,\\mu\\text{F}$ से समानांतर जोड़ने पर ऊर्जा हानि बताएं।',
      },
      solution: {
        en: '$\\Delta H = \\frac{1}{2}\\frac{(4\\times 10^{-6})(4\\times 10^{-6})}{8\\times 10^{-6}}(100 - 0)^2 = \\frac{1}{2}(2\\times 10^{-6})(10^4) = 0.01\\text{ J}$.',
        hi: '$\\Delta H = 10^{-6} \\times 10^4 = 0.01\\text{ J}$ (प्रारंभिक ऊर्जा की आधी क्षय होती है)।',
      },
    },
    shortcuts: {
      en: ['When an uncharged identical capacitor is joined to a charged one, EXACTLY 50% of initial energy is lost as heat!'],
      hi: ['समान धारिता का अनावेशित संधारित्र जोड़ने पर ठीक 50% ऊर्जा नष्ट हो जाती है।'],
    },
    commonMistakes: {
      en: ['Using (V1 - V2)² when positive plate of C1 is connected to negative plate of C2 (must use (V1 + V2)²!).'],
      hi: ['विपरीत ध्रुवता जोड़ने पर भी (V₁ - V₂)² लगा देना (वहाँ (V₁ + V₂)² लगता है)।'],
    },
    specialCases: {
      en: ['Balanced capacitor Wheatstone bridge: C1/C2 = C3/C4 ⇒ central capacitor carries zero charge.'],
      hi: ['संतुलित संधारित्र व्हीटस्टोन सेतु में मध्य संधारित्र पर शून्य आवेश रहता है।'],
    },
    relatedFormulaIds: ['f-11-05'],
  },

  // ================= UNIT 12: CURRENT ELECTRICITY =================
  {
    id: 'f-12-01',
    chapterId: 'unit-12',
    topic: { en: 'Drift Velocity & Ohm’s Law', hi: 'अनुगमन वेग व ओम का नियम' },
    name: { en: 'Current, Drift Velocity, Mobility & Conductivity', hi: 'धारा, अनुगमन वेग, गतिशीलता व चालकता' },
    latex: 'I = n e A v_d, \\quad v_d = \\frac{eE}{m}\\tau, \\quad \\mu = \\frac{v_d}{E} = \\frac{e\\tau}{m}, \\quad J = \\sigma E, \\quad \\rho = \\frac{m}{n e^2 \\tau}',
    plainText: 'I = neAv_d; v_d = (eE/m)τ; μ = v_d/E; J = σE; ρ = m/(ne²τ)',
    explanation: {
      en: 'Current is proportional to carrier density n, area A, and drift speed v_d. Resistivity ρ depends ONLY on material (n and relaxation time τ), not wire dimensions. As T rises, metals show lower τ (positive α), whereas semiconductors show higher n (negative α).',
      hi: 'धारा घनत्व J = σE तथा प्रतिरोधकता ρ = m/(ne²τ) केवल पदार्थ व ताप पर निर्भर करती है। ताप बढ़ने पर धातुओं में ρ बढ़ती है जबकि अर्धचालकों व कुचालकों में घटती है।',
    },
    variables: [
      { symbol: 'I, n, e, A', meaning: { en: 'Current, electron density, charge e (1.6×10⁻¹⁹ C) & area', hi: 'धारा, इलेक्ट्रॉन घनत्व, आवेश e (1.6×10⁻¹⁹ C) व क्षेत्रफल' }, unit: 'A, m⁻³, C, m²' },
      { symbol: 'v_d, E, m, \\tau', meaning: { en: 'Drift speed, E-field, electron mass (9.1×10⁻³¹ kg) & τ', hi: 'अनुगमन वेग, क्षेत्र E, इलेक्ट्रॉन द्रव्यमान (9.1×10⁻³¹ kg) व τ' }, unit: 'm/s, V/m, kg, s' },
      { symbol: '\\mu, J, \\sigma, \\rho', meaning: { en: 'Mobility, current density, conductivity & resistivity', hi: 'गतिशीलता, धारा घनत्व, चालकता व प्रतिरोधकता' }, unit: 'm²/(V·s), A/m², S/m, Ω·m' },
    ],
    siUnit: 'A (I), Ω·m (ρ)',
    dimensionalFormula: '[M^1 L^3 T^-3 A^-2] (ρ)',
    conditionsOfApplicability: {
      en: 'Ohmic microscopic relation J = σE holds for linear isotropic metallic conductors at constant temperature.',
      hi: 'नियत ताप पर समदैशिक रैखिक धातु चालकों हेतु J = σE लागू होता है।',
    },
    whenToUse: {
      en: 'For non-uniform cross-section wire comparisons (I constant ⇒ v_d ∝ 1/A) and temperature coefficient concepts.',
      hi: 'असमान अनुप्रस्थ काट के तार में v_d, E, J की तुलना व ताप गुणांक प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Current $I$ flows through a metallic wire of varying radius $r$ and $2r$. Find the ratio of drift velocities.',
        hi: '$r$ व $2r$ त्रिज्या वाले श्रेणीबद्ध धातु तारों में समान धारा बहने पर अनुगमन वेगों का अनुपात बताएं।',
      },
      solution: {
        en: 'Since $I = neAv_d$ is constant, $v_d \\propto \\frac{1}{A} \\propto \\frac{1}{r^2} \\implies \\frac{v_1}{v_2} = \\frac{4}{1}$.',
        hi: '$v_d \\propto 1/r^2$ होने से अनुपात $4 : 1$ होगा।',
      },
    },
    shortcuts: {
      en: ['If a wire is stretched to n times its length (constant volume): R_new = n² R_old!'],
      hi: ['तार को खींचकर लंबाई n गुनी करने पर नया प्रतिरोध n² गुना हो जाता है।'],
    },
    commonMistakes: {
      en: ['Thinking R doubles when a wire is stretched to double length — volume conservation halves area, so R quadruples (4R)!'],
      hi: ['तार खींचकर दोगुना लंबा करने पर प्रतिरोध 2R मान लेना (सही उत्तर 4R है)।'],
    },
    specialCases: {
      en: ['Insulators and semiconductors have negative temperature coefficient of resistance (α < 0).'],
      hi: ['कुचालकों व अर्धचालकों का प्रतिरोध ताप गुणांक ऋणात्मक होता है।'],
    },
    relatedFormulaIds: ['f-12-02'],
  },
  {
    id: 'f-12-02',
    chapterId: 'unit-12',
    topic: { en: 'Resistance & Electrical Power', hi: 'प्रतिरोध व विद्युत शक्ति' },
    name: { en: 'Resistance, Temperature Variation & Power Dissipation', hi: 'प्रतिरोध, ताप निर्भरता व विद्युत शक्ति' },
    latex: 'R = \\rho\\frac{L}{A}, \\quad R_T = R_0(1 + \\alpha\\Delta T), \\quad P = VI = I^2 R = \\frac{V^2}{R}',
    plainText: 'R = ρL/A; R_T = R₀(1 + αΔT); P = VI = I²R = V²/R',
    explanation: {
      en: 'Resistance scales with L/A. For electrical bulbs/heaters, use P = I²R when current is shared (series) and P = V²/R when voltage is shared (parallel).',
      hi: 'प्रतिरोध R = ρL/A होता है। श्रेणी क्रम में समान धारा होने पर P = I²R तथा समानांतर में समान विभवांतर होने पर P = V²/R का प्रयोग करें।',
    },
    variables: [
      { symbol: 'R, R_0, R_T', meaning: { en: 'Resistance & resistances at temp T₀ and T', hi: 'प्रतिरोध तथा T₀ व T ताप पर प्रतिरोध' }, unit: 'Ω' },
      { symbol: '\\rho, L, A', meaning: { en: 'Resistivity, conductor length & cross-sectional area', hi: 'प्रतिरोधकता, लंबाई व अनुप्रस्थ क्षेत्रफल' }, unit: 'Ω·m, m, m²' },
      { symbol: '\\alpha, \\Delta T', meaning: { en: 'Temp coefficient of resistance & temp change', hi: 'प्रतिरोध ताप गुणांक व तापांतर' }, unit: 'K⁻¹, K' },
      { symbol: 'P, V, I', meaning: { en: 'Electric power, voltage drop & current', hi: 'विद्युत शक्ति, विभवांतर व धारा' }, unit: 'W, V, A' },
    ],
    siUnit: 'Ω (Ohm), W (Watt)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-2] (R)',
    conditionsOfApplicability: {
      en: 'R_T = R_0(1 + αΔT) is a linear approximation valid over moderate temperature intervals (where αΔT ≪ 1).',
      hi: 'R_T = R₀(1 + αΔT) मध्यम ताप अंतराल हेतु रैखिक सन्निकटन है।',
    },
    whenToUse: {
      en: 'For bulb brightness comparison in series vs parallel and heating time of kettles/coils.',
      hi: 'बल्बों की चमक तुलना व हीटर द्वारा पानी उबालने के समय वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Two heaters take $t_1$ and $t_2$ time separately to boil equal water at same voltage. Find time when connected in series vs parallel.',
        hi: 'दो हीटर समान जल को उबालने में अलग-अलग $t_1$ व $t_2$ समय लेते हैं। श्रेणी व समानांतर में समय ज्ञात करें।',
      },
      solution: {
        en: 'At constant $V$, $t \\propto R$: in series $t_s = t_1 + t_2$; in parallel $t_p = \\frac{t_1 t_2}{t_1 + t_2}$.',
        hi: 'श्रेणी में $t_s = t_1 + t_2$ तथा समानांतर में $t_p = \\frac{t_1 t_2}{t_1 + t_2}$।',
      },
    },
    shortcuts: {
      en: ['Rated bulb resistance R = V_rated² / P_rated. In SERIES, lower-wattage bulb (higher R) glows BRIGHTER!'],
      hi: ['श्रेणी में कम वॉट वाला बल्ब अधिक चमकता है, जबकि समानांतर में अधिक वॉट वाला बल्ब अधिक चमकता है।'],
    },
    commonMistakes: {
      en: ['Using V_rated directly across a bulb when two different bulbs are wired in series!'],
      hi: ['श्रेणी में जुड़े बल्बों में भी समानांतर वाला नियम लगा देना।'],
    },
    specialCases: {
      en: ['Maximum power transfer from a cell (emf E, internal r) to external R occurs when R = r, giving P_max = E²/(4r).'],
      hi: ['अधिकतम शक्ति स्थानांतरण R = r पर होता है (P_max = E²/4r)।'],
    },
    relatedFormulaIds: ['f-12-01', 'f-12-03', 'f-12-05'],
  },
  {
    id: 'f-12-03',
    chapterId: 'unit-12',
    topic: { en: 'Cells, EMF & Combination', hi: 'सेल, विद्युत वाहक बल व संयोजन' },
    name: { en: 'Terminal Voltage & Grouping of Cells', hi: 'टर्मिनल वोल्टता व सेलों का संयोजन' },
    latex: 'I = \\frac{E}{R + r}, \\quad V = E - Ir \\; (\\text{discharging}), \\quad V = E + Ir \\; (\\text{charging}), \\quad E_{\\text{eq, parallel}} = \\frac{\\frac{E_1}{r_1} + \\frac{E_2}{r_2}}{\\frac{1}{r_1} + \\frac{1}{r_2}}',
    plainText: 'I = E/(R+r); V = E - Ir (discharge); V = E + Ir (charging)',
    explanation: {
      en: 'Terminal potential difference V equals EMF minus internal drop Ir while discharging, and equals E + Ir while charging. In parallel combination, equivalent EMF is the conductance-weighted average.',
      hi: 'सेल के विसर्जन के समय टर्मिनल वोल्टता V = E - Ir तथा आवेशन के समय V = E + Ir होती है। समानांतर संयोजन में E_eq = (E1/r1 + E2/r2)/(1/r1 + 1/r2) होता है।',
    },
    variables: [
      { symbol: 'I, E, V', meaning: { en: 'Circuit current, cell EMF & terminal potential difference', hi: 'परिपथ धारा, वि.वा.ब. व टर्मिनल विभवांतर' }, unit: 'A, V, V' },
      { symbol: 'R, r', meaning: { en: 'External load resistance & cell internal resistance', hi: 'बाह्य प्रतिरोध व सेल का आंतरिक प्रतिरोध' }, unit: 'Ω' },
      { symbol: 'E_1, E_2, r_1, r_2, E_{\\text{eq}}', meaning: { en: 'EMFs & internal resistances of cells in parallel, equivalent EMF', hi: 'समानांतर सेलों के वि.वा.ब., आंतरिक प्रतिरोध व तुल्य वि.वा.ब.' }, unit: 'V, Ω' },
    ],
    siUnit: 'V (EMF/Voltage)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-1]',
    conditionsOfApplicability: {
      en: 'Parallel cell formula assumes cells are connected with same polarity (if reversed, negate that cell’s E_i).',
      hi: 'समानांतर सेल सूत्र समान ध्रुवता जोड़ने हेतु है (विपरीत ध्रुवता पर E_i का चिन्ह ऋणात्मक लें)।',
    },
    whenToUse: {
      en: 'For terminal voltage problems, reversed-polarity cells in series, and parallel cell circuits.',
      hi: 'टर्मिनल विभवांतर, उलटे जुड़े सेल व समानांतर सेलों के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A battery of emf $10\\text{ V}$ and internal resistance $1\\,\\Omega$ is connected to a $4\\,\\Omega$ resistor. Find terminal voltage.',
        hi: '$10\\text{ V}$ वि.वा.ब. व $1\\,\\Omega$ आंतरिक प्रतिरोध वाली बैटरी $4\\,\\Omega$ प्रतिरोध से जुड़ी है। टर्मिनल वोल्टता बताएं।',
      },
      solution: {
        en: '$I = \\frac{10}{4 + 1} = 2\\text{ A}$, so $V = E - Ir = 10 - 2(1) = 8\\text{ V}$.',
        hi: '$I = 10/5 = 2\\text{ A}$, अतः $V = 10 - 2(1) = 8\\text{ V}$।',
      },
    },
    shortcuts: {
      en: ['If 1 out of n identical cells in series is connected with wrong polarity, net EMF becomes (n - 2)E while total r stays nr!'],
      hi: ['श्रेणी में n सेलों में से 1 उलटा जुड़ने पर कुल वि.वा.ब. (n - 2)E हो जाता है।'],
    },
    commonMistakes: {
      en: ['Taking terminal voltage V = E even when current is flowing through internal resistance r.'],
      hi: ['धारा बहते समय भी टर्मिनल वोल्टता को E मान लेना।'],
    },
    specialCases: {
      en: ['In mixed grouping (m rows of n cells each), maximum current flows when external R = nr/m.'],
      hi: ['मिश्रित संयोजन में अधिकतम धारा तब मिलती है जब R = nr/m हो।'],
    },
    relatedFormulaIds: ['f-12-02', 'f-12-04', 'f-12-06'],
  },
  {
    id: 'f-12-04',
    chapterId: 'unit-12',
    topic: { en: 'Wheatstone & Metre Bridge', hi: 'व्हीटस्टोन व मीटर सेतु' },
    name: { en: 'Balanced Wheatstone Bridge & Metre Bridge', hi: 'संतुलित व्हीटस्टोन व मीटर सेतु' },
    latex: '\\frac{P}{Q} = \\frac{R}{S} \\implies I_g = 0, \\qquad X = R\\left(\\frac{100 - l}{l}\\right)',
    plainText: 'P/Q = R/S ⇒ I_g = 0; X = R(100 - l)/l',
    explanation: {
      en: 'In a balanced Wheatstone or Metre bridge, equal potentials across the galvanometer terminals ensure zero current I_g = 0, allowing removal of the central branch. Metre bridge works directly on uniform wire resistance proportionality (R_wire ∝ l).',
      hi: 'संतुलित व्हीटस्टोन या मीटर सेतु में धारामापी के सिरों पर समान विभव होने से धारा शून्य रहती है। मीटर सेतु तार की लंबाई के अनुपातिक प्रतिरोध सिद्धांत पर कार्य करता है।',
    },
    variables: [
      { symbol: 'P, Q, R, S', meaning: { en: 'Resistances in the four Wheatstone bridge arms', hi: 'व्हीटस्टोन सेतु की चार भुजाओं के प्रतिरोध' }, unit: 'Ω' },
      { symbol: 'I_g', meaning: { en: 'Galvanometer current (0 at balance)', hi: 'धारामापी की धारा (संतुलन पर 0)' }, unit: 'A' },
      { symbol: 'X, l', meaning: { en: 'Unknown resistance & null balancing length from left', hi: 'अज्ञात प्रतिरोध व बाएँ सिरे से संतुलन लंबाई' }, unit: 'Ω, cm' },
    ],
    siUnit: 'Ω',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-2]',
    conditionsOfApplicability: {
      en: 'Metre bridge wire must have uniform cross-sectional area and negligible end resistance; diode branches must be forward-biased to conduct.',
      hi: 'मीटर सेतु तार का अनुप्रस्थ काट एकसमान व सिरा प्रतिरोध नगण्य होना चाहिए; डायोड शाखा के लिए अग्र अभिनति आवश्यक है।',
    },
    whenToUse: {
      en: 'For balanced Wheatstone bridges (including diode arms) and Metre bridge unknowns.',
      hi: 'व्हीटस्टोन सेतु (डायोड सहित) तथा मीटर सेतु के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'In a metre bridge, balance point is found at $l = 40\\text{ cm}$ when left gap has $R = 6\\,\\Omega$. Find unknown resistance $S$ in right gap.',
        hi: 'मीटर सेतु के बाएँ अंतराल में $6\\,\\Omega$ लगाने पर संतुलन बिंदु $40\\text{ cm}$ पर मिलता है। दाएँ अंतराल का अज्ञात प्रतिरोध $S$ बताएं।',
      },
      solution: {
        en: '$\\frac{R}{S} = \\frac{l}{100 - l} \\implies \\frac{6}{S} = \\frac{40}{60} \\implies S = 9\\,\\Omega$.',
        hi: '$6 / S = 40 / 60 \\implies S = 9\\,\\Omega$।',
      },
    },
    shortcuts: {
      en: ['In balanced Wheatstone bridge, swapping battery and galvanometer keeps the bridge BALANCED!'],
      hi: ['संतुलित सेतु में बैटरी व धारामापी के स्थान परस्पर बदलने पर भी सेतु संतुलित रहता है।'],
    },
    commonMistakes: {
      en: ['Reversing l/(100-l) when unknown resistance is in the left vs right gap.'],
      hi: ['अज्ञात प्रतिरोध की भुजा (बायाँ या दायाँ) देखे बिना l/(100-l) लिख देना।'],
    },
    specialCases: {
      en: ['Note: Potentiometer is DELETED from current NEET-UG syllabus; focus strictly on Wheatstone and Metre Bridge.'],
      hi: ['नोट: विभवमापी वर्तमान NEET पाठ्यक्रम से हटा दिया गया है; केवल व्हीटस्टोन व मीटर सेतु पढ़ें।'],
    },
    relatedFormulaIds: ['f-12-03', 'f-20-07'],
  },
  {
    id: 'f-12-05',
    chapterId: 'unit-12',
    topic: { en: 'Combination of Resistors', hi: 'प्रतिरोधों का संयोजन' },
    name: { en: 'Series & Parallel Resistors + Symmetry Rule', hi: 'श्रेणी/समानांतर प्रतिरोध व सममिति नियम' },
    latex: 'R_{\\text{ser}} = \\sum R_i, \\quad \\frac{1}{R_{\\text{par}}} = \\sum \\frac{1}{R_i}, \\quad R_{\\text{par, 2}} = \\frac{R_1 R_2}{R_1 + R_2}',
    plainText: 'R_ser = Σ R_i; 1/R_par = Σ 1/R_i; R_par,2 = R₁R₂/(R₁ + R₂)',
    explanation: {
      en: 'Series resistors carry the SAME current and add directly; parallel resistors share the SAME potential difference and add conductances. Folding/mirror symmetry simplifies complex 3D cube or ladder networks.',
      hi: 'श्रेणी में धारा समान रहती है और प्रतिरोध सीधे जुड़ते हैं; समानांतर में विभवांतर समान रहता है। सममिति के उपयोग से घन या सीढ़ी परिपथ आसानी से हल होते हैं।',
    },
    variables: [
      { symbol: 'R_{\\text{ser}}, R_{\\text{par}}', meaning: { en: 'Equivalent resistance in series & parallel', hi: 'श्रेणी व समानांतर तुल्य प्रतिरोध' }, unit: 'Ω' },
      { symbol: 'R_i, R_1, R_2', meaning: { en: 'Individual resistor values', hi: 'व्यक्तिगत प्रतिरोधकों के मान' }, unit: 'Ω' },
    ],
    siUnit: 'Ω (Ohm)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-2]',
    conditionsOfApplicability: {
      en: 'Valid for linear ohmic resistors in steady DC circuits (or AC circuits with pure resistance).',
      hi: 'स्थायी DC परिपथ (या शुद्ध प्रतिरोधक AC परिपथ) के ओमिय प्रतिरोधकों हेतु मान्य।',
    },
    whenToUse: {
      en: 'For equivalent resistance of cube edges, infinite ladders, and current/voltage divider circuits.',
      hi: 'घन के प्रतिरोध, अनंत सीढ़ी परिपथ व धारा/वोल्टता विभाजक परिपथों में।',
    },
    example: {
      problem: {
        en: 'A wire of resistance $R$ is bent into a circle. Find equivalent resistance across any diameter.',
        hi: '$R$ प्रतिरोध के तार को वृत्त के रूप में मोड़ा गया है। किसी व्यास के सिरों के बीच तुल्य प्रतिरोध बताएं।',
      },
      solution: {
        en: 'Two semicircles each have resistance $R/2$ in parallel: $R_{\\text{eq}} = \\frac{R/2}{2} = \\frac{R}{4}$.',
        hi: 'दो अर्धवृत्त ($R/2$ प्रत्येक) समानांतर में होने से $R_{\\text{eq}} = R/4$।',
      },
    },
    shortcuts: {
      en: ['For a wire of total resistance R bent into an n-sided regular polygon, resistance across one side is [(n-1)/n²]R! Cube of twelve R resistors: across body diagonal = 5R/6, face diagonal = 3R/4, edge = 7R/12.'],
      hi: ['12 R-प्रतिरोध वाले घन में: काय विकर्ण = 5R/6, फलक विकर्ण = 3R/4, भुजा = 7R/12।'],
    },
    commonMistakes: {
      en: ['Forgetting to take reciprocal after computing 1/R1 + 1/R2!'],
      hi: ['1/R1 + 1/R2 निकालने के बाद व्युत्क्रम (reciprocal) करना भूल जाना।'],
    },
    specialCases: {
      en: ['Cutting a uniform wire into n equal parts and wiring all in parallel yields R_eq = R / n².'],
      hi: ['R प्रतिरोध के तार के n बराबर टुकड़ों को समानांतर जोड़ने पर R_eq = R/n² मिलता है।'],
    },
    relatedFormulaIds: ['f-12-02'],
  },
  {
    id: 'f-12-06',
    chapterId: 'unit-12',
    topic: { en: 'Kirchhoff’s Laws', hi: 'किरचॉफ के नियम' },
    name: { en: 'Kirchhoff’s Junction & Loop Rules (KCL & KVL)', hi: 'किरचॉफ का संधि नियम व लूप नियम' },
    latex: '\\sum I_{\\text{in}} = \\sum I_{\\text{out}} \\; (\\text{Charge Cons.}), \\qquad \\sum_{\\text{closed loop}} \\Delta V = 0 \\; (\\text{Energy Cons.})',
    plainText: 'Σ I_in = Σ I_out (KCL); Σ ΔV = 0 around closed loop (KVL)',
    explanation: {
      en: 'Kirchhoff’s First Law (Junction Rule) states net current entering any node equals current leaving (conservation of electric charge). Second Law (Loop Rule) states algebraic sum of potential changes around any closed loop is zero (conservation of energy).',
      hi: 'संधि नियम (प्रथम नियम) के अनुसार किसी संधि पर आने वाली कुल धारा जाने वाली कुल धारा के बराबर होती है (आवेश संरक्षण)। लूप नियम (द्वितीय नियम) बंद लूप में विभव परिवर्तनों का योग शून्य बताता है (ऊर्जा संरक्षण)।',
    },
    variables: [
      { symbol: 'I_{\\text{in}}, I_{\\text{out}}', meaning: { en: 'Currents entering & leaving a circuit junction (KCL)', hi: 'संधि में प्रवेश करने व निकलने वाली धाराएँ' }, unit: 'A' },
      { symbol: '\\Delta V', meaning: { en: 'Potential change across each element in closed loop (KVL)', hi: 'बंद लूप में प्रत्येक अवयव पर विभव परिवर्तन' }, unit: 'V' },
    ],
    siUnit: 'A (KCL), V (KVL)',
    dimensionalFormula: '[A], [ML^2 T^-3 A^-1]',
    conditionsOfApplicability: {
      en: 'Valid for steady/quasi-steady lumped circuits where no charge accumulates at nodes and time-varying magnetic flux linkage is absent.',
      hi: 'स्थायी परिपथों हेतु मान्य जहाँ संधियों पर आवेश संचित न हो और परिवर्ती चुंबकीय फ्लक्स न हो।',
    },
    whenToUse: {
      en: 'For multi-battery networks, potential difference between two arbitrary nodes A and B, and bridge current calculations.',
      hi: 'बहु-बैटरी परिपथों और किन्हीं दो बिंदुओं A व B के मध्य विभवांतर ज्ञात करने में।',
    },
    example: {
      problem: {
        en: 'Find potential difference $V_A - V_B$ if current $2\\text{ A}$ flows from A to B through a $3\\,\\Omega$ resistor in series with a $4\\text{ V}$ cell opposing the current (positive terminal facing A).',
        hi: 'A से B की ओर $2\\text{ A}$ धारा $3\\,\\Omega$ प्रतिरोध व विपरीत जुड़े $4\\text{ V}$ सेल (+ सिरा A की ओर) से बहती है। $V_A - V_B$ बताएं।',
      },
      solution: {
        en: 'Walking A to B: $V_A - I R - E = V_B \\implies V_A - V_B = (2\\times 3) + 4 = 10\\text{ V}$.',
        hi: 'A से B जाने पर: $V_A - 2(3) - 4 = V_B \\implies V_A - V_B = 10\\text{ V}$।',
      },
    },
    shortcuts: {
      en: ['Going in direction of current across resistor R: ΔV = -IR; crossing cell from + to -: ΔV = -E; from - to +: ΔV = +E.'],
      hi: ['धारा की दिशा में प्रतिरोध पार करने पर -IR, सेल के + से - जाने पर -E लिखें।'],
    },
    commonMistakes: {
      en: ['Reversing the sign of cell EMF depending on current direction — cell polarity (+ to -) is fixed regardless of current direction!'],
      hi: ['धारा की दिशा के आधार पर सेल का वि.वा.ब. चिन्ह बदल देना (सेल का + और - ध्रुव स्थिर रहता है)।'],
    },
    specialCases: {
      en: ['KCL = Conservation of Charge; KVL = Conservation of Energy — frequently asked directly in NEET!'],
      hi: ['प्रथम नियम = आवेश संरक्षण; द्वितीय नियम = ऊर्जा संरक्षण।'],
    },
    relatedFormulaIds: ['f-12-03', 'f-12-04'],
  },

  // ================= UNIT 13: MAGNETIC EFFECTS OF CURRENT & MAGNETISM =================
  {
    id: 'f-13-01',
    chapterId: 'unit-13',
    topic: { en: 'Biot-Savart & Ampere’s Law', hi: 'बायो-सावर्ट व एम्पियर का नियम' },
    name: { en: 'Magnetic Field: Straight Wire, Circular Loop & Solenoid', hi: 'सीधे तार, वृत्ताकार लूप व परिनालिका का चुंबकीय क्षेत्र' },
    latex: 'B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi r}, \\quad B_{\\text{arc}} = \\frac{\\mu_0 I \\theta}{4\\pi R}, \\quad B_{\\text{axis}} = \\frac{\\mu_0 I R^2}{2(R^2 + x^2)^{3/2}}, \\quad B_{\\text{solenoid}} = \\mu_0 n I',
    plainText: 'B_wire = μ₀I/(2πr); B_arc = μ₀Iθ/(4πR); B_solenoid = μ₀nI',
    explanation: {
      en: 'Biot-Savart law yields fields of circular loops/arcs, while Ampere’s circuital law gives fields inside an infinite straight wire and long solenoid (where n = N/L is turns per unit length).',
      hi: 'बायो-सावर्ट नियम से वृत्ताकार चाप/लूप का चुंबकीय क्षेत्र मिलता है, जबकि एम्पियर नियम से सीधे तार व लंबी परिनालिका (B = μ₀nI, जहाँ n = N/L) का क्षेत्र निकलता है।',
    },
    variables: [
      { symbol: 'B, \\mu_0', meaning: { en: 'Magnetic field & free-space permeability (4π×10⁻⁷ T·m/A)', hi: 'चुंबकीय क्षेत्र व निर्वात चुंबकशीलता (4π×10⁻⁷ T·m/A)' }, unit: 'T, T·m/A' },
      { symbol: 'I, r, R, x', meaning: { en: 'Current, distance from wire, loop radius & axial distance', hi: 'धारा, दूरी, लूप त्रिज्या व अक्षीय दूरी' }, unit: 'A, m' },
      { symbol: '\\theta, n', meaning: { en: 'Arc angle at centre & turns per unit length (N/L)', hi: 'केंद्र पर चाप कोण व प्रति एकांक लंबाई फेरे' }, unit: 'rad, m⁻¹' },
    ],
    siUnit: 'T (Tesla = Wb/m²)',
    dimensionalFormula: '[M^1 L^0 T^-2 A^-1] (B)',
    conditionsOfApplicability: {
      en: 'B_wire = μ₀I/(2πr) requires infinitely long wire (or r ≪ L); B_solenoid = μ₀nI holds deep inside a closely wound long solenoid (L ≫ R).',
      hi: 'सीधा तार सूत्र अनंत लंबाई (r ≪ L) तथा परिनालिका सूत्र लंबी कसकर लपेटी परिनालिका के भीतर (L ≫ R) मान्य है।',
    },
    whenToUse: {
      en: 'For centre of current loops/semicircles, long wires, and solenoid magnetic field strength.',
      hi: 'वृत्ताकार चाप, सीधे तारों तथा परिनालिका के चुंबकीय क्षेत्र वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A long solenoid has $100\\text{ turns/mm}$ carrying $1\\text{ A}$. Find magnetic field at its centre.',
        hi: 'एक लंबी परिनालिका में $100\\text{ फेरे/mm}$ हैं और $1\\text{ A}$ धारा बहती है। केंद्र पर चुंबकीय क्षेत्र बताएं।',
      },
      solution: {
        en: '$n = 100 / 10^{-3}\\text{ m} = 10^5\\text{ m}^{-1}$. $B = \\mu_0 n I = (4\\pi\\times 10^{-7})(10^5)(1) = 4\\pi\\times 10^{-2} = 12.56\\times 10^{-2}\\text{ T}$.',
        hi: '$n = 10^5\\text{ m}^{-1}$, अतः $B = 4\\pi \\times 10^{-2} = 12.56\\times 10^{-2}\\text{ T}$।',
      },
    },
    shortcuts: {
      en: ['B at one end of a long solenoid is HALF the centre value: B_end = ½ μ0 n I!'],
      hi: ['लंबी परिनालिका के सिरों पर चुंबकीय क्षेत्र केंद्र का आधा (½μ₀nI) होता है।'],
    },
    commonMistakes: {
      en: ['Forgetting to convert turns/mm or turns/cm to turns/m (×1000 or ×100), or plugging degrees instead of radians into B_arc!'],
      hi: ['फेरे/mm को फेरे/m में न बदलना, या θ को रेडियन के बजाय डिग्री में रख देना।'],
    },
    specialCases: {
      en: ['Inside a thick uniform cylindrical wire of radius R carrying current I: B_in ∝ r, B_surface is max, B_out ∝ 1/r.'],
      hi: ['धारावाही मोटे बेलनाकार तार के अंदर B ∝ r तथा बाहर B ∝ 1/r होता है।'],
    },
    relatedFormulaIds: ['f-13-02', 'f-13-05'],
  },
  {
    id: 'f-13-02',
    chapterId: 'unit-13',
    topic: { en: 'Magnetic Force & Motion', hi: 'चुंबकीय बल व आवेश की गति' },
    name: { en: 'Lorentz Force, Circular Radius & Parallel Wires', hi: 'लॉरेंज बल, त्रिज्या एवं समानांतर तारों में बल' },
    latex: '\\vec{F} = q(\\vec{E} + \\vec{v}\\times\\vec{B}), \\quad r = \\frac{mv}{qB} = \\frac{\\sqrt{2mK}}{qB}, \\quad T = \\frac{2\\pi m}{qB}, \\quad \\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}',
    plainText: 'F = q(E + v×B); r = mv/(qB); T = 2πm/(qB); F/L = μ₀I₁I₂/(2πd)',
    explanation: {
      en: 'Magnetic force q(v × B) is always perpendicular to velocity, so it does ZERO work and never changes speed/KE. In a perpendicular uniform B-field, particle traces a circle with time period independent of velocity. Parallel currents attract; antiparallel currents repel.',
      hi: 'चुंबकीय बल सदैव वेग के लंबवत होता है अतः यह शून्य कार्य करता है व चाल नहीं बदलता। लंबवत चुंबकीय क्षेत्र में वृत्तीय पथ का आवर्तकाल वेग से स्वतंत्र होता है। समान दिशा वाली धाराएँ आकर्षित करती हैं।',
    },
    variables: [
      { symbol: '\\vec{F}, q, \\vec{E}, \\vec{v}, \\vec{B}', meaning: { en: 'Lorentz force, charge, electric field, velocity & magnetic field', hi: 'लॉरेंज बल, आवेश, विद्युत व चुंबकीय क्षेत्र, वेग' }, unit: 'N, C, V/m, m/s, T' },
      { symbol: 'm, K, r, T', meaning: { en: 'Particle mass, KE, circular path radius & period', hi: 'द्रव्यमान, गतिज ऊर्जा, त्रिज्या व आवर्तकाल' }, unit: 'kg, J, m, s' },
      { symbol: 'F/L, I_1, I_2, d, \\mu_0', meaning: { en: 'Force/length, currents, gap & μ₀ (4π×10⁻⁷ T·m/A)', hi: 'एकांक लंबाई बल, धाराएँ, दूरी व μ₀ (4π×10⁻⁷ T·m/A)' }, unit: 'N/m, A, m, T·m/A' },
    ],
    siUnit: 'N (F), N/m (F/L)',
    dimensionalFormula: '[M^1 L^1 T^-2] (F)',
    conditionsOfApplicability: {
      en: 'Circular trajectory r = mv/(qB) requires non-relativistic speed (v ≪ c) in a uniform B-field perpendicular to v.',
      hi: 'अपरिवर्ती द्रव्यमान (v ≪ c) व वेग के लंबवत एकसमान चुंबकीय क्षेत्र हेतु मान्य।',
    },
    whenToUse: {
      en: 'Comparing radii of proton, deuteron, alpha-particle at same KE/momentum/voltage, velocity selector (v = E/B), and parallel conductors.',
      hi: 'प्रोटॉन, ड्यूटेरॉन व अल्फा कण की त्रिज्याओं की तुलना व समानांतर तारों के बीच बल के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Proton and $\\alpha$-particle accelerated through same potential difference enter a perpendicular $B$-field. Find radius ratio $r_p : r_\\alpha$.',
        hi: 'समान विभवांतर से त्वरित प्रोटॉन व $\\alpha$-कण लंबवत चुंबकीय क्षेत्र में प्रवेश करते हैं। त्रिज्या अनुपात $r_p : r_\\alpha$ ज्ञात करें।',
      },
      solution: {
        en: '$r = \\frac{\\sqrt{2mqV}}{qB} \\propto \\sqrt{\\frac{m}{q}}$. For proton $(1,1)$ and $\\alpha$ $(4,2)$: $r_p / r_\\alpha = \\sqrt{1/1} : \\sqrt{4/2} = 1 : \\sqrt{2}$.',
        hi: '$r \\propto \\sqrt{m/q}$ से $r_p : r_\\alpha = 1 : \\sqrt{2}$।',
      },
    },
    shortcuts: {
      en: ['Radius ratios in B-field for p, d, α: Same velocity ⇒ r ∝ m/q (1:2:2). Same KE ⇒ r ∝ √m/q (1:√2:1). Same accelerating V ⇒ r ∝ √(m/q) (1:√2:√2).'],
      hi: ['p, d, α त्रिज्या अनुपात: समान वेग (1:2:2), समान KE (1:√2:1), समान विभव V (1:√2:√2)।'],
    },
    commonMistakes: {
      en: ['Using same KE instead of same accelerating potential V (since K = qV, α-particle gets 2e·V = twice the KE of proton!).'],
      hi: ['समान विभवांतर पर प्रोटॉन और अल्फा की गतिज ऊर्जा को भी समान मान लेना (अल्फा पर आवेश 2e होता है)।'],
    },
    specialCases: {
      en: ['When v makes angle θ with B, path is a helix with pitch p = (v cosθ)·T = 2πmv cosθ / (qB).'],
      hi: ['θ कोण पर प्रवेश करने पर पथ कुंडलिनी (Helix) होता है जिसका पिच = v cosθ · T है।'],
    },
    relatedFormulaIds: ['f-13-01', 'f-13-05'],
  },
  {
    id: 'f-13-03',
    chapterId: 'unit-13',
    topic: { en: 'Galvanometer Conversion', hi: 'धारामापी का रूपांतरण' },
    name: { en: 'Moving Coil Galvanometer, Ammeter & Voltmeter', hi: 'धारामापी सुग्राहिता, अमीटर व वोल्टमीटर' },
    latex: 'I_s = \\frac{\\theta}{I} = \\frac{NBA}{k}, \\quad S = \\frac{I_g G}{I - I_g} \\; (\\text{Ammeter}), \\quad R = \\frac{V}{I_g} - G \\; (\\text{Voltmeter})',
    plainText: 'I_s = NBA/k; S = I_g G / (I - I_g); R = V/I_g - G',
    explanation: {
      en: 'A galvanometer becomes an ammeter of range I by connecting a very small shunt S in PARALLEL, and becomes a voltmeter of range V by connecting a high resistance R in SERIES.',
      hi: 'धारामापी के समानांतर में अल्प प्रतिरोध (शंट S) जोड़ने से अमीटर, तथा श्रेणी क्रम में उच्च प्रतिरोध R जोड़ने से वोल्टमीटर बनता है।',
    },
    variables: [
      { symbol: 'I_s, \\theta, I', meaning: { en: 'Current sensitivity, deflection & coil current', hi: 'धारा सुग्राहिता, विक्षेप व कुंडली धारा' }, unit: 'rad/A, rad, A' },
      { symbol: 'N, B, A, k', meaning: { en: 'Turns, magnetic field, coil area & torsional spring const', hi: 'फेरे, क्षेत्र, क्षेत्रफल व ऐंठन नियतांक' }, unit: 'Int, T, m², N·m/rad' },
      { symbol: 'G, I_g, S, R, V', meaning: { en: 'Galvanometer R & FSD current, shunt S, series R & target V', hi: 'धारामापी प्रतिरोध G, पूर्ण विक्षेप धारा Ig, शंट S, श्रेणी R व V' }, unit: 'Ω, A, Ω, Ω, V' },
    ],
    siUnit: 'Ω (S, R)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-2]',
    conditionsOfApplicability: {
      en: 'Shunt S goes strictly in parallel with G for ammeter (desired range I > I_g); multiplier R goes strictly in series with G for voltmeter (V > I_g G).',
      hi: 'अमीटर हेतु शंट S समानांतर में (I > I_g) तथा वोल्टमीटर हेतु R श्रेणी में (V > I_g G) जोड़ा जाता है।',
    },
    whenToUse: {
      en: 'For converting galvanometer to ammeter/voltmeter or finding effective resistance of the converted meter.',
      hi: 'धारामापी को अमीटर या वोल्टमीटर में बदलने वाले सभी प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A galvanometer ($G = 50\\,\\Omega$, $I_g = 2\\text{ mA}$) is to be converted into a $10\\text{ V}$ voltmeter. Find series resistance $R$.',
        hi: 'एक धारामापी ($G = 50\\,\\Omega$, $I_g = 2\\text{ mA}$) को $10\\text{ V}$ के वोल्टमीटर में बदलने हेतु श्रेणी प्रतिरोध $R$ ज्ञात करें।',
      },
      solution: {
        en: '$R = \\frac{10}{2\\times 10^{-3}} - 50 = 5000 - 50 = 4950\\,\\Omega$.',
        hi: '$R = 5000 - 50 = 4950\\,\\Omega$।',
      },
    },
    shortcuts: {
      en: ['If range of ammeter is n times I_g (I = n I_g), then S = G / (n - 1). For voltmeter V = n V_g, R = (n - 1)G!'],
      hi: ['परास n गुना करने पर अमीटर शंट S = G/(n-1) तथा वोल्टमीटर श्रेणी प्रतिरोध R = (n-1)G।'],
    },
    commonMistakes: {
      en: ['Forgetting to subtract G in R = V/I_g - G, or confusing series vs parallel connection!'],
      hi: ['वोल्टमीटर में V/I_g में से G घटाना भूल जाना।'],
    },
    specialCases: {
      en: ['Ideal ammeter has ZERO resistance; ideal voltmeter has INFINITE resistance. Voltage sensitivity V_s = I_s / R_coil.'],
      hi: ['आदर्श अमीटर का प्रतिरोध शून्य व आदर्श वोल्टमीटर का अनंत होता है।'],
    },
    relatedFormulaIds: ['f-20-09'],
  },
  {
    id: 'f-13-04',
    chapterId: 'unit-13',
    topic: { en: 'Magnetic Dipole & Materials', hi: 'चुंबकीय द्विध्रुव व चुंबकीय पदार्थ' },
    name: { en: 'Magnetic Dipole Moment, Oscillation & Magnetic Materials', hi: 'चुंबकीय द्विध्रुव आघूर्ण, दोलन आवर्तकाल व पदार्थ' },
    latex: 'M = NIA, \\quad T = 2\\pi\\sqrt{\\frac{I}{MB}}, \\quad \\chi = \\frac{I_{\\text{mag}}}{H}, \\quad \\mu_r = 1 + \\chi, \\quad \\chi_{\\text{para}} \\propto \\frac{1}{T}',
    plainText: 'M = NIA; T = 2π√(I/(MB)); μ_r = 1 + χ; χ_para ∝ 1/T',
    explanation: {
      en: 'A current loop acts as a magnetic dipole with moment M = NIA. A magnetic needle in uniform B oscillates with period 2π√(I/(MB)). Magnetic susceptibility χ is small negative for diamagnetic, small positive (Curie law χ ∝ 1/T) for paramagnetic, and very large positive for ferromagnetic materials.',
      hi: 'धारावाही लूप का चुंबकीय आघूर्ण M = NIA होता है। चुंबकीय सुई का दोलन काल 2π√(I/MB) होता है। प्रतिचुंबकीय के लिए χ ऋणात्मक (ताप से स्वतंत्र), अनुचुंबकीय के लिए धनात्मक (χ ∝ 1/T) तथा लौहचुंबकीय के लिए बहुत अधिक होता है।',
    },
    variables: [
      { symbol: 'M, N, I, A', meaning: { en: 'Magnetic dipole moment, turns, current & loop area', hi: 'चुंबकीय आघूर्ण, फेरे, धारा व क्षेत्रफल' }, unit: 'A·m², Int, A, m²' },
      { symbol: 'T, I_{\\text{MOI}}, B', meaning: { en: 'Oscillation period, moment of inertia & magnetic field', hi: 'दोलन आवर्तकाल, जड़त्व आघूर्ण व चुंबकीय क्षेत्र' }, unit: 's, kg·m², T' },
      { symbol: '\\chi, I_{\\text{mag}}, H, \\mu_r', meaning: { en: 'Susceptibility, magnetization, magnetizing field & rel. perm.', hi: 'चुंबकीय प्रवृत्ति, चुंबकन तीव्रता, क्षेत्र H व सापेक्ष चुंबकशीलता' }, unit: 'Dimless, A/m, A/m, Dimless' },
    ],
    siUnit: 'A·m² (M), Dimensionless (χ)',
    dimensionalFormula: '[M^0 L^2 T^0 A^1] (M)',
    conditionsOfApplicability: {
      en: 'Oscillation period T = 2π√(I/MB) holds for small angular amplitude in uniform B; Curie law applies to unsaturated paramagnetic salts.',
      hi: 'छोटे दोलन आयाम हेतु आवर्तकाल सूत्र तथा असंतृप्त अनुचुंबकीय पदार्थों हेतु क्यूरी नियम लागू होता है।',
    },
    whenToUse: {
      en: 'For magnetic needle oscillation period, cutting bar magnet into pieces, and dia/para/ferro properties.',
      hi: 'चुंबकीय सुई के आवर्तकाल, चुंबक काटने व प्रति/अनु/लौहचुंबकीय पदार्थों के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A magnetic needle ($I = 9.8\\times 10^{-6}\\text{ kg m}^2$) performs $20$ oscillations in $5\\text{ s}$ in $B = 0.049\\text{ T}$. Find $M$.',
        hi: 'एक चुंबकीय सुई ($I = 9.8\\times 10^{-6}\\text{ kg m}^2$) $0.049\\text{ T}$ क्षेत्र में $5\\text{ s}$ में $20$ दोलन करती है। $M$ ज्ञात करें।',
      },
      solution: {
        en: '$T = 5/20 = 0.25\\text{ s}$. $M = \\frac{4\\pi^2 I}{T^2 B} = \\frac{4\\pi^2(9.8\\times 10^{-6})}{(0.0625)(0.049)} = 1280\\pi^2 \\times 10^{-5}\\text{ A}\\cdot\\text{m}^2$.',
        hi: '$T = 0.25\\text{ s}$, अतः $M = 1280\\pi^2 \\times 10^{-5}\\text{ A}\\cdot\\text{m}^2$।',
      },
    },
    shortcuts: {
      en: ['Diamagnets: χ < 0, μ_r < 1 (independent of T). Superconductors are perfect diamagnets (χ = -1, μ_r = 0, Meissner effect)!'],
      hi: ['अतिचालक पूर्ण प्रतिचुंबकीय (χ = -1, μ_r = 0) होते हैं।'],
    },
    commonMistakes: {
      en: ['Mixing up frequency f = 20/5 = 4 Hz with time period T = 5/20 = 0.25 s!'],
      hi: ['आवृत्ति (20/5) और आवर्तकाल (5/20) को आपस में बदल देना।'],
    },
    specialCases: {
      en: ['If a bar magnet of moment M is bent into a semicircle, new magnetic moment M_new = 2M / π.'],
      hi: ['दंड चुंबक को अर्धवृत्त में मोड़ने पर नया चुंबकीय आघूर्ण 2M/π हो जाता है।'],
    },
    relatedFormulaIds: ['f-13-01', 'f-13-06'],
  },
  {
    id: 'f-13-05',
    chapterId: 'unit-13',
    topic: { en: 'Magnetic Force & Torque on Conductor', hi: 'धारावाही चालक पर बल व बल आघूर्ण' },
    name: { en: 'Force on Current Conductor & Torque on Current Loop', hi: 'धारावाही चालक पर बल एवं लूप पर बल आघूर्ण' },
    latex: '\\vec{F} = I(\\vec{L}_{\\text{eff}} \\times \\vec{B}), \\quad \\vec{\\tau} = \\vec{M} \\times \\vec{B} \\; (|\\tau| = NIAB\\sin\\theta), \\quad U = -\\vec{M}\\cdot\\vec{B} = -MB\\cos\\theta',
    plainText: 'F = I(L_eff × B); τ = NIAB sinθ = M × B; U = -MB cosθ',
    explanation: {
      en: 'A current-carrying wire in uniform magnetic field experiences force proportional to its effective straight vector L_eff joining endpoints (zero force for ANY closed loop!). However, a closed current loop experiences torque τ = M × B tending to align its normal vector M with B.',
      hi: 'एकसमान चुंबकीय क्षेत्र में धारावाही तार पर बल सिरों को मिलाने वाले प्रभावी सदिश L_eff पर निर्भर करता है (किसी भी बंद लूप पर कुल बल शून्य होता है), जबकि लूप पर बल आघूर्ण τ = M × B लगता है।',
    },
    variables: [
      { symbol: '\\vec{F}, I, \\vec{L}_{\\text{eff}}, \\vec{B}', meaning: { en: 'Magnetic force, current, effective wire vector & field', hi: 'बल, धारा, प्रभावी लंबाई सदिश व चुंबकीय क्षेत्र' }, unit: 'N, A, m, T' },
      { symbol: '\\vec{\\tau}, \\vec{M}, N, A', meaning: { en: 'Torque, dipole moment (NIA), turns & loop area', hi: 'बल आघूर्ण, चुंबकीय आघूर्ण, फेरे व क्षेत्रफल' }, unit: 'N·m, A·m², Int, m²' },
      { symbol: '\\theta, U', meaning: { en: 'Angle between M and B, & magnetic potential energy', hi: 'M व B के मध्य कोण एवं स्थितिज ऊर्जा' }, unit: 'rad/deg, J' },
    ],
    siUnit: 'N (F), N·m (τ), J (U)',
    dimensionalFormula: '[M^1 L^1 T^-2], [M^1 L^2 T^-2]',
    conditionsOfApplicability: {
      en: 'Replacing actual curved wire by straight L_eff works ONLY in a uniform magnetic field B; for non-uniform B integrate dF = I dl × B.',
      hi: 'वक्र तार के स्थान पर सीधा L_eff सदिश केवल एकसमान चुंबकीय क्षेत्र में मान्य है।',
    },
    whenToUse: {
      en: 'For semicircular/bent wires in uniform B, levitating horizontal current wires (I L B = mg), and loop torque/work.',
      hi: 'अर्धवृत्ताकार तार पर बल, हवा में तैरते धारावाही तार तथा कुंडली घुमाने के कार्य में।',
    },
    example: {
      problem: {
        en: 'A semicircular wire of radius $R$ carrying current $I$ lies perpendicular to a uniform magnetic field $B$. Find net magnetic force on it.',
        hi: '$B$ के लंबवत रखे $R$ त्रिज्या के अर्धवृत्ताकार तार में $I$ धारा बहने पर कुल चुंबकीय बल बताएं।',
      },
      solution: {
        en: 'Effective length between endpoints is the diameter $L_{\\text{eff}} = 2R$. Force $F = I(2R)B = 2IRB$.',
        hi: 'दोनों सिरों के बीच प्रभावी लंबाई व्यास $2R$ है, अतः $F = I(2R)B = 2IRB$।',
      },
    },
    shortcuts: {
      en: ['Net magnetic force on ANY planar/non-planar CLOSED current loop in a uniform magnetic field is ALWAYS ZERO!'],
      hi: ['एकसमान चुंबकीय क्षेत्र में किसी भी बंद धारावाही लूप पर कुल बल सदैव शून्य होता है!'],
    },
    commonMistakes: {
      en: ['Taking θ as angle between loop PLANE and B instead of angle between loop NORMAL (M) and B (so τ = NIAB cos(plane angle))!'],
      hi: ['θ को लूप के अभिलंब के बजाय लूप के तल व B के बीच का कोण मान लेना।'],
    },
    specialCases: {
      en: ['In radial magnetic field (as in galvanometer), θ = 90° always, making τ = NIAB linear with I!'],
      hi: ['त्रिज्यीय चुंबकीय क्षेत्र में θ सदैव 90° रहता है जिससे τ = NIAB होता है।'],
    },
    relatedFormulaIds: ['f-13-03', 'f-13-04'],
  },
  {
    id: 'f-13-06',
    chapterId: 'unit-13',
    topic: { en: 'Bar Magnet & Equivalent Solenoid', hi: 'दंड चुंबक व तुल्य परिनालिका' },
    name: { en: 'Axial & Equatorial Magnetic Field of Bar Magnet', hi: 'दंड चुंबक के अक्षीय व निरक्षीय बिंदु पर चुंबकीय क्षेत्र' },
    latex: 'B_{\\text{axial}} = \\frac{\\mu_0}{4\\pi}\\frac{2M}{r^3}, \\qquad B_{\\text{eq}} = \\frac{\\mu_0}{4\\pi}\\frac{M}{r^3}, \\qquad M_{\\text{bar}} = m \\cdot (2l)',
    plainText: 'B_axial = (μ₀/4π)(2M/r³); B_eq = (μ₀/4π)(M/r³); M = m(2l)',
    explanation: {
      en: 'A bar magnet of pole strength m and magnetic length 2l acts as a magnetic dipole equivalent to a finite current-carrying solenoid. At large distance r ≫ l, axial field is twice the equatorial field and parallel to M (while equatorial field is antiparallel to M).',
      hi: 'दंड चुंबक एक धारावाही परिनालिका के समतुल्य चुंबकीय द्विध्रुव है। अधिक दूरी (r ≫ l) पर अक्षीय क्षेत्र निरक्षीय क्षेत्र का दोगुना होता है।',
    },
    variables: [
      { symbol: 'B_{\\text{axial}}, B_{\\text{eq}}', meaning: { en: 'Magnetic field on axial & equatorial lines', hi: 'अक्षीय व निरक्षीय स्थिति पर चुंबकीय क्षेत्र' }, unit: 'T' },
      { symbol: '\\mu_0, M, r', meaning: { en: 'Free-space permeability (4π×10⁻⁷ T·m/A), dipole moment & dist', hi: 'निर्वात चुंबकशीलता (4π×10⁻⁷), द्विध्रुव आघूर्ण व दूरी' }, unit: 'T·m/A, A·m², m' },
      { symbol: 'm, 2l', meaning: { en: 'Magnetic pole strength & effective magnetic length', hi: 'ध्रुव प्राबल्य व प्रभावी चुंबकीय लंबाई' }, unit: 'A·m, m' },
    ],
    siUnit: 'T (Tesla)',
    dimensionalFormula: '[M^1 L^0 T^-2 A^-1]',
    conditionsOfApplicability: {
      en: 'Short-dipole inverse-cube expressions apply when distance r from magnet centre is much larger than half-length l (r ≫ l).',
      hi: 'छोटे द्विध्रुव सूत्र तभी मान्य हैं जब दूरी r ≫ l हो।',
    },
    whenToUse: {
      en: 'Comparing axial and equatorial fields at equal distance (2:1) and finding magnetic moment when bar magnet is cut longitudinally or transversely.',
      hi: 'अक्षीय-निरक्षीय क्षेत्र अनुपात (2:1) व दंड चुंबक को लंबाई/अनुप्रस्थ काटने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A bar magnet of magnetic moment $M$ is cut into two equal halves parallel to its length. What is the magnetic moment of each half?',
        hi: '$M$ चुंबकीय आघूर्ण वाले दंड चुंबक को लंबाई के समानांतर दो बराबर भागों में काटने पर प्रत्येक भाग का चुंबकीय आघूर्ण क्या होगा?',
      },
      solution: {
        en: 'Pole strength $m$ halves ($m/2$) while length $2l$ stays unchanged, so $M\' = (m/2)(2l) = M/2$.',
        hi: 'ध्रुव प्राबल्य आधा व लंबाई अपरिवर्तित रहने से प्रत्येक भाग का चुंबकीय आघूर्ण $M/2$ होगा।',
      },
    },
    shortcuts: {
      en: ['Cutting magnet into n equal parts: transversely (length 2l/n) OR longitudinally (pole m/n) BOTH give M_new = M/n!'],
      hi: ['चुंबक को लंबाई के अनुदिश या लंबवत n बराबर भागों में काटने पर दोनों ही स्थितियों में नया आघूर्ण M/n होता है।'],
    },
    commonMistakes: {
      en: ['Thinking magnetic field lines begin at North pole and end at South pole — magnetic field lines ALWAYS form CLOSED continuous loops!'],
      hi: ['चुंबकीय क्षेत्र रेखाओं को उत्तरी ध्रुव से शुरू होकर दक्षिणी पर समाप्त मान लेना (वे सदैव बंद लूप बनाती हैं)।'],
    },
    specialCases: {
      en: ['Note: Earth’s magnetic elements (angle of dip, declination, B_H) are deleted in current NEET-UG syllabus.'],
      hi: ['नोट: पृथ्वी के चुंबकीय अवयव वर्तमान NEET पाठ्यक्रम से हटा दिए गए हैं।'],
    },
    relatedFormulaIds: ['f-13-04', 'f-11-02'],
  },

  // ================= UNIT 14: EMI AND ALTERNATING CURRENTS =================
  {
    id: 'f-14-01',
    chapterId: 'unit-14',
    topic: { en: 'Faraday’s & Lenz’s Laws', hi: 'फैराडे व लेंज के नियम' },
    name: { en: 'Induced EMF, Charge & Motional EMF', hi: 'प्रेरित वि.वा.ब., प्रेरित आवेश व गतिक वि.वा.ब.' },
    latex: 'e = -N\\frac{d\\Phi_B}{dt}, \\quad q = \\frac{N|\\Delta\\Phi_B|}{R}, \\quad e_{\\text{motional}} = Blv, \\quad e_{\\text{rod, rot}} = \\frac{1}{2}B\\omega L^2',
    plainText: 'e = -N dΦ/dt; q = N|ΔΦ|/R; e_motional = Blv; e_rotating_rod = ½BωL²',
    explanation: {
      en: 'Induced EMF opposes the change in magnetic flux (Lenz’s law = energy conservation). Total induced charge q depends ONLY on total flux change ΔΦ and circuit resistance R — completely independent of how fast the flux changes!',
      hi: 'प्रेरित वि.वा.ब. सदैव फ्लक्स परिवर्तन का विरोध करता है (लेंज नियम = ऊर्जा संरक्षण)। प्रेरित आवेश q केवल कुल फ्लक्स परिवर्तन और प्रतिरोध पर निर्भर करता है, समय अंतराल पर नहीं।',
    },
    variables: [
      { symbol: 'e, N, \\Phi_B, R, q', meaning: { en: 'Induced EMF, coil turns, magnetic flux, resistance & charge', hi: 'प्रेरित वि.वा.ब., फेरे, फ्लक्स, प्रतिरोध व प्रेरित आवेश' }, unit: 'V, Int, Wb, Ω, C' },
      { symbol: 'B, A, \\theta', meaning: { en: 'Magnetic field, coil area & angle between B and normal', hi: 'चुंबकीय क्षेत्र, क्षेत्रफल व B-अभिलंब कोण' }, unit: 'T, m², rad' },
      { symbol: 'l, v, L, \\omega', meaning: { en: 'Conductor length, speed, rod length & angular velocity', hi: 'चालक लंबाई, वेग, छड़ लंबाई व कोणीय चाल' }, unit: 'm, m/s, m, rad/s' },
    ],
    siUnit: 'Wb (Φ), V (e)',
    dimensionalFormula: '[M^1 L^2 T^-2 A^-1] (Φ)',
    conditionsOfApplicability: {
      en: 'Motional EMF e = Blv requires B, l, and v mutually perpendicular; in general e = ∫ (v × B) · dl.',
      hi: 'e = Blv के लिए B, l व v परस्पर लंबवत होने चाहिए; अन्यथा v_⊥ का घटक लें।',
    },
    whenToUse: {
      en: 'For rotating coils, flipping magnets (ΔΦ = 2NBA), sliding rails, and rotating cycle-wheel spokes.',
      hi: 'कुंडली घुमाने, प्रेरित आवेश q, गतिमान छड़ (Blv) एवं घूर्णन करती छड़ (½BωL²) के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A coil of $100$ turns, area $0.01\\text{ m}^2$, resistance $10\\,\\Omega$ flips by $180^\\circ$ in a $0.5\\text{ T}$ field. Find induced charge.',
        hi: '$100$ फेरों, $0.01\\text{ m}^2$ क्षेत्रफल व $10\\,\\Omega$ प्रतिरोध की कुंडली $0.5\\text{ T}$ क्षेत्र में $180^\\circ$ घूमती है। प्रेरित आवेश बताएं।',
      },
      solution: {
        en: '$\\Delta\\Phi = 2BA = 2(0.5)(0.01) = 0.01\\text{ Wb}$. $q = \\frac{N\\Delta\\Phi}{R} = \\frac{100 \\times 0.01}{10} = 0.1\\text{ C}$.',
        hi: '$q = \\frac{2NBA}{R} = \\frac{100 \\times 2 \\times 0.5 \\times 0.01}{10} = 0.1\\text{ C}$।',
      },
    },
    shortcuts: {
      en: ['When a coil flips 180° from ⊥ position: ΔΦ = 2BA (not BA!). For rotating rod of length L, use ½BωL² = BπfL².'],
      hi: ['180° पलटने पर फ्लक्स परिवर्तन 2BA होता है, BA नहीं।'],
    },
    commonMistakes: {
      en: ['Multiplying by time t in induced charge q = ΔΦ/R (time cancels out!), or missing the factor of 2 on 180° flip.'],
      hi: ['प्रेरित आवेश की गणना में समय से भाग या गुणा कर देना।'],
    },
    specialCases: {
      en: ['Eddy currents can be minimized by laminating metallic cores in transformers and motors.'],
      hi: ['भंवर धाराओं को कम करने के लिए पटलित क्रोड (laminated core) प्रयोग किए जाते हैं।'],
    },
    relatedFormulaIds: ['f-14-02', 'f-14-05'],
  },
  {
    id: 'f-14-02',
    chapterId: 'unit-14',
    topic: { en: 'Inductance', hi: 'प्रेरकत्व' },
    name: { en: 'Self & Mutual Inductance, Stored Magnetic Energy', hi: 'स्व- व अन्योन्य प्रेरकत्व एवं चुंबकीय ऊर्जा' },
    latex: 'e = -L\\frac{dI}{dt}, \\quad L_{\\text{sol}} = \\mu_0 n^2 A l, \\quad M = k\\sqrt{L_1 L_2}, \\quad U_B = \\frac{1}{2}L I^2',
    plainText: 'e = -L dI/dt; L_sol = μ₀n²Al; M = k√(L₁L₂); U_B = ½LI²',
    explanation: {
      en: 'Self-inductance opposes current changes in the same coil; mutual inductance links flux in a secondary coil due to current change in a primary coil. An inductor stores energy ½LI² in its magnetic field.',
      hi: 'स्वप्रेरकत्व स्वयं की धारा में परिवर्तन का विरोध करता है। परिनालिका का स्वप्रेरकत्व L = μ₀n²Al तथा संचित चुंबकीय ऊर्जा U = ½LI² होती है।',
    },
    variables: [
      { symbol: 'e, L, M, dI/dt', meaning: { en: 'Back EMF, self & mutual inductance, rate of current change', hi: 'प्रेरित वि.वा.ब., स्व/अन्योन्य प्रेरकत्व व धारा दर' }, unit: 'V, H, A/s' },
      { symbol: '\\mu_0, n, A, l', meaning: { en: 'Permeability μ₀ (4π×10⁻⁷ T·m/A), turns/length, area & length', hi: 'चुंबकशीलता μ₀ (4π×10⁻⁷), फेरे/लंबाई, क्षेत्रफल व लंबाई' }, unit: 'T·m/A, m⁻¹, m², m' },
      { symbol: 'k, L_1, L_2, U_B, I', meaning: { en: 'Coupling coeff, coil inductances, magnetic energy & current', hi: 'युग्मन गुणांक, प्रेरकत्व, चुंबकीय ऊर्जा व धारा' }, unit: 'Dimless, H, J, A' },
    ],
    siUnit: 'H (Henry)',
    dimensionalFormula: '[M^1 L^2 T^-2 A^-2] (L, M)',
    conditionsOfApplicability: {
      en: 'L_sol assumes long air-core solenoid (multiply by μ_r if soft iron core); M_max = √(L1 L2) occurs only for 100% flux linkage (k=1).',
      hi: 'वायु क्रोड लंबी परिनालिका हेतु (लौह क्रोड पर μ_r से गुणा करें); अधिकतम युग्मन k=1 पर M = √(L₁L₂)।',
    },
    whenToUse: {
      en: 'For e = L ΔI/Δt calculations, coaxial solenoids (M = μ0 n1 n2 πr1² l), and inductor energy.',
      hi: 'धारा परिवर्तन से प्रेरित वि.वा.ब., समाक्षीय परिनालिकाओं के अन्योन्य प्रेरकत्व व संचित ऊर्जा में।',
    },
    example: {
      problem: {
        en: 'Current in a $2\\text{ H}$ inductor drops uniformly from $5\\text{ A}$ to $1\\text{ A}$ in $0.1\\text{ s}$. Find magnitude of induced EMF.',
        hi: '$2\\text{ H}$ प्रेरक में धारा $0.1\\text{ s}$ में $5\\text{ A}$ से $1\\text{ A}$ हो जाती है। प्रेरित वि.वा.ब. ज्ञात करें।',
      },
      solution: {
        en: '$|e| = L\\frac{|\\Delta I|}{\\Delta t} = 2 \\times \\frac{4}{0.1} = 80\\text{ V}$.',
        hi: '$|e| = 2 \\times (4/0.1) = 80\\text{ V}$।',
      },
    },
    shortcuts: {
      en: ['Magnetic energy density in vacuum: u_B = B² / (2μ0) (analogous to u_E = ½ε0 E²!).'],
      hi: ['चुंबकीय ऊर्जा घनत्व u_B = B²/(2μ₀) तथा विद्युत ऊर्जा घनत्व ½ε₀E²।'],
    },
    commonMistakes: {
      en: ['Using outer solenoid radius r2 instead of INNER solenoid radius r1 in M = μ0 n1 n2 (πr1²) l!'],
      hi: ['दो समाक्षीय परिनालिकाओं में बाहरी के बजाय आंतरिक परिनालिका का क्षेत्रफल πr₁² लेना होता है।'],
    },
    specialCases: {
      en: ['Inductors far apart in series: L_eq = L1 + L2; with mutual coupling: L_eq = L1 + L2 ± 2M.'],
      hi: ['युग्मित श्रेणी संयोजन में L_eq = L₁ + L₂ ± 2M होता है।'],
    },
    relatedFormulaIds: ['f-14-01', 'f-14-03'],
  },
  {
    id: 'f-14-03',
    chapterId: 'unit-14',
    topic: { en: 'AC Circuits & LCR Resonance', hi: 'प्रत्यावर्ती धारा व LCR अनुनाद' },
    name: { en: 'RMS Value, Reactance, Impedance & Resonance', hi: 'RMS मान, प्रतिघात, प्रतिबाधा व अनुनाद' },
    latex: 'I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}}, \\quad X_L = \\omega L, \\quad X_C = \\frac{1}{\\omega C}, \\quad Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\quad f_r = \\frac{1}{2\\pi\\sqrt{LC}}',
    plainText: 'I_rms = I₀/√2; X_L = ωL; X_C = 1/(ωC); Z = √(R² + (X_L - X_C)²); f_r = 1/(2π√LC)',
    explanation: {
      en: 'AC meters always measure RMS values. In a series LCR circuit, resonance occurs when X_L = X_C: impedance is minimum (Z = R), current is maximum, phase angle φ = 0, and power factor cosφ = 1.',
      hi: 'AC मीटर सदैव RMS मान मापते हैं। श्रेणी LCR परिपथ में अनुनाद X_L = X_C पर होता है, जहाँ प्रतिबाधा न्यूनतम (Z = R), धारा अधिकतम तथा शक्ति गुणांक 1 होता है।',
    },
    variables: [
      { symbol: 'I_{\\text{rms}}, I_0', meaning: { en: 'RMS alternating current & peak current', hi: 'RMS प्रत्यावर्ती धारा व शिखर मान' }, unit: 'A' },
      { symbol: 'X_L, X_C, R, Z', meaning: { en: 'Inductive/capacitive reactance, resistance & impedance', hi: 'प्रेरणिक/धारितीय प्रतिघात, प्रतिरोध व प्रतिबाधा' }, unit: 'Ω' },
      { symbol: '\\omega, L, C, f_r', meaning: { en: 'Angular freq, inductance, capacitance & resonant freq', hi: 'कोणीय आवृत्ति, प्रेरकत्व, धारिता व अनुनादी आवृत्ति' }, unit: 'rad/s, H, F, Hz' },
    ],
    siUnit: 'Ω (X_L, X_C, Z), Hz (f_r)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-2] (Z)',
    conditionsOfApplicability: {
      en: 'Valid for steady-state sinusoidal AC excitation of angular frequency ω = 2πf across linear L, C, R elements.',
      hi: 'रैखिक L, C, R अवयवों पर स्थायी ज्यावक्रीय (sinusoidal) AC स्रोत हेतु मान्य।',
    },
    whenToUse: {
      en: 'For series LCR impedance, finding resonant frequency, V = √(V_R² + (V_L - V_C)²), and Q-factor.',
      hi: 'श्रेणी LCR परिपथ में प्रतिबाधा, अनुनादी आवृत्ति व वोल्टेज सदिश योग वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'In a series LCR circuit, $L = 10\\text{ mH}$, $C = 1\\,\\mu\\text{F}$, $R = 100\\,\\Omega$. Find resonant frequency.',
        hi: 'श्रेणी LCR परिपथ में $L = 10\\text{ mH}$, $C = 1\\,\\mu\\text{F}$, $R = 100\\,\\Omega$ है। अनुनादी आवृत्ति बताएं।',
      },
      solution: {
        en: '$f_r = \\frac{1}{2\\pi\\sqrt{10^{-2}\\times 10^{-6}}} = \\frac{1}{2\\pi\\times 10^{-4}} = \\frac{10^4}{2\\pi} \\approx 1592\\text{ Hz} = 1.59\\text{ kHz}$.',
        hi: '$f_r = \\frac{10^4}{2\\pi} \\approx 1.59\\text{ kHz}$।',
      },
    },
    shortcuts: {
      en: ['1 / (2π) ≈ 0.159! Also note: V_L and V_C can individually exceed source voltage V_source because they are 180° out of phase!'],
      hi: ['1/(2π) ≈ 0.159 याद रखें। V_L व V_C का मान स्रोत वोल्टता से भी अधिक हो सकता है।'],
    },
    commonMistakes: {
      en: ['Adding V_R + V_L + V_C algebraically instead of √(V_R² + (V_L - V_C)²), or confusing ω_r (rad/s) with f_r (Hz).'],
      hi: ['V_R + V_L + V_C को सीधे जोड़ देना (सदिश योग √(V_R² + (V_L-V_C)²) लगाएं)।'],
    },
    specialCases: {
      en: ['Quality factor Q = (1/R)√(L/C) = ω_r L / R = f_r / Δf (band-width).'],
      hi: ['गुणता कारक Q = (1/R)√(L/C) अनुनाद की तीक्ष्णता बताता है।'],
    },
    relatedFormulaIds: ['f-14-04', 'f-14-06'],
  },
  {
    id: 'f-14-04',
    chapterId: 'unit-14',
    topic: { en: 'AC Power & Transformer', hi: 'AC शक्ति एवं ट्रांसफॉर्मर' },
    name: { en: 'Average AC Power, Wattless Current & Ideal Transformer', hi: 'औसत AC शक्ति, वाटहीन धारा व ट्रांसफॉर्मर' },
    latex: 'P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi, \\quad \\cos\\phi = \\frac{R}{Z}, \\quad I_{\\text{wattless}} = I_{\\text{rms}}\\sin\\phi, \\quad \\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s}',
    plainText: 'P_avg = V_rms I_rms cosφ; cosφ = R/Z; V_s/V_p = N_s/N_p = I_p/I_s',
    explanation: {
      en: 'Average power in AC depends on power factor cosφ = R/Z. Pure inductors and pure capacitors consume ZERO average power (φ = 90°, wattless current). Ideal transformers transform AC voltage while conserving power (V_p I_p = V_s I_s).',
      hi: 'AC में औसत शक्ति P = V_rms I_rms cosφ होती है। शुद्ध प्रेरक या संधारित्र में औसत शक्ति व्यय शून्य (वाटहीन धारा) होता है। आदर्श ट्रांसफॉर्मर में V_s/V_p = N_s/N_p = I_p/I_s होता है।',
    },
    variables: [
      { symbol: 'P_{\\text{avg}}, V_{\\text{rms}}, I_{\\text{rms}}', meaning: { en: 'Average AC power, RMS voltage & RMS current', hi: 'औसत AC शक्ति, RMS वोल्टता व RMS धारा' }, unit: 'W, V, A' },
      { symbol: '\\cos\\phi, R, Z', meaning: { en: 'Power factor, circuit resistance & impedance', hi: 'शक्ति गुणांक, प्रतिरोध व प्रतिबाधा' }, unit: 'Dimless, Ω, Ω' },
      { symbol: 'I_{\\text{wattless}}, \\phi', meaning: { en: 'Zero-power component & voltage-current phase angle', hi: 'वाटहीन धारा व कला कोण φ' }, unit: 'A, rad/deg' },
      { symbol: 'V_p, V_s, N_p, N_s, I_p, I_s', meaning: { en: 'Primary/secondary voltages, turns & currents', hi: 'प्राथमिक/द्वितीयक वोल्टता, फेरे व धाराएँ' }, unit: 'V, Int, A' },
    ],
    siUnit: 'W (Power)',
    dimensionalFormula: '[M^1 L^2 T^-3]',
    conditionsOfApplicability: {
      en: 'Transformer ratio V_s/V_p = N_s/N_p = I_p/I_s requires AC supply and negligible core/copper losses (100% flux linkage).',
      hi: 'ट्रांसफॉर्मर केवल AC पर तथा नगण्य क्रोड व ताम्र हानि (आदर्श युग्मन) हेतु मान्य है।',
    },
    whenToUse: {
      en: 'For power dissipated in AC circuits, power factor problems, and step-up / step-down transformers.',
      hi: 'AC शक्ति गुणांक, वाटहीन धारा तथा ट्रांसफॉर्मर के प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A $12\\text{ V}, 60\\text{ W}$ lamp connects to the secondary of an ideal transformer with $220\\text{ V}$ AC primary. Find primary current.',
        hi: '$220\\text{ V}$ प्राथमिक वाले आदर्श ट्रांसफॉर्मर के द्वितीयक से $12\\text{ V}, 60\\text{ W}$ का लैंप जुड़ा है। प्राथमिक धारा ज्ञात करें।',
      },
      solution: {
        en: '$P_p = P_s \\implies 220 \\times I_p = 60 \\implies I_p = \\frac{60}{220} \\approx 0.27\\text{ A}$.',
        hi: '$220 \\times I_p = 60 \\implies I_p \\approx 0.27\\text{ A}$।',
      },
    },
    shortcuts: {
      en: ['If transformer efficiency η is given (<100%), use η = (V_s I_s) / (V_p I_p). Remember transformers DO NOT work on DC!'],
      hi: ['ट्रांसफॉर्मर केवल AC पर कार्य करता है, DC पर नहीं (η = P_out / P_in)।'],
    },
    commonMistakes: {
      en: ['Using peak values V_0 I_0 cosφ without dividing by 2 (P_avg = ½ V_0 I_0 cosφ).'],
      hi: ['शिखर मान V₀ व I₀ रखने पर 1/2 से गुणा करना भूल जाना।'],
    },
    specialCases: {
      en: ['Four main transformer energy losses: Flux leakage, Winding copper resistance (I²R), Eddy currents, and Hysteresis loss.'],
      hi: ['ट्रांसफॉर्मर हानियाँ: फ्लक्स क्षरण, ताम्र हानि, भंवर धाराएँ व शैथिल्य हानि।'],
    },
    relatedFormulaIds: ['f-14-03', 'f-14-05'],
  },
  {
    id: 'f-14-05',
    chapterId: 'unit-14',
    topic: { en: 'AC Generator & Sinusoidal Values', hi: 'AC जनित्र व ज्यावक्रीय मान' },
    name: { en: 'AC Generator EMF & Half-Cycle Mean Current', hi: 'AC जनित्र वि.वा.ब. व अर्ध-चक्र औसत मान' },
    latex: 'e = NBA\\omega\\sin(\\omega t) = e_0\\sin(\\omega t), \\quad I_{\\text{avg, half}} = \\frac{2I_0}{\\pi} \\approx 0.637 I_0, \\quad I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}} \\approx 0.707 I_0',
    plainText: 'e = NBAω sin(ωt); I_avg,half = 2I₀/π ≈ 0.637 I₀; I_rms = I₀/√2 ≈ 0.707 I₀',
    explanation: {
      en: 'Rotating a coil of N turns and area A at angular speed ω in uniform magnetic field B generates sinusoidal EMF with peak NBAω. Over a full cycle, average sinusoidal AC is zero, whereas over a half cycle it equals 2I₀/π.',
      hi: 'B चुंबकीय क्षेत्र में ω से घूमती कुंडली से ज्यावक्रीय वि.वा.ब. e = NBAω sin(ωt) उत्पन्न होता है। पूर्ण चक्र में औसत AC शून्य तथा अर्ध-चक्र में औसत मान 2I₀/π होता है।',
    },
    variables: [
      { symbol: 'e, e_0 = NBA\\omega', meaning: { en: 'Instantaneous & peak generator EMF', hi: 'तात्क्षणिक व शिखर जनित्र वि.वा.ब.' }, unit: 'V' },
      { symbol: 'N, B, A, \\omega, t', meaning: { en: 'Turns, field, coil area, angular freq & time', hi: 'फेरे, क्षेत्र, क्षेत्रफल, कोणीय आवृत्ति व समय' }, unit: 'Int, T, m², rad/s, s' },
      { symbol: 'I_0, I_{\\text{avg, half}}, I_{\\text{rms}}', meaning: { en: 'Peak, half-cycle mean & RMS currents', hi: 'शिखर, अर्ध-चक्र औसत व RMS धाराएँ' }, unit: 'A' },
    ],
    siUnit: 'V (e_0), A (I)',
    dimensionalFormula: '[M^1 L^2 T^-3 A^-1] (e)',
    conditionsOfApplicability: {
      en: 'Form factor (I_rms / I_avg,half = π/(2√2) ≈ 1.11) and 2I₀/π apply strictly to pure sinusoidal waveforms.',
      hi: '2I₀/π व I₀/√2 केवल शुद्ध ज्यावक्रीय (sinusoidal) तरंग रूप के लिए मान्य हैं।',
    },
    whenToUse: {
      en: 'Finding peak voltage from household RMS supply (220 V RMS ⇒ 311 V peak), AC generator peak EMF, and effective RMS of composite waves.',
      hi: 'घरेलू RMS वोल्टता (220 V ⇒ शिखर 311 V), AC जनित्र वि.वा.ब. व मिश्रित तरंग के RMS मान निकालने में।',
    },
    example: {
      problem: {
        en: 'Find the RMS value of current $I = 3 + 4\\sin(\\omega t)\\text{ A}$.',
        hi: 'धारा $I = 3 + 4\\sin(\\omega t)\\text{ A}$ का वर्ग माध्य मूल (RMS) मान ज्ञात करें।',
      },
      solution: {
        en: '$I_{\\text{rms}} = \\sqrt{I_{\\text{dc}}^2 + \\frac{I_0^2}{2}} = \\sqrt{3^2 + \\frac{4^2}{2}} = \\sqrt{9 + 8} = \\sqrt{17}\\text{ A}$.',
        hi: '$I_{\\text{rms}} = \\sqrt{3^2 + 4^2/2} = \\sqrt{17}\\text{ A}$।',
      },
    },
    shortcuts: {
      en: ['For I = I_1 sin(ωt) + I_2 cos(ωt): Peak I_0 = √(I_1² + I_2²), so I_rms = √[(I_1² + I_2²)/2]!'],
      hi: ['I = I₁sin(ωt) + I₂cos(ωt) के लिए I_rms = √[(I₁² + I₂²)/2]।'],
    },
    commonMistakes: {
      en: ['Reporting household 220 V AC as peak voltage instead of RMS voltage (peak is 220√2 ≈ 311 V)!'],
      hi: ['220 V घरेलू वोल्टेज को शिखर मान मान लेना (यह RMS मान है; शिखर 311 V होता है)।'],
    },
    specialCases: {
      en: ['Over one complete cycle, average of sin(ωt) = 0 while average of sin²(ωt) = ½.'],
      hi: ['पूर्ण चक्र में sin(ωt) का औसत शून्य व sin²(ωt) का औसत 1/2 होता है।'],
    },
    relatedFormulaIds: ['f-14-01', 'f-14-03'],
  },
  {
    id: 'f-14-06',
    chapterId: 'unit-14',
    topic: { en: 'AC Phase & Phasors', hi: 'AC कलांतर व फेज़र' },
    name: { en: 'Phase Relations in Pure R, Pure L & Pure C Circuits', hi: 'शुद्ध R, L व C परिपथों में कला संबंध' },
    latex: '\\phi_R = 0^\\circ, \\quad \\phi_L = +90^\\circ \\; (V \\text{ leads } I), \\quad \\phi_C = -90^\\circ \\; (I \\text{ leads } V), \\quad \\tan\\phi = \\frac{X_L - X_C}{R}',
    plainText: 'R: in phase; L: V leads I by 90°; C: I leads V by 90°; tanφ = (X_L - X_C)/R',
    explanation: {
      en: 'In a pure resistor, voltage and current are in phase. In a pure inductor, voltage leads current by π/2 (ELI); in a pure capacitor, current leads voltage by π/2 (ICE). In series LCR, net phase angle satisfies tanφ = (X_L - X_C)/R.',
      hi: 'शुद्ध प्रतिरोध में V व I समान कला में होते हैं; शुद्ध प्रेरक में V, I से 90° आगे होता है तथा शुद्ध संधारित्र में I, V से 90° आगे होता है।',
    },
    variables: [
      { symbol: '\\phi_R, \\phi_L, \\phi_C', meaning: { en: 'Phase angles (V wrt I) in pure R, L, C circuits', hi: 'शुद्ध R, L, C परिपथों में V व I के बीच कला कोण' }, unit: 'deg/rad' },
      { symbol: '\\phi', meaning: { en: 'Net phase lead of V over I in series LCR', hi: 'श्रेणी LCR में धारा से वोल्टता का कलांतर' }, unit: 'rad or deg' },
      { symbol: 'X_L, X_C, R', meaning: { en: 'Inductive reactance, capacitive reactance & resistance', hi: 'प्रेरणिक प्रतिघात, धारितीय प्रतिघात व प्रतिरोध' }, unit: 'Ω' },
    ],
    siUnit: 'rad or deg',
    dimensionalFormula: '[M^0 L^0 T^0]',
    conditionsOfApplicability: {
      en: 'Valid for steady-state sinusoidal AC; capacitor blocks steady DC (ω=0 ⇒ X_C=∞) while inductor passes DC freely (X_L=0).',
      hi: 'स्थायी ज्यावक्रीय AC हेतु मान्य; संधारित्र DC को रोकता है (X_C=∞) जबकि प्रेरक DC को आसानी से जाने देता है (X_L=0)।',
    },
    whenToUse: {
      en: 'To determine leading/lagging phase, power dissipation in pure L/C circuits, and resonance phase condition.',
      hi: 'धारा/वोल्टता अग्रगामी-पश्चगामी पहचानने और शुद्ध L/C में शून्य औसत शक्ति वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'In a series LCR circuit, $R = 100\\,\\Omega$, $X_L = 200\\,\\Omega$, and $X_C = 100\\,\\Omega$. Find phase angle between voltage and current.',
        hi: 'श्रेणी LCR परिपथ में $R = 100\\,\\Omega, X_L = 200\\,\\Omega, X_C = 100\\,\\Omega$ है। कलांतर ज्ञात करें।',
      },
      solution: {
        en: '$\\tan\\phi = \\frac{200 - 100}{100} = 1 \\implies \\phi = 45^\\circ$ (voltage leads current).',
        hi: '$\\tan\\phi = 100/100 = 1 \\implies \\phi = 45^\\circ$ (वोल्टता आगे)।',
      },
    },
    shortcuts: {
      en: ['Mnemonic: CIVIL — In C, I leads V; in L, V leads I!'],
      hi: ['ट्रिक: CIVIL — संधारित्र (C) में धारा I आगे, और प्रेरक (L) में वोल्टता V आगे!'],
    },
    commonMistakes: {
      en: ['Thinking an inductor or capacitor dissipates heat because it has reactance X_L or X_C in ohms (average power is ZERO!).'],
      hi: ['प्रतिघात X_L या X_C होने से प्रेरक व संधारित्र में भी ऊष्मा क्षय मान लेना (औसत शक्ति व्यय शून्य होता है)।'],
    },
    specialCases: {
      en: ['At resonance (X_L = X_C), LCR circuit behaves as purely resistive (φ = 0°, max power dissipation).'],
      hi: ['अनुनाद पर LCR परिपथ शुद्ध प्रतिरोधी (φ = 0°) की तरह व्यवहार करता है।'],
    },
    relatedFormulaIds: ['f-14-03', 'f-14-04'],
  },

  // ================= UNIT 15: ELECTROMAGNETIC WAVES =================
  {
    id: 'f-15-01',
    chapterId: 'unit-15',
    topic: { en: 'Displacement Current', hi: 'विस्थापन धारा' },
    name: { en: 'Maxwell’s Displacement Current', hi: 'मैक्सवेल की विस्थापन धारा' },
    latex: 'I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} = C\\frac{dV}{dt}, \\qquad \\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(I_c + I_d)',
    plainText: 'I_d = ε₀ dΦ_E/dt = C dV/dt',
    explanation: {
      en: 'A time-varying electric field (e.g., between charging capacitor plates) produces a magnetic field just like a conduction current, represented by displacement current I_d = ε_0 dΦ_E/dt. Inside the capacitor gap, I_d equals conduction current I_c in the wire.',
      hi: 'संधारित्र की प्लेटों के बीच परिवर्ती विद्युत क्षेत्र से विस्थापन धारा I_d = ε₀(dΦ_E/dt) उत्पन्न होती है, जिसका मान चालक तार की चालन धारा I_c के बराबर होता है।',
    },
    variables: [
      { symbol: 'I_d, I_c', meaning: { en: 'Maxwell displacement current & conduction current', hi: 'विस्थापन धारा व चालन धारा' }, unit: 'A' },
      { symbol: '\\varepsilon_0, \\Phi_E, C, V', meaning: { en: 'Permittivity ε₀ (8.854×10⁻¹²), flux, capacitance & voltage', hi: 'विद्युतशीलता ε₀ (8.854×10⁻¹²), फ्लक्स, धारिता व विभव' }, unit: 'C²/(N·m²), N·m²/C, F, V' },
      { symbol: '\\vec{B}, d\\vec{l}, \\mu_0', meaning: { en: 'Magnetic field, path element & permeability μ₀ (4π×10⁻⁷)', hi: 'चुंबकीय क्षेत्र, पथ अल्पांश व चुंबकशीलता μ₀ (4π×10⁻⁷)' }, unit: 'T, m, T·m/A' },
    ],
    siUnit: 'A (Ampere)',
    dimensionalFormula: '[M^0 L^0 T^0 A^1]',
    conditionsOfApplicability: {
      en: 'Exists wherever electric flux changes with time (e.g. charging/discharging capacitor or propagating EM waves in vacuum).',
      hi: 'जहाँ भी समय के साथ विद्युत फ्लक्स परिवर्तित हो (जैसे आवेशित होता संधारित्र या निर्वात में EM तरंग)।',
    },
    whenToUse: {
      en: 'For charging parallel-plate capacitors and calculating dV/dt or dE/dt inside capacitor gap.',
      hi: 'आवेशित होते संधारित्र के अंदर विस्थापन धारा या dV/dt निकालने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'A $2\\,\\mu\\text{F}$ capacitor is charged so that voltage increases at $10^4\\text{ V/s}$. Find displacement current between plates.',
        hi: '$2\\,\\mu\\text{F}$ संधारित्र पर वोल्टता $10^4\\text{ V/s}$ की दर से बढ़ रही है। विस्थापन धारा ज्ञात करें।',
      },
      solution: {
        en: '$I_d = C\\frac{dV}{dt} = (2\\times 10^{-6})(10^4) = 0.02\\text{ A} = 20\\text{ mA}$.',
        hi: '$I_d = C(dV/dt) = 20\\text{ mA}$।',
      },
    },
    shortcuts: {
      en: ['In steady DC after full charge, I_c = 0 and I_d = 0! For AC, I_d inside gap = I_c in leads at every instant.'],
      hi: ['प्रत्येक क्षण परिपथ के बाहर चालन धारा = अंदर विस्थापन धारा (I_c = I_d)।'],
    },
    commonMistakes: {
      en: ['Thinking displacement current involves actual flow of electrons across the vacuum gap.'],
      hi: ['विस्थापन धारा को प्लेटों के बीच इलेक्ट्रॉनों का वास्तविक प्रवाह मान लेना।'],
    },
    specialCases: {
      en: ['Magnetic field inside circular capacitor plates of radius R at distance r < R: B = μ0 I_d r / (2π R²).'],
      hi: ['संधारित्र प्लेटों के बीच r < R पर चुंबकीय क्षेत्र B ∝ r होता है।'],
    },
    relatedFormulaIds: ['f-11-05', 'f-15-02'],
  },
  {
    id: 'f-15-02',
    chapterId: 'unit-15',
    topic: { en: 'EM Wave Properties', hi: 'विद्युतचुंबकीय तरंग के गुण' },
    name: { en: 'Speed of EM Wave, E/B Ratio & Equal Energy Density', hi: 'EM तरंग चाल, E/B संबंध व ऊर्जा घनत्व' },
    latex: 'c = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}}, \\quad v = \\frac{1}{\\sqrt{\\mu\\varepsilon}} = \\frac{c}{\\sqrt{\\mu_r K}}, \\quad \\frac{E_0}{B_0} = c, \\quad u_E = u_B \\implies \\frac{1}{2}\\varepsilon_0 E_{\\text{rms}}^2 = \\frac{B_{\\text{rms}}^2}{2\\mu_0}',
    plainText: 'c = 1/√(μ₀ε₀); E₀/B₀ = c; u_E = u_B; I = ½ ε₀ c E₀²',
    explanation: {
      en: 'EM waves are transverse waves with E, B, and propagation direction (E × B) mutually perpendicular and in phase. Energy and intensity are shared equally (1:1 ratio) between the electric and magnetic field components.',
      hi: 'विद्युतचुंबकीय तरंगों में E, B व संचरण दिशा (E×B) परस्पर लंबवत तथा समान कला में होते हैं। कुल ऊर्जा व तीव्रता विद्युत तथा चुंबकीय क्षेत्रों में 1:1 अनुपात में बराबर बँटी होती है।',
    },
    variables: [
      { symbol: 'c, v', meaning: { en: 'Light speed in vacuum (c = 3×10⁸ m/s) & speed in medium', hi: 'निर्वात में प्रकाश चाल (3×10⁸ m/s) व माध्यम में चाल' }, unit: 'm/s' },
      { symbol: '\\mu_0, \\varepsilon_0, \\mu_r, K', meaning: { en: 'μ₀ (4π×10⁻⁷), ε₀ (8.854×10⁻¹²), relative μ_r & dielectric K', hi: 'μ₀ (4π×10⁻⁷), ε₀ (8.854×10⁻¹²), सापेक्ष μ_r व परावैद्युतांक K' }, unit: 'SI, Dimless' },
      { symbol: 'E_0, B_0, E_{\\text{rms}}, B_{\\text{rms}}', meaning: { en: 'Peak & RMS electric and magnetic fields', hi: 'शिखर व RMS विद्युत एवं चुंबकीय क्षेत्र' }, unit: 'V/m, T' },
      { symbol: 'u_E, u_B', meaning: { en: 'Electric & magnetic energy densities', hi: 'विद्युत व चुंबकीय ऊर्जा घनत्व' }, unit: 'J/m³' },
    ],
    siUnit: 'm/s (c), J/m³ (u), W/m² (Intensity)',
    dimensionalFormula: '[M^0 L^1 T^-1] (c), [M^1 L^-1 T^-2] (u)',
    conditionsOfApplicability: {
      en: 'E/B = c holds for plane transverse EM waves in vacuum; inside a medium replace c with v = c/n and E/B = v.',
      hi: 'निर्वात में समतल अनुप्रस्थ EM तरंग हेतु E/B = c (माध्यम में E/B = v = c/n)।',
    },
    whenToUse: {
      en: 'For finding B_0 from E_0, wave propagation direction via E × B, and energy density ratios.',
      hi: 'E₀ से B₀ निकालने, संचरण दिशा (E×B) व ऊर्जा घनत्व अनुपात वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'An EM wave has electric field amplitude $E_0 = 60\\text{ V/m}$ along $\\hat{j}$ and propagates along $+\\hat{i}$. Find $\\vec{B}_0$.',
        hi: 'एक EM तरंग $+\\hat{i}$ दिशा में संचरित है और $\\vec{E}_0 = 60\\hat{j}\\text{ V/m}$ है। $\\vec{B}_0$ ज्ञात करें।',
      },
      solution: {
        en: '$B_0 = E_0/c = 60 / (3\\times 10^8) = 2\\times 10^{-7}\\text{ T}$. Since $\\hat{j}\\times\\hat{k} = \\hat{i}$, $\\vec{B}_0 = 2\\times 10^{-7}\\hat{k}\\text{ T}$.',
        hi: '$B_0 = 2\\times 10^{-7}\\text{ T}$ तथा दिशा $\\hat{j}\\times\\hat{k} = \\hat{i}$ से $+\\hat{k}$ होगी।',
      },
    },
    shortcuts: {
      en: ['Direction of wave propagation is ALWAYS along E × B! Check with right-hand rule: i × j = k, j × k = i, k × i = j.'],
      hi: ['संचरण दिशा सदैव E × B के अनुदिश होती है।'],
    },
    commonMistakes: {
      en: ['Putting E and B out of phase by 90°, or forgetting that u_E : u_B = 1 : 1!'],
      hi: ['विद्युत व चुंबकीय क्षेत्र के बीच 90° कलांतर मान लेना (दोनों समान कला में होते हैं)।'],
    },
    specialCases: {
      en: ['Average intensity I = u_avg · c = ½ ε₀ c E_0² = ε₀ c E_rms².'],
      hi: ['औसत तीव्रता I = ½ ε₀ c E₀² = ε₀ c E_rms² होती है।'],
    },
    relatedFormulaIds: ['f-15-01', 'f-15-03'],
  },
  {
    id: 'f-15-03',
    chapterId: 'unit-15',
    topic: { en: 'Radiation Pressure & Intensity', hi: 'विकिरण दाब व तीव्रता' },
    name: { en: 'EM Wave Intensity, Momentum & Radiation Pressure', hi: 'EM तरंग तीव्रता, संवेग व विकिरण दाब' },
    latex: 'I = \\frac{P}{4\\pi r^2} = \\frac{1}{2}\\varepsilon_0 c E_0^2, \\quad p = \\frac{U}{c} \\; (\\text{absorbed}), \\quad P_{\\text{rad, abs}} = \\frac{I}{c}, \\quad P_{\\text{rad, refl}} = \\frac{2I}{c}',
    plainText: 'I = P/(4πr²) = ½ε₀cE₀²; p = U/c; P_rad = I/c (absorbed) or 2I/c (reflected)',
    explanation: {
      en: 'An electromagnetic wave carries both energy U and linear momentum U/c. When incident normally on a perfectly absorbing surface it exerts radiation pressure I/c, while on a perfectly reflecting mirror momentum change doubles to give pressure 2I/c.',
      hi: 'EM तरंग ऊर्जा U के साथ संवेग U/c भी वहन करती है। पूर्ण अवशोषक सतह पर विकिरण दाब I/c तथा पूर्ण परावर्तक सतह पर 2I/c लगता है।',
    },
    variables: [
      { symbol: 'I, P, r', meaning: { en: 'Wave intensity, source power & distance from point source', hi: 'तीव्रता, स्रोत शक्ति व दूरी' }, unit: 'W/m², W, m' },
      { symbol: '\\varepsilon_0, c, E_0', meaning: { en: 'Permittivity ε₀ (8.854×10⁻¹²), light speed c (3×10⁸ m/s) & E₀', hi: 'विद्युतशीलता ε₀ (8.854×10⁻¹²), प्रकाश चाल (3×10⁸ m/s) व E₀' }, unit: 'C²/(N·m²), m/s, V/m' },
      { symbol: 'p, U, P_{\\text{rad}}', meaning: { en: 'Delivered momentum, absorbed energy & radiation pressure', hi: 'हस्तांतरित संवेग, ऊर्जा व विकिरण दाब' }, unit: 'kg·m/s, J, Pa' },
    ],
    siUnit: 'W/m² (I), Pa (P_rad)',
    dimensionalFormula: '[M^1 L^0 T^-3] (I), [M^1 L^-1 T^-2] (P_rad)',
    conditionsOfApplicability: {
      en: 'Normal incidence on flat surface; for oblique incidence at angle θ, multiply radiation pressure by cos²θ.',
      hi: 'सपाट सतह पर अभिलंबवत आपतन हेतु मान्य (तिर्यक कोण θ पर cos²θ से गुणा करें)।',
    },
    whenToUse: {
      en: 'Computing E_0 at distance r from a point bulb of power P, or force F = P_rad × Area on a mirror/absorber.',
      hi: 'P शक्ति के बल्ब से r दूरी पर E₀ का मान व सतह पर विकिरण बल निकालने में।',
    },
    example: {
      problem: {
        en: 'Radiation flux of $18\\text{ W/cm}^2$ strikes a non-reflecting surface of area $20\\text{ cm}^2$ normally for $30\\text{ min}$. Find total momentum delivered.',
        hi: '$18\\text{ W/cm}^2$ तीव्रता का विकिरण $20\\text{ cm}^2$ की पूर्ण अवशोषक सतह पर $30\\text{ मिनट}$ तक गिरता है। स्थानांतरित कुल संवेग बताएं।',
      },
      solution: {
        en: 'Total energy $U = I A t = (18\\text{ W/cm}^2)(20\\text{ cm}^2)(1800\\text{ s}) = 6.48 \\times 10^5\\text{ J}$. Momentum $p = \\frac{U}{c} = \\frac{6.48\\times 10^5}{3\\times 10^8} = 2.16\\times 10^{-3}\\text{ kg}\\cdot\\text{m/s}$.',
        hi: '$U = 18 \\times 20 \\times 1800 = 6.48\\times 10^5\\text{ J}$, अतः संवेग $p = U/c = 2.16\\times 10^{-3}\\text{ kg}\\cdot\\text{m/s}$।',
      },
    },
    shortcuts: {
      en: ['Average force on perfectly absorbing area A: F = (I·A)/c = Power / c; on reflecting mirror: F = 2 Power / c!'],
      hi: ['पूर्ण अवशोषक पर बल = Power / c, तथा पूर्ण परावर्तक पर बल = 2 Power / c!'],
    },
    commonMistakes: {
      en: ['Using 2U/c for an absorbing surface or forgetting to convert minutes to seconds when calculating energy U = P·t.'],
      hi: ['अवशोषक सतह में 2U/c लिख देना या समय को सेकंड में न बदलना।'],
    },
    specialCases: {
      en: ['For isotropic point source of power P: E_rms ∝ 1/r because Intensity I = P/(4πr²) ∝ E_rms².'],
      hi: ['बिंदु स्रोत हेतु तीव्रता I ∝ 1/r² होने से E_rms ∝ 1/r होता है।'],
    },
    relatedFormulaIds: ['f-15-02', 'f-17-03'],
  },
  {
    id: 'f-15-04',
    chapterId: 'unit-15',
    topic: { en: 'Electromagnetic Spectrum', hi: 'विद्युतचुंबकीय स्पेक्ट्रम' },
    name: { en: 'EM Spectrum Wavelength, Frequency & Applications', hi: 'EM स्पेक्ट्रम तरंगदैर्ध्य, आवृत्ति व उपयोग' },
    latex: '\\lambda_{\\text{radio}} > \\lambda_{\\mu\\text{-wave}} > \\lambda_{\\text{IR}} > \\lambda_{\\text{vis}} > \\lambda_{\\text{UV}} > \\lambda_{\\text{X-ray}} > \\lambda_{\\gamma}, \\qquad c = \\nu\\lambda',
    plainText: 'c = νλ; Wavelength decreases: Radio > Microwave > IR > Visible > UV > X-rays > Gamma',
    explanation: {
      en: 'All EM waves travel at speed c in vacuum regardless of wavelength, ordered by decreasing wavelength (increasing frequency & photon energy): Radio (>0.1 m) → Microwave (0.1 m–1 mm) → Infrared (1 mm–700 nm) → Visible (700–400 nm) → UV (400–1 nm) → X-rays (1 nm–10⁻³ nm) → Gamma (<10⁻³ nm).',
      hi: 'निर्वात में सभी EM तरंगों की चाल c समान होती है। घटती तरंगदैर्ध्य (बढ़ती आवृत्ति) का क्रम: रेडियो > सूक्ष्मतरंग > अवरक्त > दृश्य > पराबैंगनी > X-किरणें > गामा किरणें।',
    },
    variables: [
      { symbol: '\\lambda', meaning: { en: 'EM wavelength across spectrum (Radio longest → γ shortest)', hi: 'EM तरंगदैर्ध्य (रेडियो अधिकतम → γ न्यूनतम)' }, unit: 'm' },
      { symbol: '\\nu', meaning: { en: 'Wave frequency (γ highest → Radio lowest)', hi: 'तरंग आवृत्ति (γ अधिकतम → रेडियो न्यूनतम)' }, unit: 'Hz (s⁻¹)' },
      { symbol: 'c', meaning: { en: 'Speed of EM wave in vacuum (3×10⁸ m/s)', hi: 'निर्वात में EM तरंग/प्रकाश की चाल (3×10⁸ m/s)' }, unit: 'm/s' },
    ],
    siUnit: 'm (λ), Hz (ν)',
    dimensionalFormula: '[M^0 L^1 T^0] (λ), [M^0 L^0 T^-1] (ν)',
    conditionsOfApplicability: {
      en: 'c = νλ holds in vacuum; upon entering glass/water, frequency ν remains CONSTANT while wavelength and speed decrease by refractive index n.',
      hi: 'माध्यम बदलने पर आवृत्ति ν सदैव अपरिवर्तित रहती है, जबकि चाल व तरंगदैर्ध्य अपवर्तनांक n गुना घट जाती हैं।',
    },
    whenToUse: {
      en: 'For NEET matching questions pairing EM band with wavelength range, production source, or practical use.',
      hi: 'EM स्पेक्ट्रम की तरंगदैर्ध्य परास, स्रोत व उपयोग मिलान करने वाले प्रश्नों में।',
    },
    example: {
      problem: {
        en: 'Match approximate wavelengths: (a) AM radio, (b) Microwaves, (c) Infrared, (d) X-rays from $10^2\\text{ m}, 10^{-2}\\text{ m}, 10^{-4}\\text{ m}, 10^{-10}\\text{ m}$.',
        hi: 'AM रेडियो, सूक्ष्मतरंग, अवरक्त व X-किरणों को $10^2\\text{ m}, 10^{-2}\\text{ m}, 10^{-4}\\text{ m}, 10^{-10}\\text{ m}$ से सुमेलित करें।',
      },
      solution: {
        en: 'AM radio $\\approx 10^2\\text{ m}$, Microwaves $\\approx 10^{-2}\\text{ m}$, Infrared $\\approx 10^{-4}\\text{ m}$, X-rays $\\approx 10^{-10}\\text{ m}$ ($1\\text{ \\AA}$).',
        hi: 'AM रेडियो ($10^2\\text{ m}$), सूक्ष्मतरंग ($10^{-2}\\text{ m}$), अवरक्त ($10^{-4}\\text{ m}$), X-किरण ($10^{-10}\\text{ m}$)।',
      },
    },
    shortcuts: {
      en: ['Key uses: Microwave = radar/ovens; IR = night vision/greenhouse/remote; UV = LASIK eye surgery/water purifier; X-ray = crystal structure/medical imaging; Gamma = cancer radiotherapy.'],
      hi: ['उपयोग: सूक्ष्मतरंग (रडार/ओवन), अवरक्त (रिमोट/ग्रीनहाउस), UV (LASIK/जल शुद्धिकरण), गामा (कैंसर चिकित्सा)।'],
    },
    commonMistakes: {
      en: ['Confusing X-rays (atomic inner-shell transitions / fast electrons) with Gamma rays (nuclear decay origin).'],
      hi: ['X-किरणों (परमाण्विक इलेक्ट्रॉन संक्रमण) और गामा किरणों (नाभिकीय उत्पत्ति) के स्रोत में भ्रमित होना।'],
    },
    specialCases: {
      en: ['Visible spectrum spans roughly 400 nm (violet) to 700 nm (red).'],
      hi: ['दृश्य प्रकाश की तरंगदैर्ध्य 400 nm से 700 nm होती है।'],
    },
    relatedFormulaIds: ['f-15-02'],
  },
];
