import { useState } from "react";

/* =========================================================================
   MA'LUMOTLAR (Content arrays)
   ========================================================================= */

const stats = [
  { value: "150+", label: "сотрудников" },
  { value: "6", label: "городов России" },
  { value: "11", label: "лет на рынке" },
  { value: "99% заказов", label: "доставляем точно в срок" },
];

const perks = [
  {
    icon: "💼",
    title: "Белая заработная плата",
    text: "Небольшое описание преимущества Небольшое описание преимущества в две строки",
  },
  {
    icon: "🚗",
    title: "Корпоративный транспорт",
    text: "Небольшое описание преимущества Небольшое описание преимущества в две строки",
  },
  {
    icon: "🎓",
    title: "Система образования",
    text: "Небольшое описание преимущества Небольшое описание преимущества в две строки",
  },
  {
    icon: "🚗",
    title: "Корпоративный транспорт",
    text: "Небольшое описание преимущества Небольшое описание преимущества в две строки",
  },
];

const categories = ["Все вакансии", "Логистика", "Розница", "Коммерция и офис"];

const vacancies = Array.from({ length: 8 }).map(() => ({
  date: "12 июля 2022",
  title: "Специалист по работе с клиентами B2B",
  experience: "Опыт: 1–3 года",
  employment: "Постоянная занятость",
  schedule: "График 5/2",
  salaryLabel: "Заработная плата:",
  salary: "от 89 000 ₽",
  cityLabel: "Город:",
  city: "Санкт-Петербург",
}));

const faqs = [
  {
    q: "Почему такая цена?",
    a: "Стоимость формируется исходя из объема осмотров и территории обслуживания — чем больше парк, тем ниже цена за один осмотр.",
  },
  {
    q: "Далеко ехать, долго ждать",
    a: "Мы выезжаем передвижным пунктом на территорию заказчика в любую точку СПб и Ленобласти, среднее время одного осмотра — около 3 минут.",
  },
  {
    q: "Это пустая формальность",
    a: [
      "Наши клиенты отмечают повышение уровня безопасности благодаря контролю за состоянием здоровья водителей и регулярно проводимым инструктажам.",
      "Полная консультация по действующему законодательству.",
      "Ведение всей документации для плановых и внеплановых проверок в строгом соответствии с регламентом.",
      "Частичное юридическое сопровождение в сложных ситуациях (авария, проверка).",
      "Отсутствие или сведение к минимуму штрафы в случае ДТП и нарушений со стороны водителей или должностных лиц.",
    ],
  },
  {
    q: "Как убедить водителей проходить медосмотры?",
    a: "Мы проводим разъяснительную работу с водителями напрямую и ведем просветительский Ютуб-канал, где рассказываем о требованиях законодательства.",
  },
];

const footerServices = [
  "Предрейсовый медицинский осмотр в лицензированном медицинском кабинете",
  "Предрейсовый осмотр передвижным пунктом на территории заказчика",
  "Бесконтактное прохождение медицинского осмотра (телемедицина)",
  "Электронный путевой лист",
];

const footerLinks = ["Услуги", "О нас", "Вакансии", "Новости", "FAQ", "Контакты", "Акции"];

/* =========================================================================
   ASOSIY KOMPONENT
   ========================================================================= */

const Jobs = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [openFaq, setOpenFaq] = useState(2);

  return (
    <div className="w-full font-sans text-slate-800 overflow-x-hidden">

      {/* =========================================================================
          1. HERO: ВАКАНСИИ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 pt-5 sm:pt-6 pb-10 sm:pb-12">
        {/* =========================================================================
    HERO BANNER - ВАКАНСИИ (Aniq Pixel-Perfect Variant)
    ========================================================================= */}
        <div className="max-w-7xl mx-auto px-4 pt-12 pb-6">
          {/* Asosiy Banner Box */}
          <div className="relative bg-[#48828F] rounded-[32px] sm:rounded-[40px] px-6 sm:px-12 py-10 sm:py-14 min-h-[300px] flex items-center">

            {/* Chap tomondagi matnlar bloki */}
            <div className="w-full md:w-2/3 lg:w-1/2 text-white space-y-4 z-10">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-wider font-heading">
                Вакансии
              </h1>
              <p className="text-xs sm:text-sm md:text-base leading-relaxed opacity-95 max-w-lg font-medium">
                Тестовый текст длиной в несколько строк для понимания его размещения. Текст содержит краткую информацию о назначении страницы и ее содержимом для улучшения навигации пользователя по сайту.
              </p>
            </div>

            {/* O'ng tomondagi Rasm (To'g'ri joylashuv va tepaga pop-out) */}
            <div className="hidden md:block absolute bottom-0 right-4 lg:right-12 z-20 pointer-events-none">
              <img
                src="./public/n-u5.png"
                alt="Сотрудник компании"
                className="h-[360px] lg:h-[420px] w-auto object-contain object-bottom"
              />
            </div>

            {/* Mobil versiya uchun rasm (Ekran 768px dan kichik bo'lganda) */}
            <div className="block md:hidden mt-6 w-full flex justify-center">
              <img
                src="./public/n-u5.png"
                alt="Сотрудник компании"
                className="h-[250px] w-auto object-contain"
              />
            </div>

          </div>
        </div>
        {/* Rasm + statistikalar */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
          <div className="relative w-full aspect-[4/3] max-w-md mx-auto lg:mx-0">
            <div className="absolute inset-0 -translate-x-3 -translate-y-3 bg-[#4d8a9c] rounded-2xl" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg">
              <img
                src="./public/o-n1.png"
                alt="Команда специалистов"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-y-10">
            {stats.map((s, i) => (
              <div key={i}>
                <p className="text-2xl sm:text-3xl font-black text-[#2C5261]">{s.value}</p>
                <p className="mt-1 text-xs sm:text-sm text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. ЧТО МЫ ПРЕДЛАГАЕМ НАШИМ СОТРУДНИКАМ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-12 sm:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] text-center tracking-wide">
          Что мы предлагаем нашим сотрудникам
        </h2>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {perks.map((p, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#2C5261] text-white flex items-center justify-center text-base sm:text-lg shrink-0">
                {p.icon}
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black uppercase text-[#2C5261]">{p.title}</h4>
                <p className="mt-1 text-xs sm:text-sm text-gray-500 leading-relaxed">{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          3. НАШИ ВАКАНСИИ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] tracking-wide">
              Наши вакансии
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-gray-500">
              Мы ищем людей, которые верят в себя и хотят развиваться вместе с нами.
            </p>
          </div>

          <label className="flex items-center gap-2 text-xs sm:text-sm text-gray-500 shrink-0">
            Выберите город:
            <select className="font-bold text-[#2C5261] bg-transparent border-b border-[#2C5261] focus:outline-none">
              <option>Санкт-Петербург</option>
              <option>Москва</option>
              <option>Казань</option>
            </select>
          </label>
        </div>

        {/* Kategoriya filterlari */}
        <div className="mt-6 sm:mt-8 flex flex-wrap gap-2 sm:gap-3">
          {categories.map((c, i) => (
            <button
              key={i}
              onClick={() => setActiveCategory(i)}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider transition whitespace-nowrap ${activeCategory === i
                ? "bg-[#2C5261] text-white shadow-md"
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Vakansiyalar ro'yxati */}
        <div className="mt-6 sm:mt-8 divide-y divide-gray-100">
          {vacancies.map((v, i) => (
            <div
              key={i}
              className="py-5 sm:py-6 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6"
            >
              <div className="flex-1 min-w-0">
                <p className="text-[11px] sm:text-xs text-gray-400">{v.date}</p>
                <h3 className="mt-1 text-sm sm:text-base font-bold text-slate-800">{v.title}</h3>
                <p className="mt-1 text-[11px] sm:text-xs text-gray-400">
                  {v.experience} · {v.employment} · {v.schedule}
                </p>
              </div>

              <div className="text-xs sm:text-sm">
                <p className="text-gray-400">{v.salaryLabel}</p>
                <p className="font-bold text-[#2C5261]">{v.salary}</p>
              </div>

              <div className="text-xs sm:text-sm">
                <p className="text-gray-400">{v.cityLabel}</p>
                <p className="font-bold text-slate-800">{v.city}</p>
              </div>

              <button className="bg-[#2C5261] hover:bg-[#1E3A45] text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider px-6 sm:px-8 py-3 rounded-full transition shadow-md whitespace-nowrap w-full lg:w-auto">
                Откликнуться
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          4. FAQ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 py-12 sm:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] text-center tracking-wide">
          Часто задаваемые вопросы
        </h2>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="lg:col-span-2 space-y-3">
            {faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={i} className="bg-gray-50 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-800">{f.q}</span>
                    <span className="text-lg sm:text-xl text-[#2C5261] shrink-0">{isOpen ? "−" : "+"}</span>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-xs sm:text-sm text-gray-500 leading-relaxed">
                      {Array.isArray(f.a) ? (
                        <ul className="space-y-2 list-disc list-inside">
                          {f.a.map((line, li) => (
                            <li key={li}>{line}</li>
                          ))}
                        </ul>
                      ) : (
                        <p>{f.a}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bg-[#4d8a9c] rounded-2xl p-5 sm:p-6 text-white h-fit">
            <h4 className="font-black uppercase text-sm sm:text-base">Остались вопросы</h4>
            <p className="mt-1 text-xs sm:text-sm opacity-90">Оставьте свой вопрос и мы с Вами свяжемся</p>
            <div className="mt-4 space-y-3">
              <input
                type="text"
                placeholder="+7 (___) ___-__-__"
                className="w-full border border-white/40 bg-white/10 placeholder-white/70 rounded-full px-5 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white text-center"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-white/40 bg-white/10 placeholder-white/70 rounded-full px-5 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white"
              />
              <textarea
                placeholder="Ваш вопрос"
                rows={4}
                className="w-full border border-white/40 bg-white/10 placeholder-white/70 rounded-2xl px-5 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white resize-none"
              />
              <button className="w-full bg-[#1E3A45] hover:bg-[#16292f] text-white font-bold text-xs uppercase tracking-wider py-3 rounded-full transition shadow-md">
                Задать вопрос
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. ОСТАВЬТЕ ЗАЯВКУ (CTA)
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 sm:px-4 pb-12 sm:pb-16">
        <div className="bg-[#4d8a9c] rounded-[24px] sm:rounded-[32px] px-6 sm:px-10 py-8 sm:py-10 text-white">
          <h3 className="text-lg sm:text-xl md:text-2xl font-black uppercase tracking-wide">
            Оставьте заявку
          </h3>
          <p className="mt-2 text-xs sm:text-sm opacity-90">
            Наши hr-специалисты откликнутся в течение 3-х дней!
          </p>

          <div className="mt-5 flex flex-col sm:flex-row gap-3 max-w-3xl">
            <input
              type="text"
              placeholder="+7 (___) ___-__-__"
              className="border border-white/40 bg-white/10 placeholder-white/70 rounded-full px-5 sm:px-6 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white w-full sm:w-60 text-center min-w-0"
            />
            <input
              type="text"
              placeholder="Имя"
              className="border border-white/40 bg-white/10 placeholder-white/70 rounded-full px-5 sm:px-6 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white w-full sm:w-60 min-w-0"
            />
            <button className="bg-[#1E3A45] hover:bg-[#16292f] text-white font-bold text-xs uppercase tracking-wider px-6 sm:px-8 py-3 rounded-full transition shadow-md w-full sm:w-auto whitespace-nowrap">
              Оставить заявку
            </button>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. FOOTER
          ========================================================================= */}
      <footer className="w-full bg-[#4d8a9c] text-white pt-12 sm:pt-16 pb-6 px-3 sm:px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div>
            <h3 className="text-lg sm:text-xl font-black uppercase tracking-wide">ТехМедРейс</h3>
            <p className="mt-2 text-xs sm:text-sm opacity-90">Наши социальные сети</p>
            <div className="mt-3 flex gap-3">
              {["▶", "f", "VK", "◎"].map((icon, i) => (
                <span key={i} className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center text-xs">
                  {icon}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-wide mb-3">Услуги</h4>
            <ul className="space-y-2 text-xs sm:text-sm opacity-90">
              {footerServices.map((s, i) => (
                <li key={i} className="leading-snug">
                  <a href="#" className="hover:opacity-70 transition">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs sm:text-sm font-black uppercase tracking-wide mb-3">Ссылки</h4>
            <ul className="space-y-2 text-xs sm:text-sm opacity-90">
              {footerLinks.map((l, i) => (
                <li key={i}>
                  <a href="#" className="hover:opacity-70 transition">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-xs sm:text-sm">
            <p className="flex items-center gap-2">
              <span>📞</span>
              <a href="tel:88005552244" className="font-bold hover:opacity-70 transition">8 800 555 22 44</a>
            </p>
            <p className="flex items-start gap-2">
              <span>📍</span>
              <span>г. Москва, Волоколамкое шоссе, д. 110</span>
            </p>
            <p className="flex items-center gap-2">
              <span>🕒</span>
              <span>Работаем 24/7</span>
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-white/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs opacity-80">
          <a href="#" className="hover:opacity-100 transition">Политика конфиденциальности</a>
          <span>Разработано: SilverDuck</span>
        </div>
      </footer>
    </div>
  );
};

export default Jobs;