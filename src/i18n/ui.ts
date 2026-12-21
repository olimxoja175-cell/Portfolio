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
    localTime: t("Local time", "Mahalliy vaqt", "Местное время"),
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
