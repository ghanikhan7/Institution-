import type { Locale } from "@/config/site";

export const translations = {
  en: {
    nav: {
      admissionsCta: "Admissions Enquiry",
      switchLanguage: "العربية",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      campusLabel: "Al Olaya, Riyadh",
    },
    hero: {
      eyebrow: "Riyadh Academic Tuition & Examination Institute",
      headlineLine1: "Strong Academic",
      headlineLine2: "Foundations for",
      headlineHighlight: "Lasting Excellence.",
      description:
        "BrightPath Academy guides students from Classes 1 to 12 through structured small-group instruction, subject-specialist mentorship, and disciplined examination readiness across national and international curricula.",
      primaryCta: "Request Admission Consultation",
      secondaryCta: "Explore Programmes",
      trustItems: [
        "Classes 1–12 & Exam Prep",
        "8–10 Student Seminar Cohorts",
        "National & International Curricula",
      ],
      imageCaptionTitle: "Small-Group Academic Seminars",
      imageCaptionSubtitle: "Structured conceptual instruction in Al Olaya, Riyadh",
      floatingStatValue: "Classes 1–12",
      floatingStatLabel: "Structured Academic Pathways",
    },
    about: {
      eyebrow: "About the Academy",
      title: "An editorial standard of clarity, discipline, and personal academic mentorship.",
      lead: "Founded as a modern tuition institute for families in Saudi Arabia, BrightPath Academy replaces crowded lecture halls and passive worksheets with calm, structured seminars.",
      body: "We believe lasting academic confidence is built layer by layer. Whether a primary learner is mastering foundational numeracy or a senior student is preparing for advanced calculus, physics, and university entrance assessments, our faculty teaches for genuine understanding first—followed by disciplined, timed exam execution.",
      pillars: [
        {
          title: "Clarity Over Memorisation",
          text: "Every concept is derived step by step so students can solve unfamiliar exam problems independently.",
        },
        {
          title: "Measured Weekly Progress",
          text: "Diagnostic checkpoints and monthly parent briefings keep academic progress transparent and calm.",
        },
      ],
      campusTag: "Al Olaya Campus • Riyadh",
      cta: "Meet Our Faculty",
    },
    programmes: {
      eyebrow: "Academic Programmes",
      title: "Structured Pathways From Foundation to Pre-University",
      subtitle:
        "Filter by academic stage and inspect curriculum structure, cohort size, weekly hours, and learning outcomes.",
      viewDetails: "View Programme Details",
      enquireProgramme: "Enquire About This Programme",
      modal: {
        overview: "Programme Overview",
        subjectsIncluded: "Core Subjects Covered",
        learningOutcomes: "Key Learning Outcomes",
        weeklyHours: "Weekly Commitment",
        classSize: "Cohort Size",
        assessment: "Assessment Rhythm",
        close: "Close details",
        applyNow: "Apply for Diagnostic Consultation",
      },
    },
    subjects: {
      eyebrow: "Subjects & Courses",
      title: "Dedicated Specialist Instruction Across Core Disciplines",
      subtitle:
        "Enrol in a complete grade-level pathway or select focused individual subjects taught by dedicated department faculty.",
      keyTopics: "Core Focus Areas",
      enquireSubject: "Enquire",
    },
    whyChoose: {
      eyebrow: "Why BrightPath Academy",
      title: "Built Around How Students Actually Master Demanding Subjects",
      subtitle:
        "Six institutional commitments that shape every lesson, assessment, and family conversation at our Riyadh campus.",
    },
    methodology: {
      eyebrow: "Teaching Methodology",
      title: "A Four-Stage Academic Mastery Cycle",
      subtitle:
        "Every chapter across Classes 1–12 follows a disciplined pedagogical rhythm designed to eliminate silent learning gaps.",
      imageNote:
        "Concept derivation followed by guided problem-solving in small seminar cohorts.",
    },
    faculty: {
      eyebrow: "Academic Faculty",
      title: "Guided by Experienced Subject Specialists",
      subtitle:
        "Our department leads combine strong subject credentials with patient, structured classroom mentorship.",
      illustrativeNote: "Illustrative faculty showcase profiles for demonstration.",
    },
    success: {
      eyebrow: "Student Progress & Achievements",
      title: "Consistent Habits, Calm Examination Readiness",
      subtitle:
        "Examples of how structured weekly diagnostics and small-group mentoring support students and families across the academic year.",
      demoBadge: "Illustrative Demo Content — Sample Showcase Data",
      demoDisclaimer:
        "Note: The profiles and sample outcomes below are illustrative demonstration entries created for BrightPath Academy and do not represent real accredited results.",
    },
    campus: {
      eyebrow: "Learning Environment",
      title: "Thoughtfully Designed Spaces for Deep Concentration",
      subtitle:
        "Calm, sunlit seminar rooms, a quiet reference library, and dedicated science and revision spaces in the heart of Riyadh.",
    },
    schedules: {
      eyebrow: "Class Schedules & Batches",
      title: "Current Term Batches & Timetables",
      subtitle:
        "Afternoon, evening, and Saturday diagnostic sessions aligned with school hours across Riyadh.",
      allBatches: "All Batches",
      columns: {
        batch: "Batch",
        programme: "Programme",
        days: "Schedule Days",
        time: "Timing (AST)",
        mode: "Delivery",
        status: "Availability",
        action: "Action",
      },
      reserveSeat: "Enquire",
      scheduleNote:
        "Timings follow Arabia Standard Time (AST). Sample term timetable shown for demonstration.",
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Clear Answers for Parents & Students",
      subtitle:
        "Everything families typically ask before scheduling an initial academic consultation.",
    },
    admission: {
      eyebrow: "Admissions & Consultation",
      title: "Schedule an Academic Diagnostic Consultation",
      subtitle:
        "Share your student's grade level and subject goals. Our admissions advisor will recommend the appropriate cohort and arrange a calm baseline assessment.",
      infoTitle: "Direct Admissions Desk",
      infoSubtitle:
        "Speak with our academic coordinator in English or Arabic for batch availability and curriculum alignment.",
      addressLabel: "Campus Location",
      hoursLabel: "Admissions Hours",
      phoneLabel: "Telephone",
      whatsappCta: "Chat on WhatsApp",
      form: {
        parentName: "Parent / Guardian Full Name",
        parentNamePlaceholder: "e.g. Abdullah Al-Rashid",
        studentName: "Student Full Name",
        studentNamePlaceholder: "e.g. Omar Abdullah",
        phone: "Mobile / WhatsApp Number",
        phonePlaceholder: "+966 5X XXX XXXX",
        email: "Email Address",
        emailPlaceholder: "name@example.com",
        grade: "Academic Stage / Grade",
        gradePlaceholder: "Select grade level",
        programme: "Programme or Subject of Interest",
        programmePlaceholder: "Select programme or subject",
        mode: "Preferred Study Mode",
        modes: {
          campus: "On-Campus (Al Olaya)",
          hybrid: "Hybrid (On-Campus + Online Revision)",
        },
        notes: "Academic Goals or Notes (Optional)",
        notesPlaceholder:
          "Share school curriculum (National / British / American), target subjects, or preferred timing...",
        submit: "Submit Admission Enquiry",
        whatsappSubmit: "Send via WhatsApp Instead",
        requiredError: "Please complete all required fields.",
        emailError: "Please enter a valid email address.",
        phoneError: "Please enter a valid contact number.",
        successTitle: "Admission Enquiry Received",
        successBody:
          "Thank you. This is a demonstration submission for BrightPath Academy. In a live deployment, our admissions advisor would contact you within one business day to confirm your diagnostic consultation.",
        newEnquiry: "Submit Another Enquiry",
        continueWhatsapp: "Continue on WhatsApp",
      },
    },
    whatsapp: {
      floatingLabel: "WhatsApp Admissions",
      defaultMessage:
        "Hello BrightPath Academy, I would like to enquire about academic programmes and admissions consultation.",
    },
    footer: {
      aboutText:
        "A modern bilingual tuition and academic foundations academy helping students in Saudi Arabia build lasting clarity across Classes 1–12 and examination preparation.",
      quickLinks: "Academy",
      programmesTitle: "Programmes",
      contactTitle: "Campus & Contact",
      rights: "BrightPath Academy. Demonstration showcase website.",
      demoNote: "Fictional institution created for educational portfolio demonstration.",
    },
  },
  ar: {
    nav: {
      admissionsCta: "استفسار القبول",
      switchLanguage: "English",
      openMenu: "فتح قائمة التنقل",
      closeMenu: "إغلاق قائمة التنقل",
      campusLabel: "حي العليا، الرياض",
    },
    hero: {
      eyebrow: "معهد أكاديمي متخصص للتأسيس والاستعداد للاختبارات في الرياض",
      headlineLine1: "تأسيس أكاديمي",
      headlineLine2: "متين نحو",
      headlineHighlight: "تميزٍ مستدام.",
      description:
        "ترافق أكاديمية برايت باث الطلاب من الصف الأول حتى الثاني عشر عبر مجموعات دراسية صغيرة، ومعلمين متخصصين لكل مادة، ومنهجية منظمة للاستعداد للاختبارات وفق المناهج الوطنية والدولية.",
      primaryCta: "احجز استشارة القبول",
      secondaryCta: "استكشف البرامج",
      trustItems: [
        "الصفوف 1–12 والتحضير للاختبارات",
        "مجموعات صغيرة من 8 إلى 10 طلاب",
        "مناهج وطنية ودولية",
      ],
      imageCaptionTitle: "حلقات دراسية صغيرة ومركزة",
      imageCaptionSubtitle: "تدريس مفاهيمي منظم في مقرنا بحي العليا، الرياض",
      floatingStatValue: "الصفوف 1–12",
      floatingStatLabel: "مسارات أكاديمية متكاملة",
    },
    about: {
      eyebrow: "عن الأكاديمية",
      title: "معيار أكاديمي راقٍ يجمع بين الوضوح والانضباط والإرشاد الفردي.",
      lead: "أُسست أكاديمية برايت باث كمعهد تعليمي حديث للأسر في المملكة العربية السعودية، لتستبدل القاعات المزدحمة بحلقات دراسية هادئة ومنظمة.",
      body: "نؤمن بأن الثقة الأكاديمية الحقيقية تُبنى خطوةً بعد خطوة. سواء كان الطالب في المرحلة الابتدائية يرسخ مهارات الحساب والقراءة، أو في المرحلة الثانوية يستعد للفيزياء والكيمياء والتفاضل واختبارات القبول الجامعي، تركز هيئتنا التعليمية على الفهم العميق أولاً ثم التدريب الموقوت والمنظم.",
      pillars: [
        {
          title: "الفهم العميق قبل الحفظ",
          text: "يُشرح كل مفهوم بأسلوب منطقي متدرج يمكّن الطالب من التعامل مع المسائل الجديدة بثقة واستقلالية.",
        },
        {
          title: "متابعة أسبوعية وتقارير واضحة",
          text: "تقييمات تشخيصية دورية وتقارير شهرية لأولياء الأمور تضع تطور الطالب في صورة واضحة وشفافة.",
        },
      ],
      campusTag: "مقر حي العليا • الرياض",
      cta: "تعرّف على الهيئة التعليمية",
    },
    programmes: {
      eyebrow: "البرامج الأكاديمية",
      title: "مسارات تعليمية متكاملة من التأسيس حتى ما قبل الجامعة",
      subtitle:
        "استعرض البرامج حسب المرحلة الدراسية وتعرّف على تفاصيل المنهج وعدد الطلاب والساعات الأسبوعية ومخرجات التعلم.",
      viewDetails: "عرض تفاصيل البرنامج",
      enquireProgramme: "استفسر عن هذا البرنامج",
      modal: {
        overview: "نظرة عامة على البرنامج",
        subjectsIncluded: "المواد الدراسية المشمولة",
        learningOutcomes: "أبرز مخرجات التعلم",
        weeklyHours: "الساعات الأسبوعية",
        classSize: "حجم المجموعة",
        assessment: "وتيرة التقييم",
        close: "إغلاق التفاصيل",
        applyNow: "طلب جلسة تقييم تشخيصي",
      },
    },
    subjects: {
      eyebrow: "المواد والدورات",
      title: "تدريس متخصص لكل مادة بإشراف أساتذة متفرغين",
      subtitle:
        "يمكن الالتحاق بمسار مرحلي متكامل أو اختيار مواد محددة حسب احتياج الطالب وأهدافه الفصلية.",
      keyTopics: "أبرز المحاور الدراسية",
      enquireSubject: "استفسار",
    },
    whyChoose: {
      eyebrow: "لماذا أكاديمية برايت باث",
      title: "منظومة تعليمية صُممت وفق الطريقة الحقيقية لإتقان المواد العلمية",
      subtitle:
        "ستة التزامات مؤسسية تشكل أساس كل درس وتقييم وتواصل مع أولياء الأمور في مقرنا بالرياض.",
    },
    methodology: {
      eyebrow: "المنهجية التعليمية",
      title: "دورة الإتقان الأكاديمي ذات المراحل الأربع",
      subtitle:
        "تخضع كل وحدة دراسية من الصف الأول حتى الثاني عشر لإيقاع تعليمي منظم يعالج الفجوات الدراسية مبكراً.",
      imageNote:
        "استنتاج المفاهيم العلمية يليه تطبيق عملي موجه ضمن مجموعات دراسية صغيرة.",
    },
    faculty: {
      eyebrow: "الهيئة التعليمية",
      title: "إشراف مباشر من نخبة المعلمين المتخصصين",
      subtitle:
        "يجمع رؤساء الأقسام لدينا بين التأهيل الأكاديمي المتين والأسلوب الإرشادي الهادئ والمنظم داخل الفصل.",
      illustrativeNote: "ملفات أعضاء هيئة تدريس توضيحية لأغراض العرض.",
    },
    success: {
      eyebrow: "تقدم الطلاب وإنجازاتهم",
      title: "عادات دراسية راسخة واستعداد هادئ للاختبارات",
      subtitle:
        "نماذج توضيحية لكيفية إسهام التقييم الأسبوعي والمجموعات الصغيرة في دعم الطلاب والأسر طوال العام الدراسي.",
      demoBadge: "محتوى عرض توضيحي — بيانات إرشادية فقط",
      demoDisclaimer:
        "تنويه: النماذج والنتائج التوضيحية أدناه صُممت لأغراض العرض التعريفي لأكاديمية برايت باث ولا تمثل نتائج معتمدة أو إحصاءات فعلية.",
    },
    campus: {
      eyebrow: "البيئة التعليمية والمرافق",
      title: "مساحات دراسية صُممت بعناية لتعزيز التركيز العميق",
      subtitle:
        "قاعات حلقات دراسية مضيئة، ومكتبة أكاديمية هادئة، ومساحات مخصصة للعروض العلمية والمراجعة في قلب الرياض.",
    },
    schedules: {
      eyebrow: "الجداول والمجموعات",
      title: "مواعيد المجموعات الدراسية للفصل الحالي",
      subtitle:
        "فترات مسائية وجلسات محاكاة يوم السبت متوافقة مع أوقات الدوام المدرسي في مدينة الرياض.",
      allBatches: "جميع المجموعات",
      columns: {
        batch: "رمز المجموعة",
        programme: "البرنامج",
        days: "أيام الدراسة",
        time: "التوقيت (توقيت السعودية)",
        mode: "نظام الحضور",
        status: "الحالة",
        action: "الإجراء",
      },
      reserveSeat: "استفسر",
      scheduleNote:
        "جميع المواعيد بتوقيت المملكة العربية السعودية، والجدول المعروض نموذج توضيحي للفصل الدراسي.",
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      title: "إجابات واضحة لأولياء الأمور والطلاب",
      subtitle:
        "أبرز الاستفسارات التي تطرحها الأسر قبل حجز جلسة التقييم التشخيصي الأولية.",
    },
    admission: {
      eyebrow: "القبول والاستشارات الأكاديمية",
      title: "احجز جلسة التقييم التشخيصي والاستشارة",
      subtitle:
        "شاركنا المرحلة الدراسية والمواد المستهدفة، وسيتواصل معك مستشار القبول لاقتراح المجموعة الأنسب وتحديد موعد التقييم.",
      infoTitle: "مكتب القبول المباشر",
      infoSubtitle:
        "تواصل مع منسق القبول باللغة العربية أو الإنجليزية للاستفسار عن المقاعد المتاحة وتوافق المناهج.",
      addressLabel: "موقع المقر",
      hoursLabel: "ساعات العمل",
      phoneLabel: "الهاتف",
      whatsappCta: "تواصل عبر واتساب",
      form: {
        parentName: "اسم ولي الأمر الكامل",
        parentNamePlaceholder: "مثال: عبدالله الراشد",
        studentName: "اسم الطالب الكامل",
        studentNamePlaceholder: "مثال: عمر عبدالله",
        phone: "رقم الجوال / واتساب",
        phonePlaceholder: "+966 5X XXX XXXX",
        email: "البريد الإلكتروني",
        emailPlaceholder: "name@example.com",
        grade: "المرحلة / الصف الدراسي",
        gradePlaceholder: "اختر المرحلة الدراسية",
        programme: "البرنامج أو المادة المطلوبة",
        programmePlaceholder: "اختر البرنامج أو المادة",
        mode: "نظام الدراسة المفضل",
        modes: {
          campus: "حضوري في المقر (حي العليا)",
          hybrid: "مدمج (حضوري + مراجعة عن بُعد)",
        },
        notes: "ملاحظات أو أهداف أكاديمية (اختياري)",
        notesPlaceholder:
          "اذكر نوع المنهج المدرسي (وطني / بريطاني / أمريكي) أو المواد المستهدفة أو الوقت المناسب...",
        submit: "إرسال طلب الاستفسار",
        whatsappSubmit: "إرسال عبر واتساب مباشرة",
        requiredError: "يرجى استكمال جميع الحقول المطلوبة.",
        emailError: "يرجى إدخال بريد إلكتروني صحيح.",
        phoneError: "يرجى إدخال رقم تواصل صحيح.",
        successTitle: "تم استلام استفسار القبول بنجاح",
        successBody:
          "شكراً لتواصلك مع أكاديمية برايت باث. هذا إرسال تجريبي للعرض التوضيحي؛ وفي النسخة التشغيلية يتواصل مستشار القبول خلال يوم عمل واحد لتأكيد موعد التقييم التشخيصي.",
        newEnquiry: "إرسال استفسار جديد",
        continueWhatsapp: "المتابعة عبر واتساب",
      },
    },
    whatsapp: {
      floatingLabel: "واتساب القبول",
      defaultMessage:
        "السلام عليكم أكاديمية برايت باث، أود الاستفسار عن البرامج الأكاديمية وحجز استشارة القبول.",
    },
    footer: {
      aboutText:
        "أكاديمية تعليمية حديثة ثنائية اللغة تساعد الطلاب في المملكة العربية السعودية على بناء تأسيس أكاديمي متين من الصف الأول حتى الثاني عشر والاستعداد للاختبارات.",
      quickLinks: "الأكاديمية",
      programmesTitle: "البرامج",
      contactTitle: "المقر والتواصل",
      rights: "أكاديمية برايت باث. موقع عرض توضيحي.",
      demoNote: "مؤسسة تعليمية افتراضية صُممت كمشروع عرض احترافي.",
    },
  },
} as const;

export type TranslationDictionary = (typeof translations)[Locale];
