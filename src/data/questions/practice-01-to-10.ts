import { Question } from '@/types/physics';

/**
 * Original NEET-Pattern Practice Questions (Units 1 to 10).
 * Strictly separated from verified PYQs and aligned to official NMC syllabus.
 */
export const PRACTICE_01_TO_10: Question[] = [
  // UNIT 1
  {
    id: 'prac-01-01',
    chapterId: 'unit-01',
    topic: { en: 'Errors in Measurements', hi: 'मापन में त्रुटियाँ' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A physical quantity $P = \\frac{a^3 b^2}{\\sqrt{c}\\,d}$. The percentage errors in measuring $a, b, c, d$ are $1\\%, 3\\%, 4\\%,$ and $2\\%$ respectively. The maximum percentage error in $P$ is:',
      hi: 'एक भौतिक राशि $P = \\frac{a^3 b^2}{\\sqrt{c}\\,d}$ है। $a, b, c, d$ के मापन में प्रतिशत त्रुटियाँ क्रमशः $1\\%, 3\\%, 4\\%$ और $2\\%$ हैं। $P$ में अधिकतम प्रतिशत त्रुटि है:',
    },
    options: {
      en: ['$9\\%$', '$13\\%$', '$7\\%$', '$11\\%$'],
      hi: ['$9\\%$', '$13\\%$', '$7\\%$', '$11\\%$'],
    },
    correctIndex: 1,
    solution: {
      en: '$\\frac{\\Delta P}{P}\\% = 3(1\\%) + 2(3\\%) + \\frac{1}{2}(4\\%) + 1(2\\%) = 3 + 6 + 2 + 2 = 13\\%$.',
      hi: '$\\frac{\\Delta P}{P}\\% = 3(1) + 2(3) + \\frac{1}{2}(4) + 1(2) = 3 + 6 + 2 + 2 = 13\\%$।',
    },
    formulaUsedText: 'ΔZ/Z% = Σ |exponent| × (Δx/x)%',
    formulaUsedIds: ['f-01-01'],
  },
  {
    id: 'prac-01-02',
    chapterId: 'unit-01',
    topic: { en: 'Dimensional Analysis', hi: 'विमीय विश्लेषण' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'If energy ($E$), velocity ($V$), and time ($T$) are chosen as the fundamental quantities, the dimensional formula of surface tension is:',
      hi: 'यदि ऊर्जा ($E$), वेग ($V$) तथा समय ($T$) को मूल राशियाँ माना जाए, तो पृष्ठ तनाव की विमा होगी:',
    },
    options: {
      en: ['$[E V^{-2} T^{-1}]$', '$[E V^{-1} T^{-2}]$', '$[E V^{-2} T^{-2}]$', '$[E^{-2} V^{-1} T^{-3}]$'],
      hi: ['$[E V^{-2} T^{-1}]$', '$[E V^{-1} T^{-2}]$', '$[E V^{-2} T^{-2}]$', '$[E^{-2} V^{-1} T^{-3}]$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Surface tension $S = \\frac{\\text{Energy}}{\\text{Area}} = \\frac{E}{L^2}$. Since distance $L = V \\cdot T$, $S = \\frac{E}{(VT)^2} = [E V^{-2} T^{-2}]$.',
      hi: 'पृष्ठ तनाव $S = \\frac{\\text{ऊर्जा}}{\\text{क्षेत्रफल}} = \\frac{E}{L^2}$। चूँकि $L = V \\cdot T$, अतः $[S] = [E V^{-2} T^{-2}]$।',
    },
    formulaUsedText: 'S = Energy / Area; L = V·T',
    formulaUsedIds: ['f-01-04', 'f-01-05'],
  },

  // UNIT 2
  {
    id: 'prac-02-01',
    chapterId: 'unit-02',
    topic: { en: 'Uniformly Accelerated Motion', hi: 'एकसमान त्वरित गति' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A car moving at $20\\text{ m/s}$ stops in $40\\text{ m}$ after applying brakes. If the same car moves at $40\\text{ m/s}$ with the same braking deceleration, its stopping distance will be:',
      hi: '$20\\text{ m/s}$ से चलती कार ब्रेक लगाने पर $40\\text{ m}$ में रुकती है। यदि वही कार समान मंदन के साथ $40\\text{ m/s}$ से चले, तो रुकने की दूरी होगी:',
    },
    options: {
      en: ['$80\\text{ m}$', '$120\\text{ m}$', '$160\\text{ m}$', '$200\\text{ m}$'],
      hi: ['$80\\text{ m}$', '$120\\text{ m}$', '$160\\text{ m}$', '$200\\text{ m}$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Stopping distance $s = \\frac{u^2}{2a} \\propto u^2$. Doubling $u$ from $20$ to $40\\text{ m/s}$ increases stopping distance by $2^2 = 4$ times: $4 \\times 40 = 160\\text{ m}$.',
      hi: 'रुकने की दूरी $s = \\frac{u^2}{2a} \\propto u^2$। चाल दोगुनी करने पर दूरी $4$ गुनी अर्थात $160\\text{ m}$ हो जाएगी।',
    },
    formulaUsedText: 'v² - u² = 2as ⇒ s_stop = u² / (2a)',
    formulaUsedIds: ['f-02-01'],
  },
  {
    id: 'prac-02-02',
    chapterId: 'unit-02',
    topic: { en: 'Projectile Motion', hi: 'प्रक्षेप्य गति' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A projectile is launched with kinetic energy $K$ at an angle of $60^\\circ$ with the horizontal. Its kinetic energy at the highest point of its trajectory is:',
      hi: 'एक प्रक्षेप्य को क्षैतिज से $60^\\circ$ कोण पर $K$ गतिज ऊर्जा से फेंका जाता है। पथ के उच्चतम बिंदु पर इसकी गतिज ऊर्जा है:',
    },
    options: {
      en: ['Zero', '$\\frac{K}{4}$', '$\\frac{K}{2}$', '$\\frac{3K}{4}$'],
      hi: ['शून्य', '$\\frac{K}{4}$', '$\\frac{K}{2}$', '$\\frac{3K}{4}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'At the highest point, vertical velocity is zero and speed is $u\\cos 60^\\circ = \\frac{u}{2}$. Hence $K_{\\text{top}} = K\\cos^2 60^\\circ = K \\left(\\frac{1}{2}\\right)^2 = \\frac{K}{4}$.',
      hi: 'उच्चतम बिंदु पर केवल क्षैतिज चाल $u\\cos 60^\\circ = u/2$ बचती है, अतः गतिज ऊर्जा $K\\cos^2 60^\\circ = K/4$ होगी।',
    },
    formulaUsedText: 'K_top = K cos²θ',
    formulaUsedIds: ['f-02-05'],
  },
  {
    id: 'prac-02-03',
    chapterId: 'unit-02',
    topic: { en: 'Relative Velocity', hi: 'आपेक्षिक वेग' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A swimmer can swim at $5\\text{ km/h}$ in still water and wishes to cross a $1\\text{ km}$ wide river flowing at $3\\text{ km/h}$ along the shortest possible path. The time taken to cross the river is:',
      hi: 'एक तैराक शांत जल में $5\\text{ km/h}$ से तैर सकता है और $3\\text{ km/h}$ से बहती $1\\text{ km}$ चौड़ी नदी को न्यूनतम पथ से पार करना चाहता है। नदी पार करने में लगा समय है:',
    },
    options: {
      en: ['$12\\text{ min}$', '$15\\text{ min}$', '$20\\text{ min}$', '$10\\text{ min}$'],
      hi: ['$12\\text{ min}$', '$15\\text{ min}$', '$20\\text{ min}$', '$10\\text{ min}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'For shortest path (zero drift), resultant speed across river is $v_{\\perp} = \\sqrt{v_s^2 - v_r^2} = \\sqrt{5^2 - 3^2} = 4\\text{ km/h}$. Time $t = \\frac{d}{v_\\perp} = \\frac{1\\text{ km}}{4\\text{ km/h}} = 0.25\\text{ h} = 15\\text{ min}$.',
      hi: 'न्यूनतम पथ के लिए नदी के लंबवत परिणामी चाल $= \\sqrt{5^2 - 3^2} = 4\\text{ km/h}$। समय $= 1/4\\text{ घंटा} = 15\\text{ मिनट}$।',
    },
    formulaUsedText: 't_shortest_path = d / √(v_s² - v_r²)',
    formulaUsedIds: ['f-02-04'],
  },

  // UNIT 3
  {
    id: 'prac-03-01',
    chapterId: 'unit-03',
    topic: { en: 'Friction', hi: 'घर्षण' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A $4\\text{ kg}$ block rests on a horizontal rough floor with $\\mu_s = 0.5$ and $\\mu_k = 0.4$. If a horizontal force of $12\\text{ N}$ is applied, the frictional force acting on the block is ($g = 10\\text{ m/s}^2$):',
      hi: '$4\\text{ kg}$ का एक ब्लॉक खुरदरे क्षैतिज तल ($\\mu_s = 0.5, \\mu_k = 0.4$) पर रखा है। यदि $12\\text{ N}$ का क्षैतिज बल लगाया जाए, तो घर्षण बल होगा ($g = 10\\text{ m/s}^2$):',
    },
    options: {
      en: ['$20\\text{ N}$', '$16\\text{ N}$', '$12\\text{ N}$', '$8\\text{ N}$'],
      hi: ['$20\\text{ N}$', '$16\\text{ N}$', '$12\\text{ N}$', '$8\\text{ N}$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Limiting static friction $f_{s,\\max} = \\mu_s mg = 0.5 \\times 4 \\times 10 = 20\\text{ N}$. Because applied force $12\\text{ N} < 20\\text{ N}$, the block remains stationary and static friction equals the applied force: $12\\text{ N}$.',
      hi: 'सीमांत घर्षण $f_{s,\\max} = 0.5 \\times 4 \\times 10 = 20\\text{ N}$। आरोपित बल $12\\text{ N} < 20\\text{ N}$ होने से ब्लॉक स्थिर रहेगा और घर्षण बल $12\\text{ N}$ होगा।',
    },
    formulaUsedText: 'f_s ≤ μ_s N',
    formulaUsedIds: ['f-03-04'],
  },
  {
    id: 'prac-03-02',
    chapterId: 'unit-03',
    topic: { en: 'Impulse & Momentum', hi: 'आवेग व संवेग' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A machine gun fires $50\\text{ g}$ bullets at a speed of $1000\\text{ m/s}$. The gunner can exert a maximum average force of $200\\text{ N}$ on the gun. What is the maximum number of bullets that can be fired per second?',
      hi: 'एक मशीनगन $50\\text{ g}$ की गोलियाँ $1000\\text{ m/s}$ की चाल से दागती है। बंदूकधारी अधिकतम $200\\text{ N}$ औसत बल सह सकता है। प्रति सेकंड दागी जा सकने वाली अधिकतम गोलियाँ हैं:',
    },
    options: {
      en: ['$2$', '$4$', '$8$', '$10$'],
      hi: ['$2$', '$4$', '$8$', '$10$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Force $F = n m v \\implies 200 = n (0.05\\text{ kg})(1000\\text{ m/s}) = 50n \\implies n = 4\\text{ bullets/s}$.',
      hi: 'बल $F = n m v \\implies 200 = n (0.05)(1000) \\implies n = 4$ गोलियाँ/सेकंड।',
    },
    formulaUsedText: 'F = Δp / Δt = n m v',
    formulaUsedIds: ['f-03-01', 'f-03-03'],
  },

  // UNIT 4
  {
    id: 'prac-04-01',
    chapterId: 'unit-04',
    topic: { en: 'Motion in Vertical Circle', hi: 'ऊर्ध्वाधर वृत्त में गति' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A stone of mass $0.5\\text{ kg}$ tied to a string of length $1\\text{ m}$ is swung in a vertical circle with minimum speed required at the lowest point to complete the loop. The tension in the string at the lowest point is ($g = 10\\text{ m/s}^2$):',
      hi: '$1\\text{ m}$ लंबी डोरी से बंधा $0.5\\text{ kg}$ का पत्थर ऊर्ध्वाधर वृत्त ठीक पूरा करने हेतु न्यूनतम चाल से घुमाया जाता है। निम्नतम बिंदु पर तनाव है ($g = 10\\text{ m/s}^2$):',
    },
    options: {
      en: ['$5\\text{ N}$', '$25\\text{ N}$', '$30\\text{ N}$', '$35\\text{ N}$'],
      hi: ['$5\\text{ N}$', '$25\\text{ N}$', '$30\\text{ N}$', '$35\\text{ N}$'],
    },
    correctIndex: 2,
    solution: {
      en: 'At critical condition, $T_{\\text{top}} = 0$ and $T_{\\text{bottom}} = 6mg = 6(0.5)(10) = 30\\text{ N}$.',
      hi: 'क्रांतिक स्थिति में $T_{\\text{top}} = 0$, अतः $T_{\\text{bottom}} = 6mg = 6(0.5)(10) = 30\\text{ N}$।',
    },
    formulaUsedText: 'T_bottom = 6 mg (at critical loop speed)',
    formulaUsedIds: ['f-04-05'],
  },
  {
    id: 'prac-04-02',
    chapterId: 'unit-04',
    topic: { en: 'Collisions', hi: 'टक्कर (संघट्ट)' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A body of mass $2\\text{ kg}$ moving at $6\\text{ m/s}$ collides head-on and sticks to a stationary body of mass $4\\text{ kg}$. The loss in kinetic energy during the collision is:',
      hi: '$6\\text{ m/s}$ से चलता $2\\text{ kg}$ का पिंड $4\\text{ kg}$ के स्थिर पिंड से सीधी टक्कर कर चिपक जाता है। टक्कर में गतिज ऊर्जा की हानि है:',
    },
    options: {
      en: ['$12\\text{ J}$', '$24\\text{ J}$', '$36\\text{ J}$', '$18\\text{ J}$'],
      hi: ['$12\\text{ J}$', '$24\\text{ J}$', '$36\\text{ J}$', '$18\\text{ J}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'For perfectly inelastic collision ($e=0$): $\\Delta K = \\frac{1}{2}\\frac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2 = \\frac{1}{2}\\frac{2 \\times 4}{2 + 4}(6)^2 = \\frac{1}{2}\\cdot\\frac{8}{6}\\cdot 36 = 24\\text{ J}$.',
      hi: 'पूर्ण अप्रत्यास्थ टक्कर में ऊर्जा हानि $\\Delta K = \\frac{1}{2}\\frac{m_1 m_2}{m_1+m_2}u_1^2 = \\frac{1}{2}\\cdot\\frac{8}{6}\\cdot 36 = 24\\text{ J}$।',
    },
    formulaUsedText: 'ΔK = ½ [m₁m₂/(m₁+m₂)] (u₁ - u₂)² (1 - e²)',
    formulaUsedIds: ['f-04-06'],
  },

  // UNIT 5
  {
    id: 'prac-05-01',
    chapterId: 'unit-05',
    topic: { en: 'Centre of Mass', hi: 'द्रव्यमान केंद्र' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Two particles of masses $1\\text{ kg}$ and $3\\text{ kg}$ have position vectors $\\hat{i} + 2\\hat{j} + \\hat{k}$ and $-3\\hat{i} - 2\\hat{j} + \\hat{k}$ respectively. The position vector of their centre of mass is:',
      hi: '$1\\text{ kg}$ व $3\\text{ kg}$ के दो कणों के स्थिति सदिश क्रमशः $\\hat{i} + 2\\hat{j} + \\hat{k}$ व $-3\\hat{i} - 2\\hat{j} + \\hat{k}$ हैं। द्रव्यमान केंद्र का स्थिति सदिश है:',
    },
    options: {
      en: ['$-2\\hat{i} - \\hat{j} + \\hat{k}$', '$2\\hat{i} - \\hat{j} + \\hat{k}$', '$-2\\hat{i} + \\hat{j} + \\hat{k}$', '$-\\hat{i} - \\hat{j} + \\hat{k}$'],
      hi: ['$-2\\hat{i} - \\hat{j} + \\hat{k}$', '$2\\hat{i} - \\hat{j} + \\hat{k}$', '$-2\\hat{i} + \\hat{j} + \\hat{k}$', '$-\\hat{i} - \\hat{j} + \\hat{k}$'],
    },
    correctIndex: 0,
    solution: {
      en: '$\\vec{r}_{\\text{com}} = \\frac{1(\\hat{i}+2\\hat{j}+\\hat{k}) + 3(-3\\hat{i}-2\\hat{j}+\\hat{k})}{1+3} = \\frac{-8\\hat{i}-4\\hat{j}+4\\hat{k}}{4} = -2\\hat{i} - \\hat{j} + \\hat{k}$.',
      hi: '$\\vec{r}_{\\text{com}} = \\frac{-8\\hat{i}-4\\hat{j}+4\\hat{k}}{4} = -2\\hat{i} - \\hat{j} + \\hat{k}$।',
    },
    formulaUsedText: 'r_com = (m₁r₁ + m₂r₂) / (m₁ + m₂)',
    formulaUsedIds: ['f-05-01'],
  },
  {
    id: 'prac-05-02',
    chapterId: 'unit-05',
    topic: { en: 'Angular Momentum Conservation', hi: 'कोणीय संवेग संरक्षण' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A circular disc of moment of inertia $I$ rotates freely about its vertical axis with angular speed $\\omega$. Another stationary disc of moment of inertia $I/2$ is gently placed coaxially onto it. The fraction of initial rotational kinetic energy lost is:',
      hi: '$I$ जड़त्व आघूर्ण की एक चकती $\\omega$ कोणीय चाल से मुक्त घूर्णन कर रही है। इस पर $I/2$ जड़त्व आघूर्ण की एक स्थिर चकती समाक्षीय रखी जाती है। प्रारंभिक घूर्णन ऊर्जा में हुई हानि का अंश है:',
    },
    options: {
      en: ['$1/2$', '$1/3$', '$2/3$', '$1/4$'],
      hi: ['$1/2$', '$1/3$', '$2/3$', '$1/4$'],
    },
    correctIndex: 1,
    solution: {
      en: 'By conservation of angular momentum: $I\\omega = (I + I/2)\\omega\' \\implies \\omega\' = \\frac{2}{3}\\omega$. Final energy $K_f = \\frac{1}{2}(1.5 I)(4/9)\\omega^2 = \\frac{2}{3} K_i$. Fraction lost $= \\frac{K_i - K_f}{K_i} = 1 - \\frac{2}{3} = \\frac{1}{3}$.',
      hi: 'कोणीय संवेग संरक्षण से $\\omega\' = \\frac{2}{3}\\omega$, अतः $K_f = \\frac{2}{3}K_i$। ऊर्जा हानि का अंश $= 1 - 2/3 = 1/3$।',
    },
    formulaUsedText: 'I₁ω₁ = (I₁ + I₂)ω_f; K_rot = ½ I ω²',
    formulaUsedIds: ['f-05-05'],
  },

  // UNIT 6
  {
    id: 'prac-06-01',
    chapterId: 'unit-06',
    topic: { en: 'Variation of g', hi: 'g में परिवर्तन' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'At what depth below the surface of Earth ($R = 6400\\text{ km}$) does the acceleration due to gravity reduce to $25\\%$ of its value at the surface?',
      hi: 'पृथ्वी की सतह ($R = 6400\\text{ km}$) से किस गहराई पर गुरुत्वीय त्वरण सतह के मान का $25\\%$ रह जाता है?',
    },
    options: {
      en: ['$1600\\text{ km}$', '$3200\\text{ km}$', '$4800\\text{ km}$', '$6400\\text{ km}$'],
      hi: ['$1600\\text{ km}$', '$3200\\text{ km}$', '$4800\\text{ km}$', '$6400\\text{ km}$'],
    },
    correctIndex: 2,
    solution: {
      en: '$g_d = g(1 - d/R) \\implies 0.25 = 1 - d/R \\implies d = 0.75 R = 0.75 \\times 6400 = 4800\\text{ km}$.',
      hi: '$g_d = g(1 - d/R) \\implies d/R = 0.75 \\implies d = 4800\\text{ km}$।',
    },
    formulaUsedText: 'g_d = g(1 - d/R)',
    formulaUsedIds: ['f-06-02'],
  },
  {
    id: 'prac-06-02',
    chapterId: 'unit-06',
    topic: { en: 'Kepler’s Laws & Satellites', hi: 'केप्लर के नियम व उपग्रह' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A satellite of mass $m$ orbits Earth at radius $2R$ ($R =$ Earth radius). The minimum additional energy required to shift this satellite into a circular orbit of radius $4R$ is:',
      hi: '$m$ द्रव्यमान का उपग्रह $2R$ त्रिज्या की कक्षा में परिक्रमा कर रहा है। इसे $4R$ त्रिज्या की कक्षा में भेजने हेतु आवश्यक न्यूनतम अतिरिक्त ऊर्जा है:',
    },
    options: {
      en: ['$\\frac{GMm}{4R}$', '$\\frac{GMm}{8R}$', '$\\frac{GMm}{16R}$', '$\\frac{GMm}{2R}$'],
      hi: ['$\\frac{GMm}{4R}$', '$\\frac{GMm}{8R}$', '$\\frac{GMm}{16R}$', '$\\frac{GMm}{2R}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Total energy $E = -\\frac{GMm}{2r}$. Required energy $\\Delta E = E_2 - E_1 = -\\frac{GMm}{8R} - \\left(-\\frac{GMm}{4R}\\right) = \\frac{GMm}{8R}$.',
      hi: '$\\Delta E = E_2 - E_1 = \\frac{GMm}{4R} - \\frac{GMm}{8R} = \\frac{GMm}{8R}$।',
    },
    formulaUsedText: 'E_total = -GMm / (2r)',
    formulaUsedIds: ['f-06-05'],
  },

  // UNIT 7
  {
    id: 'prac-07-01',
    chapterId: 'unit-07',
    topic: { en: 'Viscosity & Terminal Velocity', hi: 'श्यानता व सीमांत वेग' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Eight identical spherical raindrops falling through air with terminal velocity $5\\text{ cm/s}$ each coalesce to form a single large drop. The terminal velocity of the big drop is:',
      hi: '$5\\text{ cm/s}$ सीमांत वेग से गिरती आठ समान वर्षा की बूंदें मिलकर एक बड़ी बूंद बनाती हैं। बड़ी बूंद का सीमांत वेग होगा:',
    },
    options: {
      en: ['$10\\text{ cm/s}$', '$20\\text{ cm/s}$', '$40\\text{ cm/s}$', '$25\\text{ cm/s}$'],
      hi: ['$10\\text{ cm/s}$', '$20\\text{ cm/s}$', '$40\\text{ cm/s}$', '$25\\text{ cm/s}$'],
    },
    correctIndex: 1,
    solution: {
      en: '$R = N^{1/3}r = 8^{1/3}r = 2r$. Since $v_T \\propto r^2$, $v_{T,\\text{big}} = (2)^2 \\times 5 = 20\\text{ cm/s}$.',
      hi: '$R = 8^{1/3}r = 2r$, अतः $v_{T,\\text{big}} = 2^2 \\times 5 = 20\\text{ cm/s}$।',
    },
    formulaUsedText: 'v_T ∝ r²; R = N^(1/3) r',
    formulaUsedIds: ['f-07-03'],
  },
  {
    id: 'prac-07-02',
    chapterId: 'unit-07',
    topic: { en: 'Surface Tension & Capillarity', hi: 'पृष्ठ तनाव व केशिकत्व' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Two soap bubbles of radii $3\\text{ cm}$ and $4\\text{ cm}$ coalesce under isothermal conditions in vacuum to form a single bubble. The radius of the new soap bubble is:',
      hi: 'निर्वात में समतापीय परिस्थितियों में $3\\text{ cm}$ तथा $4\\text{ cm}$ त्रिज्या के साबुन के दो बुलबुले मिलकर एक बुलबुला बनाते हैं। नए बुलबुले की त्रिज्या है:',
    },
    options: {
      en: ['$7\\text{ cm}$', '$5\\text{ cm}$', '$3.5\\text{ cm}$', '$12\\text{ cm}$'],
      hi: ['$7\\text{ cm}$', '$5\\text{ cm}$', '$3.5\\text{ cm}$', '$12\\text{ cm}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'In vacuum under isothermal condition, surface energy conservation ($T\\Delta A = 0$) or Boyle’s law ($P_1V_1 + P_2V_2 = P V$ with $P = 4T/r$) yields $R = \\sqrt{r_1^2 + r_2^2} = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$.',
      hi: 'समतापीय अवस्था में निर्वात के भीतर दोनों बुलबुले मिलने पर नई त्रिज्या $R = \\sqrt{r_1^2 + r_2^2} = \\sqrt{3^2 + 4^2} = 5\\text{ cm}$ होती है।',
    },
    formulaUsedText: 'R = √(r₁² + r₂²) (isothermal coalescence in vacuum)',
    formulaUsedIds: ['f-07-04'],
  },

  // UNIT 8
  {
    id: 'prac-08-01',
    chapterId: 'unit-08',
    topic: { en: 'Adiabatic Process', hi: 'रुद्धोष्म प्रक्रम' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'An ideal diatomic gas ($\\gamma = 1.4$) undergoes an adiabatic compression from initial temperature $300\\text{ K}$ such that its volume decreases to $\\frac{1}{32}$ of its initial volume. Its final temperature is:',
      hi: 'एक आदर्श द्विपरमाणुक गैस ($\\gamma = 1.4$) को $300\\text{ K}$ से रुद्धोष्म रूप से प्रारंभिक आयतन के $\\frac{1}{32}$ भाग तक संपीडित किया जाता है। अंतिम ताप होगा:',
    },
    options: {
      en: ['$600\\text{ K}$', '$900\\text{ K}$', '$1200\\text{ K}$', '$2400\\text{ K}$'],
      hi: ['$600\\text{ K}$', '$900\\text{ K}$', '$1200\\text{ K}$', '$2400\\text{ K}$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Using $T_1 V_1^{\\gamma-1} = T_2 V_2^{\\gamma-1}$: $T_2 = 300 \\times (32)^{1.4 - 1} = 300 \\times (2^5)^{0.4} = 300 \\times 2^2 = 1200\\text{ K}$.',
      hi: '$T_2 = T_1 (V_1/V_2)^{\\gamma - 1} = 300 \\times (32)^{0.4} = 300 \\times 4 = 1200\\text{ K}$।',
    },
    formulaUsedText: 'T V^(γ-1) = constant',
    formulaUsedIds: ['f-08-03'],
  },
  {
    id: 'prac-08-02',
    chapterId: 'unit-08',
    topic: { en: 'First Law & Isobaric Heat', hi: 'प्रथम नियम व समदाबी ऊष्मा' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'When $210\\text{ J}$ of heat is supplied to a diatomic gas at constant pressure, the work done by the gas during the expansion is:',
      hi: 'नियत दाब पर किसी द्विपरमाणुक गैस को $210\\text{ J}$ ऊष्मा देने पर प्रसार के दौरान गैस द्वारा किया गया कार्य है:',
    },
    options: {
      en: ['$60\\text{ J}$', '$90\\text{ J}$', '$120\\text{ J}$', '$150\\text{ J}$'],
      hi: ['$60\\text{ J}$', '$90\\text{ J}$', '$120\\text{ J}$', '$150\\text{ J}$'],
    },
    correctIndex: 0,
    solution: {
      en: 'At constant pressure, $\\frac{\\Delta W}{\\Delta Q} = 1 - \\frac{1}{\\gamma}$. For diatomic gas $\\gamma = 7/5$, so $\\Delta W = \\left(1 - \\frac{5}{7}\\right) \\times 210 = \\frac{2}{7} \\times 210 = 60\\text{ J}$.',
      hi: 'समदाबी प्रक्रम में $\\Delta W = (1 - 1/\\gamma)\\Delta Q = (1 - 5/7) \\times 210 = 60\\text{ J}$।',
    },
    formulaUsedText: 'ΔW / ΔQ = 1 - 1/γ (Isobaric)',
    formulaUsedIds: ['f-08-01', 'f-08-04'],
  },

  // UNIT 9
  {
    id: 'prac-09-01',
    chapterId: 'unit-09',
    topic: { en: 'Molecular Speeds', hi: 'अणुओं की चालें' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'If the temperature of an ideal gas is raised from $27^\\circ\\text{C}$ to $927^\\circ\\text{C}$, its RMS speed becomes:',
      hi: 'यदि किसी आदर्श गैस का ताप $27^\\circ\\text{C}$ से बढ़ाकर $927^\\circ\\text{C}$ कर दिया जाए, तो अणुओं की RMS चाल हो जाएगी:',
    },
    options: {
      en: ['Half', 'Double', 'Four times', '$\\sqrt{2}$ times'],
      hi: ['आधी', 'दोगुनी', 'चार गुनी', '$\\sqrt{2}$ गुनी'],
    },
    correctIndex: 1,
    solution: {
      en: '$T_1 = 27 + 273 = 300\\text{ K}$ and $T_2 = 927 + 273 = 1200\\text{ K}$. Since $v_{\\text{rms}} \\propto \\sqrt{T}$, $\\frac{v_2}{v_1} = \\sqrt{\\frac{1200}{300}} = 2$ (Double).',
      hi: '$T_1 = 300\\text{ K}$, $T_2 = 1200\\text{ K}$। $v_{\\text{rms}} \\propto \\sqrt{T}$ से चाल $\\sqrt{1200/300} = 2$ (दोगुनी) हो जाएगी।',
    },
    formulaUsedText: 'v_rms = √(3RT/M) ∝ √T',
    formulaUsedIds: ['f-09-02'],
  },
  {
    id: 'prac-09-02',
    chapterId: 'unit-09',
    topic: { en: 'Mean Free Path', hi: 'माध्य मुक्त पथ' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'For a gas inside a rigid closed vessel of fixed volume, if the absolute temperature is doubled without dissociation, the mean free path $\\lambda$ of the molecules:',
      hi: 'नियत आयतन के बंद कठोर पात्र में भरी गैस का परम ताप दोगुना करने पर (बिना वियोजन के) अणुओं का माध्य मुक्त पथ $\\lambda$:',
    },
    options: {
      en: ['Doubles', 'Halves', 'Remains unchanged', 'Increases by $\\sqrt{2}$ times'],
      hi: ['दोगुना हो जाता है', 'आधा हो जाता है', 'अपरिवर्तित रहता है', '$\\sqrt{2}$ गुना बढ़ता है'],
    },
    correctIndex: 2,
    solution: {
      en: 'Mean free path $\\lambda = \\frac{1}{\\sqrt{2}\\pi n d^2}$, where number density $n = N/V$. Since volume $V$ and total molecules $N$ are fixed in a rigid vessel, $n$ stays constant, so $\\lambda$ **remains unchanged**.',
      hi: 'माध्य मुक्त पथ $\\lambda = \\frac{1}{\\sqrt{2}\\pi n d^2}$। पात्र का आयतन नियत होने से अणु संख्या घनत्व $n = N/V$ नियत रहेगा, अतः $\\lambda$ अपरिवर्तित रहता है।',
    },
    formulaUsedText: 'λ = 1 / (√2 π n d²)',
    formulaUsedIds: ['f-09-04'],
  },

  // UNIT 10
  {
    id: 'prac-10-01',
    chapterId: 'unit-10',
    topic: { en: 'Spring-Mass Oscillations', hi: 'स्प्रिंग के दोलन' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A mass $M$ suspended from a spring of force constant $k$ has time period $T$. If the spring is cut into $4$ equal pieces and all $4$ pieces are connected in parallel to suspend the same mass $M$, the new time period is:',
      hi: '$k$ बल नियतांक की स्प्रिंग से $M$ द्रव्यमान का आवर्तकाल $T$ है। स्प्रिंग को $4$ बराबर टुकड़ों में काटकर सभी को समानांतर क्रम में उसी द्रव्यमान से जोड़ने पर नया आवर्तकाल होगा:',
    },
    options: {
      en: ['$T/4$', '$T/2$', '$4T$', '$T/16$'],
      hi: ['$T/4$', '$T/2$', '$4T$', '$T/16$'],
    },
    correctIndex: 0,
    solution: {
      en: 'Each quarter piece has constant $k\' = 4k$. Putting 4 pieces in parallel gives $k_{\\text{eq}} = 4(4k) = 16k$. Hence $T\' = 2\\pi\\sqrt{\\frac{M}{16k}} = \\frac{T}{4}$.',
      hi: 'प्रत्येक 1/4 टुकड़े का नियतांक $4k$ होगा। चारों को समानांतर जोड़ने पर $k_{\\text{eq}} = 16k$, अतः नया आवर्तकाल $T/4$ होगा।',
    },
    formulaUsedText: 'T = 2π √(m/k), k ∝ 1/L',
    formulaUsedIds: ['f-10-03'],
  },
  {
    id: 'prac-10-02',
    chapterId: 'unit-10',
    topic: { en: 'Organ Pipes & Beats', hi: 'ऑर्गन पाइप व विस्पंद' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A closed organ pipe and an open organ pipe produce $5\\text{ beats/s}$ when both vibrate in their fundamental modes. If the open pipe has fundamental frequency $250\\text{ Hz}$ and loading/shortening the closed pipe increases the beat frequency, the original frequency of the closed pipe is:',
      hi: 'एक बंद ऑर्गन पाइप व एक खुले ऑर्गन पाइप की मूल विधाएँ साथ बजाने पर $5\\text{ विस्पंद/सेकंड}$ सुनाई देते हैं। खुले पाइप की मूल आवृत्ति $250\\text{ Hz}$ है और बंद पाइप की लंबाई घटाने पर विस्पंद आवृत्ति बढ़ती है। बंद पाइप की मूल आवृत्ति है:',
    },
    options: {
      en: ['$245\\text{ Hz}$', '$255\\text{ Hz}$', '$240\\text{ Hz}$', '$260\\text{ Hz}$'],
      hi: ['$245\\text{ Hz}$', '$255\\text{ Hz}$', '$240\\text{ Hz}$', '$260\\text{ Hz}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'Possible frequencies of closed pipe: $250 \\pm 5 = 255\\text{ Hz}$ or $245\\text{ Hz}$. Shortening the closed pipe increases its frequency ($f \\propto 1/L$). Since beat frequency $|f_c - 250|$ increases when $f_c$ increases, $f_c$ must already be above $250\\text{ Hz}$, i.e., $255\\text{ Hz}$.',
      hi: 'संभावित आवृत्ति $245$ या $255\\text{ Hz}$। लंबाई घटाने से बंद पाइप की आवृत्ति बढ़ती है और विस्पंद बढ़ने का अर्थ है कि $f_c > 250\\text{ Hz}$, अतः उत्तर $255\\text{ Hz}$।',
    },
    formulaUsedText: 'f_beat = |f₁ - f₂|; f ∝ 1/L',
    formulaUsedIds: ['f-10-05'],
  },
  {
    id: 'prac-01-03',
    chapterId: 'unit-01',
    topic: { en: 'Principle of Homogeneity', hi: 'विमीय समांगता सिद्धांत' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A force $F$ acting on a body depends on time $t$ as $F = at + bt^2$, where $a$ and $b$ are constants. The dimensional formula of the ratio $b/a$ is:',
      hi: 'किसी पिंड पर लगने वाला बल $F = at + bt^2$ के अनुसार समय $t$ पर निर्भर करता है, जहाँ $a$ व $b$ नियतांक हैं। अनुपात $b/a$ का विमीय सूत्र है:',
    },
    options: {
      en: ['$[M^0 L^0 T^{-1}]$', '$[M^0 L^0 T^{1}]$', '$[M^1 L^1 T^{-3}]$', '$[M^0 L^{-1} T^{0}]$'],
      hi: ['$[M^0 L^0 T^{-1}]$', '$[M^0 L^0 T^{1}]$', '$[M^1 L^1 T^{-3}]$', '$[M^0 L^{-1} T^{0}]$'],
    },
    correctIndex: 0,
    solution: {
      en: 'By dimensional homogeneity, $[at] = [bt^2] = [F]$, so $[a] = [F]/[t]$ and $[b] = [F]/[t^2]$. Therefore $[b/a] = [t^{-1}] = [M^0 L^0 T^{-1}]$.',
      hi: 'विमीय समांगता से $[at] = [bt^2]$, अतः $[b/a] = [1/t] = [M^0 L^0 T^{-1}]$।',
    },
    formulaUsedText: '[at] = [bt²] = [F]',
    formulaUsedIds: ['f-01-05'],
  },
  {
    id: 'prac-02-04',
    chapterId: 'unit-02',
    topic: { en: 'Relative Velocity & River-Boat', hi: 'आपेक्षिक वेग व नदी-नाव' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A boat capable of moving at $5\\text{ km/h}$ in still water crosses a river $1\\text{ km}$ wide flowing at $3\\text{ km/h}$ along the shortest possible path perpendicular to the bank. The time taken to cross the river is:',
      hi: 'शांत जल में $5\\text{ km/h}$ चाल वाली एक नाव $3\\text{ km/h}$ से बहती $1\\text{ km}$ चौड़ी नदी को न्यूनतम पथ (किनारे के लंबवत) से पार करती है। पार करने में लगा समय है:',
    },
    options: {
      en: ['$12\\text{ min}$', '$15\\text{ min}$', '$20\\text{ min}$', '$25\\text{ min}$'],
      hi: ['$12\\text{ min}$', '$15\\text{ min}$', '$20\\text{ min}$', '$25\\text{ min}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'For the shortest path, net drift velocity perpendicular to flow is $v_\\perp = \\sqrt{v_b^2 - v_r^2} = \\sqrt{5^2 - 3^2} = 4\\text{ km/h}$. Time $t = \\frac{1\\text{ km}}{4\\text{ km/h}} = 0.25\\text{ h} = 15\\text{ min}$.',
      hi: 'न्यूनतम पथ हेतु नदी के लंबवत वेग $v_\\perp = \\sqrt{5^2 - 3^2} = 4\\text{ km/h}$। समय $t = 1/4\\text{ h} = 15\\text{ min}$।',
    },
    formulaUsedText: 't_shortest_path = d / √(v_b² - v_r²)',
    formulaUsedIds: ['f-02-07'],
  },
  {
    id: 'prac-03-03',
    chapterId: 'unit-03',
    topic: { en: 'Conservation of Momentum', hi: 'संवेग संरक्षण' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A gun of mass $4\\text{ kg}$ fires a bullet of mass $20\\text{ g}$ horizontally with a velocity of $200\\text{ m/s}$. What is the recoil speed of the gun?',
      hi: '$4\\text{ kg}$ द्रव्यमान की बंदूक से $20\\text{ g}$ की गोली क्षैतिज दिशा में $200\\text{ m/s}$ वेग से दागी जाती है। बंदूक का प्रतिक्षेप वेग क्या होगा?',
    },
    options: {
      en: ['$0.5\\text{ m/s}$', '$1.0\\text{ m/s}$', '$2.0\\text{ m/s}$', '$4.0\\text{ m/s}$'],
      hi: ['$0.5\\text{ m/s}$', '$1.0\\text{ m/s}$', '$2.0\\text{ m/s}$', '$4.0\\text{ m/s}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'By conservation of linear momentum, $M v_{\\text{gun}} = m v_{\\text{bullet}} \\implies 4 \\times v_{\\text{gun}} = 0.02 \\times 200 = 4 \\implies v_{\\text{gun}} = 1.0\\text{ m/s}$.',
      hi: 'संवेग संरक्षण से $4 \\times v = 0.02 \\times 200 \\implies v = 1.0\\text{ m/s}$।',
    },
    formulaUsedText: 'v_gun = m v_bullet / M',
    formulaUsedIds: ['f-03-03'],
  },
  {
    id: 'prac-03-04',
    chapterId: 'unit-03',
    topic: { en: 'Banking of Curved Roads', hi: 'सड़कों का बंकित होना' },
    difficulty: 'hard',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A circular road turn of radius $40\\text{ m}$ is banked at an angle of $45^\\circ$ for frictionless design speed ($g = 10\\text{ m/s}^2$). The optimum speed requiring zero sideways friction is:',
      hi: '$40\\text{ m}$ त्रिज्या का एक वृत्ताकार मोड़ $45^\\circ$ पर बंकित है ($g = 10\\text{ m/s}^2$)। बिना घर्षण की आवश्यकता के सुरक्षित चाल है:',
    },
    options: {
      en: ['$10\\text{ m/s}$', '$14.1\\text{ m/s}$', '$20\\text{ m/s}$', '$40\\text{ m/s}$'],
      hi: ['$10\\text{ m/s}$', '$14.1\\text{ m/s}$', '$20\\text{ m/s}$', '$40\\text{ m/s}$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Optimum banking speed $v = \\sqrt{R g \\tan\\theta} = \\sqrt{40 \\times 10 \\times \\tan 45^\\circ} = \\sqrt{400} = 20\\text{ m/s}$.',
      hi: '$v = \\sqrt{R g \\tan\\theta} = \\sqrt{40 \\times 10 \\times 1} = 20\\text{ m/s}$।',
    },
    formulaUsedText: 'v = √(Rg tanθ)',
    formulaUsedIds: ['f-03-05'],
  },
  {
    id: 'prac-04-03',
    chapterId: 'unit-04',
    topic: { en: '1D Elastic Collision', hi: 'एकविमीय प्रत्यास्थ संघट्ट' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A sphere of mass $2\\text{ kg}$ moving with speed $6\\text{ m/s}$ collides head-on and elastically with an identical sphere of mass $2\\text{ kg}$ initially at rest. The velocities of the first and second spheres immediately after collision are respectively:',
      hi: '$2\\text{ kg}$ द्रव्यमान का गोला $6\\text{ m/s}$ से चलते हुए विराम में रखे समान $2\\text{ kg}$ गोले से सम्मुख प्रत्यास्थ टक्कर करता है। टक्कर के तुरंत बाद दोनों के वेग क्रमशः होंगे:',
    },
    options: {
      en: ['$3\\text{ m/s},\\; 3\\text{ m/s}$', '$6\\text{ m/s},\\; 0\\text{ m/s}$', '$0\\text{ m/s},\\; 6\\text{ m/s}$', '$-6\\text{ m/s},\\; 0\\text{ m/s}$'],
      hi: ['$3\\text{ m/s},\\; 3\\text{ m/s}$', '$6\\text{ m/s},\\; 0\\text{ m/s}$', '$0\\text{ m/s},\\; 6\\text{ m/s}$', '$-6\\text{ m/s},\\; 0\\text{ m/s}$'],
    },
    correctIndex: 2,
    solution: {
      en: 'In a head-on elastic collision ($e = 1$) between two bodies of equal mass, they exchange velocities: $v_1\' = u_2 = 0\\text{ m/s}$ and $v_2\' = u_1 = 6\\text{ m/s}$.',
      hi: 'समान द्रव्यमानों के 1D प्रत्यास्थ संघट्ट में वेग आपस में बदल जाते हैं, अतः $v_1\' = 0\\text{ m/s},\\; v_2\' = 6\\text{ m/s}$।',
    },
    formulaUsedText: 'm₁ = m₂, e = 1 => v₁\' = u₂, v₂\' = u₁',
    formulaUsedIds: ['f-04-06'],
  },
  {
    id: 'prac-05-03',
    chapterId: 'unit-05',
    topic: { en: 'Conservation of Angular Momentum', hi: 'कोणीय संवेग संरक्षण' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A horizontal disc of moment of inertia $I$ rotates freely about its vertical axis with angular speed $12\\text{ rad/s}$. A stationary coaxial disc of moment of inertia $2I$ is gently dropped onto it so both rotate together. The final common angular speed is:',
      hi: '$I$ जड़त्व आघूर्ण की क्षैतिज चकती $12\\text{ rad/s}$ से घूम रही है। इस पर $2I$ जड़त्व आघूर्ण की एक स्थिर समाक्ष चकती धीरे से रख दी जाती है। दोनों की उभयनिष्ठ कोणीय चाल होगी:',
    },
    options: {
      en: ['$3\\text{ rad/s}$', '$4\\text{ rad/s}$', '$6\\text{ rad/s}$', '$8\\text{ rad/s}$'],
      hi: ['$3\\text{ rad/s}$', '$4\\text{ rad/s}$', '$6\\text{ rad/s}$', '$8\\text{ rad/s}$'],
    },
    correctIndex: 1,
    solution: {
      en: 'With no external torque, angular momentum is conserved: $I\\omega_0 = (I + 2I)\\omega \\implies I(12) = 3I\\omega \\implies \\omega = 4\\text{ rad/s}$.',
      hi: 'बाह्य बल आघूर्ण शून्य होने से $I \\times 12 = (I + 2I)\\omega \\implies \\omega = 4\\text{ rad/s}$।',
    },
    formulaUsedText: 'I₁ω₁ = (I₁ + I₂)ω',
    formulaUsedIds: ['f-05-05'],
  },
  {
    id: 'prac-05-04',
    chapterId: 'unit-05',
    topic: { en: 'Pure Rolling Kinetic Energy', hi: 'शुद्ध लोटनिक गतिज ऊर्जा' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'For a solid sphere rolling without slipping on a horizontal surface, the ratio of its rotational kinetic energy to its total kinetic energy is:',
      hi: 'क्षैतिज तल पर बिना फिसले शुद्ध लोटनिक गति करते हुए ठोस गोले की घूर्णन गतिज ऊर्जा और कुल गतिज ऊर्जा का अनुपात है:',
    },
    options: {
      en: ['$2/5$', '$2/7$', '$5/7$', '$1/3$'],
      hi: ['$2/5$', '$2/7$', '$5/7$', '$1/3$'],
    },
    correctIndex: 1,
    solution: {
      en: 'For a solid sphere, $\\beta = I/(MR^2) = 2/5$. In pure rolling, $\\frac{K_{\\text{rot}}}{K_{\\text{total}}} = \\frac{\\beta}{1 + \\beta} = \\frac{2/5}{1 + 2/5} = \\frac{2}{7}$.',
      hi: 'ठोस गोले हेतु $\\beta = 2/5$, अतः $\\frac{K_{\\text{rot}}}{K_{\\text{total}}} = \\frac{2/5}{1 + 2/5} = \\frac{2}{7}$।',
    },
    formulaUsedText: 'K_rot / K_tot = β / (1 + β)',
    formulaUsedIds: ['f-05-07'],
  },
  {
    id: 'prac-06-03',
    chapterId: 'unit-06',
    topic: { en: 'Variation of g with Altitude & Depth', hi: 'ऊँचाई व गहराई से g में परिवर्तन' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'At what depth $d$ below the Earth’s surface (radius $R$) is the acceleration due to gravity equal to its value at height $h = R$ above the Earth’s surface?',
      hi: 'पृथ्वी की सतह के नीचे किस गहराई $d$ पर गुरुत्वीय त्वरण का मान, पृथ्वी सतह से $h = R$ ऊँचाई पर स्थित मान के बराबर होगा ($R =$ पृथ्वी त्रिज्या)?',
    },
    options: {
      en: ['$R/4$', '$R/2$', '$3R/4$', '$R/8$'],
      hi: ['$R/4$', '$R/2$', '$3R/4$', '$R/8$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Since $h = R$ is not small, use exact altitude formula: $g_h = \\frac{gR^2}{(R + R)^2} = \\frac{g}{4}$. Equating to depth formula $g_d = g\\left(1 - \\frac{d}{R}\\right) = \\frac{g}{4} \\implies \\frac{d}{R} = \\frac{3}{4} \\implies d = \\frac{3R}{4}$.',
      hi: '$h = R$ बड़ा होने से $g_h = \\frac{gR^2}{(2R)^2} = \\frac{g}{4}$। गहराई के लिए $g(1 - d/R) = g/4 \\implies d = 3R/4$।',
    },
    formulaUsedText: 'g_h = gR²/(R+h)²; g_d = g(1 - d/R)',
    formulaUsedIds: ['f-06-02'],
  },
  {
    id: 'prac-06-04',
    chapterId: 'unit-06',
    topic: { en: 'Kepler’s Third Law', hi: 'केप्लर का तृतीय नियम' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'If the mean orbital radius of a satellite around a planet is made $4$ times its initial radius, its time period of revolution will become:',
      hi: 'यदि किसी उपग्रह की कक्षीय त्रिज्या पहले से $4$ गुना कर दी जाए, तो उसका परिक्रमण काल कितने गुना हो जाएगा?',
    },
    options: {
      en: ['$4$ times', '$8$ times', '$16$ times', '$2$ times'],
      hi: ['$4$ गुना', '$8$ गुना', '$16$ गुना', '$2$ गुना'],
    },
    correctIndex: 1,
    solution: {
      en: 'By Kepler’s Third Law, $T^2 \\propto r^3 \\implies \\frac{T_2}{T_1} = \\left(\\frac{4r}{r}\\right)^{3/2} = 4^{3/2} = 8$.',
      hi: 'केप्लर के तृतीय नियम $T^2 \\propto r^3$ से $T_2/T_1 = (4)^{3/2} = 8$ गुना।',
    },
    formulaUsedText: 'T² ∝ r³',
    formulaUsedIds: ['f-06-03'],
  },
  {
    id: 'prac-07-03',
    chapterId: 'unit-07',
    topic: { en: 'Elasticity & Young’s Modulus', hi: 'प्रत्यास्थता व यंग गुणांक' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Two wires of the same material have lengths in the ratio $1 : 2$ and radii in the ratio $2 : 1$. When stretched by the same longitudinal force, the ratio of their elongations $\\Delta L_1 : \\Delta L_2$ is:',
      hi: 'एक ही पदार्थ के दो तारों की लंबाइयों का अनुपात $1 : 2$ तथा त्रिज्याओं का अनुपात $2 : 1$ है। समान बल से खींचने पर उनके विस्तारों का अनुपात $\\Delta L_1 : \\Delta L_2$ होगा:',
    },
    options: {
      en: ['$1 : 2$', '$1 : 4$', '$1 : 8$', '$2 : 1$'],
      hi: ['$1 : 2$', '$1 : 4$', '$1 : 8$', '$2 : 1$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Elongation $\\Delta L = \\frac{F L}{\\pi r^2 Y}$. For same $F$ and $Y$, $\\Delta L \\propto \\frac{L}{r^2}$. Thus $\\frac{\\Delta L_1}{\\Delta L_2} = \\left(\\frac{L_1}{L_2}\\right)\\left(\\frac{r_2}{r_1}\\right)^2 = \\frac{1}{2} \\times \\left(\\frac{1}{2}\\right)^2 = \\frac{1}{8}$.',
      hi: '$\\Delta L \\propto \\frac{L}{r^2}$, अतः $\\frac{\\Delta L_1}{\\Delta L_2} = \\frac{1}{2} \\times \\left(\\frac{1}{2}\\right)^2 = 1 : 8$।',
    },
    formulaUsedText: 'ΔL = FL / (πr²Y)',
    formulaUsedIds: ['f-07-01'],
  },
  {
    id: 'prac-07-04',
    chapterId: 'unit-07',
    topic: { en: 'Thermal Conduction', hi: 'ऊष्मा चालन' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'Two slabs of identical length and cross-sectional area with thermal conductivities $K$ and $2K$ are joined in series across a fixed temperature difference. The effective thermal conductivity of the series combination is:',
      hi: 'समान लंबाई और अनुप्रस्थ-काट क्षेत्रफल वाली $K$ व $2K$ ऊष्मीय चालकता की दो पट्टियाँ श्रेणीक्रम में जोड़ी गई हैं। संयोजन की तुल्य ऊष्मीय चालकता है:',
    },
    options: {
      en: ['$\\frac{3K}{2}$', '$\\frac{4K}{3}$', '$\\frac{2K}{3}$', '$3K$'],
      hi: ['$\\frac{3K}{2}$', '$\\frac{4K}{3}$', '$\\frac{2K}{3}$', '$3K$'],
    },
    correctIndex: 1,
    solution: {
      en: 'For equal-length slabs in series, $K_{\\text{eq}} = \\frac{2 K_1 K_2}{K_1 + K_2} = \\frac{2(K)(2K)}{K + 2K} = \\frac{4K}{3}$.',
      hi: 'समान लंबाई के श्रेणी संयोजन हेतु $K_{\\text{eq}} = \\frac{2K(2K)}{3K} = \\frac{4K}{3}$।',
    },
    formulaUsedText: 'K_series = 2 K₁ K₂ / (K₁ + K₂)',
    formulaUsedIds: ['f-07-06'],
  },
  {
    id: 'prac-08-03',
    chapterId: 'unit-08',
    topic: { en: 'Mayer’s Formula & Specific Heats', hi: 'मेयर सूत्र व विशिष्ट ऊष्माएँ' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'For an ideal gas having adiabatic ratio $\\gamma = C_P/C_V = 1.4$, the molar specific heat at constant volume $C_V$ is:',
      hi: 'यदि किसी आदर्श गैस के लिए $\\gamma = C_P/C_V = 1.4$ है, तो नियत आयतन पर मोलर विशिष्ट ऊष्मा $C_V$ का मान है:',
    },
    options: {
      en: ['$1.5R$', '$2.0R$', '$2.5R$', '$3.5R$'],
      hi: ['$1.5R$', '$2.0R$', '$2.5R$', '$3.5R$'],
    },
    correctIndex: 2,
    solution: {
      en: 'Using Mayer’s relation, $C_V = \\frac{R}{\\gamma - 1} = \\frac{R}{1.4 - 1} = \\frac{R}{0.4} = 2.5R$.',
      hi: '$C_V = \\frac{R}{\\gamma - 1} = \\frac{R}{0.4} = 2.5R$।',
    },
    formulaUsedText: 'C_V = R / (γ - 1)',
    formulaUsedIds: ['f-08-04'],
  },
  {
    id: 'prac-08-04',
    chapterId: 'unit-08',
    topic: { en: 'Polytropic Processes', hi: 'पॉलीट्रॉपिक प्रक्रम' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'One mole of a monoatomic ideal gas undergoes a thermodynamic process obeying $PV^2 = \\text{constant}$. The molar specific heat of the gas for this process is:',
      hi: 'एक मोल एकपरमाणुक आदर्श गैस प्रक्रम $PV^2 = \\text{नियतांक}$ से गुजरती है। इस प्रक्रम में गैस की मोलर विशिष्ट ऊष्मा है:',
    },
    options: {
      en: ['$R/2$', '$3R/2$', '$5R/2$', '$2R$'],
      hi: ['$R/2$', '$3R/2$', '$5R/2$', '$2R$'],
    },
    correctIndex: 0,
    solution: {
      en: 'For polytropic process $PV^x = \\text{const}$, molar heat capacity $C = C_V + \\frac{R}{1 - x}$. Here $x = 2$ and monoatomic $C_V = \\frac{3}{2}R$, so $C = \\frac{3}{2}R + \\frac{R}{1 - 2} = \\frac{R}{2}$.',
      hi: 'पॉलीट्रॉपिक सूत्र $C = C_V + \\frac{R}{1-x}$ में $x=2, C_V = \\frac{3R}{2}$ रखने पर $C = \\frac{3R}{2} - R = \\frac{R}{2}$।',
    },
    formulaUsedText: 'C = C_V + R / (1 - x)',
    formulaUsedIds: ['f-08-05'],
  },
  {
    id: 'prac-09-03',
    chapterId: 'unit-09',
    topic: { en: 'Equipartition & Gas Mixtures', hi: 'समविभाजन व गैस मिश्रण' },
    difficulty: 'medium',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: '$2\\text{ moles}$ of a monoatomic ideal gas ($C_V = 1.5R$) are mixed with $2\\text{ moles}$ of a diatomic rigid-rotor gas ($C_V = 2.5R$). The adiabatic exponent $\\gamma_{\\text{mix}}$ of the mixture is:',
      hi: '$2\\text{ मोल}$ एकपरमाणुक गैस ($C_V = 1.5R$) को $2\\text{ मोल}$ द्विपरमाणुक गैस ($C_V = 2.5R$) में मिलाया गया है। मिश्रण का $\\gamma_{\\text{mix}}$ है:',
    },
    options: {
      en: ['$1.4$', '$1.5$', '$1.67$', '$1.33$'],
      hi: ['$1.4$', '$1.5$', '$1.67$', '$1.33$'],
    },
    correctIndex: 1,
    solution: {
      en: '$C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2} = \\frac{2(1.5R) + 2(2.5R)}{4} = 2R$. Then $C_{P,\\text{mix}} = C_{V,\\text{mix}} + R = 3R$, so $\\gamma_{\\text{mix}} = \\frac{3R}{2R} = 1.5$.',
      hi: '$C_{V,\\text{mix}} = \\frac{2(1.5R) + 2(2.5R)}{4} = 2R$ तथा $C_{P,\\text{mix}} = 3R$, अतः $\\gamma_{\\text{mix}} = 3/2 = 1.5$।',
    },
    formulaUsedText: 'γ_mix = (C_V,mix + R) / C_V,mix',
    formulaUsedIds: ['f-09-03'],
  },
  {
    id: 'prac-10-03',
    chapterId: 'unit-10',
    topic: { en: 'SHM Kinematics', hi: 'SHM गतिकी' },
    difficulty: 'easy',
    category: 'practice',
    sourceAttribution: 'Original NEET-Pattern Practice Question',
    question: {
      en: 'A particle executes SHM with amplitude $4\\text{ cm}$ and angular frequency $5\\text{ rad/s}$. Its maximum speed and maximum acceleration are respectively:',
      hi: 'एक कण $4\\text{ cm}$ आयाम व $5\\text{ rad/s}$ कोणीय आवृत्ति से SHM करता है। इसकी अधिकतम चाल तथा अधिकतम त्वरण क्रमशः हैं:',
    },
    options: {
      en: [
        '$0.2\\text{ m/s},\\; 1.0\\text{ m/s}^2$',
        '$0.4\\text{ m/s},\\; 2.0\\text{ m/s}^2$',
        '$2.0\\text{ m/s},\\; 1.0\\text{ m/s}^2$',
        '$0.2\\text{ m/s},\\; 0.5\\text{ m/s}^2$',
      ],
      hi: [
        '$0.2\\text{ m/s},\\; 1.0\\text{ m/s}^2$',
        '$0.4\\text{ m/s},\\; 2.0\\text{ m/s}^2$',
        '$2.0\\text{ m/s},\\; 1.0\\text{ m/s}^2$',
        '$0.2\\text{ m/s},\\; 0.5\\text{ m/s}^2$',
      ],
    },
    correctIndex: 0,
    solution: {
      en: 'Converting $A = 0.04\\text{ m}$: $v_{\\max} = \\omega A = 5 \\times 0.04 = 0.2\\text{ m/s}$ and $a_{\\max} = \\omega^2 A = 25 \\times 0.04 = 1.0\\text{ m/s}^2$.',
      hi: '$A = 0.04\\text{ m}$ से $v_{\\max} = 5 \\times 0.04 = 0.2\\text{ m/s}$ तथा $a_{\\max} = 25 \\times 0.04 = 1.0\\text{ m/s}^2$।',
    },
    formulaUsedText: 'v_max = ωA; a_max = ω²A',
    formulaUsedIds: ['f-10-01'],
  },
];
