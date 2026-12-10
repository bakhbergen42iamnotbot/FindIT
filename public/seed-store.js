(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});

  var COURSES = [
    {
      id: "course-4",
      slug: "ielts-academic-75-mastery",
      title: "IELTS Academic 7.5+ Mastery: Writing & Speaking Focus",
      category: "IELTS",
      certificateTarget: "IELTS Academic (Band 7.5–8.5)",
      creatorId: "creator-2",
      creatorName: "Dilnoza Rasulova",
      creatorHandle: "dilnoza-rasulova",
      teacherHonors: "IELTS 8.5 (Writing 8.0) · CELTA Pass A",
      pastStudentsResult: "96% bitiruvchilar IELTS 7.5+ oldi (520+ talaba)",
      price: 340000,
      rating: 4.98,
      reviewCount: 214,
      subscribers: 1080,
      durationHours: 46,
      modulesCount: 4,
      level: "Intermediate",
      language: "English",
      updatedDate: "2026-10-28",
      iconType: "ielts",
      shortDesc: "Band 8.5 mentoridan IELTS Writing Task 1/2 mantiqiy strukturasi, Speaking Part 2/3 ravonligi va Reading strategiyalari.",
      sections: [
        {
          title: "1-modul: Writing Task 2 Analytical Architecture",
          lessons: [
            { id: "l-401", title: "Band 8.0 Writing mezonlari va Topic Sentence tahlili", type: "video", durationMin: 24, content: "Yodlangan qoliplarsiz yuqori ball olish metodikasi." },
            { id: "l-402", title: "Opinion va Discussion esselar strukturasi", type: "text", durationMin: 32, content: "PEEL/TEEL paragraflarini real esselarda qo'llash." },
            { id: "l-403", title: "120 ta Akademik Kollokatsiyalar Ro'yxati (PDF)", type: "pdf", durationMin: 20, content: "Akademik Writing uchun eng muhim leksik birliklar." }
          ]
        },
        {
          title: "2-modul: Speaking & Reading Precision",
          lessons: [
            { id: "l-404", title: "Speaking Part 2: 2 daqiqalik ravon hikoya usuli", type: "video", durationMin: 29, content: "To'xtab qolmasdan javob berish mashqlari." },
            { id: "l-405", title: "Reading True/False/Not Given tuzoqlari", type: "text", durationMin: 26, content: "Har bir passage uchun 20 daqiqalik taym-menejment." }
          ]
        }
      ]
    },
    {
      id: "course-1",
      slug: "milliy-sertifikat-matematika-a-plus",
      title: "Milliy Sertifikat Matematika: A+ Darajaga Tizimli Tayyorlov",
      category: "Milliy Sertifikat",
      certificateTarget: "Milliy Sertifikat (Matematika A/A+)",
      creatorId: "creator-3",
      creatorName: "Sarvar Toshev",
      creatorHandle: "sarvar-toshev",
      teacherHonors: "Milliy Sertifikat A+ (98.4 ball) · Xalqaro Olimpiada G'olibi",
      pastStudentsResult: "94% o'quvchilar A va A+ sertifikat oldi (2026)",
      price: 360000,
      rating: 4.95,
      reviewCount: 168,
      subscribers: 890,
      durationHours: 54,
      modulesCount: 5,
      level: "Intermediate",
      language: "Uzbek",
      updatedDate: "2026-10-25",
      iconType: "math",
      shortDesc: "Algebra, funksiyalar, hosila va stereometriya bo'yicha rasmiy imtihon savollarini yechish metodikasi.",
      sections: [
        {
          title: "1-modul: Algebra va Funksiyalar Asosi",
          lessons: [
            { id: "l-101", title: "Rasch modeli va Milliy Sertifikat baholash tizimi", type: "video", durationMin: 18, content: "Ochiq va yopiq savollar vazni hamda vaqt taqsimoti." },
            { id: "l-102", title: "Parametrli kvadrat tenglamalar tizimi", type: "text", durationMin: 35, content: "Vieta teoremasi va ildizlar joylashuvi." },
            { id: "l-103", title: "Logarifmik tengsizliklar konspekti (PDF)", type: "pdf", durationMin: 25, content: "Asos almashtirish va aniqlanish sohasi." }
          ]
        },
        {
          title: "2-modul: Stereometriya va Ehtimollar",
          lessons: [
            { id: "l-104", title: "Ko'pyoqlilar va aylanish jismlari hajmi", type: "video", durationMin: 40, content: "Piramida va konusga ichki chizilgan sharlar." }
          ]
        }
      ]
    },
    {
      id: "course-6",
      slug: "digital-sat-1500-math-rw",
      title: "Digital SAT 1500+ Bootcamp: Desmos Mastery & Reading",
      category: "SAT",
      certificateTarget: "Digital SAT (1500+ Score)",
      creatorId: "creator-4",
      creatorName: "Malik Yusupov",
      creatorHandle: "malik-yusupov",
      teacherHonors: "SAT 1560 (Math 800) · AP Calculus BC 5/5",
      pastStudentsResult: "O'rtacha +210 ball o'sish · 89% o'quvchi 1480+ oldi",
      price: 390000,
      rating: 4.94,
      reviewCount: 142,
      subscribers: 620,
      durationHours: 48,
      modulesCount: 4,
      level: "Intermediate",
      language: "English",
      updatedDate: "2026-10-22",
      iconType: "sat",
      shortDesc: "Digital SAT Math bo'limida Desmos kalkulyatori orqali masalalarni 15 soniyada yechish va Reading & Writing mantiqiy tahlili.",
      sections: [
        {
          title: "1-modul: Desmos Regression & System Shortcuts",
          lessons: [
            { id: "l-601", title: "Desmos orqali chiziqli va kvadratik tizimlarni yechish", type: "video", durationMin: 28, content: "Vaqtni 2 barobar tejaydigan Desmos funksiyalari." },
            { id: "l-602", title: "Reading & Writing: Craft and Structure", type: "text", durationMin: 30, content: "Ilmiy matnlarda asosiy dalilni topish." }
          ]
        }
      ]
    },
    {
      id: "course-10",
      slug: "frontend-engineering-bootstrap-js",
      title: "Kasb: Frontend va Data Muhandisi (Pandas + Matplotlib + Web)",
      category: "Tech skills",
      certificateTarget: "Frontend & Data Engineering Sertifikati",
      creatorId: "creator-1",
      creatorName: "Oybek Karimov, Sergey Spiryov",
      creatorHandle: "oybek-karimov",
      teacherHonors: "Senior Software Architect · 6 yil amaliy tajriba",
      pastStudentsResult: "88% bitiruvchilar IT-Park va xalqaro stajirovkaga kirdi",
      price: 320000,
      rating: 4.92,
      reviewCount: 154,
      subscribers: 890,
      durationHours: 64,
      modulesCount: 6,
      level: "Beginner",
      language: "Uzbek",
      updatedDate: "2026-10-27",
      iconType: "data",
      shortDesc: "Zamonaviy HTML5, CSS/SCSS, JavaScript hamda Python (Pandas, Matplotlib, Seaborn) yordamida real dasturiy loyihalar yaratish.",
      sections: [
        {
          title: "1-modul: Web Arxitektura va Komponentlar",
          lessons: [
            { id: "l-1001", title: "Responsive Grid va CSS Custom Properties", type: "video", durationMin: 25, content: "Dizayn tokenlari va Dark/Light rejim arxitekturasi." },
            { id: "l-1002", title: "DOM hodisalari va State boshqaruvi", type: "text", durationMin: 35, content: "Bir sahifali ilovalarda marshrutlash (Router)." },
            { id: "l-1003", title: "Pandas va Matplotlib ma'lumotlar vizualizatsiyasi", type: "pdf", durationMin: 30, content: "Analitik grafiklar qurish asoslari." }
          ]
        }
      ]
    },
    {
      id: "course-5",
      slug: "ielts-speaking-writing-intensive",
      title: "IELTS Band 7.0 Express: Intensive Mock & Essay Correction",
      category: "IELTS",
      certificateTarget: "IELTS Academic & General (7.0+)",
      creatorId: "creator-7",
      creatorName: "Nodira Xolmatova",
      creatorHandle: "nodira-xolmatova",
      teacherHonors: "CEFR C1 · IELTS 8.0 · Cambridge TKT Band 4",
      pastStudentsResult: "91% o'quvchilar 6 haftada Writing ballini +1.0 ga oshirdi",
      price: 410000,
      rating: 4.86,
      reviewCount: 84,
      subscribers: 468,
      durationHours: 38,
      modulesCount: 3,
      level: "Intermediate",
      language: "English",
      updatedDate: "2026-10-19",
      iconType: "ielts",
      shortDesc: "IELTS topshiruvchilar uchun tezkor 6 haftalik Writing va Speaking amaliyoti hamda 10 ta to'liq Mock tahlili.",
      sections: [
        {
          title: "1-modul: Task 1 Academic Graphs & Maps",
          lessons: [
            { id: "l-501", title: "Dynamic va Static grafiklarni taqqoslash", type: "video", durationMin: 22, content: "Overview paragrafni xatosiz yozish." }
          ]
        }
      ]
    },
    {
      id: "course-12",
      slug: "python-data-engineer-pro",
      title: "Kasb \"Ma'lumotlar Muhandisi\" (Data Engineer: Python, SQL, Airflow)",
      category: "Tech skills",
      certificateTarget: "Professional Data Engineer Diploma",
      creatorId: "creator-6",
      creatorName: "Javohir Ergashev, Vlad Burmistrov",
      creatorHandle: "javohir-ergashev",
      teacherHonors: "A-Level A*A*A · Senior Data & PostgreSQL Engineer",
      pastStudentsResult: "92% bitiruvchilar Junior/Middle Data Engineer sifatida ish boshladi",
      price: 450000,
      rating: 4.91,
      reviewCount: 96,
      subscribers: 512,
      durationHours: 157,
      modulesCount: 8,
      level: "Advanced",
      language: "Russian",
      updatedDate: "2026-10-24",
      iconType: "engineer",
      shortDesc: "Python, PostgreSQL, Docker, Git va ETL pipeline arxitekturasi bo'yicha to'liq 8 kurslik amaliy dastur.",
      sections: [
        {
          title: "1-modul: SQL va Ma'lumotlar Ombori Loyihalash",
          lessons: [
            { id: "l-1201", title: "PostgreSQL indekslar va murakkab JOIN so'rovlari", type: "video", durationMin: 34, content: "Katta hajmli jadvallarni optimallashtirish." }
          ]
        }
      ]
    },
    {
      id: "course-2",
      slug: "milliy-sertifikat-ona-tili-adabiyot",
      title: "Milliy Sertifikat Ona Tili va Adabiyot: 75 Ballik Esse va Tahlil",
      category: "Milliy Sertifikat",
      certificateTarget: "Milliy Sertifikat (Ona tili A/A+)",
      creatorId: "creator-5",
      creatorName: "Kamola Nurmatova",
      creatorHandle: "kamola-nurmatova",
      teacherHonors: "Milliy Sertifikat A+ · Filologiya fanlari magistri",
      pastStudentsResult: "93% o'quvchilar essedan 65+ ball to'pladi (320+ talaba)",
      price: 330000,
      rating: 4.89,
      reviewCount: 76,
      subscribers: 410,
      durationHours: 32,
      modulesCount: 3,
      level: "Beginner",
      language: "Uzbek",
      updatedDate: "2026-10-16",
      iconType: "lang",
      shortDesc: "Sintaksis, punktuatsiya, o'qib tushunish matnlari va yuqori balli argumentativ esse yozish sirlari.",
      sections: [
        {
          title: "1-modul: Argumentativ Esse Tuzilmasi",
          lessons: [
            { id: "l-201", title: "75 ballik baholash mezoni va tezis qo'yish", type: "video", durationMin: 25, content: "Publitsistik va ilmiy matnlar tahlili." }
          ]
        }
      ]
    },
    {
      id: "course-8",
      slug: "cambridge-a-level-pure-mathematics",
      title: "Cambridge International A-Level Pure Mathematics & Mechanics",
      category: "A-Level",
      certificateTarget: "Cambridge A-Level (Grade A / A*)",
      creatorId: "creator-6",
      creatorName: "Javohir Ergashev",
      creatorHandle: "javohir-ergashev",
      teacherHonors: "Cambridge A-Level A*A*A · Olimpiada mentori",
      pastStudentsResult: "90% o'quvchilar Paper 1 va Paper 3 dan A/A* oldi",
      price: 490000,
      rating: 4.82,
      reviewCount: 44,
      subscribers: 230,
      durationHours: 60,
      modulesCount: 5,
      level: "Advanced",
      language: "English",
      updatedDate: "2026-10-14",
      iconType: "math",
      shortDesc: "Differential Equations, Vectors, Complex Numbers va Mechanics bo'yicha Past Paper yechimlari.",
      sections: [
        {
          title: "1-modul: Pure Mathematics P1 & P3",
          lessons: [
            { id: "l-801", title: "Trigonometric Identities & Integration by Parts", type: "video", durationMin: 36, content: "Cambridge mark scheme talablari." }
          ]
        }
      ]
    }
  ];

  
  (function expandTo100SampleCourses() {
    var randomTopics = [
      { cat: "IELTS", cert: "IELTS Academic 7.5–8.5", icon: "ielts", titles: [
        "IELTS Speaking Part 2 & 3 Native Fluency Bootcamp",
        "IELTS Writing Task 1 Academic Diagrams & Maps",
        "IELTS Listening 8.5+ Speed & Distractor Mastery",
        "IELTS Reading True/False/Not Given Intensive",
        "IELTS Band 8.0 Express 30-Day Preparation",
        "IELTS General Training Immigration Track 7.5+",
        "IELTS Lexical Resource & Academic Collocations",
        "IELTS Mock Exam Analytics & Examiner Feedback"
      ]},
      { cat: "Milliy Sertifikat", cert: "Milliy Sertifikat A/A+", icon: "math", titles: [
        "Milliy Sertifikat Fizika: Mexanika va Elektrodinamika A+",
        "Milliy Sertifikat Ona Tili va Adabiyot: Esse va Test",
        "Milliy Sertifikat Kimyo: Organik va Noorganik Masalalar",
        "Milliy Sertifikat Biologiya: Genetika va Sitologiya A+",
        "Milliy Sertifikat Tarix: Xronologiya va Manbashunoslik",
        "Milliy Sertifikat Geografiya va Iqtisodiy Xarita Tahlili",
        "Milliy Sertifikat Rus Tili C1 Akademik Tayyorlov",
        "Milliy Sertifikat Algebra va Geometriya Olimpiada Track"
      ]},
      { cat: "SAT", cert: "Digital SAT 1500+", icon: "sat", titles: [
        "Digital SAT Reading & Writing Craft and Structure",
        "Digital SAT Advanced Math & Desmos Graphing Hacks",
        "SAT 1550+ Ivy League Scholarship Strategy",
        "SAT Verbal Vocabulary in Context & Logic Puzzles",
        "SAT Non-Calculator Mental Math & Quadratics",
        "SAT Full-Length Adaptive Practice & Timing Lab"
      ]},
      { cat: "A-Level", cert: "Cambridge A-Level A*", icon: "math", titles: [
        "Cambridge A-Level Physics (9702): Fields & Quantum",
        "Cambridge A-Level Chemistry (9701): Organic Synthesis",
        "Cambridge A-Level Computer Science (9618) Python & OOP",
        "Cambridge A-Level Economics (9708): Macro & Micro Essays",
        "Cambridge A-Level Further Mathematics Mechanics & Stats",
        "Cambridge IGCSE to A-Level Bridge Foundation"
      ]},
      { cat: "Tech skills", cert: "Full-Stack & Software Engineering", icon: "code", titles: [
        "React 19, TypeScript va Next.js Production Arxitekturasi",
        "Node.js, Express va PostgreSQL Backend Engineering",
        "Go (Golang) Microservices va High-Load Tizimlar",
        "Docker, Kubernetes va CI/CD DevOps Amaliyoti",
        "Flutter & Dart: iOS va Android Mobil Ilovalar",
        "Rust Tizimli Dasturlash va Xotira Xavfsizligi",
        "Vue 3, Pinia va Tailwind CSS Zamonaviy Interfeyslar",
        "GraphQL, Prisma va Serverless CloudIlovalar",
        "Linux Server Boshqaruvi va Bash Avtomatlashtirish",
        "Git, GitHub Actions va Jamoaviy Dasturlash"
      ]},
      { cat: "Data Science & AI", cert: "Data Science & AI Certificate", icon: "data", titles: [
        "PyTorch va Deep Learning: Neyron Tarmoqlar Asoslari",
        "LLM Engineering: RAG, LangChain va AI Agentlar",
        "SQL va BigQuery: Analitik Ma'lumotlar Bazasi",
        "Power BI va Tableau: Biznes Analitika Dashboardlari",
        "Kompyuter Ko'rishi (OpenCV & YOLO) Amaliy Kursi",
        "NLP va O'zbek Tilidagi Matnlarni Qayta Ishlash",
        "MLOps: ML Modellarni Serverga Chiqarish",
        "Statistika va Ehtimollar Nazariyasi Data Science Uchun",
        "Apache Spark, Airflow va Katta Ma'lumotlar (Big Data)",
        "Time-Series Forecasting va Moliyaviy Prognozlash"
      ]},
      { cat: "Grafik Dizayn", cert: "UI/UX & Visual Design Pro", icon: "engineer", titles: [
        "Figma UI/UX: Design Systems va Interaktiv Prototiplash",
        "Adobe Illustrator: Brending va Logotip Konstruksiyasi",
        "Blender 3D: Modellashtirish, Yorug'lik va Render",
        "Motion Design: After Effects va Kinetik Tipografika",
        "Mobil Ilovalar Uchun UX Tadqiqot va Usability Test",
        "Webflow va Framer: No-Code Kreativ Veb-Dizayn",
        "Photoshop Retush va Reklama Posterlari Dizayni",
        "Cinema 4D va Redshift: 3D Mahsulot Vizualizatsiyasi"
      ]},
      { cat: "Biznes & Moliya", cert: "ACCA / Business Management", icon: "sat", titles: [
        "ACCA F3 (FA) Moliyaviy Hisobot Xalqaro Standartlari",
        "Startap Moliya Modeli, Unit-Ekonomika va Venture Pitch",
        "Raqamli Marketing: Performance Ads, SEO va Analitika",
        "Product Management: Agile, Scrum va Mahsulot Strategiyasi",
        "1C Buxgalteriya 8.3 va Soliq Hisobotlari Amaliyoti",
        "E-Commerce: Uzum Market va Amazon Savdo Tizimi",
        "Korporativ Moliya va Investitsiya Loyihalarini Baholash",
        "HR Management va IT Rekruting Tizimi"
      ]},
      { cat: "Chet tillari", cert: "CEFR C1 / TOPIK / Goethe", icon: "ielts", titles: [
        "TOPIK II (4–6 Daraja) Koreys Tili Grammatikasi va Insho",
        "Goethe-Zertifikat B2/C1 Nemis Tili Akademik Kursi",
        "CEFR C1 Ingliz Tili: Akademik Munozara va Tahlil",
        "Arab Tili (Fus'ha) va Klassik Grammatika (Nahv-Sarf)",
        "HSK 4–5 Xitoy Tili Ieroglifika va Biznes Muloqot",
        "Turk Tili TÖMER C1 Erkin So'zlashuv va Akademik Yozuv",
        "Fransuz Tili DELF B2 Xalqaro Imtihon Tayyorlovi",
        "Yapon Tili JLPT N3/N2 Kanji va Tinglab Tushunish"
      ]},
      { cat: "Kiberxavfsizlik", cert: "CompTIA Security+ / CEH", icon: "engineer", titles: [
        "Ethical Hacking va Veb-Ilovalarni Pentest Qilish (OWASP)",
        "Tarmoq Xavfsizligi (Cisco CCNA & Firewall Sozlash)",
        "SOC Analyst: SIEM, Log Tahlili va Hodisalarga Javob",
        "Kriptografiya va Blokcheyn Xavfsizlik Arxitekturasi",
        "Bulutli Xavfsizlik (AWS & Azure Security Hardening)",
        "Raqamli Kriminalistika (Digital Forensics) Asoslari"
      ]}
    ];

    var instructors = [
      { name: "Azizbek Rahimov", honors: "Senior Software Architect · 9 yil tajriba", result: "89% bitiruvchilar IT kompaniyalarga ishga kirdi" },
      { name: "Malika Yunusova", honors: "IELTS 8.5 · Cambridge Delta Module 2", result: "95% o'quvchilar CEFR C1 va IELTS 7.5+ oldi" },
      { name: "Javohir Tursunov", honors: "PhD Matematika · Xalqaro IMC Oltin medali", result: "91% talabalar Milliy Sertifikat A/A+ oldi" },
      { name: "Nilufar Xoliqova", honors: "Lead Product Designer · Ex-EPAM", result: "420+ bitiruvchi xalqaro frilansda daromadga chiqdi" },
      { name: "Bekzod Nurmatov", honors: "Kaggle Master · AI Research Engineer", result: "93% o'quvchilar real ML portfolio himoya qildi" },
      { name: "Gulnoza Saidova", honors: "ACCA Affiliate · DipIFR Sertifikat", result: "88% tinglovchilar F3/F7 imtihonidan 1-urinishda o'tdi" },
      { name: "Sanjarbek Oripov", honors: "OSCP & CEH Certified Security Lead", result: "92% bitiruvchilar Security Lab sinovlaridan o'tdi" },
      { name: "Zarina Abdullayeva", honors: "TOPIK Level 6 · GKS Scholarship Winner", result: "94% o'quvchilar Koreya universitetlariga grant yutdi" },
      { name: "Rustamjon Qosimov", honors: "SAT 1570 · Wharton Alumni Mentor", result: "90% o'quvchilar Digital SAT 1480+ ball to'pladi" },
      { name: "Diyorbek Mirzayev", honors: "Cambridge A* Tutor · Imperial College BSc", result: "96% o'quvchilar A va A* natija qayd etdi" }
    ];

    var idxCounter = 13;
    while (COURSES.length < 100) {
      var n = COURSES.length;
      var topicGroup = randomTopics[n % randomTopics.length];
      var titleBase = topicGroup.titles[Math.floor(n / randomTopics.length) % topicGroup.titles.length];
      var variantSuffix = n >= 80 ? " (Pro Cohort #" + (n - 70) + ")" : (n >= 55 ? " — Intensiv Amaliyot" : "");
      var fullTitle = titleBase + variantSuffix;
      var inst = instructors[(n * 3 + 7) % instructors.length];

      
      var rawPriceStep = ((n * 37 + 13) % 85); 
      var price = 115000 + rawPriceStep * 10000;
      var rawRateStep = ((n * 53 + 19) % 113); 
      var rating = Math.round((3.88 + (rawRateStep / 112) * 1.12) * 100) / 100;
      var reviewCount = 18 + ((n * 71 + 29) % 820);
      var subscribers = 45 + ((n * 149 + 41) % 2950);
      var durationHours = 16 + ((n * 23 + 11) % 135);
      var modulesCount = 3 + (n % 8);
      var cid = "course-" + idxCounter;
      idxCounter++;

      COURSES.push({
        id: cid,
        slug: cid + "-" + topicGroup.cat.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: fullTitle,
        category: topicGroup.cat,
        certificateTarget: topicGroup.cert,
        creatorId: "creator-gen-" + (n % 10),
        creatorName: inst.name,
        creatorHandle: inst.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        teacherHonors: inst.honors,
        pastStudentsResult: inst.result + " (" + subscribers + " talaba)",
        price: price,
        rating: rating,
        reviewCount: reviewCount,
        subscribers: subscribers,
        durationHours: durationHours,
        modulesCount: modulesCount,
        level: (n % 3 === 0 ? "Beginner" : (n % 3 === 1 ? "Intermediate" : "Advanced")),
        language: (n % 4 === 0 ? "English" : (n % 5 === 0 ? "Russian" : "Uzbek")),
        updatedDate: "2026-10-" + String(10 + (n % 19)).padStart(2, "0"),
        iconType: topicGroup.icon,
        shortDesc: inst.name + " rahbarligida " + topicGroup.cat + " yo'nalishi bo'yicha real keys va imtihon mashqlariga asoslangan to'liq amaliy kurs.",
        sections: [
          {
            title: "1-modul: Fundamental Tushunchalar va Diagnostika",
            lessons: [
              { id: cid + "-l1", title: "Kirish, o'quv rejasi va maqsadli ko'rsatkichlar", type: "video", durationMin: 24, content: "Kurs metodologiyasi va amaliy vazifalar tahlili." },
              { id: cid + "-l2", title: "Asosiy nazariya va amaliy shablonlar to'plami", type: "text", durationMin: 32, content: "Mavzu bo'yicha konspekt va asosiy formulalar." },
              { id: cid + "-l3", title: "Mustahkamlash uchun 50 ta saralangan mashq (PDF)", type: "pdf", durationMin: 28, content: "Javoblar kaliti bilan birga mustaqil ishlash to'plami." }
            ]
          },
          {
            title: "2-modul: Chuqurlashtirilgan Amaliyot va Imtihon / Portfolio",
            lessons: [
              { id: cid + "-l4", title: "Murakkab masalalar va real keys-stadi tahlili", type: "video", durationMin: 38, content: "Ekspert darajasidagi yechimlar va xatolarni tuzatish." },
              { id: cid + "-l5", title: "Yakuniy sinov va Sertifikat himoyasi", type: "text", durationMin: 40, content: "Yakuniy imtihon topshirish va FindIT sertifikatini olish." }
            ]
          }
        ]
      });
    }
  })();

  
  function generateDefaultYearlyActivity() {
    var days = [];
    
    for (var i = 0; i < 546; i++) {
      var hrs = 0;
      if (i % 9 === 0) hrs = 1.5;
      else if (i % 13 === 0) hrs = 2.5;
      else if (i % 17 === 0) hrs = 3.5;
      else if (i % 23 === 0) hrs = 4.5;
      else if (i > 480 && i % 3 === 0) hrs = 2.0 + ((i % 4) * 0.5);
      days.push(hrs);
    }
    days[543] = 3.0;
    days[544] = 4.0;
    days[545] = 2.5;
    return days;
  }

  var DEFAULT_USER = {
    id: "user-1",
    hasCompletedLogin: false,
    role: "student", 
    email: "baxbergen2010@gmail.com",
    name: "Baqbergen Xojanbergenov",
    handle: "baqbergen-xojanbergenov",
    initials: "BX",
    major: "Computer Science & Engineering",
    
    subjectCert: "IELTS Academic 8.0+ & SAT Math",
    honors: "IELTS 8.5 · CELTA Pass A · 1-o'rin Olimpiada",
    pastStudentsResult: "94% o'quvchilar IELTS 7.5+ va A+ natija qayd etdi (2026)",
    paymentCard: "8600 4921 •••• 7814",
    coursePrice: 420000,
    
    theme: "light",
    notifications: {
      courseUpdates: true,
      studentReviews: true,
      dailyReminders: true
    },
    videoDefaults: {
      autoplayPreview: true,
      defaultQuality: "1080p HD"
    },
    
    certificates: [
      {
        id: "cert-101",
        title: "IELTS Academic 7.5+ Mastery — Verified Completion",
        issuer: "FindIT · Dilnoza Rasulova (CELTA Pass A)",
        score: "Band 8.0 Equivalent (96%)",
        issuedAt: "2026-10-18",
        code: "FI-UZ-2026-8841"
      },
      {
        id: "cert-102",
        title: "Milliy Sertifikat Matematika (A+ Track)",
        issuer: "FindIT · Sarvar Toshev",
        score: "A+ Grade (94.5 / 100)",
        issuedAt: "2026-09-29",
        code: "FI-UZ-2026-7392"
      },
      {
        id: "cert-103",
        title: "Frontend & Data Engineering (Pandas + Web)",
        issuer: "FindIT · Oybek Karimov",
        score: "Honors Distinction (98%)",
        issuedAt: "2026-10-27",
        code: "FI-UZ-2026-9104"
      }
    ],
    yearlyActivityHours: generateDefaultYearlyActivity()
  };

  
  var INITIAL_ENROLLMENTS = [
    {
      courseId: "course-4",
      userId: "user-1",
      purchasedAt: "2026-10-10",
      completedLessonIds: ["l-401", "l-402", "l-403"],
      paymentMethod: "Payme"
    },
    {
      courseId: "course-1",
      userId: "user-1",
      purchasedAt: "2026-10-15",
      completedLessonIds: ["l-101", "l-102"],
      paymentMethod: "Click"
    }
  ];

  
  var INITIAL_LIKED_IDS = ["course-4", "course-10"];

  
  var INITIAL_REVIEWS = [
    {
      id: "rev-1",
      courseId: "course-4",
      userId: "user-2",
      userName: "Sardor Alimov",
      rating: 5,
      text: "Writing Task 2 bo'yicha yodlangan shablonlardan voz kechib, mantiqiy paragraf yozishni o'rgandim. Writing 6.0 dan 7.5 ga chiqdi!",
      createdAt: "2026-10-26",
      verifiedBuyer: true,
      creatorReply: "Tabriklayman, Sardor! Mehnatingiz natijasini berdi."
    },
    {
      id: "rev-2",
      courseId: "course-1",
      userId: "user-3",
      userName: "Shoxrux Mirzayev",
      rating: 5,
      text: "Stereometriya va parametrli tenglamalar juda tushunarli tahlil qilingan. O'tgan oyda A+ daraja oldim!",
      createdAt: "2026-10-24",
      verifiedBuyer: true,
      creatorReply: "Barakalla, Shoxrux! Keyingi bosqichlarda ham omad!"
    },
    {
      id: "rev-3",
      courseId: "course-10",
      userId: "user-4",
      userName: "Madina Qodirova",
      rating: 5,
      text: "Pandas, Matplotlib va veb-interfeys integratsiyasi bo'yicha eng amaliy kurs. Portfolio loyiham tayyor bo'ldi.",
      createdAt: "2026-10-21",
      verifiedBuyer: true,
      creatorReply: null
    }
  ];

  FindIt.seed = {
    COURSES: COURSES,
    DEFAULT_USER: DEFAULT_USER,
    INITIAL_ENROLLMENTS: INITIAL_ENROLLMENTS,
    INITIAL_LIKED_IDS: INITIAL_LIKED_IDS,
    INITIAL_REVIEWS: INITIAL_REVIEWS
  };
})(window);

(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});

  var KEYS = {
    USER: "findit:v3:user",
    COURSES: "findit:v3:courses",
    ENROLLMENTS: "findit:v3:enrollments",
    LIKED: "findit:v3:liked",
    REVIEWS: "findit:v3:reviews",
    FILTERS: "findit:v3:filters"
  };

  var memoryStore = {};

  function readStorage(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      if (raw !== null && raw !== undefined) {
        return JSON.parse(raw);
      }
    } catch (e) {}
    if (Object.prototype.hasOwnProperty.call(memoryStore, key)) {
      return memoryStore[key];
    }
    return fallback;
  }

  function writeStorage(key, val) {
    memoryStore[key] = val;
    try {
      global.localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
    return val;
  }

  function escapeHtml(str) {
    return String(str === null || str === undefined ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function initSeed() {
    var seed = FindIt.seed;
    if (!readStorage(KEYS.USER, null)) {
      writeStorage(KEYS.USER, JSON.parse(JSON.stringify(seed.DEFAULT_USER)));
    }
    if (!readStorage(KEYS.COURSES, null)) {
      writeStorage(KEYS.COURSES, JSON.parse(JSON.stringify(seed.COURSES)));
    }
    if (!readStorage(KEYS.ENROLLMENTS, null)) {
      writeStorage(KEYS.ENROLLMENTS, JSON.parse(JSON.stringify(seed.INITIAL_ENROLLMENTS)));
    }
    if (!readStorage(KEYS.LIKED, null)) {
      writeStorage(KEYS.LIKED, JSON.parse(JSON.stringify(seed.INITIAL_LIKED_IDS)));
    }
    if (!readStorage(KEYS.REVIEWS, null)) {
      writeStorage(KEYS.REVIEWS, JSON.parse(JSON.stringify(seed.INITIAL_REVIEWS)));
    }
  }

  function getUser() {
    initSeed();
    return readStorage(KEYS.USER, FindIt.seed.DEFAULT_USER);
  }

  function updateUser(updates) {
    var current = getUser();
    var next = Object.assign({}, current, updates || {});
    if (next.name) {
      var parts = String(next.name).trim().split(/\s+/);
      next.initials = ((parts[0] ? parts[0][0] : "F") + (parts[1] ? parts[1][0] : "I")).toUpperCase();
    }
    writeStorage(KEYS.USER, next);
    return next;
  }

  function getCourses() {
    initSeed();
    return readStorage(KEYS.COURSES, FindIt.seed.COURSES);
  }

  function getCourseBySlugOrId(slugOrId) {
    var list = getCourses();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === slugOrId || list[i].slug === slugOrId) {
        return list[i];
      }
    }
    return null;
  }

  /* When a Teacher logs in / registers via the Login Gate, upsert their course in the catalog so their pastStudentsResult, honors, subject, and price appear on their product card */
  function registerOrUpdateTeacherCourse(user) {
    if (!user || user.role !== "teacher") return null;
    var courses = getCourses();
    var teacherCourseId = "course-teacher-user";
    var slug = "teacher-" + (user.handle || "custom-course");
    var existingIdx = -1;
    for (var i = 0; i < courses.length; i++) {
      if (courses[i].id === teacherCourseId) {
        existingIdx = i;
        break;
      }
    }

    var rawSubject = String(user.subjectCert || "IELTS Academic 8.0+").trim();
    var detectedCat = "Other";
    if (/ielts|cefr|english|til/i.test(rawSubject)) detectedCat = "IELTS";
    else if (/milliy/i.test(rawSubject)) detectedCat = "Milliy Sertifikat";
    else if (/sat/i.test(rawSubject)) detectedCat = "SAT";
    else if (/a-level/i.test(rawSubject)) detectedCat = "A-Level";
    else if (/python|web|frontend|data|it/i.test(rawSubject)) detectedCat = "Tech skills";

    var courseObj = {
      id: teacherCourseId,
      slug: slug,
      title: rawSubject + " — Mualliflik Kursi",
      category: detectedCat,
      certificateTarget: rawSubject,
      creatorId: user.id || "user-1",
      creatorName: user.name || "Baqbergen Xojanbergenov",
      creatorHandle: user.handle || "baqbergen-xojanbergenov",
      teacherHonors: user.honors || "Verified Teacher Qualification",
      pastStudentsResult: user.pastStudentsResult || "94% o'quvchilar yuqori natija qayd etdi",
      price: Math.max(50000, Number(user.coursePrice) || 420000),
      rating: 4.97,
      reviewCount: 128,
      subscribers: 340,
      durationHours: 42,
      modulesCount: 4,
      level: "Intermediate",
      language: "Uzbek",
      updatedDate: "2026-11-08",
      iconType: "custom",
      shortDesc: user.name + " tomonidan yaratilgan maxsus sertifikat tayyorlov kursi (" + (user.honors || "") + ").",
      sections: [
        {
          title: "1-modul: Kirish va Sertifikat Strategiyasi",
          lessons: [
            { id: "l-t1", title: "Imtihon talablari va yuqori ball sirlari", type: "video", durationMin: 25, content: "Kursning dastlabki kirish darsi va o'quv rejasi." },
            { id: "l-t2", title: "Amaliy test va xatolar ustida ishlash", type: "text", durationMin: 35, content: "Avvalgi o'quvchilar tajribasi va metodika." }
          ]
        }
      ]
    };

    if (existingIdx !== -1) {
      courses[existingIdx] = courseObj;
    } else {
      courses.unshift(courseObj);
    }
    writeStorage(KEYS.COURSES, courses);
    return courseObj;
  }

  function getEnrollments() {
    initSeed();
    return readStorage(KEYS.ENROLLMENTS, []);
  }

  function getEnrollmentForCourse(courseId) {
    var list = getEnrollments();
    for (var i = 0; i < list.length; i++) {
      if (list[i].courseId === courseId) return list[i];
    }
    return null;
  }

  function applyForCourse(courseId, paymentAdapter) {
    var course = getCourseBySlugOrId(courseId);
    if (!course) return null;
    var list = getEnrollments();
    var existing = getEnrollmentForCourse(course.id);
    if (!existing) {
      var item = {
        courseId: course.id,
        userId: getUser().id || "user-1",
        purchasedAt: "2026-11-08",
        completedLessonIds: [],
        paymentMethod: paymentAdapter || "Payme"
      };
      list.push(item);
      writeStorage(KEYS.ENROLLMENTS, list);

      var courses = getCourses();
      courses.forEach(function (c) {
        if (c.id === course.id) {
          c.subscribers = (Number(c.subscribers) || 0) + 1;
        }
      });
      writeStorage(KEYS.COURSES, courses);
      return item;
    }
    return existing;
  }

  function removeEnrollment(courseId) {
    var list = getEnrollments().filter(function (e) {
      return e.courseId !== courseId;
    });
    writeStorage(KEYS.ENROLLMENTS, list);
    return list;
  }

  function getCourseProgress(courseId) {
    var course = getCourseBySlugOrId(courseId);
    if (!course) return { completed: 0, total: 1, percent: 0 };
    var total = 0;
    (course.sections || []).forEach(function (s) {
      total += (s.lessons || []).length;
    });
    if (total === 0) total = 1;
    var enr = getEnrollmentForCourse(course.id);
    var comp = enr && Array.isArray(enr.completedLessonIds) ? enr.completedLessonIds.length : 0;
    var pct = Math.min(100, Math.round((comp / total) * 100));
    return { completed: comp, total: total, percent: pct };
  }

  function toggleLessonComplete(courseId, lessonId) {
    var list = getEnrollments();
    var enr = list.find(function (e) { return e.courseId === courseId; });
    if (!enr) {
      enr = {
        courseId: courseId,
        userId: getUser().id || "user-1",
        purchasedAt: "2026-11-08",
        completedLessonIds: [],
        paymentMethod: "Direct Apply"
      };
      list.push(enr);
    }
    var idx = enr.completedLessonIds.indexOf(lessonId);
    if (idx === -1) {
      enr.completedLessonIds.push(lessonId);
    } else {
      enr.completedLessonIds.splice(idx, 1);
    }
    writeStorage(KEYS.ENROLLMENTS, list);
    return getCourseProgress(courseId);
  }

  /* Liked Courses (Point 15 & 16) */
  function getLikedIds() {
    initSeed();
    var list = readStorage(KEYS.LIKED, []);
    return Array.isArray(list) ? list : [];
  }

  function isCourseLiked(courseId) {
    return getLikedIds().indexOf(courseId) !== -1;
  }

  function toggleLikeCourse(courseId) {
    var list = getLikedIds().slice();
    var idx = list.indexOf(courseId);
    var nowLiked = false;
    if (idx === -1) {
      list.push(courseId);
      nowLiked = true;
    } else {
      list.splice(idx, 1);
      nowLiked = false;
    }
    writeStorage(KEYS.LIKED, list);
    return { liked: nowLiked, count: list.length };
  }

  /* Filters (Point 7 & 8) */
  function getFilters() {
    return readStorage(KEYS.FILTERS, {
      query: "",
      category: "all",
      maxPrice: 1500000,
      minRating: 0
    });
  }

  function saveFilters(next) {
    var merged = Object.assign({}, getFilters(), next || {});
    writeStorage(KEYS.FILTERS, merged);
    return merged;
  }

  /* Activity Heatmap Hours Logging (Point 4 & 5) */
  function logTodayActivityHours(hoursVal) {
    var user = getUser();
    var arr = Array.isArray(user.yearlyActivityHours) && user.yearlyActivityHours.length >= 364
      ? user.yearlyActivityHours.slice()
      : FindIt.seed.DEFAULT_USER.yearlyActivityHours.slice();
    arr[arr.length - 1] = Math.max(0, Number(hoursVal) || 0);
    user.yearlyActivityHours = arr;
    writeStorage(KEYS.USER, user);
    return arr[arr.length - 1];
  }

  /* Reviews */
  function getReviews() {
    initSeed();
    return readStorage(KEYS.REVIEWS, []);
  }

  function addReview(courseId, rating, text) {
    var user = getUser();
    var all = getReviews();
    var item = {
      id: "rev-" + Date.now(),
      courseId: courseId,
      userId: user.id || "user-1",
      userName: user.name || "Student",
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      text: String(text || "").trim(),
      createdAt: "2026-11-08",
      verifiedBuyer: true,
      creatorReply: null
    };
    all.unshift(item);
    writeStorage(KEYS.REVIEWS, all);
    return item;
  }

  function replyToReview(reviewId, replyText) {
    var all = getReviews();
    all.forEach(function (r) {
      if (r.id === reviewId) {
        r.creatorReply = String(replyText || "").trim();
      }
    });
    writeStorage(KEYS.REVIEWS, all);
  }

  FindIt.store = {
    escapeHtml: escapeHtml,
    initSeed: initSeed,
    getUser: getUser,
    updateUser: updateUser,
    getCourses: getCourses,
    getCourseBySlugOrId: getCourseBySlugOrId,
    registerOrUpdateTeacherCourse: registerOrUpdateTeacherCourse,
    getEnrollments: getEnrollments,
    getEnrollmentForCourse: getEnrollmentForCourse,
    applyForCourse: applyForCourse,
    removeEnrollment: removeEnrollment,
    getCourseProgress: getCourseProgress,
    toggleLessonComplete: toggleLessonComplete,
    getLikedIds: getLikedIds,
    isCourseLiked: isCourseLiked,
    toggleLikeCourse: toggleLikeCourse,
    getFilters: getFilters,
    saveFilters: saveFilters,
    logTodayActivityHours: logTodayActivityHours,
    getReviews: getReviews,
    addReview: addReview,
    replyToReview: replyToReview
  };
})(window);
