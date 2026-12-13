import type { LocalizedText } from "@/config/site";

export type ProgrammeStage =
  | "all"
  | "primary"
  | "middle"
  | "secondary"
  | "intermediate"
  | "exam-prep";

export interface Programme {
  id: string;
  stage: Exclude<ProgrammeStage, "all">;
  code: string;
  title: LocalizedText;
  gradeRange: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  weeklyHours: LocalizedText;
  classSize: LocalizedText;
  assessmentCadence: LocalizedText;
  subjectsIncluded: LocalizedText[];
  outcomes: LocalizedText[];
}

export const programmeFilters: { id: ProgrammeStage; label: LocalizedText }[] = [
  { id: "all", label: { en: "All Programmes", ar: "جميع البرامج" } },
  { id: "primary", label: { en: "Primary (1–5)", ar: "الابتدائية (1–5)" } },
  { id: "middle", label: { en: "Middle (6–8)", ar: "المتوسطة (6–8)" } },
  { id: "secondary", label: { en: "Secondary (9–10)", ar: "الثانوية (9–10)" } },
  {
    id: "intermediate",
    label: { en: "Intermediate (11–12)", ar: "المرحلة العليا (11–12)" },
  },
  {
    id: "exam-prep",
    label: { en: "Exam Preparation", ar: "التحضير للاختبارات" },
  },
];

export const programmes: Programme[] = [
  {
    id: "primary-foundation",
    stage: "primary",
    code: "BP-01",
    title: {
      en: "Primary Education Foundation",
      ar: "برنامج التأسيس للمرحلة الابتدائية",
    },
    gradeRange: {
      en: "Classes 1 – 5",
      ar: "الصفوف 1 – 5",
    },
    summary: {
      en: "Building fluent numeracy, reading comprehension, scientific curiosity, and disciplined study habits in warm, small-group classrooms.",
      ar: "بناء مهارات الحساب والفهم القرائي والفضول العلمي وعادات الدراسة المنظمة داخل فصول صغيرة ومشجعة.",
    },
    description: {
      en: "Designed for young learners across national and international curricula in Riyadh, our Primary Foundation programme focuses on conceptual clarity rather than rote memorisation. Students master arithmetic reasoning, structured English literacy, and introductory science through guided workbooks and hands-on exercises.",
      ar: "صُمم هذا البرنامج لطلاب المرحلة الابتدائية في المدارس الوطنية والدولية بالرياض، ويركز على الفهم العميق للمفاهيم بدلاً من الحفظ الآلي. يتقن الطالب التفكير الحسابي، والقراءة والكتابة باللغة الإنجليزية، ومبادئ العلوم عبر كراسات تدريبية موجهة وأنشطة تطبيقية.",
    },
    image: "/images/programme-primary.jpg",
    imageAlt: {
      en: "Primary school student working through a workbook with a teacher",
      ar: "طالب في المرحلة الابتدائية يتعلم عبر كتاب تدريبي بإشراف معلم",
    },
    weeklyHours: {
      en: "6 Hours / Week",
      ar: "6 ساعات أسبوعياً",
    },
    classSize: {
      en: "Max 8 Students",
      ar: "حد أقصى 8 طلاب",
    },
    assessmentCadence: {
      en: "Bi-weekly Mastery Checkpoints",
      ar: "تقييمات إتقان كل أسبوعين",
    },
    subjectsIncluded: [
      { en: "Core Mathematics", ar: "الرياضيات التأسيسية" },
      { en: "General Science", ar: "العلوم العامة" },
      { en: "English Literacy", ar: "اللغة الإنجليزية والقراءة" },
      { en: "Study Habits Lab", ar: "مهارات تنظيم الدراسة" },
    ],
    outcomes: [
      {
        en: "Confident mental arithmetic and multi-step word problem reasoning",
        ar: "إتقان الحساب الذهني وحل المسائل الكلامية متعددة الخطوات بثقة",
      },
      {
        en: "Strong reading comprehension, grammar accuracy, and paragraph writing",
        ar: "تطوير الفهم القرائي ودقة القواعد والكتابة المنظمة",
      },
      {
        en: "Consistent homework independence and monthly parent progress reviews",
        ar: "بناء الاستقلالية في أداء الواجبات مع تقارير شهرية لأولياء الأمور",
      },
    ],
  },
  {
    id: "middle-school-bridge",
    stage: "middle",
    code: "BP-02",
    title: {
      en: "Middle School Academic Bridge",
      ar: "برنامج الجسر الأكاديمي للمرحلة المتوسطة",
    },
    gradeRange: {
      en: "Classes 6 – 8",
      ar: "الصفوف 6 – 8",
    },
    summary: {
      en: "Structured transition into pre-algebra, foundational physics, chemistry, biology, and analytical English writing.",
      ar: "انتقال منهجي إلى ما قبل الجبر ومبادئ الفيزياء والكيمياء والأحياء والكتابة التحليلية باللغة الإنجليزية.",
    },
    description: {
      en: "Middle school is where academic gaps quietly form—or where lifelong mastery begins. BrightPath's Middle School Bridge strengthens algebraic thinking, introduces laboratory-grounded sciences, and trains students to structure clear written responses ahead of secondary board examinations.",
      ar: "تمثل المرحلة المتوسطة نقطة التحول الحقيقية في المسار الدراسي. يعمل برنامج الجسر الأكاديمي على ترسيخ التفكير الجبري وتقديم العلوم بأسلوب تطبيقي وتدريب الطلاب على صياغة الإجابات التحليلية المنظمة استعداداً للمرحلة الثانوية.",
    },
    image: "/images/programme-middle.jpg",
    imageAlt: {
      en: "Middle school students collaborating with a teacher in a sunlit classroom",
      ar: "طلاب المرحلة المتوسطة يتفاعلون مع المعلم في فصل دراسي مضيء",
    },
    weeklyHours: {
      en: "8 Hours / Week",
      ar: "8 ساعات أسبوعياً",
    },
    classSize: {
      en: "Max 10 Students",
      ar: "حد أقصى 10 طلاب",
    },
    assessmentCadence: {
      en: "Weekly Topic Quizzes & Term Mocks",
      ar: "اختبارات أسبوعية واختبارات تجريبية فصلية",
    },
    subjectsIncluded: [
      { en: "Pre-Algebra & Geometry", ar: "ما قبل الجبر والهندسة" },
      { en: "Integrated Sciences", ar: "العلوم المتكاملة" },
      { en: "Academic English", ar: "اللغة الإنجليزية الأكاديمية" },
      { en: "Analytical Reasoning", ar: "التفكير التحليلي" },
    ],
    outcomes: [
      {
        en: "Fluency in linear equations, ratios, geometry proofs, and data interpretation",
        ar: "التمكن من المعادلات الخطية والنسب والبراهين الهندسية وتحليل البيانات",
      },
      {
        en: "Early conceptual command of forces, atomic structure, and cell biology",
        ar: "فهم مبكر ومنهجي للقوى والبنية الذرية وبيولوجيا الخلية",
      },
      {
        en: "Disciplined note-taking and structured exam time-management habits",
        ar: "اكتساب مهارات تدوين الملاحظات وإدارة وقت الاختبار بكفاءة",
      },
    ],
  },
  {
    id: "secondary-board-track",
    stage: "secondary",
    code: "BP-03",
    title: {
      en: "Secondary Education Mastery",
      ar: "برنامج الإتقان للمرحلة الثانوية (الصفان 9–10)",
    },
    gradeRange: {
      en: "Classes 9 – 10",
      ar: "الصفان 9 – 10",
    },
    summary: {
      en: "Rigorous subject-specialist instruction in Mathematics, Physics, Chemistry, Biology, and English aligned with international and national standards.",
      ar: "تدريس متخصص ومكثف في الرياضيات والفيزياء والكيمياء والأحياء واللغة الإنجليزية وفق معايير المناهج الوطنية والدولية.",
    },
    description: {
      en: "Led by dedicated subject specialists, our Secondary Education Mastery programme prepares Classes 9 and 10 students for high-stakes term and international-curriculum examinations. Every module combines deep theoretical explanation, worked past-paper problem sets, and individual error-analysis clinics.",
      ar: "يُقدم البرنامج بإشراف معلمين متخصصين لكل مادة لإعداد طلاب الصفين التاسع والعاشر للاختبارات الفصلية والدولية. يجمع كل محور دراسي بين الشرح النظري العميق وحل نماذج الأسئلة وتحليل الأخطاء الفردية لكل طالب.",
    },
    image: "/images/programme-secondary.jpg",
    imageAlt: {
      en: "Secondary students solving mathematics and physics equations with a mentor",
      ar: "طلاب المرحلة الثانوية يحلون مسائل الرياضيات والفيزياء بإشراف مرشد أكاديمي",
    },
    weeklyHours: {
      en: "10 Hours / Week",
      ar: "10 ساعات أسبوعياً",
    },
    classSize: {
      en: "Max 10 Students",
      ar: "حد أقصى 10 طلاب",
    },
    assessmentCadence: {
      en: "Timed Weekly Papers & Diagnostic Reports",
      ar: "اختبارات زمنية أسبوعية وتقارير تشخيصية",
    },
    subjectsIncluded: [
      { en: "Mathematics", ar: "الرياضيات" },
      { en: "Physics & Chemistry", ar: "الفيزياء والكيمياء" },
      { en: "Biology", ar: "الأحياء" },
      { en: "English Language", ar: "اللغة الإنجليزية" },
    ],
    outcomes: [
      {
        en: "Step-by-step command of quadratics, trigonometry, mechanics, and stoichiometry",
        ar: "إتقان المعادلات التربيعية وحساب المثلثات والميكانيكا والحسابات الكيميائية",
      },
      {
        en: "Systematic past-paper familiarity and examiner-rubric awareness",
        ar: "تعود منهجي على نماذج الاختبارات ومعايير التصحيح الأكاديمي",
      },
      {
        en: "Targeted remediation sessions for weak chapters before every exam window",
        ar: "جلسات علاجية مركزة للفصول التي تحتاج دعماً إضافياً قبل الاختبارات",
      },
    ],
  },
  {
    id: "intermediate-senior-track",
    stage: "intermediate",
    code: "BP-04",
    title: {
      en: "Intermediate & Pre-University Track",
      ar: "المسار الأكاديمي للمرحلة العليا وما قبل الجامعة",
    },
    gradeRange: {
      en: "Classes 11 – 12",
      ar: "الصفان 11 – 12",
    },
    summary: {
      en: "Advanced seminar-style coaching in Calculus, Physics, Organic Chemistry, Molecular Biology, and Academic English for university-bound seniors.",
      ar: "تدريب متقدم بأسلوب الحلقات الدراسية في التفاضل والتكامل والفيزياء والكيمياء العضوية والأحياء الجزيئية لطلاب المرحلة ما قبل الجامعية.",
    },
    description: {
      en: "Tailored for Classes 11 and 12 students aiming for competitive STEM, medical, and business university faculties, our Intermediate Track blends rigorous conceptual seminars with structured problem-solving workshops and one-to-one faculty office hours.",
      ar: "صُمم لطلاب الصفين الحادي عشر والثاني عشر الطامحين للالتحاق بالتخصصات الهندسية والطبية والإدارية، حيث يجمع بين الحلقات العلمية المتعمقة وورش حل المسائل المتقدمة والساعات المكتبية الفردية مع الأساتذة.",
    },
    image: "/images/programme-intermediate.jpg",
    imageAlt: {
      en: "Senior students studying advanced textbooks in a quiet academic library",
      ar: "طلاب المرحلة العليا يدرسون المراجع الأكاديمية في مكتبة هادئة",
    },
    weeklyHours: {
      en: "12 Hours / Week",
      ar: "12 ساعة أسبوعياً",
    },
    classSize: {
      en: "Max 8 Students",
      ar: "حد أقصى 8 طلاب",
    },
    assessmentCadence: {
      en: "Full-Length Mock Exams & Individual Debriefs",
      ar: "اختبارات محاكاة كاملة مع جلسات مراجعة فردية",
    },
    subjectsIncluded: [
      { en: "Calculus & Vectors", ar: "التفاضل والتكامل والمتجهات" },
      { en: "Advanced Physics", ar: "الفيزياء المتقدمة" },
      { en: "Chemistry & Biology", ar: "الكيمياء والأحياء المتقدمة" },
      { en: "Academic Writing", ar: "الكتابة الأكاديمية" },
    ],
    outcomes: [
      {
        en: "Deep analytical mastery across calculus, electromagnetism, and organic synthesis",
        ar: "تمكن تحليلي عميق في التفاضل والكهرومغناطيسية والكيمياء العضوية",
      },
      {
        en: "Structured revision plans mapped backward from final examination dates",
        ar: "خطط مراجعة زمنية منظمة ومجدولة حتى موعد الاختبارات النهائية",
      },
      {
        en: "University-ready independent research and quantitative problem-solving habits",
        ar: "جاهزية جامعية متكاملة في البحث المستقل وحل المسائل الكمية المعقدة",
      },
    ],
  },
  {
    id: "competitive-exam-prep",
    stage: "exam-prep",
    code: "BP-05",
    title: {
      en: "Competitive Exam Preparation",
      ar: "برنامج التحضير للاختبارات التنافسية والقبول",
    },
    gradeRange: {
      en: "Grades 10 – 12 & Graduates",
      ar: "الصفوف 10 – 12 والخريجون",
    },
    summary: {
      en: "Disciplined quantitative, verbal, and scientific readiness cohorts with timed diagnostics, strategy drills, and personalised pacing plans.",
      ar: "مجموعات تدريبية منظمة للمهارات الكمية واللفظية والعلمية مع اختبارات تشخيصية موقوتة واستراتيجيات حل سريعة وخطط متابعة فردية.",
    },
    description: {
      en: "Built for students preparing for national aptitude, scientific achievement, and international university admissions tests (such as Qudrat, Tahsili, and SAT-style quantitative/verbal formats). BrightPath focuses on diagnostic precision, speed-accuracy calibration, and realistic timed simulations—without making unverified score guarantees.",
      ar: "أُعد هذا البرنامج للطلاب المستعدين لاختبارات القدرات والتحصيلي واختبارات القبول الجامعي الدولية. يركز المسار على التشخيص الدقيق لمستوى الطالب، والموازنة بين السرعة والدقة، والمحاكاة الواقعية للوقت ضمن إطار تعليمي شفاف وموضوعي.",
    },
    image: "/images/methodology-teaching.jpg",
    imageAlt: {
      en: "Instructor guiding students through structured exam preparation",
      ar: "معلم يوجه الطلاب خلال جلسة تحضير منهجية للاختبارات",
    },
    weeklyHours: {
      en: "8 Hours / Week + Weekly Mock",
      ar: "8 ساعات أسبوعياً + اختبار محاكاة أسبوعي",
    },
    classSize: {
      en: "Max 10 Students",
      ar: "حد أقصى 10 طلاب",
    },
    assessmentCadence: {
      en: "Full Timed Diagnostics Every Saturday",
      ar: "اختبارات تشخيصية زمنية كاملة كل سبت",
    },
    subjectsIncluded: [
      { en: "Quantitative Reasoning", ar: "المهارات الكمية والرياضية" },
      { en: "Verbal & Reading Analysis", ar: "الاستيعاب اللفظي والقرائي" },
      { en: "Scientific Achievement", ar: "المراجعة العلمية الشاملة" },
      { en: "Timed Exam Strategy", ar: "استراتيجيات إدارة وقت الاختبار" },
    ],
    outcomes: [
      {
        en: "Measurable improvement in pacing under timed multiple-choice conditions",
        ar: "تحسن ملموس في إدارة الوقت ودقة الإجابة في الاختبارات الموقوتة",
      },
      {
        en: "Detailed error logs identifying conceptual vs. careless mistakes",
        ar: "سجل أخطاء تحليلي يميز بين الفجوات المفاهيمية وأخطاء التسرع",
      },
      {
        en: "Calm, repeatable exam-day execution built through realistic mock cycles",
        ar: "ثقة عالية وأداء متزن يوم الاختبار عبر دورات محاكاة واقعية متكررة",
      },
    ],
  },
];
