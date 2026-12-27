(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});
  var DEFAULT_LANG = "uz";
  var STORAGE_KEY = "findit:v3:lang";

  var DICT = {
    uz: {
      "auth.welcome": "FindIT platformasiga xush kelibsiz",
      "auth.choose_role": "Davom etish uchun o'quvchi yoki o'qituvchi sifatida kiring",
      "auth.role_student": "Student (O'quvchi)",
      "auth.role_teacher": "Teacher (O'qituvchi)",
      "auth.email": "Email manzil",
      "auth.username": "Foydalanuvchi nomi (Username)",
      "auth.password": "Parol",
      "auth.major": "Yo'nalishingiz (Major)",
      "auth.subject": "O'qitadigan fan va sertifikat",
      "auth.honors": "Yutuq va diplomlaringiz (Honors)",
      "auth.past_students": "Avvalgi o'quvchilaringiz natijalari (Kartochkada ko'rinadi)",
      "auth.card": "To'lov qabul qilish kartasi (Uzcard / Humo)",
      "auth.course_price": "Kurs narxi (so'm)",
      "auth.hint": "Ma'lumotlarni to'ldirib asosiy menyuga o'ting",
      "auth.submit": "Platformaga kirish →",

      "nav.main_menu": "Asosiy menyu",
      "nav.courses": "Kurslarim",
      "nav.liked": "Yoqtirilgan kurslar",
      "nav.studio": "Studio",
      "nav.profile": "Profil",
      "nav.settings": "Sozlamalar",
      "nav.switch_user": "Kirish / Rolni almashtirish",

      "search.placeholder": "Kurs nomi, o'qituvchi, sertifikat (IELTS, SAT, Milliy Sertifikat) bo'yicha qidiring...",
      "search.cat_all": "Barcha yo'nalishlar",
      "search.price_all": "Barcha narxlar",
      "search.rate_all": "Barcha reytinglar",
      "search.best_deal": "★ ENG FOYDALI TAKLIF · TAVSIYA ETILADI",
      "search.popular_title": "So'nggi ommabop kurslar",
      "search.results_count": "ta kurs topildi",
      "search.overscroll_end": "Ro'yxat oxiriga yetdingiz — barcha kurslar ko'rsatildi",

      "card.i_like_it": "I like it",
      "card.video_unavailable": "Video ko'rinishi mavjud emas",
      "card.modules": "kurs",
      "card.apply_btn": "Kursga yozilish",
      "card.continue_btn": "Darsni ochish",
      "card.more_info": "Batafsil",

      "progress.share_banner": "Yutuqlaringizni ulashing",
      "progress.share_banner_subtitle": "O'qishdagi yutuqlaringizni chiroyli posterga aylantiring",
      "progress.dialog_eyebrow": "FINDIT · O'QISH YO'LI",
      "progress.dialog_title": "Qaysi davrni tanlaysiz?",
      "progress.dialog_subtitle": "Faollik taqvimingiz va shu davrda yakunlangan bo'limlar tekshiriladi.",
      "progress.period_day": "Oxirgi kun",
      "progress.period_week": "Oxirgi hafta",
      "progress.period_month": "Oxirgi oy",
      "progress.period_year": "Oxirgi yil",
      "progress.utc_note": "Davrlar faollik taqvimingiz kabi UTC kunlari bo'yicha hisoblanadi.",
      "progress.poster_title": "O'qishdagi yutuqlaringiz",
      "progress.poster_subtitle": "Har bir qadam o'sishdir.",
      "progress.active_days": "Faol kunlar",
      "progress.study_time": "O'qish vaqti",
      "progress.best_streak": "Eng uzun seriya",
      "progress.units_completed": "Yakunlangan bo'limlar",
      "progress.activity_chart": "Faollik ritmi",
      "progress.completed_units": "Bu davrda yakunlangan bo'limlar",
      "progress.no_units": "Bu davrda bo'limlar yakunlanmagan. O'qish vaqtingiz faollik taqvimidan hisoblandi.",
      "progress.no_progress_title": "Bu davrda faollik topilmadi",
      "progress.no_progress_body": "Bu davrda hali yetarlicha o'qimadingiz. Davom eting va keyinroq yana urinib ko'ring!",
      "progress.try_another": "Boshqa davrni tanlash",
      "progress.share_action": "Ulashish",
      "progress.download_action": "Posterni yuklab olish",
      "progress.choose_period": "Davrni tanlash",
      "progress.close": "Yopish",
      "progress.loading": "Faollik tekshirilmoqda...",
      "progress.load_error": "Yutuqlarni yuklab bo'lmadi. Qaytadan urinib ko'ring.",
      "progress.try_again": "Qayta urinish",
      "progress.share_error": "Posterni ulashib bo'lmadi. Uni yuklab olishga urinib ko'ring.",
      "progress.download_fallback": "Bu brauzerda rasmni ulashib bo'lmaydi, poster yuklab olindi.",
      "progress.poster_theme": "Poster uslubi",
      "progress.theme_light": "Yorug'",
      "progress.theme_dark": "Qorong'i",
      "progress.course_progress": "Davr ichida kurs bo'yicha yakunlangan",
      "progress.course_completion": "Yakunlangan bo'limlar",
      "progress.total_time": "Jami vaqt",
      "progress.more_units": "ta bo'lim yana",
      "progress.more_courses": "ta kurs yana",
      "progress.video_action": "Videoni saqlash",
      "progress.video_saved_mp4": "Animatsion poster MP4 formatida saqlandi.",
      "progress.video_saved_webm": "Bu brauzer MP4 ni qo'llamaydi; animatsion poster WebM formatida saqlandi.",
      "progress.video_unavailable": "Bu brauzerda video eksport qilish ishlamaydi. Buning o'rniga posterni yuklab oling.",

      "profile.right_title": "Sizning profilingiz",
      "profile.courses_stat": "Yozilgan kurslar",
      "profile.certs_stat": "Sertifikatlar",
      "profile.activeness": "Faollik darajasi",
      "profile.year_activity": "Oxirgi yildagi faollik (Активность за последний год)",
      "profile.next_day_utc": "Следующий день в 00:00 UTC",
      "profile.log_hours": "Bugungi dars soatini qo'shish:",
      "profile.earned_certs": "Qo'lga kiritilgan sertifikatlar",

      "studio.title": "O'qituvchi Studio Paneli",
      "studio.activeness": "Kurs faolligi",
      "studio.profit": "Sof foyda (Daromad)",
      "studio.reviews": "O'quvchilar fikrlari va sharhlari",

      "settings.title": "Platforma sozlamalari",
      "settings.theme": "Rang mavzusi (Light / Night Mode)",
      "settings.notifications": "Bildirishnomalar (Notifications)",
      "settings.video": "Video ijro sozlamalari (Video Playback)",
      "settings.account": "Hisob va Rolni boshqarish (Student / Teacher)",
      "checkout.title": "Kursga yozilish (Demo To'lov)"
    },
    ru: {
      "auth.welcome": "Добро пожаловать в FindIT",
      "auth.choose_role": "Войдите как студент или преподаватель, чтобы продолжить",
      "auth.role_student": "Студент (Student)",
      "auth.role_teacher": "Преподаватель (Teacher)",
      "auth.email": "Электронная почта (Email)",
      "auth.username": "Имя пользователя (Username)",
      "auth.password": "Пароль",
      "auth.major": "Специальность (Major)",
      "auth.subject": "Предмет и сертификат обучения",
      "auth.honors": "Ваши достижения и дипломы (Honors)",
      "auth.past_students": "Результаты прошлых учеников (На карточке курса)",
      "auth.card": "Карта для выплат (Uzcard / Humo)",
      "auth.course_price": "Стоимость курса (сум)",
      "auth.hint": "Заполните данные для перехода в главное меню",
      "auth.submit": "Войти на платформу →",

      "nav.main_menu": "Главное меню",
      "nav.courses": "Мои курсы",
      "nav.liked": "Понравившиеся курсы",
      "nav.studio": "Студия",
      "nav.profile": "Профиль",
      "nav.settings": "Настройки",
      "nav.switch_user": "Вход / Сменить роль",

      "search.placeholder": "Поиск по названию курса, учителю или сертификату (IELTS, SAT)...",
      "search.cat_all": "Все категории",
      "search.price_all": "Любая цена",
      "search.rate_all": "Любой рейтинг",
      "search.best_deal": "★ ЛУЧШЕЕ ПРЕДЛОЖЕНИЕ · РЕКОМЕНДУЕМ",
      "search.popular_title": "Популярные курсы",
      "search.results_count": "курсов найдено",
      "search.overscroll_end": "Вы достигли конца списка курсов",

      "card.i_like_it": "I like it",
      "card.video_unavailable": "Предпросмотр видео недоступен",
      "card.modules": "курса",
      "card.apply_btn": "Записаться",
      "card.continue_btn": "Открыть курс",
      "card.more_info": "Подробнее",

      "progress.share_banner": "Поделитесь своими успехами",
      "progress.share_banner_subtitle": "Превратите результаты занятий в красивый постер",
      "progress.dialog_eyebrow": "FINDIT · ВАШ ПУТЬ",
      "progress.dialog_title": "Выберите период",
      "progress.dialog_subtitle": "Мы проверим календарь активности и завершённые за этот период разделы.",
      "progress.period_day": "Последний день",
      "progress.period_week": "Последняя неделя",
      "progress.period_month": "Последний месяц",
      "progress.period_year": "Последний год",
      "progress.utc_note": "Периоды считаются по дням UTC, как в календаре активности.",
      "progress.poster_title": "Ваши успехи в учёбе",
      "progress.poster_subtitle": "Каждый шаг — это рост.",
      "progress.active_days": "Активные дни",
      "progress.study_time": "Время учёбы",
      "progress.best_streak": "Лучшая серия",
      "progress.units_completed": "Завершённые разделы",
      "progress.activity_chart": "Ваш ритм занятий",
      "progress.completed_units": "Разделы, завершённые за этот период",
      "progress.no_units": "За этот период разделы не завершались. Время учёбы рассчитано по календарю активности.",
      "progress.no_progress_title": "За этот период активности нет",
      "progress.no_progress_body": "Пока за этот период недостаточно занятий. Продолжайте учиться и возвращайтесь позже!",
      "progress.try_another": "Выбрать другой период",
      "progress.share_action": "Поделиться",
      "progress.download_action": "Скачать постер",
      "progress.choose_period": "Выбрать период",
      "progress.close": "Закрыть",
      "progress.loading": "Проверяем активность...",
      "progress.load_error": "Не удалось загрузить результаты. Попробуйте ещё раз.",
      "progress.try_again": "Повторить",
      "progress.share_error": "Не удалось поделиться постером. Попробуйте скачать его.",
      "progress.download_fallback": "В этом браузере нельзя поделиться изображением, поэтому постер скачан.",
      "progress.poster_theme": "Тема постера",
      "progress.theme_light": "Светлая",
      "progress.theme_dark": "Тёмная",
      "progress.course_progress": "Завершено в курсе за этот период",
      "progress.course_completion": "Завершённые разделы",
      "progress.total_time": "Всего",
      "progress.more_units": "раздела ещё",
      "progress.more_courses": "курса ещё",
      "progress.video_action": "Сохранить видео",
      "progress.video_saved_mp4": "Анимированный постер сохранён в формате MP4.",
      "progress.video_saved_webm": "Этот браузер не поддерживает MP4; анимированный постер сохранён в WebM.",
      "progress.video_unavailable": "Экспорт видео не поддерживается этим браузером. Вместо этого скачайте постер.",

      "profile.right_title": "Ваш профиль",
      "profile.courses_stat": "Мои курсы",
      "profile.certs_stat": "Сертификаты",
      "profile.activeness": "Уровень активности",
      "profile.year_activity": "Активность за последний год",
      "profile.next_day_utc": "Следующий день в 00:00 UTC",
      "profile.log_hours": "Отметить часы учебы сегодня:",
      "profile.earned_certs": "Полученные сертификаты",

      "studio.title": "Студия преподавателя",
      "studio.activeness": "Активность курса",
      "studio.profit": "Чистая прибыль",
      "studio.reviews": "Отзывы учеников",

      "settings.title": "Настройки платформы",
      "settings.theme": "Цветовая тема (Light / Night Mode)",
      "settings.notifications": "Уведомления (Notifications)",
      "settings.video": "Настройки видео (Video Playback)",
      "settings.account": "Аккаунт и смена роли (Student / Teacher)",
      "checkout.title": "Запись на курс (Демо оплата)"
    },
    en: {
      "auth.welcome": "Welcome to FindIT",
      "auth.choose_role": "Sign in as a Student or Teacher to continue",
      "auth.role_student": "Student",
      "auth.role_teacher": "Teacher",
      "auth.email": "Email Address",
      "auth.username": "Username",
      "auth.password": "Password",
      "auth.major": "Your Major",
      "auth.subject": "Subject & Certificate Planning to Teach",
      "auth.honors": "Your Honors & Achievements (Qualification)",
      "auth.past_students": "Past Students Results (Shown in product card)",
      "auth.card": "Payment Card for Payouts (Uzcard / Humo)",
      "auth.course_price": "Course Price (UZS)",
      "auth.hint": "Complete your profile to enter the main menu",
      "auth.submit": "Continue to Main Menu →",

      "nav.main_menu": "Main menu",
      "nav.courses": "Courses",
      "nav.liked": "Liked courses",
      "nav.studio": "Studio",
      "nav.profile": "Profile",
      "nav.settings": "Settings",
      "nav.switch_user": "Login / Switch Role",

      "search.placeholder": "Search by course name, teacher, or certificate (IELTS, SAT, Milliy Sertifikat)...",
      "search.cat_all": "All Categories",
      "search.price_all": "Any Price",
      "search.rate_all": "Any Rating",
      "search.best_deal": "★ BEST DEAL IN MARKET · MOST RECOMMENDED",
      "search.popular_title": "Recent Popular Courses",
      "search.results_count": "courses found",
      "search.overscroll_end": "You reached the end of the course list",

      "card.i_like_it": "I like it",
      "card.video_unavailable": "Video preview unavailable",
      "card.modules": "courses",
      "card.apply_btn": "Apply Now",
      "card.continue_btn": "Open Course",
      "card.more_info": "More Info",

      "progress.share_banner": "Share your progress",
      "progress.share_banner_subtitle": "Turn your study milestones into a poster worth sharing.",
      "progress.dialog_eyebrow": "FINDIT · YOUR STUDY STORY",
      "progress.dialog_title": "Choose a time period",
      "progress.dialog_subtitle": "We’ll check your activity calendar and the units completed in that period.",
      "progress.period_day": "Last Day",
      "progress.period_week": "Last Week",
      "progress.period_month": "Last Month",
      "progress.period_year": "Last Year",
      "progress.utc_note": "Periods use the same UTC days as your activity calendar.",
      "progress.poster_title": "Your study progress",
      "progress.poster_subtitle": "Small steps add up.",
      "progress.active_days": "Active days",
      "progress.study_time": "Study time",
      "progress.best_streak": "Longest streak",
      "progress.units_completed": "Units completed",
      "progress.activity_chart": "Your study rhythm",
      "progress.completed_units": "Units completed in this period",
      "progress.no_units": "No units were completed in this period. Study time is still counted from your activity calendar.",
      "progress.no_progress_title": "No activity in this period yet",
      "progress.no_progress_body": "You haven’t studied enough in this period yet. Keep going and come back later!",
      "progress.try_another": "Choose another period",
      "progress.share_action": "Share",
      "progress.download_action": "Download poster",
      "progress.choose_period": "Choose period",
      "progress.close": "Close",
      "progress.loading": "Checking your activity...",
      "progress.load_error": "Could not load your progress. Please try again.",
      "progress.try_again": "Try again",
      "progress.share_error": "Could not share the poster. Try downloading it instead.",
      "progress.download_fallback": "Image sharing is not available in this browser, so the poster was downloaded.",
      "progress.poster_theme": "Poster theme",
      "progress.theme_light": "Light",
      "progress.theme_dark": "Dark",
      "progress.course_progress": "of the course completed this period",
      "progress.course_completion": "Course completion",
      "progress.total_time": "Total",
      "progress.more_units": "more units",
      "progress.more_courses": "more courses",
      "progress.video_action": "Save video",
      "progress.video_saved_mp4": "Animated poster saved as an MP4 video.",
      "progress.video_saved_webm": "This browser does not support MP4; the animated poster was saved as WebM.",
      "progress.video_unavailable": "Video export is not supported in this browser. Download the poster instead.",

      "profile.right_title": "Your Profile",
      "profile.courses_stat": "Applied Courses",
      "profile.certs_stat": "Certificates",
      "profile.activeness": "Activeness Rate",
      "profile.year_activity": "Activeness over the last year (Активность за последний год)",
      "profile.next_day_utc": "Следующий день в 00:00 UTC",
      "profile.log_hours": "Log hours studied today:",
      "profile.earned_certs": "Earned Certificates",

      "studio.title": "Teacher Studio",
      "studio.activeness": "Course Activeness",
      "studio.profit": "Total Profit Made",
      "studio.reviews": "Student Feedback Reviews",

      "settings.title": "Platform Settings",
      "settings.theme": "Color Thematics (Light / Night Mode)",
      "settings.notifications": "Notification Toggles",
      "settings.video": "Video Playback Defaults",
      "settings.account": "Account & Role Switch (Student / Teacher)",
      "checkout.title": "Apply for Course (Demo Checkout)"
    }
  };

  function getLang() {
    try {
      var saved = global.localStorage.getItem(STORAGE_KEY);
      if (saved && DICT[saved]) return saved;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function setLang(lang) {
    var code = DICT[lang] ? lang : DEFAULT_LANG;
    try {
      global.localStorage.setItem(STORAGE_KEY, code);
    } catch (e) {}
    if (document && document.documentElement) {
      document.documentElement.setAttribute("lang", code);
    }
    return code;
  }

  function t(key, fallback) {
    var lang = getLang();
    var table = DICT[lang] || DICT[DEFAULT_LANG];
    if (table && Object.prototype.hasOwnProperty.call(table, key)) {
      return table[key];
    }
    var defTable = DICT[DEFAULT_LANG];
    if (defTable && Object.prototype.hasOwnProperty.call(defTable, key)) {
      return defTable[key];
    }
    return fallback !== undefined ? fallback : key;
  }

  
  var EXTRA_DICT = {
    uz: {
      "nav.admin": "Admin Panel",
      "cat.Grafik Dizayn": "Grafik Dizayn",
      "cat.Biznes & Moliya": "Biznes & Moliya",
      "cat.Chet tillari": "Chet tillari",
      "cat.Kiberxavfsizlik": "Kiberxavfsizlik",

      "search.no_results": "Qidiruv va filtr bo'yicha kurs topilmadi. Filtrlarni tiklab ko'ring.",
      "search.rate_and_up": "va yuqori",
      "unit.hours_short": "soat",
      "unit.hours_abbr": "s",
      "unit.days": "kun",
      "unit.students": "talaba",
      "unit.minutes": "daq",
      "unit.lessons": "dars",

      "right.active_courses": "Faol kurslaringiz",
      "right.folder": "Papka",
      "right.no_enrolled": "Hozircha kursga yozilmagansiz.",
      "right.open_profile": "Profilni ochish →",
      "right.today": "Bugun",
      "right.calendar_link": "Kalendar →",
      "sidebar.no_courses": "Hozircha yozilgan kurs yo'q",

      "courses.empty_title": "Kurslar papkasi bo'sh",
      "courses.empty_sub": "Siz hali birorta kursga yozilmagansiz. Asosiy menyudan kurs tanlab yoziling.",
      "courses.browse_btn": "Kurslarni ko'rish",
      "courses.title": "Mening kurslarim",
      "courses.subtitle_prefix": "Siz ",
      "courses.subtitle_suffix": " ta kursga yozilgansiz",
      "courses.add_new": "+ Yangi kurs qo'shish",
      "courses.teacher_label": "O'qituvchi",
      "courses.mastery_label": "O'zlashtirish",
      "courses.unenroll_btn": "Kursdan chiqish",
      "courses.lesson_done": "Bajarildi ✓",
      "courses.lesson_mark": "Bajarildi deb belgilash",

      "liked.title": "Yoqtirilgan kurslar",
      "liked.subtitle_prefix": "Siz saqlab qo'ygan kurslar soni: ",
      "liked.subtitle_suffix": " ta",
      "liked.empty_title": "Yoqtirilgan kurslar ro'yxati bo'sh",
      "liked.empty_sub": "Kurs kartochkasining yuqori o'ng burchagidagi yurakcha (I like it) tugmasini bosing.",

      "profile.Extended_badge": "Kengaytirilgan · 78 hafta (546 kun)",
      "profile.active_days": "Faol kunlar",
      "profile.total_hours": "Jami o'quv soati",
      "profile.current_streak": "Joriy streak",
      "profile.longest_streak": "Rekord streak",
      "profile.monthly_breakdown": "Oylar kesimida o'quv soatlari va faollik dinamikasi (12 oylik tahlil)",
      "profile.click_cell_hint": "Katakchani bosib soatni o'zgartirishingiz mumkin",
      "profile.less": "Kamroq (0s)",
      "profile.more": "Ko'proq (4+ soat)",
      "profile.major_label": "Yo'nalish / Mutaxassislik",
      "profile.honors_label": "Yutuqlar",
      "profile.card_label": "To'lov kartasi",

      "studio.payout_card": "To'lov kartasi",
      "studio.active_badge": "Faol",
      "studio.total_students": "Jami o'quvchilar",
      "studio.high_attendance": "Haftalik davomat yuqori",
      "studio.gross_revenue": "Umumiy tushum",
      "studio.net_share": "Sof 95–98%",
      "studio.reviews_count": "ta sharh",
      "studio.table_title": "Kurslaringiz faolligi va daromadi",
      "studio.col_course": "Kurs nomi va natijalar",
      "studio.col_activeness": "Faollik darajasi",
      "studio.col_price": "Narxi",
      "studio.col_profit": "Sof foyda (Profit)",
      "studio.col_rating": "Reyting",
      "studio.your_reply": "Sizning javobingiz",
      "studio.reply_placeholder": "O'quvchi fikriga javob yozing...",
      "studio.reply_btn": "Javob",

      "settings.theme_desc": "Light mode asl ranglarni saqlaydi. Night mode dasturchilar uchun VS Code Dark (#1E1E1E) va yumshoq oltin-sariq (#E2B714) urg'u rangiga o'tkazadi.",
      "settings.light_btn": "Light Mode (Indigo & White)",
      "settings.dark_btn": "Night Mode (Code Dark & Yellow)",
      "settings.current_role": "Joriy rol",
      "settings.role_desc": "Rolni almashtirsangiz chap menyuda Studio bo'limi ko'rinadi yoki yashiriladi.",
      "settings.student_mode": "Student rejimi",
      "settings.teacher_mode": "Teacher rejimi (Studio)",
      "settings.open_login_btn": "Kirish oynasini ochish",
      "settings.notif_updates": "Kurs yangilanishlari va yangi darslar haqida xabar berish",
      "settings.notif_reviews": "Yangi o'quvchi sharhlari va izohlari (Studio)",
      "settings.notif_reminders": "Kunlik Stepik faollik (streak) eslatmalari",
      "settings.vid_autoplay": "Kurs preview videolarini avtomatik ijro etish",
      "settings.vid_quality": "Standart video sifati:",

      "checkout.course_price": "Kurs narxi:",
      "checkout.total_pay": "Jami to'lov:",
      "checkout.choose_method": "To'lov tizimini tanlang:",
      "checkout.payme_desc": "Payme — Xavfsiz to'lov",
      "checkout.click_desc": "Click Up — Tezkor to'lov",
      "checkout.submit_prefix": "Kursga yozilish (Apply) · ",

      "detail.not_found": "Kurs topilmadi.",
      "detail.back_main": "Asosiy menyuga qaytish",
      "detail.open_in_folder": "Papkada darsni ochish →",
      "detail.price_label": "Narxi:",
      "detail.reviews_title": "O'quvchilar sharhlari",
      "detail.no_reviews": "Hozircha sharhlar yo'q.",

      "admin.title": "FindIT Master Admin Panel",
      "admin.subtitle": "Faqat tasdiqlangan administratorlar uchun · SQLite ma'lumotlar bazasi va audit jurnali",
      "admin.load_btn": "Ma'lumotlarni yuklash →",
      "admin.hint": "Administrator huquqi faqat server bazasida beriladi.",
      "admin.enter_key": "Administrator sifatida tizimga kiring.",
      "hero.eyebrow": "FIND IT · MASTER IT · TEACH IT",
      "hero.title": "Tasdiqlangan natijali mentorlardan kurs tanlang",
      "hero.subtitle": "IELTS, Milliy Sertifikat, Digital SAT va zamonaviy IT yo'nalishlari bo'yicha narx, reyting va bitiruvchi natijalarini solishtiring.",
      "hero.stat_courses": "100+ Kurs",
      "hero.stat_tracks": "10 Yo'nalish",
      "hero.stat_verified": "Value Score"
    },
    ru: {
      "nav.admin": "Админ панель",
      "cat.Grafik Dizayn": "Графический дизайн",
      "cat.Biznes & Moliya": "Бизнес и финансы",
      "cat.Chet tillari": "Иностранные языки",
      "cat.Kiberxavfsizlik": "Кибербезопасность",

      "search.no_results": "Курсы по вашему запросу не найдены. Попробуйте сбросить фильтры.",
      "search.rate_and_up": "и выше",
      "unit.hours_short": "ч.",
      "unit.hours_abbr": "ч",
      "unit.days": "дн.",
      "unit.students": "студентов",
      "unit.minutes": "мин",
      "unit.lessons": "уроков",

      "right.active_courses": "Активные курсы",
      "right.folder": "Папка",
      "right.no_enrolled": "Вы еще не записаны на курсы.",
      "right.open_profile": "Открыть профиль →",
      "right.today": "Сегодня",
      "right.calendar_link": "Календарь →",
      "sidebar.no_courses": "Нет активных курсов",

      "courses.empty_title": "Папка курсов пуста",
      "courses.empty_sub": "Вы еще не записались ни на один курс. Выберите курс в главном меню.",
      "courses.browse_btn": "Смотреть курсы",
      "courses.title": "Мои курсы",
      "courses.subtitle_prefix": "Вы записаны на ",
      "courses.subtitle_suffix": " курса(ов)",
      "courses.add_new": "+ Добавить новый курс",
      "courses.teacher_label": "Преподаватель",
      "courses.mastery_label": "Прогресс",
      "courses.unenroll_btn": "Покинуть курс",
      "courses.lesson_done": "Выполнено ✓",
      "courses.lesson_mark": "Отметить выполненным",

      "liked.title": "Понравившиеся курсы",
      "liked.subtitle_prefix": "Сохранено курсов: ",
      "liked.subtitle_suffix": " шт.",
      "liked.empty_title": "Список понравившихся курсов пуст",
      "liked.empty_sub": "Нажмите на сердечко (I like it) в правом верхнем углу карточки курса.",

      "profile.Extended_badge": "Расширенный · 78 недель (546 дней)",
      "profile.active_days": "Активные дни",
      "profile.total_hours": "Всего часов учебы",
      "profile.current_streak": "Текущая серия",
      "profile.longest_streak": "Рекорд серии",
      "profile.monthly_breakdown": "Часы обучения и динамика активности по месяцам (анализ за 12 мес.)",
      "profile.click_cell_hint": "Нажмите на ячейку, чтобы изменить часы",
      "profile.less": "Меньше (0ч)",
      "profile.more": "Больше (4+ ч.)",
      "profile.major_label": "Специальность / Направление",
      "profile.honors_label": "Достижения",
      "profile.card_label": "Карта выплат",

      "studio.payout_card": "Карта выплат",
      "studio.active_badge": "Активен",
      "studio.total_students": "Всего учеников",
      "studio.high_attendance": "Высокая недельная посещаемость",
      "studio.gross_revenue": "Общий оборот",
      "studio.net_share": "Чистыми 95–98%",
      "studio.reviews_count": "отзывов",
      "studio.table_title": "Активность и доход ваших курсов",
      "studio.col_course": "Название курса и результаты",
      "studio.col_activeness": "Уровень активности",
      "studio.col_price": "Цена",
      "studio.col_profit": "Чистая прибыль (Profit)",
      "studio.col_rating": "Рейтинг",
      "studio.your_reply": "Ваш ответ",
      "studio.reply_placeholder": "Ответить на отзыв студента...",
      "studio.reply_btn": "Ответить",

      "settings.theme_desc": "Светлая тема сохраняет фирменные цвета. Ночной режим включает темную тему VS Code (#1E1E1E) с мягким золотисто-желтым акцентом (#E2B714).",
      "settings.light_btn": "Светлая тема (Indigo & White)",
      "settings.dark_btn": "Ночной режим (Code Dark & Yellow)",
      "settings.current_role": "Текущая роль",
      "settings.role_desc": "При смене роли раздел «Студия» в левом меню появляется или скрывается.",
      "settings.student_mode": "Режим студента",
      "settings.teacher_mode": "Режим преподавателя (Studio)",
      "settings.open_login_btn": "Открыть окно входа",
      "settings.notif_updates": "Уведомлять об обновлениях курсов и новых уроках",
      "settings.notif_reviews": "Новые отзывы и комментарии студентов (Студия)",
      "settings.notif_reminders": "Ежедневные напоминания о серии активности Stepik",
      "settings.vid_autoplay": "Автоматически воспроизводить превью видео курсов",
      "settings.vid_quality": "Качество видео по умолчанию:",

      "checkout.course_price": "Стоимость курса:",
      "checkout.total_pay": "Итого к оплате:",
      "checkout.choose_method": "Выберите способ оплаты:",
      "checkout.payme_desc": "Payme — Безопасная оплата",
      "checkout.click_desc": "Click Up — Быстрая оплата",
      "checkout.submit_prefix": "Записаться на курс · ",

      "detail.not_found": "Курс не найден.",
      "detail.back_main": "Вернуться в главное меню",
      "detail.open_in_folder": "Открыть урок в папке →",
      "detail.price_label": "Цена:",
      "detail.reviews_title": "Отзывы студентов",
      "detail.no_reviews": "Отзывов пока нет.",

      "admin.title": "Панель главного администратора FindIT",
      "admin.subtitle": "Только для авторизованных администраторов · База данных SQLite и журнал аудита",
      "admin.load_btn": "Загрузить данные →",
      "admin.hint": "Роль администратора назначается только непосредственно в базе данных сервера.",
      "admin.enter_key": "Войдите в систему как администратор.",
      "hero.eyebrow": "FIND IT · MASTER IT · TEACH IT",
      "hero.title": "Выбирайте курсы от менторов с доказанными результатами",
      "hero.subtitle": "Сравнивайте цены, рейтинги и реальные достижения выпускников по IELTS, Нац. сертификату, Digital SAT и IT.",
      "hero.stat_courses": "100+ Курсов",
      "hero.stat_tracks": "10 Направлений",
      "hero.stat_verified": "Value Score"
    },
    en: {
      "nav.admin": "Admin Panel",
      "cat.Grafik Dizayn": "Graphic Design",
      "cat.Biznes & Moliya": "Business & Finance",
      "cat.Chet tillari": "Foreign Languages",
      "cat.Kiberxavfsizlik": "Cybersecurity",

      "search.no_results": "No courses matched your search and filters. Try resetting the filters.",
      "search.rate_and_up": "& up",
      "unit.hours_short": "hrs",
      "unit.hours_abbr": "h",
      "unit.days": "days",
      "unit.students": "students",
      "unit.minutes": "min",
      "unit.lessons": "lessons",

      "right.active_courses": "Your Active Courses",
      "right.folder": "Folder",
      "right.no_enrolled": "No courses enrolled yet.",
      "right.open_profile": "Open Profile →",
      "right.today": "Today",
      "right.calendar_link": "Calendar →",
      "sidebar.no_courses": "No enrolled courses yet",

      "courses.empty_title": "Courses folder is empty",
      "courses.empty_sub": "You haven't enrolled in any courses yet. Browse the main menu to apply.",
      "courses.browse_btn": "Browse Courses",
      "courses.title": "My Courses",
      "courses.subtitle_prefix": "You are enrolled in ",
      "courses.subtitle_suffix": " course(s)",
      "courses.add_new": "+ Add New Course",
      "courses.teacher_label": "Instructor",
      "courses.mastery_label": "Progress",
      "courses.unenroll_btn": "Leave Course",
      "courses.lesson_done": "Completed ✓",
      "courses.lesson_mark": "Mark as Complete",

      "liked.title": "Liked Courses",
      "liked.subtitle_prefix": "Saved courses count: ",
      "liked.subtitle_suffix": "",
      "liked.empty_title": "Your liked courses list is empty",
      "liked.empty_sub": "Click the heart button (I like it) in the top-right corner of any course card.",

      "profile.Extended_badge": "Extended · 78 Weeks (546 Days)",
      "profile.active_days": "Active days",
      "profile.total_hours": "Total study hours",
      "profile.current_streak": "Current streak",
      "profile.longest_streak": "Longest streak",
      "profile.monthly_breakdown": "Monthly Study Hours & Activity Breakdown (12-Month Analysis)",
      "profile.click_cell_hint": "Click any square to adjust hours",
      "profile.less": "Less (0h)",
      "profile.more": "More (4+ hrs)",
      "profile.major_label": "Major / Specialty",
      "profile.honors_label": "Honors",
      "profile.card_label": "Payout Card",

      "studio.payout_card": "Payout Card",
      "studio.active_badge": "Active",
      "studio.total_students": "Total students",
      "studio.high_attendance": "High weekly attendance",
      "studio.gross_revenue": "Gross revenue",
      "studio.net_share": "Net 95–98%",
      "studio.reviews_count": "reviews",
      "studio.table_title": "Your Courses Activeness & Earnings",
      "studio.col_course": "Course Name & Student Outcomes",
      "studio.col_activeness": "Activeness Rate",
      "studio.col_price": "Price",
      "studio.col_profit": "Net Profit",
      "studio.col_rating": "Rating",
      "studio.your_reply": "Your reply",
      "studio.reply_placeholder": "Write a reply to student feedback...",
      "studio.reply_btn": "Reply",

      "settings.theme_desc": "Light mode keeps the classic palette. Night mode switches to VS Code Dark (#1E1E1E) with warm gold-yellow (#E2B714) accents.",
      "settings.light_btn": "Light Mode (Indigo & White)",
      "settings.dark_btn": "Night Mode (Code Dark & Yellow)",
      "settings.current_role": "Current role",
      "settings.role_desc": "Switching roles shows or hides the Teacher Studio section in the left sidebar.",
      "settings.student_mode": "Student Mode",
      "settings.teacher_mode": "Teacher Mode (Studio)",
      "settings.open_login_btn": "Open Sign-In Dialog",
      "settings.notif_updates": "Notify me about course updates and new lessons",
      "settings.notif_reviews": "New student reviews and comments (Studio)",
      "settings.notif_reminders": "Daily Stepik activity streak reminders",
      "settings.vid_autoplay": "Autoplay course preview videos",
      "settings.vid_quality": "Default video quality:",

      "checkout.course_price": "Course price:",
      "checkout.total_pay": "Total due:",
      "checkout.choose_method": "Select payment method:",
      "checkout.payme_desc": "Payme — Secure Checkout",
      "checkout.click_desc": "Click Up — Instant Payment",
      "checkout.submit_prefix": "Apply & Enroll · ",

      "detail.not_found": "Course not found.",
      "detail.back_main": "Back to Main Menu",
      "detail.open_in_folder": "Open Lesson in Folder →",
      "detail.price_label": "Price:",
      "detail.reviews_title": "Student Reviews",
      "detail.no_reviews": "No reviews yet.",

      "admin.title": "FindIT Master Admin Panel",
      "admin.subtitle": "Restricted to authenticated administrators · SQLite database and audit log",
      "admin.load_btn": "Load Overview →",
      "admin.hint": "Admin privileges are assigned only through the server database.",
      "admin.enter_key": "Sign in with an administrator account.",
      "hero.eyebrow": "FIND IT · MASTER IT · TEACH IT",
      "hero.title": "Find courses backed by verified student outcomes",
      "hero.subtitle": "Compare transparent pricing, ratings, and past graduate scores across IELTS, National Certificates, Digital SAT, and Tech.",
      "hero.stat_courses": "100+ Courses",
      "hero.stat_tracks": "10 Tracks",
      "hero.stat_verified": "Value Ranked"
    }
  };

  ["uz", "ru", "en"].forEach(function (lc) {
    if (DICT[lc] && EXTRA_DICT[lc]) {
      Object.assign(DICT[lc], EXTRA_DICT[lc]);
    }
  });

  
  function translateDynamicText(text) {
    var lang = getLang();
    var s = String(text == null ? "" : text);
    if (!s || lang === "uz") return s;

    var pairs = lang === "en" ? [
      ["Milliy Sertifikat Matematika: A+ Darajaga Tizimli Tayyorlov", "National Certificate Mathematics: Systematic A+ Preparation"],
      ["Milliy Sertifikat Ona Tili va Adabiyot: 75 Ballik Esse va Tahlil", "National Certificate Native Language & Literature: 75-Pt Essay & Analysis"],
      ["Kasb: Frontend va Data Muhandisi (Pandas + Matplotlib + Web)", "Career Track: Frontend & Data Engineer (Pandas + Matplotlib + Web)"],
      ["Kasb \"Ma'lumotlar Muhandisi\" (Data Engineer: Python, SQL, Airflow)", "Career Track: Data Engineer (Python, SQL, Airflow)"],
      ["Milliy Sertifikat Fizika: Mexanika va Elektrodinamika A+", "National Certificate Physics: Mechanics & Electrodynamics A+"],
      ["Milliy Sertifikat Ona Tili va Adabiyot: Esse va Test", "National Certificate Native Language & Literature: Essay & Test"],
      ["Milliy Sertifikat Kimyo: Organik va Noorganik Masalalar", "National Certificate Chemistry: Organic & Inorganic Problems"],
      ["Milliy Sertifikat Biologiya: Genetika va Sitologiya A+", "National Certificate Biology: Genetics & Cytology A+"],
      ["Milliy Sertifikat Tarix: Xronologiya va Manbashunoslik", "National Certificate History: Chronology & Source Analysis"],
      ["Milliy Sertifikat Geografiya va Iqtisodiy Xarita Tahlili", "National Certificate Geography & Economic Map Analysis"],
      ["Milliy Sertifikat Rus Tili C1 Akademik Tayyorlov", "National Certificate Russian Language C1 Academic Prep"],
      ["Milliy Sertifikat Algebra va Geometriya Olimpiada Track", "National Certificate Algebra & Geometry Olympiad Track"],
      [" — Intensiv Amaliyot", " — Intensive Practice"],
      [" — Mualliflik Kursi", " — Author's Course"],
      ["96% bitiruvchilar IELTS 7.5+ oldi", "96% of graduates scored IELTS 7.5+"],
      ["94% o'quvchilar A va A+ sertifikat oldi", "94% of students earned A & A+ certificates"],
      ["O'rtacha +210 ball o'sish · 89% o'quvchi 1480+ oldi", "Avg +210 pt score boost · 89% scored 1480+"],
      ["88% bitiruvchilar IT-Park va xalqaro stajirovkaga kirdi", "88% of graduates joined IT-Park & international internships"],
      ["91% o'quvchilar 6 haftada Writing ballini +1.0 ga oshirdi", "91% improved Writing by +1.0 band in 6 weeks"],
      ["92% bitiruvchilar Junior/Middle Data Engineer sifatida ish boshladi", "92% started working as Junior/Middle Data Engineers"],
      ["93% o'quvchilar essedan 65+ ball to'pladi", "93% scored 65+ on the essay section"],
      ["90% o'quvchilar Paper 1 va Paper 3 dan A/A* oldi", "90% achieved A/A* in Paper 1 & Paper 3"],
      ["89% bitiruvchilar IT kompaniyalarga ishga kirdi", "89% of graduates were hired at IT companies"],
      ["95% o'quvchilar CEFR C1 va IELTS 7.5+ oldi", "95% achieved CEFR C1 & IELTS 7.5+"],
      ["91% talabalar Milliy Sertifikat A/A+ oldi", "91% earned National Certificate Grade A/A+"],
      ["420+ bitiruvchi xalqaro frilansda daromadga chiqdi", "420+ graduates launched international freelance careers"],
      ["93% o'quvchilar real ML portfolio himoya qildi", "93% defended real-world ML portfolio projects"],
      ["88% tinglovchilar F3/F7 imtihonidan 1-urinishda o'tdi", "88% passed ACCA F3/F7 exams on their first attempt"],
      ["92% bitiruvchilar Security Lab sinovlaridan o'tdi", "92% passed hands-on Security Lab assessments"],
      ["94% o'quvchilar Koreya universitetlariga grant yutdi", "94% won scholarships to Korean universities"],
      ["90% o'quvchilar Digital SAT 1480+ ball to'pladi", "90% scored 1480+ on the Digital SAT"],
      ["96% o'quvchilar A va A* natija qayd etdi", "96% achieved A and A* grades"],
      ["94% o'quvchilar IELTS 7.5+ va A+ natija qayd etdi", "94% achieved IELTS 7.5+ & A+ results"],
      ["Xalqaro Olimpiada G'olibi", "International Olympiad Winner"],
      ["6 yil amaliy tajriba", "6 yrs hands-on experience"],
      ["9 yil tajriba", "9 yrs experience"],
      ["Filologiya fanlari magistri", "M.A. in Philology"],
      ["Olimpiada mentori", "Olympiad Mentor"],
      ["PhD Matematika · Xalqaro IMC Oltin medali", "PhD Mathematics · International IMC Gold Medalist"],
      ["1-o'rin Olimpiada", "1st Place Olympiad"],
      ["talaba", "students"],
      ["1-modul:", "Module 1:"],
      ["2-modul:", "Module 2:"],
      ["rahbarligida", "led by"],
      ["yo'nalishi bo'yicha real keys va imtihon mashqlariga asoslangan to'liq amaliy kurs.", "complete hands-on course built around real case studies and exam practice."],
      ["va", "&"],
      ["bo'yicha", "on"],
      ["uchun", "for"],
      ["Asoslari", "Foundations"],
      ["Amaliyoti", "Practice"],
      ["Arxitekturasi", "Architecture"],
      ["Tahlili", "Analysis"],
      ["Tayyorlov", "Preparation"],
      ["Zamonaviy Interfeyslar", "Modern Interfaces"],
      ["Tizimli Dasturlash", "Systems Programming"],
      ["Xotira Xavfsizligi", "Memory Safety"],
      ["Mobil Ilovalar", "Mobile Apps"],
      ["Jamoaviy Dasturlash", "Team Development"],
      ["Neyron Tarmoqlar", "Neural Networks"],
      ["Ma'lumotlar Bazasi", "Databases"],
      ["Biznes Analitika", "Business Analytics"],
      ["Kompyuter Ko'rishi", "Computer Vision"],
      ["Katta Ma'lumotlar", "Big Data"],
      ["Moliyaviy Prognozlash", "Financial Forecasting"],
      ["Moliyaviy Hisobot Xalqaro Standartlari", "International Financial Reporting Standards"],
      ["Soliq Hisobotlari", "Tax Reporting"],
      ["Savdo Tizimi", "Sales System"],
      ["Investitsiya Loyihalarini Baholash", "Investment Project Valuation"]
    ] : [
      ["Milliy Sertifikat Matematika: A+ Darajaga Tizimli Tayyorlov", "Национальный сертификат Математика: Системная подготовка на A+"],
      ["Milliy Sertifikat Ona Tili va Adabiyot: 75 Ballik Esse va Tahlil", "Национальный сертификат Родной язык и литература: Эссе на 75 баллов"],
      ["Kasb: Frontend va Data Muhandisi (Pandas + Matplotlib + Web)", "Профессия: Frontend и Data-инженер (Pandas + Matplotlib + Web)"],
      ["Kasb \"Ma'lumotlar Muhandisi\" (Data Engineer: Python, SQL, Airflow)", "Профессия «Инженер данных» (Data Engineer: Python, SQL, Airflow)"],
      ["Milliy Sertifikat Fizika: Mexanika va Elektrodinamika A+", "Национальный сертификат Физика: Механика и электродинамика A+"],
      ["Milliy Sertifikat Ona Tili va Adabiyot: Esse va Test", "Национальный сертификат Родной язык и литература: Эссе и тест"],
      ["Milliy Sertifikat Kimyo: Organik va Noorganik Masalalar", "Национальный сертификат Химия: Органические и неорганические задачи"],
      ["Milliy Sertifikat Biologiya: Genetika va Sitologiya A+", "Национальный сертификат Биология: Генетика и цитология A+"],
      ["Milliy Sertifikat Tarix: Xronologiya va Manbashunoslik", "Национальный сертификат История: Хронология и источниковедение"],
      ["Milliy Sertifikat Geografiya va Iqtisodiy Xarita Tahlili", "Национальный сертификат География и анализ экономических карт"],
      ["Milliy Sertifikat Rus Tili C1 Akademik Tayyorlov", "Национальный сертификат Русский язык C1: Академическая подготовка"],
      ["Milliy Sertifikat Algebra va Geometriya Olimpiada Track", "Национальный сертификат Алгебра и геометрия: Олимпиадный трек"],
      [" — Intensiv Amaliyot", " — Интенсивная практика"],
      [" — Mualliflik Kursi", " — Авторский курс"],
      ["96% bitiruvchilar IELTS 7.5+ oldi", "96% выпускников сдали IELTS на 7.5+"],
      ["94% o'quvchilar A va A+ sertifikat oldi", "94% учеников получили сертификаты A и A+"],
      ["O'rtacha +210 ball o'sish · 89% o'quvchi 1480+ oldi", "Средний рост +210 баллов · 89% набрали 1480+"],
      ["88% bitiruvchilar IT-Park va xalqaro stajirovkaga kirdi", "88% выпускников прошли стажировку в IT-Park и международных компаниях"],
      ["91% o'quvchilar 6 haftada Writing ballini +1.0 ga oshirdi", "91% учеников повысили балл Writing на +1.0 за 6 недель"],
      ["92% bitiruvchilar Junior/Middle Data Engineer sifatida ish boshladi", "92% выпускников начали работу как Junior/Middle Data Engineer"],
      ["93% o'quvchilar essedan 65+ ball to'pladi", "93% учеников набрали 65+ баллов за эссе"],
      ["90% o'quvchilar Paper 1 va Paper 3 dan A/A* oldi", "90% учеников получили A/A* по Paper 1 и Paper 3"],
      ["89% bitiruvchilar IT kompaniyalarga ishga kirdi", "89% выпускников трудоустроились в IT-компании"],
      ["95% o'quvchilar CEFR C1 va IELTS 7.5+ oldi", "95% учеников получили CEFR C1 и IELTS 7.5+"],
      ["91% talabalar Milliy Sertifikat A/A+ oldi", "91% студентов получили Национальный сертификат A/A+"],
      ["420+ bitiruvchi xalqaro frilansda daromadga chiqdi", "420+ выпускников вышли на доход на международном фрилансе"],
      ["93% o'quvchilar real ML portfolio himoya qildi", "93% учеников защитили реальное ML-портфолио"],
      ["88% tinglovchilar F3/F7 imtihonidan 1-urinishda o'tdi", "88% слушателей сдали экзамены ACCA F3/F7 с 1-й попытки"],
      ["92% bitiruvchilar Security Lab sinovlaridan o'tdi", "92% выпускников прошли испытания Security Lab"],
      ["94% o'quvchilar Koreya universitetlariga grant yutdi", "94% учеников выиграли гранты в университеты Кореи"],
      ["90% o'quvchilar Digital SAT 1480+ ball to'pladi", "90% учеников набрали 1480+ баллов на Digital SAT"],
      ["96% o'quvchilar A va A* natija qayd etdi", "96% учеников показали результат A и A*"],
      ["94% o'quvchilar IELTS 7.5+ va A+ natija qayd etdi", "94% учеников получили IELTS 7.5+ и A+"],
      ["Xalqaro Olimpiada G'olibi", "Победитель международной олимпиады"],
      ["6 yil amaliy tajriba", "6 лет практического опыта"],
      ["9 yil tajriba", "9 лет опыта"],
      ["Filologiya fanlari magistri", "Магистр филологических наук"],
      ["Olimpiada mentori", "Ментор олимпиад"],
      ["PhD Matematika · Xalqaro IMC Oltin medali", "PhD по математике · Золотая медаль IMC"],
      ["1-o'rin Olimpiada", "1-е место на олимпиаде"],
      ["talaba", "студентов"],
      ["1-modul:", "Модуль 1:"],
      ["2-modul:", "Модуль 2:"],
      ["rahbarligida", "под руководством"],
      ["yo'nalishi bo'yicha real keys va imtihon mashqlariga asoslangan to'liq amaliy kurs.", "— полный практический курс на основе реальных кейсов и экзаменационных заданий."],
      ["va", "и"],
      ["Asoslari", "Основы"],
      ["Amaliyoti", "Практика"],
      ["Arxitekturasi", "Архитектура"],
      ["Tahlili", "Анализ"],
      ["Tayyorlov", "Подготовка"]
    ];

    for (var i = 0; i < pairs.length; i++) {
      if (s.indexOf(pairs[i][0]) !== -1) {
        s = s.split(pairs[i][0]).join(pairs[i][1]);
      }
    }
    return s;
  }

  function formatUzs(amount) {
    var n = Math.round(Number(amount) || 0);
    var str = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    var lang = getLang();
    var unit = lang === "en" ? " UZS" : (lang === "ru" ? " сум" : " so'm");
    return (n < 0 ? "-" : "") + str + unit;
  }

  FindIt.i18n = {
    DEFAULT_LANG: DEFAULT_LANG,
    DICT: DICT,
    getLang: getLang,
    setLang: setLang,
    t: t,
    formatUzs: formatUzs,
    tr: translateDynamicText
  };
})(window);

(function (global) {
  "use strict";

  var FindIt = (global.FindIt = global.FindIt || {});

  var EXAMPLE_FEE_TIERS_CONFIG = {
    tiers: [
      { minSubscribers: 0, ratePercent: 5, label: "Base Tier (0–99)" },
      { minSubscribers: 100, ratePercent: 4, label: "Growth Tier (100–499)" },
      { minSubscribers: 500, ratePercent: 3, label: "Scale Tier (500–999)" },
      { minSubscribers: 1000, ratePercent: 2, label: "Partner Tier (1000+)" }
    ]
  };

  function getTierForSubscribers(subscriberCount) {
    var count = Math.max(0, Math.floor(Number(subscriberCount) || 0));
    var tiers = EXAMPLE_FEE_TIERS_CONFIG.tiers;
    var matched = tiers[0];
    for (var i = 0; i < tiers.length; i++) {
      if (count >= tiers[i].minSubscribers) matched = tiers[i];
    }
    return matched;
  }

  function calculateCourseEconomics(priceUzs, subscriberCount) {
    var price = Math.max(0, Math.round(Number(priceUzs) || 0));
    var subs = Math.max(0, Math.floor(Number(subscriberCount) || 0));
    var tier = getTierForSubscribers(subs);
    var rateDecimal = tier.ratePercent / 100;
    var feePerSubscriber = Math.round(price * rateDecimal);
    var netPerSubscriber = Math.max(0, price - feePerSubscriber);
    var grossRevenue = price * subs;
    var findItFeeTotal = feePerSubscriber * subs;
    var netEarnings = grossRevenue - findItFeeTotal;
    return {
      priceUzs: price,
      subscriberCount: subs,
      ratePercent: tier.ratePercent,
      tierLabel: tier.label,
      feePerSubscriber: feePerSubscriber,
      netPerSubscriber: netPerSubscriber,
      grossRevenue: grossRevenue,
      findItFeeTotal: findItFeeTotal,
      netEarnings: netEarnings
    };
  }

  function calculateStudioSummary(courses) {
    var list = Array.isArray(courses) ? courses : [];
    var totalSubscribers = 0;
    var totalGross = 0;
    var totalFee = 0;
    var totalNet = 0;
    var breakdown = [];

    for (var i = 0; i < list.length; i++) {
      var c = list[i] || {};
      var econ = calculateCourseEconomics(c.price || 0, c.subscribers || 0);
      totalSubscribers += econ.subscriberCount;
      totalGross += econ.grossRevenue;
      totalFee += econ.findItFeeTotal;
      totalNet += econ.netEarnings;
      breakdown.push({
        courseId: c.id,
        title: c.title,
        economics: econ
      });
    }

    var effectiveRatePercent = totalGross > 0
      ? Math.round((totalFee / totalGross) * 1000) / 10
      : 5.0;

    return {
      totalSubscribers: totalSubscribers,
      totalGross: totalGross,
      totalFee: totalFee,
      totalNet: totalNet,
      effectiveRatePercent: effectiveRatePercent,
      breakdown: breakdown
    };
  }

  
  function calculateValueScore(course) {
    if (!course) return 0;
    var rating = Number(course.rating) || 4.5;
    var reviews = Math.max(1, Number(course.reviewCount) || 1);
    var priceIn100k = Math.max(1, (Number(course.price) || 350000) / 100000);
    var raw = (Math.pow(rating, 2) * Math.log10(reviews + 10)) / priceIn100k;
    return Math.round(raw * 100) / 100;
  }

  FindIt.fees = {
    calculateCourseEconomics: calculateCourseEconomics,
    calculateStudioSummary: calculateStudioSummary,
    calculateValueScore: calculateValueScore
  };
})(window);
