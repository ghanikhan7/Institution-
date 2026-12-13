import type { LocalizedText } from "@/config/site";

export type SubjectCategory = "all" | "stem" | "languages" | "exam-prep";

export interface SubjectCourse {
  id: string;
  category: Exclude<SubjectCategory, "all">;
  code: string;
  name: LocalizedText;
  levels: LocalizedText;
  summary: LocalizedText;
  keyTopics: LocalizedText[];
  format: LocalizedText;
}

export const subjectCategories: {
  id: SubjectCategory;
  label: LocalizedText;
}[] = [
  { id: "all", label: { en: "All Subjects", ar: "جميع المواد" } },
  { id: "stem", label: { en: "Mathematics & Sciences", ar: "الرياضيات والعلوم" } },
  { id: "languages", label: { en: "English & Literacy", ar: "اللغة الإنجليزية" } },
  {
    id: "exam-prep",
    label: { en: "Competitive Exams", ar: "الاختبارات التنافسية" },
  },
];

export const subjectCourses: SubjectCourse[] = [
  {
    id: "mathematics",
    category: "stem",
    code: "MTH",
    name: { en: "Mathematics", ar: "الرياضيات" },
    levels: { en: "Classes 1 – 12", ar: "الصفوف 1 – 12" },
    summary: {
      en: "From foundational numeracy and algebraic fluency to trigonometry, vectors, statistics, and differential calculus.",
      ar: "من الحساب التأسيسي وإتقان الجبر وصولاً إلى حساب المثلثات والمتجهات والإحصاء والتفاضل والتكامل.",
    },
    keyTopics: [
      { en: "Algebra & Functions", ar: "الجبر والدوال" },
      { en: "Geometry & Trigonometry", ar: "الهندسة وحساب المثلثات" },
      { en: "Calculus & Statistics", ar: "التفاضل والتكامل والإحصاء" },
    ],
    format: {
      en: "Small-group seminar + guided problem sets",
      ar: "حلقات دراسية صغيرة + تمارين تطبيقية موجهة",
    },
  },
  {
    id: "science",
    category: "stem",
    code: "SCI",
    name: { en: "General Science", ar: "العلوم العامة" },
    levels: { en: "Classes 1 – 8", ar: "الصفوف 1 – 8" },
    summary: {
      en: "Inquiry-led physical, earth, and life sciences building strong observation skills and scientific vocabulary early.",
      ar: "علوم فيزيائية وبيئية وحياتية قائمة على الاستقصاء لتعزيز الملاحظة العلمية والمصطلحات الدقيقة مبكراً.",
    },
    keyTopics: [
      { en: "Matter & Energy", ar: "المادة والطاقة" },
      { en: "Living Systems", ar: "الأنظمة الحية" },
      { en: "Scientific Method", ar: "المنهج العلمي والتجريب" },
    ],
    format: {
      en: "Interactive demonstrations + concept journals",
      ar: "عروض توضيحية تفاعلية + دفاتر مفاهيم علمية",
    },
  },
  {
    id: "physics",
    category: "stem",
    code: "PHY",
    name: { en: "Physics", ar: "الفيزياء" },
    levels: { en: "Classes 9 – 12", ar: "الصفوف 9 – 12" },
    summary: {
      en: "Rigorous treatment of kinematics, Newtonian mechanics, waves, electricity, magnetism, and modern physics problem-solving.",
      ar: "معالجة علمية دقيقة للحركة والميكانيكا النيوتنية والموجات والكهرباء والمغناطيسية والفيزياء الحديثة.",
    },
    keyTopics: [
      { en: "Mechanics & Dynamics", ar: "الميكانيكا والديناميكا" },
      { en: "Electricity & Fields", ar: "الكهرباء والمجالات" },
      { en: "Waves & Optics", ar: "الموجات والبصريات" },
    ],
    format: {
      en: "Concept derivation + numerical workshops",
      ar: "استنتاج القوانين + ورش حل المسائل العددية",
    },
  },
  {
    id: "chemistry",
    category: "stem",
    code: "CHM",
    name: { en: "Chemistry", ar: "الكيمياء" },
    levels: { en: "Classes 9 – 12", ar: "الصفوف 9 – 12" },
    summary: {
      en: "Clear mastery of atomic structure, bonding, stoichiometry, thermodynamics, equilibrium, and organic reaction pathways.",
      ar: "إتقان منهجي للبنية الذرية والروابط والحسابات الكيميائية والديناميكا الحرارية والاتزان والكيمياء العضوية.",
    },
    keyTopics: [
      { en: "Stoichiometry & Bonding", ar: "الحسابات الكيميائية والروابط" },
      { en: "Equilibrium & Kinetics", ar: "الاتزان والحركية الكيميائية" },
      { en: "Organic Chemistry", ar: "الكيمياء العضوية" },
    ],
    format: {
      en: "Visual molecular models + lab-aligned drills",
      ar: "نماذج جزيئية بصرية + تدريبات مرتبطة بالمختبر",
    },
  },
  {
    id: "biology",
    category: "stem",
    code: "BIO",
    name: { en: "Biology", ar: "الأحياء" },
    levels: { en: "Classes 9 – 12", ar: "الصفوف 9 – 12" },
    summary: {
      en: "Structured cellular biology, human physiology, genetics, and ecology taught with diagram mastery and precise terminology.",
      ar: "دراسة منظمة لبيولوجيا الخلية ووظائف الأعضاء والوراثة والبيئة مع التركيز على الرسوم التوضيحية والمصطلحات الدقيقة.",
    },
    keyTopics: [
      { en: "Cell Biology & Genetics", ar: "بيولوجيا الخلية والوراثة" },
      { en: "Human Physiology", ar: "فسيولوجيا جسم الإنسان" },
      { en: "Structured Exam Answers", ar: "صياغة الإجابات العلمية الدقيقة" },
    ],
    format: {
      en: "Annotated diagrams + structured recall checks",
      ar: "مخططات مشروحة + اختبارات استيعاب منظمة",
    },
  },
  {
    id: "english",
    category: "languages",
    code: "ENG",
    name: { en: "English Language & Academic Writing", ar: "اللغة الإنجليزية والكتابة الأكاديمية" },
    levels: { en: "Classes 1 – 12", ar: "الصفوف 1 – 12" },
    summary: {
      en: "Precision grammar, critical reading comprehension, essay architecture, and spoken academic articulation.",
      ar: "إتقان القواعد، والفهم القرائي النقدي، وبناء المقالات الأكاديمية، والتعبير الشفهي الواضح.",
    },
    keyTopics: [
      { en: "Reading Comprehension", ar: "الفهم القرائي والتحليل" },
      { en: "Essay & Report Writing", ar: "كتابة المقالات والتقارير" },
      { en: "Grammar & Vocabulary", ar: "القواعد والمفردات الأكاديمية" },
    ],
    format: {
      en: "Text workshops + annotated essay feedback",
      ar: "ورش تحليل نصوص + تصحيح تفصيلي للمقالات",
    },
  },
  {
    id: "competitive-prep",
    category: "exam-prep",
    code: "EXM",
    name: { en: "Competitive Exam Preparation", ar: "التحضير للاختبارات التنافسية" },
    levels: { en: "Classes 10 – 12", ar: "الصفوف 10 – 12" },
    summary: {
      en: "Focused quantitative, verbal, and subject-achievement coaching with weekly timed simulations and diagnostic pacing charts.",
      ar: "تدريب مكثف على المهارات الكمية واللفظية والتحصيل العلمي مع اختبارات محاكاة أسبوعية وتحليل دقيق للأداء.",
    },
    keyTopics: [
      { en: "Quantitative Speed Drills", ar: "تدريبات السرعة الكمية" },
      { en: "Verbal Logic & Passages", ar: "المنطق اللفظي والقطع القرائية" },
      { en: "Timed Mock Simulations", ar: "اختبارات محاكاة زمنية كاملة" },
    ],
    format: {
      en: "Diagnostic baseline + weekly timed mocks",
      ar: "تقييم تشخيصي أولي + محاكاة أسبوعية موقوتة",
    },
  },
];
