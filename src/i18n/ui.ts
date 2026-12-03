import { t } from "@/i18n/config";

/**
 * Interface text: buttons, labels, section titles, form messages.
 * Your own content (bio, projects, experience) lives in src/data/site.ts.
 * "{n}" is replaced with a number.
 */
export const ui = {
  sample: t("Sample", "Namuna", "Образец"),
  sampleHint: t(
    "Placeholder content. Replace it in src/data/site.ts",
    "Namuna matn. Uni src/data/site.ts faylida almashtiring",
    "Текст-образец. Замените его в src/data/site.ts",
  ),
  skip: t("Skip to content", "Asosiy qismga o‘tish", "Перейти к содержанию"),
  loading: t("Loading portfolio", "Portfolio yuklanmoqda", "Загрузка портфолио"),
  home: t("Home", "Bosh sahifa", "Главная"),
  portfolio: t("Portfolio", "Portfolio", "Портфолио"),

  nav: {
    about: t("About", "Men haqimda", "Обо мне"),
    skills: t("Skills", "Ko‘nikmalar", "Навыки"),
    experience: t("Experience", "Tajriba", "Опыт"),
    work: t("Work", "Loyihalar", "Проекты"),
    education: t("Education", "Ta’lim", "Образование"),
    achievements: t("Achievements", "Yutuqlar", "Достижения"),
    contact: t("Contact", "Aloqa", "Контакты"),
  },

  header: {
    resume: t("Resume", "Rezyume", "Резюме"),
    menu: t("Menu", "Menyu", "Меню"),
    codeBy: t("Code by {name}", "{name} kodi", "Код: {name}"),
    navigation: t("Navigation", "Navigatsiya", "Навигация"),
    close: t("Close", "Yopish", "Закрыть"),
    siteMenu: t("Site menu", "Sayt menyusi", "Меню сайта"),
    main: t("Main", "Asosiy", "Основное"),
    getInTouch: t("Get in touch", "Bog‘lanish", "Связаться"),
    elsewhere: t("Elsewhere", "Boshqa sahifalar", "Я в сети"),
    language: t("Language", "Til", "Язык"),
    downloadResume: t("Download resume", "Rezyumeni yuklab olish", "Скачать резюме"),
    toDark: t("Switch to dark theme", "Tungi mavzuga o‘tish", "Включить тёмную тему"),
    toLight: t("Switch to light theme", "Kunduzgi mavzuga o‘tish", "Включить светлую тему"),
  },

  hero: {
    explore: t("Explore my work", "Ishlarimni ko‘rish", "Смотреть работы"),
    contact: t("Get in touch", "Bog‘lanish", "Связаться"),
    basedIn: t("Located in", "Joylashuv:", "Нахожусь в:"),
    status: t("Status", "Holat", "Статус"),
    unavailable: t("Not available right now", "Hozircha band", "Сейчас недоступен"),
    scroll: t("Scroll", "Pastga", "Листайте"),
  },

  about: {
    label: t("About me", "Men haqimda", "Обо мне"),
    how: t("How I work", "Qanday ishlayman", "Как я работаю"),
    interests: t("Interests", "Qiziqishlar", "Интересы"),
    softSkills: t("Soft skills", "Shaxsiy ko‘nikmalar", "Гибкие навыки"),
    portraitHint: t("Add your portrait in site.ts", "Rasmingizni site.ts faylida qo‘shing", "Добавьте портрет в site.ts"),
    portraitAlt: t("Portrait of", "Portret:", "Портрет:"),
  },

  skills: {
    title: t("Skills & *technologies*", "Ko‘nikmalar va *texnologiyalar*", "Навыки и *технологии*"),
    count: t("{n} categories", "{n} ta toifa", "Категорий: {n}"),
  },

  experience: {
    title: t("Where I have *worked*", "Qayerda *ishlaganman*", "Где я *работал*"),
    label: t("Newest first", "Avval eng yangisi", "Сначала новые"),
    location: t("Location", "Joylashuv", "Место"),
    technologies: t("Technologies", "Texnologiyalar", "Технологии"),
    overview: t("Overview", "Umumiy", "Кратко"),
    responsibilities: t("Responsibilities", "Mas’uliyatlar", "Обязанности"),
    results: t("Results", "Natijalar", "Результаты"),
  },

  work: {
    title: t("Selected *work*", "Tanlangan *loyihalar*", "Избранные *проекты*"),
    count: t("{n} projects", "{n} ta loyiha", "Проектов: {n}"),
    view: t("View project", "Loyihani ko‘rish", "Смотреть проект"),
    open: t("Open", "Ochish", "Открыть"),
    all: t("All work", "Barcha loyihalar", "Все проекты"),
    role: t("Role", "Rol", "Роль"),
    type: t("Type", "Turi", "Тип"),
    year: t("Year", "Yil", "Год"),
    live: t("Live demo", "Jonli demo", "Демо"),
    about: t("About the project", "Loyiha haqida", "О проекте"),
    features: t("Key features", "Asosiy imkoniyatlar", "Ключевые возможности"),
    technologies: t("Technologies", "Texnologiyalar", "Технологии"),
    next: t("Next project", "Keyingi loyiha", "Следующий проект"),
    nextCursor: t("Next", "Keyingi", "Далее"),
  },

  education: {
    view: t("View", "Ko‘rish", "Смотреть"),
    title: t("Education & *certifications*", "Ta’lim va *sertifikatlar*", "Образование и *сертификаты*"),
    label: t("Study and training", "O‘qish va malaka oshirish", "Учёба и курсы"),
    education: t("Education", "Ta’lim", "Образование"),
    certificates: t("Certificates & courses", "Sertifikat va kurslar", "Сертификаты и курсы"),
  },

  achievements: {
    title: t("*Achievements*", "*Yutuqlar*", "*Достижения*"),
    label: t("Awards and milestones", "Mukofot va marralar", "Награды и вехи"),
  },

  contact: {
    label: t("Contact", "Aloqa", "Контакты"),
    email: t("Email", "Email", "Email"),
    phone: t("Phone", "Telefon", "Телефон"),
    copy: t("Copy", "Nusxalash", "Копировать"),
    copied: t("Copied", "Nusxalandi", "Скопировано"),
    downloadResume: t("Download resume", "Rezyumeni yuklab olish", "Скачать резюме"),
    backToTop: t("Back to top", "Yuqoriga", "Наверх"),
  },

  form: {
    name: t("Your name", "Ismingiz", "Ваше имя"),
    namePlaceholder: t("Jane Doe", "Ism Familiya", "Имя Фамилия"),
    email: t("Email", "Email", "Email"),
    emailPlaceholder: t("jane@company.com", "ism@kompaniya.uz", "name@company.ru"),
    message: t("Message", "Xabar", "Сообщение"),
    messagePlaceholder: t(
      "Tell me about the role or the project",
      "Ish yoki loyiha haqida yozing",
      "Расскажите о вакансии или проекте",
    ),
    send: t("Send message", "Xabar yuborish", "Отправить"),
    sending: t("Sending", "Yuborilmoqda", "Отправка"),
    sent: t("Message sent. I will reply soon.", "Xabar yuborildi. Tez orada javob beraman.", "Сообщение отправлено. Скоро отвечу."),
    mail: t(
      "Your email app should open with the message filled in. If it does not, write to",
      "Pochta ilovangiz tayyor xat bilan ochilishi kerak. Ochilmasa, shu manzilga yozing:",
      "Должно открыться почтовое приложение с готовым письмом. Если нет, напишите на",
    ),
    subject: t("Portfolio enquiry from", "Portfolio orqali murojaat:", "Запрос с портфолио:"),
    errors: {
      invalid_name: t("Please enter your name.", "Ismingizni kiriting.", "Введите ваше имя."),
      invalid_email: t(
        "Please enter a valid email address.",
        "To‘g‘ri email manzil kiriting.",
        "Введите корректный email.",
      ),
      invalid_message: t(
        "Please write a message of at least 10 characters.",
        "Kamida 10 ta belgidan iborat xabar yozing.",
        "Напишите сообщение не короче 10 символов.",
      ),
      delivery_failed: t(
        "The message could not be delivered. Please use email instead.",
        "Xabar yetkazilmadi. Iltimos, email orqali yozing.",
        "Не удалось доставить сообщение. Пожалуйста, напишите на email.",
      ),
      generic: t(
        "The message could not be sent. Please try again.",
        "Xabar yuborilmadi. Qayta urinib ko‘ring.",
        "Не удалось отправить сообщение. Попробуйте ещё раз.",
      ),
      network: t(
        "No connection. Check your network and try again.",
        "Aloqa yo‘q. Internetni tekshirib, qayta urinib ko‘ring.",
        "Нет соединения. Проверьте сеть и попробуйте ещё раз.",
      ),
    },
  },

  notFound: {
    label: t("Error 404", "Xato 404", "Ошибка 404"),
    title: t("This page does not *exist.*", "Bunday sahifa *mavjud emas.*", "Такой страницы *не существует.*"),
    text: t(
      "The link may be old, or the address may have a typo.",
      "Havola eskirgan yoki manzilda xato bo‘lishi mumkin.",
      "Возможно, ссылка устарела или в адресе опечатка.",
    ),
    back: t("Back to the home page", "Bosh sahifaga qaytish", "Вернуться на главную"),
  },

  seo: {
    /** "{name}", "{title}", "{location}" and "{intro}" are filled in from your profile. */
    description: t(
      "{name} is a {title} based in {location}. {intro}",
      "{name} — {location}da yashovchi {title}. {intro}",
      "{name} — {title}, {location}. {intro}",
    ),
  },
};
