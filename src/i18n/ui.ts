import { t } from "@/i18n/config";

/**
 * Interface text: buttons, labels, section titles, form messages.
 * Your own content (bio, projects, experience) is edited in the admin panel.
 * Words wrapped in *asterisks* are set in the accent colour.
 */
export const ui = {
  skip: t("Skip to content", "Asosiy qismga o‘tish", "Перейти к содержанию"),
  home: t("Home", "Bosh sahifa", "Главная"),
  portfolio: t("Portfolio", "Portfolio", "Портфолио"),

  nav: {
    about: t("About", "Men haqimda", "Обо мне"),
    workplace: t("Workplace", "Ish joyim", "Место работы"),
    skills: t("Skills", "Ko‘nikmalar", "Навыки"),
    projects: t("Projects", "Loyihalar", "Проекты"),
    experience: t("Experience", "Tajriba", "Опыт"),
    contact: t("Contact", "Aloqa", "Контакты"),
  },

  header: {
    menu: t("Open menu", "Menyuni ochish", "Открыть меню"),
    close: t("Close menu", "Menyuni yopish", "Закрыть меню"),
    main: t("Main navigation", "Asosiy navigatsiya", "Основная навигация"),
    language: t("Language", "Til", "Язык"),
    toDark: t("Switch to dark theme", "Tungi mavzuga o‘tish", "Включить тёмную тему"),
    toLight: t("Switch to light theme", "Kunduzgi mavzuga o‘tish", "Включить светлую тему"),
    hire: t("Let’s talk", "Bog‘lanish", "Связаться"),
  },

  hero: {
    headline: t(
      "I build the *systems* businesses use every day.",
      "Biznes har kuni foydalanadigan *tizimlarni* yarataman.",
      "Создаю *системы*, которыми бизнес пользуется каждый день.",
    ),
    hello: t("Hi, I’m", "Salom, men", "Привет, я"),
    explore: t("Explore projects", "Loyihalarni ko‘rish", "Смотреть проекты"),
    contact: t("Contact me", "Bog‘lanish", "Связаться"),
    unavailable: t("Not available right now", "Hozircha band", "Сейчас недоступен"),
    location: t("Based in", "Joylashuv", "Город"),
    work: t("Projects", "Loyihalarim", "Проекты"),
    workValue: t("{main} main · {small} small", "{main} ta asosiy · {small} ta kichik", "{main} основных · {small} небольших"),
    now: t("Currently", "Hozir", "Сейчас"),
    scroll: t("Scroll", "Pastga", "Вниз"),
  },

  about: {
    label: t("About", "Men haqimda", "Обо мне"),
    story: t("My story", "Mening yo‘lim", "Моя история"),
    philosophy: t("How I work", "Qanday ishlayman", "Как я работаю"),
    interests: t("Interests", "Qiziqishlar", "Интересы"),
    softSkills: t("Strengths", "Kuchli tomonlarim", "Сильные стороны"),
    portraitAlt: t("Portrait of {name}", "{name} portreti", "Портрет: {name}"),
  },

  skills: {
    label: t("Skills", "Ko‘nikmalar", "Навыки"),
    title: t("Tools I *build* with.", "*Ishlatadigan* texnologiyalarim.", "Технологии, с которыми я *работаю.*"),
    text: t(
      "The languages, frameworks and tools I use every day to turn an idea into a working product.",
      "G‘oyani ishlaydigan mahsulotga aylantirish uchun har kuni foydalanadigan tillar, freymvorklar va vositalarim.",
      "Языки, фреймворки и инструменты, с помощью которых я каждый день превращаю идею в работающий продукт.",
    ),
  },

  projects: {
    label: t("Projects", "Loyihalar", "Проекты"),
    title: t("Selected *projects.*", "Tanlangan *loyihalar.*", "Избранные *проекты.*"),
    text: t(
      "Projects made for real users: a SaaS platform, an online store and Telegram bots. Each one solves a specific problem.",
      "Haqiqiy foydalanuvchilar uchun qilingan ishlarim: SaaS platforma, onlayn do‘kon va Telegram botlar. Har biri aniq bir muammoni hal qiladi.",
      "Проекты для реальных пользователей: SaaS-платформа, интернет-магазин и Telegram-боты. Каждый решает конкретную задачу.",
    ),
    live: t("Live demo", "Jonli demo", "Демо"),
    code: t("Source", "Kod", "Код"),
    role: t("Role", "Rol", "Роль"),
    year: t("Year", "Yil", "Год"),
    preview: t("Preview of {name}", "{name} ko‘rinishi", "Превью: {name}"),
    small: t("Smaller work", "Kichik ishlar", "Небольшие работы"),
    smallText: t(
      "My first websites from the year I studied. This is where my path began.",
      "O‘qish yilimda yaratgan dastlabki saytlarim. Yo‘lim aynan shulardan boshlangan.",
      "Мои первые сайты, сделанные в год учёбы. Именно с них начался мой путь.",
    ),
  },

  workplace: {
    label: t("Where I work", "Ish joyim", "Где я работаю"),
    title: t("Every day I build with the *Upgrow* team.", "Har kuni *Upgrow* jamoasi bilan ishlayman.", "Каждый день работаю в команде *Upgrow*."),
    text: t(
      "The company I work at, what it does, and my part in the team.",
      "Ishlayotgan kompaniyam, u nima bilan shug‘ullanishi va jamoadagi o‘rnim.",
      "Компания, в которой я работаю, чем она занимается и моя роль в команде.",
    ),
    companyLabel: t("IT outsourcing agency", "IT autsorsing agentligi", "IT-аутсорсинговое агентство"),
    about: t(
      "Upgrow is an IT outsourcing agency working in Tashkent, Dubai and Istanbul. It builds websites, mobile apps, ERP and CRM systems and Telegram bots for businesses, from the first idea to launch and support. Being part of this team means working on real client projects every day, side by side with experienced specialists.",
      "Upgrow — Toshkent, Dubay va Istanbulda faoliyat yuritadigan IT autsorsing agentligi. Kompaniya bizneslar uchun veb-saytlar, mobil ilovalar, ERP va CRM tizimlar hamda Telegram botlar yaratadi: g‘oyadan tortib ishga tushirish va qo‘llab-quvvatlashgacha. Bu jamoada har kuni haqiqiy mijozlar loyihalarida, tajribali mutaxassislar bilan yonma-yon ishlayman.",
      "Upgrow — IT-аутсорсинговое агентство, работающее в Ташкенте, Дубае и Стамбуле. Компания создаёт для бизнеса сайты, мобильные приложения, ERP и CRM-системы и Telegram-боты: от идеи до запуска и поддержки. В этой команде я каждый день работаю над реальными клиентскими проектами рядом с опытными специалистами.",
    ),
    stats: [
      { value: "40+", label: t("projects delivered", "yakunlangan loyiha", "завершённых проектов") },
      { value: "15", label: t("specialists on the team", "mutaxassisdan iborat jamoa", "специалистов в команде") },
      { value: "3", label: t("countries it works in", "davlatda faoliyat", "страны работы") },
    ],
    source: t("Company figures, from upgrow.uz", "Kompaniya raqamlari upgrow.uz saytidan olingan", "Данные компании с сайта upgrow.uz"),
    role: t("Position", "Lavozimim", "Должность"),
    since: t("Period", "Davr", "Период"),
    projects: t("My projects there", "Ishtirok etganlarim", "Мои проекты"),
    projectsValue: t("dari.uz online store, HR system, Telegram bots", "dari.uz onlayn do‘koni, HR tizimi, Telegram botlar", "Интернет-магазин dari.uz, HR-система, Telegram-боты"),
    myPart: t("My part in the team", "Jamoadagi vazifalarim", "Мои задачи в команде"),
    visit: t("Visit {site}", "{site} saytiga o‘tish", "Перейти на {site}"),
    shot: t("Home page of the {name} website", "{name} saytining bosh sahifasi", "Главная страница сайта {name}"),
  },

  experience: {
    label: t("Experience", "Tajriba", "Опыт"),
    title: t("Experience & *learning.*", "Tajriba va *ta’lim.*", "Опыт и *обучение.*"),
    text: t(
      "Where I work, where I studied and what I have learned along the way.",
      "Qayerda ishlayman, qayerda tahsil olganman va bu yo‘lda nimalarni o‘rgandim.",
      "Где я работаю, где учился и чему научился на этом пути.",
    ),
    kinds: {
      work: t("Work", "Ish", "Работа"),
      education: t("Education", "Ta’lim", "Образование"),
      certificate: t("Certificate", "Sertifikat", "Сертификат"),
      achievement: t("Achievement", "Yutuq", "Достижение"),
    },
    responsibilities: t("What I do", "Vazifalarim", "Чем занимаюсь"),
    results: t("Results", "Natijalar", "Результаты"),
    view: t("View certificate", "Sertifikatni ko‘rish", "Смотреть сертификат"),
  },

  contact: {
    label: t("Contact", "Aloqa", "Контакты"),
    email: t("Email", "Email", "Email"),
    phone: t("Phone", "Telefon", "Телефон"),
    copy: t("Copy email", "Emailni nusxalash", "Скопировать email"),
    copied: t("Copied", "Nusxalandi", "Скопировано"),
    resume: t("Download CV", "CV yuklab olish", "Скачать CV"),
    formTitle: t("Send a message", "Xabar yuborish", "Написать сообщение"),
  },

  footer: {
    backToTop: t("Back to top", "Yuqoriga", "Наверх"),
    rights: t("All rights reserved.", "Barcha huquqlar himoyalangan.", "Все права защищены."),
    built: t("Designed & built by {name}", "{name} tomonidan yaratilgan", "Дизайн и код: {name}"),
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
      invalid_email: t("Please enter a valid email address.", "To‘g‘ri email manzil kiriting.", "Введите корректный email."),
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
