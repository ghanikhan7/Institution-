import type { LocalizedText } from "@/config/site";

export interface WhyChooseItem {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface MethodologyStep {
  id: string;
  step: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
}

export interface FacultyMember {
  id: string;
  name: LocalizedText;
  role: LocalizedText;
  department: LocalizedText;
  experience: LocalizedText;
  credentials: LocalizedText;
  bio: LocalizedText;
  image: string;
}

export interface IllustrativeMetric {
  id: string;
  value: LocalizedText;
  label: LocalizedText;
  note: LocalizedText;
}

export interface StudentStory {
  id: string;
  studentName: LocalizedText;
  track: LocalizedText;
  quote: LocalizedText;
  highlight: LocalizedText;
}

export interface CampusSpace {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface ClassScheduleBatch {
  id: string;
  stage: "primary" | "middle" | "secondary" | "intermediate" | "exam-prep";
  batchCode: string;
  programme: LocalizedText;
  days: LocalizedText;
  time: LocalizedText;
  mode: LocalizedText;
  seatsStatus: LocalizedText;
  statusTone: "open" | "limited";
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const whyChooseItems: WhyChooseItem[] = [
  {
    id: "small-cohorts",
    number: "01",
    title: {
      en: "Intentionally Small Cohorts",
      ar: "مجموعات دراسية صغيرة ومدروسة",
    },
    description: {
      en: "Capped at 8–10 students per seminar room so every question is heard and every notebook is reviewed directly by the instructor.",
      ar: "لا تتجاوز المجموعة 8 إلى 10 طلاب في القاعة لضمان سماع كل سؤال ومراجعة كراسات كل طالب بشكل مباشر.",
    },
  },
  {
    id: "subject-specialists",
    number: "02",
    title: {
      en: "Dedicated Subject Specialists",
      ar: "معلمون متخصصون لكل مادة",
    },
    description: {
      en: "Mathematics, Physics, Chemistry, Biology, and English are each led by educators trained specifically in their discipline.",
      ar: "يُدرس كل تخصص من الرياضيات والفيزياء والكيمياء والأحياء واللغة الإنجليزية على يد أستاذ متفرغ في مجاله.",
    },
  },
  {
    id: "diagnostic-clarity",
    number: "03",
    title: {
      en: "Diagnostic-First Placement",
      ar: "تقييم تشخيصي قبل الالتحاق",
    },
    description: {
      en: "Every student begins with an academic baseline review to identify hidden conceptual gaps before entering a cohort.",
      ar: "يبدأ كل طالب بتقييم تشخيصي شامل لتحديد الفجوات المفاهيمية بدقة قبل اختيار المسار والمجموعة المناسبة.",
    },
  },
  {
    id: "curriculum-alignment",
    number: "04",
    title: {
      en: "National & International Alignment",
      ar: "توافق مع المناهج الوطنية والدولية",
    },
    description: {
      en: "Structured cohorts tailored for Saudi national, British, and American curriculum students studying in Riyadh.",
      ar: "مسارات مرنة مصممة لطلاب المناهج الوطنية والبريطانية والأمريكية في مدينة الرياض.",
    },
  },
  {
    id: "parent-transparency",
    number: "05",
    title: {
      en: "Monthly Parent Briefings",
      ar: "تقارير شهرية شفافة لأولياء الأمور",
    },
    description: {
      en: "Clear, jargon-free monthly progress reports covering attendance, topic mastery, quiz trends, and next-month targets.",
      ar: "تقارير دورية واضحة توضح الحضور، ونسبة إتقان الدروس، وتطور الاختبارات، وأهداف الشهر القادم.",
    },
  },
  {
    id: "calm-environment",
    number: "06",
    title: {
      en: "Distraction-Free Study Spaces",
      ar: "بيئة تعليمية هادئة ومحفزة",
    },
    description: {
      en: "Quiet seminar rooms, a curated reference library, and supervised revision hours built for sustained academic concentration.",
      ar: "قاعات هادئة ومكتبة مرجعية وساعات مراجعة مشرف عليها صُممت لتعزيز التركيز العميق.",
    },
  },
];

export const methodologySteps: MethodologyStep[] = [
  {
    id: "diagnose",
    step: "01",
    title: { en: "Diagnostic Assessment", ar: "التقييم التشخيصي الدقيق" },
    subtitle: { en: "Map the foundation", ar: "قراءة نقطة البداية" },
    description: {
      en: "Before assigning homework or pacing, we evaluate prerequisite knowledge across core concepts to build an accurate learning roadmap.",
      ar: "قبل بدء الدروس، نقيس مستوى المتطلبات السابقة في المفاهيم الأساسية لوضع خطة تعلم واقعية ومخصصة.",
    },
  },
  {
    id: "instruct",
    step: "02",
    title: { en: "Concept-First Seminars", ar: "شرح مفاهيمي متعمق" },
    subtitle: { en: "Understand before memorising", ar: "الفهم قبل الحفظ" },
    description: {
      en: "Instructors derive principles clearly on the board, connecting theory to worked examples and encouraging active student reasoning.",
      ar: "يعرض الأساتذة القواعد والنظريات بأسلوب منطقي متدرج يربط المفهوم بالتطبيق العملي ويشرك الطالب في الاستنتاج.",
    },
  },
  {
    id: "practice",
    step: "03",
    title: { en: "Guided Problem Practice", ar: "تطبيق منهجي موجه" },
    subtitle: { en: "Turn clarity into fluency", ar: "تحويل الفهم إلى مهارة" },
    description: {
      en: "Graded problem sheets progress from foundational exercises to multi-step exam questions with immediate teacher feedback.",
      ar: "أوراق عمل متدرجة تبدأ بالتمارين الأساسية وتصل إلى مسائل الاختبارات المتقدمة مع تصحيح وتوجيه فوري.",
    },
  },
  {
    id: "review",
    step: "04",
    title: { en: "Timed Review & Mastery Loop", ar: "الاختبار الزمني والمراجعة" },
    subtitle: { en: "Close every gap early", ar: "معالجة الأخطاء مبكراً" },
    description: {
      en: "Regular timed assessments and individual error-review clinics ensure students enter major examinations calm, prepared, and self-assured.",
      ar: "اختبارات دورية موقوتة وجلسات مراجعة فردية للأخطاء تضمن دخول الطالب إلى الاختبارات النهائية بثقة وهدوء.",
    },
  },
];

export const facultyMembers: FacultyMember[] = [
  {
    id: "tariq-al-mansoor",
    name: { en: "Dr. Tariq Al-Mansoor", ar: "د. طارق المنصور" },
    role: {
      en: "Academic Director & Senior Physics Mentor",
      ar: "المدير الأكاديمي وكبير معلمي الفيزياء",
    },
    department: { en: "Physics & Curriculum", ar: "الفيزياء والمناهج" },
    experience: { en: "14 Years Teaching", ar: "14 عاماً خبرة تعليمية" },
    credentials: {
      en: "M.Sc. Applied Physics • Secondary & Pre-University Specialist",
      ar: "ماجستير الفيزياء التطبيقية • متخصص المرحلة الثانوية وما قبل الجامعة",
    },
    bio: {
      en: "Specialises in making mechanics, electromagnetism, and structured physics problem-solving intuitive for Classes 9–12 students.",
      ar: "متخصص في تبسيط الميكانيكا والكهرومغناطيسية وبناء منهجية واضحة لحل مسائل الفيزياء لطلاب الصفوف 9 إلى 12.",
    },
    image: "/images/faculty-1.jpg",
  },
  {
    id: "nadia-al-harbi",
    name: { en: "Prof. Nadia Al-Harbi", ar: "أ. نادية الحربي" },
    role: {
      en: "Head of Mathematics",
      ar: "رئيسة قسم الرياضيات",
    },
    department: { en: "Mathematics & Quantitative Prep", ar: "الرياضيات والقدرات الكمية" },
    experience: { en: "11 Years Teaching", ar: "11 عاماً خبرة تعليمية" },
    credentials: {
      en: "M.A. Mathematics Education • Algebra & Calculus Lead",
      ar: "ماجستير تعليم الرياضيات • قيادة مسار الجبر والتفاضل",
    },
    bio: {
      en: "Known for patient diagnostic mentoring that transforms math anxiety into structured algebraic and calculus fluency.",
      ar: "تتميز بأسلوب إرشادي هادئ يحول صعوبة الرياضيات إلى طلاقة منظمة في الجبر والتفاضل وحل المسائل الكمية.",
    },
    image: "/images/faculty-2.jpg",
  },
  {
    id: "omar-siddiqui",
    name: { en: "Dr. Omar Siddiqui", ar: "د. عمر صديقي" },
    role: {
      en: "Senior Chemistry & Sciences Lead",
      ar: "رئيس قسم الكيمياء والعلوم",
    },
    department: { en: "Chemistry & Biology", ar: "الكيمياء والأحياء" },
    experience: { en: "12 Years Teaching", ar: "12 عاماً خبرة تعليمية" },
    credentials: {
      en: "Ph.D. Chemical Sciences • Laboratory & Exam Prep Mentor",
      ar: "دكتوراه في العلوم الكيميائية • مرشد المختبرات والاختبارات العلمية",
    },
    bio: {
      en: "Guides secondary and intermediate cohorts through stoichiometry, organic mechanisms, and structured scientific writing.",
      ar: "يقود طلاب المرحلتين الثانوية والعليا نحو إتقان الحسابات الكيميائية والكيمياء العضوية وصياغة الإجابات العلمية.",
    },
    image: "/images/faculty-3.jpg",
  },
  {
    id: "sarah-mitchell",
    name: { en: "Sarah Mitchell", ar: "أ. سارة ميتشل" },
    role: {
      en: "Lead English & Academic Writing Specialist",
      ar: "رئيسة قسم اللغة الإنجليزية والكتابة الأكاديمية",
    },
    department: { en: "English & Verbal Reasoning", ar: "اللغة الإنجليزية والمهارات اللفظية" },
    experience: { en: "10 Years Teaching", ar: "10 أعوام خبرة تعليمية" },
    credentials: {
      en: "M.Ed. Literacy & Applied Linguistics • Primary to Senior Tracks",
      ar: "ماجستير التربية واللغويات التطبيقية • جميع المراحل الدراسية",
    },
    bio: {
      en: "Helps bilingual learners build confident reading comprehension, precise academic prose, and strong verbal reasoning.",
      ar: "تساعد الطلاب ثنائيي اللغة على تطوير الفهم القرائي العميق وكتابة المقالات الأكاديمية الدقيقة بثقة.",
    },
    image: "/images/faculty-4.jpg",
  },
];

export const illustrativeMetrics: IllustrativeMetric[] = [
  {
    id: "cohort-size",
    value: { en: "8–10", ar: "8–10" },
    label: { en: "Students per Seminar Group", ar: "طلاب في كل حلقة دراسية" },
    note: { en: "Target instructional ratio", ar: "الكثافة المستهدفة للفصل" },
  },
  {
    id: "subject-tracks",
    value: { en: "11+", ar: "+11" },
    label: { en: "Structured Academic Tracks", ar: "مساراً أكاديمياً منظماً" },
    note: { en: "Classes 1–12 & exam cohorts", ar: "من الصف 1 إلى 12 والاختبارات" },
  },
  {
    id: "weekly-clinics",
    value: { en: "Weekly", ar: "أسبوعياً" },
    label: { en: "Diagnostic & Feedback Cycles", ar: "تقييمات تشخيصية ومتابعة" },
    note: { en: "Tracked in monthly reports", ar: "موثقة في تقارير شهرية" },
  },
  {
    id: "sample-satisfaction",
    value: { en: "Illustrative", ar: "نموذج عرض" },
    label: { en: "Structured Progress Milestones", ar: "مؤشرات تقدم أكاديمي" },
    note: { en: "Sample demo showcase data", ar: "بيانات توضيحية للعرض" },
  },
];

export const studentStories: StudentStory[] = [
  {
    id: "story-1",
    studentName: { en: "Faisal A. (Illustrative Profile)", ar: "فيصل ع. (نموذج توضيحي)" },
    track: {
      en: "Secondary Mastery — Mathematics & Physics",
      ar: "برنامج المرحلة الثانوية — الرياضيات والفيزياء",
    },
    quote: {
      en: "Having a quiet seminar group of eight students changed how I approached physics. Instead of memorising formulas, Dr. Tariq showed us why each equation works and reviewed our mock papers line by line.",
      ar: "الدراسة ضمن مجموعة هادئة من ثمانية طلاب غيّرت طريقتي في فهم الفيزياء. بدلاً من حفظ القوانين، تعلمنا سبب عمل كل معادلة مع مراجعة دقيقة لكل اختبار تجريبي.",
    },
    highlight: {
      en: "Sample Outcome: Stronger term-exam consistency across Mechanics & Algebra",
      ar: "نتيجة توضيحية: استقرار ملحوظ في أداء اختبارات الميكانيكا والجبر",
    },
  },
  {
    id: "story-2",
    studentName: { en: "Lama K. (Illustrative Profile)", ar: "لمى خ. (نموذج توضيحي)" },
    track: {
      en: "Intermediate Track — Chemistry & Competitive Prep",
      ar: "المرحلة العليا — الكيمياء والتحضير للاختبارات",
    },
    quote: {
      en: "The Saturday timed diagnostics took away my exam anxiety. By the time school finals arrived, pacing through multi-step questions felt calm and familiar.",
      ar: "اختبارات المحاكاة الأسبوعية يوم السبت أزالت تماماً قلق الوقت أثناء الامتحان، وأصبح التعامل مع الأسئلة متعددة الخطوات أكثر هدوءاً وتنظيماً.",
    },
    highlight: {
      en: "Sample Outcome: Improved timed-section accuracy and study structure",
      ar: "نتيجة توضيحية: تحسن ملموس في دقة الإجابة وإدارة وقت الاختبار",
    },
  },
  {
    id: "story-3",
    studentName: { en: "Parent of Grade 7 Student (Illustrative)", ar: "ولي أمر طالب في الصف السابع (نموذج)" },
    track: {
      en: "Middle School Bridge — Core STEM & English",
      ar: "الجسر الأكاديمي — العلوم والرياضيات والإنجليزية",
    },
    quote: {
      en: "What stood out for our family was the monthly written progress briefing. We always knew which chapters our son had mastered and what the faculty was reinforcing next.",
      ar: "أكثر ما قدّرناه كأسرة هو التقرير الشهري المكتوب؛ كنا نعرف دائماً الدروس التي أتقنها ابننا والمهارات التي يعمل الأساتذة على تعزيزها في الشهر التالي.",
    },
    highlight: {
      en: "Sample Outcome: Independent homework routine & steady term progress",
      ar: "نتيجة توضيحية: استقلالية دراسية واضحة وتقدم فصلي متواصل",
    },
  },
];

export const campusSpaces: CampusSpace[] = [
  {
    id: "seminar-rooms",
    title: { en: "Sunlit Seminar Classrooms", ar: "قاعات الحلقات الدراسية المضيئة" },
    category: { en: "Instruction", ar: "التدريس" },
    description: {
      en: "Acoustically balanced small-group rooms designed for focused discussion and clear board visibility.",
      ar: "قاعات صغيرة مهيأة صوتياً وبصرياً للنقاش المركز ووضوح الشرح لجميع الطلاب.",
    },
    image: "/images/campus-seminar.jpg",
  },
  {
    id: "reference-library",
    title: { en: "Quiet Academic Library", ar: "المكتبة الأكاديمية الهادئة" },
    category: { en: "Independent Study", ar: "الدراسة المستقلة" },
    description: {
      en: "Curated curriculum texts, past-paper archives, and silent reading desks for supervised after-class revision.",
      ar: "مراجع منهجية منتقاة وأرشيف نماذج تدريبية ومقاعد قراءة هادئة للمراجعة بعد الحصص.",
    },
    image: "/images/campus-library.jpg",
  },
  {
    id: "science-studio",
    title: { en: "Science Demonstration Studio", ar: "استوديو التجارب والعروض العلمية" },
    category: { en: "Physics & Chemistry", ar: "الفيزياء والكيمياء" },
    description: {
      en: "Structured demonstration benches bringing abstract physics, chemistry, and biology concepts to life.",
      ar: "مختبر عروض علمية يقرّب مفاهيم الفيزياء والكيمياء والأحياء عبر التجربة المباشرة.",
    },
    image: "/images/campus-sciencelab.jpg",
  },
  {
    id: "collaborative-lounge",
    title: { en: "Problem-Solving & Revision Lab", ar: "قاعة المراجعة وحل المسائل" },
    category: { en: "Workshops", ar: "ورش العمل" },
    description: {
      en: "Dedicated workshop space for guided equation clinics, peer study, and Saturday timed mock reviews.",
      ar: "مساحة مخصصة لعيادات حل المسائل ومراجعة اختبارات المحاكاة الأسبوعية بإشراف الأساتذة.",
    },
    image: "/images/campus-study-lounge.jpg",
  },
];

export const scheduleBatches: ClassScheduleBatch[] = [
  {
    id: "b-pri-1",
    stage: "primary",
    batchCode: "PRI-A1",
    programme: {
      en: "Primary Foundation (Classes 1–5)",
      ar: "التأسيس الابتدائي (الصفوف 1–5)",
    },
    days: { en: "Sun • Tue • Thu", ar: "الأحد • الثلاثاء • الخميس" },
    time: { en: "3:30 PM – 5:30 PM", ar: "3:30 م – 5:30 م" },
    mode: { en: "On-Campus (Al Olaya)", ar: "حضوري (حي العليا)" },
    seatsStatus: { en: "Enrolling", ar: "التسجيل متاح" },
    statusTone: "open",
  },
  {
    id: "b-mid-1",
    stage: "middle",
    batchCode: "MID-B2",
    programme: {
      en: "Middle School Bridge (Classes 6–8)",
      ar: "الجسر المتوسط (الصفوف 6–8)",
    },
    days: { en: "Sun • Mon • Wed • Thu", ar: "الأحد • الإثنين • الأربعاء • الخميس" },
    time: { en: "4:00 PM – 6:00 PM", ar: "4:00 م – 6:00 م" },
    mode: { en: "On-Campus / Hybrid", ar: "حضوري / مدمج" },
    seatsStatus: { en: "Enrolling", ar: "التسجيل متاح" },
    statusTone: "open",
  },
  {
    id: "b-sec-1",
    stage: "secondary",
    batchCode: "SEC-C1",
    programme: {
      en: "Secondary Mastery (Classes 9–10)",
      ar: "الإتقان الثانوي (الصفان 9–10)",
    },
    days: { en: "Sun • Mon • Tue • Wed • Thu", ar: "الأحد – الخميس" },
    time: { en: "5:00 PM – 7:00 PM", ar: "5:00 م – 7:00 م" },
    mode: { en: "On-Campus (Al Olaya)", ar: "حضوري (حي العليا)" },
    seatsStatus: { en: "Limited Seats", ar: "مقاعد محدودة" },
    statusTone: "limited",
  },
  {
    id: "b-int-1",
    stage: "intermediate",
    batchCode: "INT-D1",
    programme: {
      en: "Intermediate Track (Classes 11–12)",
      ar: "المرحلة العليا (الصفان 11–12)",
    },
    days: { en: "Sun • Mon • Tue • Wed • Thu", ar: "الأحد – الخميس" },
    time: { en: "6:30 PM – 8:50 PM", ar: "6:30 م – 8:50 م" },
    mode: { en: "On-Campus / Hybrid", ar: "حضوري / مدمج" },
    seatsStatus: { en: "Limited Seats", ar: "مقاعد محدودة" },
    statusTone: "limited",
  },
  {
    id: "b-exm-1",
    stage: "exam-prep",
    batchCode: "EXM-W1",
    programme: {
      en: "Competitive Exam Cohort (Weekend + Evening)",
      ar: "مجموعة الاختبارات التنافسية (مسائي + سبت)",
    },
    days: { en: "Tue • Thu + Sat Mock", ar: "الثلاثاء • الخميس + محاكاة السبت" },
    time: { en: "6:00 PM – 8:30 PM | Sat 10:30 AM", ar: "6:00 م – 8:30 م | السبت 10:30 ص" },
    mode: { en: "On-Campus (Al Olaya)", ar: "حضوري (حي العليا)" },
    seatsStatus: { en: "Enrolling", ar: "التسجيل متاح" },
    statusTone: "open",
  },
];

export const faqItems: FaqItem[] = [
  {
    id: "faq-1",
    question: {
      en: "Which school curricula does BrightPath Academy support?",
      ar: "ما المناهج الدراسية التي تدعمها أكاديمية برايت باث؟",
    },
    answer: {
      en: "Our academic cohorts are structured to support students enrolled in Saudi national, British (IGCSE / A-Level style), and American / international school curricula across Riyadh. During the initial diagnostic consultation, we match your child to the most aligned group.",
      ar: "تدعم مجموعاتنا الأكاديمية طلاب المدارس الوطنية السعودية والمدارس الدولية ذات المناهج البريطانية والأمريكية في الرياض. وخلال جلسة التقييم التشخيصي الأولية، نختار المسار والمجموعة الأكثر توافقاً مع منهج الطالب.",
    },
  },
  {
    id: "faq-2",
    question: {
      en: "How does the initial diagnostic assessment work?",
      ar: "كيف تتم جلسة التقييم التشخيصي الأولى؟",
    },
    answer: {
      en: "Before enrolment, students complete a calm 45-minute foundational review in their chosen subjects, followed by a brief parent consultation with our Academic Director. There is no pressure—the goal is simply to map strengths and identify any prerequisite gaps.",
      ar: "قبل التسجيل، يخضع الطالب لمراجعة تشخيصية هادئة مدتها 45 دقيقة في المواد المختارة، يليها لقاء تعريفي مع ولي الأمر والمدير الأكاديمي لتحديد نقاط القوة والفجوات الأساسية بدقة ووضوح.",
    },
  },
  {
    id: "faq-3",
    question: {
      en: "Can a student enrol in individual subjects rather than a full programme?",
      ar: "هل يمكن للطالب التسجيل في مادة واحدة أو مادتين فقط بدلاً من البرنامج الكامل؟",
    },
    answer: {
      en: "Yes. While many families select a complete grade-level programme, students in Classes 6–12 may also enrol in focused single-subject or dual-subject tracks—such as Mathematics and Physics, or Chemistry and Biology.",
      ar: "نعم بالتأكيد. بالإضافة إلى البرامج المرحلية الشاملة، يتيح المعهد لطلاب الصفوف من السادس إلى الثاني عشر التسجيل في مادة واحدة أو أكثر مثل الرياضيات والفيزياء، أو الكيمياء والأحياء.",
    },
  },
  {
    id: "faq-4",
    question: {
      en: "How many students are placed in each classroom?",
      ar: "كم عدد الطلاب في كل فصل دراسي؟",
    },
    answer: {
      en: "We cap Primary and Intermediate seminars at 8 students, and Middle and Secondary cohorts at 10 students. Keeping classes intentionally small ensures direct board interaction and weekly individual feedback.",
      ar: "نلتزم بحد أقصى 8 طلاب في مجموعات المرحلة الابتدائية والمرحلة العليا، و10 طلاب في المرحلتين المتوسطة والثانوية، لضمان التفاعل المباشر والمتابعة الفردية الأسبوعية.",
    },
  },
  {
    id: "faq-5",
    question: {
      en: "How are parents kept informed of student progress?",
      ar: "كيف يتابع أولياء الأمور تقدم أبنائهم الأكاديمي؟",
    },
    answer: {
      en: "Parents receive a structured monthly academic briefing detailing attendance, topic mastery, weekly quiz trends, and recommended focus areas, along with scheduled parent-mentor check-ins each term.",
      ar: "يتلقى أولياء الأمور تقريراً أكاديمياً شهرياً منظماً يتضمن الحضور ومستوى إتقان الدروس وتطور الاختبارات الأسبوعية ومجالات التركيز القادمة، إلى جانب لقاءات دورية مع الأساتذة.",
    },
  },
  {
    id: "faq-6",
    question: {
      en: "Are both on-campus and hybrid study options available?",
      ar: "هل تتوفر خيارات الدراسة الحضورية والمدمجة؟",
    },
    answer: {
      en: "Primary cohorts are taught exclusively on campus to maintain close hands-on guidance. For Middle, Secondary, Intermediate, and Competitive Exam cohorts, we offer primary on-campus attendance alongside structured hybrid revision access when families travel or need flexibility.",
      ar: "تُقدم برامج المرحلة الابتدائية حضورياً لضمان الإشراف المباشر، بينما نوفر للمراحل المتوسطة والثانوية والعليا خيار الدراسة الحضورية مع إمكانية المراجعة المدمجة عند الحاجة.",
    },
  },
];
