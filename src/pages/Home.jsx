import { useState } from "react";

/* =========================================================================
   MA'LUMOTLAR (Content arrays)
   ========================================================================= */

const services = [
  {
    img: "./public/n-u1.jpg",
    title: "Предрейсовый медицинский осмотр в лицензированном медицинском кабинете",
  },
  {
    img: "./public/n-u2.jpg",
    title: "Предрейсовый осмотр передвижным пунктом на территории заказчика",
  },
  {
    img: "./public/n-u3.jpg",
    title: "Бесконтактное прохождение медицинского осмотра (телемедицина)",
  },
  {
    img: "./public/n-u4.jpg",
    title: "Электронный путевой лист",
  },
];

const reasons = [
  {
    icon: "🏷️",
    title: "Сокращение стоимости",
    text: "Сокращение стоимости проведения медицинских осмотров от 30%",
  },
  {
    icon: "🌍",
    title: "Осмотры в отдаленных точках России",
    text: "Возможность проводить предрейсовые медицинские осмотры даже в самых отдаленных точках России",
  },
  {
    icon: "⚙️",
    title: "Автоматизация рутинных",
    text: "Полную автоматизацию рутинных процессов, возможность контроля процесса и быстрого реагирования",
  },
  {
    icon: "🧠",
    title: "Объективность фиксации данных",
    text: "Максимальную объективность фиксации данных, исключение человеческого фактора (сговор между сотрудником и мед. работником, ошибок персонала и т.д.)",
  },
  {
    icon: "❗",
    title: "Минимизация ответственности",
    text: "Минимизацию ответственности компании в случае ЧП с сотрудником, прошедшим осмотр",
  },
  {
    icon: "⚖️",
    title: "В рамках законодательства РФ",
    text: "Организацию процесса предрейсовых осмотров в рамках законодательства РФ",
  },
];

const priceColumns = [
  { title: "Предрейсовые медосмотры", note: "Тариф образованы из расчета 50, 60, 100, 200, 300 и более осмотров.", price: "от 31 ₽" },
  { title: "Предрейсовые медосмотры на вашей территории", note: "", price: "Индивидуально" },
  { title: "Предрейсовые технические осмотры", note: "", price: "от 1 000 ₽" },
];

const priceFeatures = [
  { label: "Проведение предрейсового осмотра в соответствии с Приказом Минздрава от 15.12.2014 N 835н", cells: [true, true, "не требуется"] },
  { label: "Первичное тестирование на наркотики", cells: [true, true, "не требуется"] },
  { label: "Ведение документации", cells: [true, true, true] },
  { label: "Пакетные осмотры - чем больше, тем дешевле", cells: [true, true, true] },
  { label: "Осмотры в наших пунктах обслуживания", cells: [true, true, true] },
  { label: "Осмотры на вашей территории", cells: [false, true, true] },
  { label: "Получение всех необходимых заключений и лицензий", cells: ["не требуется", true, "не требуется"] },
  { label: "Подготовка и оснащение необходимым оборудованием вашего помещения", cells: ["не требуется", true, false] },
  { label: "Проведение контроля техсостояния ТС в соответствии Приказа Минтранса от 08.08.2018 № 296", cells: ["не требуется", "не требуется", true] },
  { label: "Инструментальная диагностика ТС", cells: ["не требуется", "не требуется", true] },
];

const processSteps = [
  { icon: "🚚", label: "Проведение визуального осмотра" },
  { icon: "🗣️", label: "Рассмотрение жалоб" },
  { icon: "🌡️", label: "Измерение температура тела" },
  { icon: "🩺", label: "Измерение артериального давления" },
  { icon: "🧪", label: "Проба на наличие токсических веществ" },
  { icon: "📝", label: "Заключение о допуске" },
];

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

const competitorRows = [
  { text: "Большая сеть специализированных медкабинетов", us: true, comp: false },
  { text: "Удобный график, туалет, парковка, питьевая вода", us: true, comp: true },
  { text: "Работаем с «проблемными» водителями. Разъясняем, убеждаем, мотивируем", us: true, comp: true },
  { text: "Мы не проводим «бумажных» фиктивных осмотров", us: true, comp: false },
  { text: "Подробно разъясняем клиентам требования законодательства и оперативно оповещаем об изменениях.", us: true, comp: false },
  { text: "Активно ведем просветительский Ютуб-канал, обучаем водителей", us: true, comp: false },
];

// const partners = ["Газпром", "METRO", "CARGLASS", "Parmalat"];

const reviews = [
  {
    company: "Газпром",
    text: "Оперативные и добросовестные сотрудники. Всегда идут навстречу, если есть какие-то трудности. И медработники, и техники нас вполне устраивают. Все наши просьбы всегда исполнялись. Если были «косяки» в работе, то только с нашей стороны. Качество и сроки работ гораздо выше, чем у прежних исполнителей.",
    date: "8 декабря 2022",
  },
  {
    company: "Газпром",
    text: "Оперативные и добросовестные сотрудники. Всегда идут навстречу, если есть какие-то трудности. И медработники, и техники нас вполне устраивают. Все наши просьбы всегда исполнялись. Если были «косяки» в работе, то только с нашей стороны. Качество и сроки работ гораздо выше, чем у прежних исполнителей.",
    date: "8 декабря 2022",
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
   YORDAMCHI KOMPONENTLAR
   ========================================================================= */

const Mark = ({ value }) => {
  if (value === true) {
    return (
      <span className="inline-flex w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#2C5261] text-white items-center justify-center text-[10px] sm:text-xs shrink-0">
        ✓
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-gray-300 text-gray-300 items-center justify-center text-[10px] sm:text-xs shrink-0">
        ✕
      </span>
    );
  }
  return <span className="text-[10px] sm:text-xs text-gray-400 whitespace-nowrap">{value}</span>;
};



/* =========================================================================
   ASOSIY KOMPONENT
   ========================================================================= */

const Home = () => {
  const [openFaq, setOpenFaq] = useState(2);
  const [certIndex, setCertIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);

  return (
    <div className="w-full font-sans text-slate-800 overflow-x-hidden">

      {/* =========================================================================
          1. HERO SECTION
          ========================================================================= */}
      <section className="relative max-w-7xl mx-auto px-4 pt-8 pb-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden">

        {/* Chap tomondagi matnlar qismi */}
        <div className="order-2 lg:order-1 lg:col-span-7 space-y-6 w-full min-w-0">

          <h1 className="text-2xl sm:text-3xl md:text-[36px] font-black uppercase text-[#2C5261] leading-[1.15] tracking-tight">
            Бесконтактное (удаленное) прохождение предрейсового осмотра, контроль передвижными пунктами и оформление электронного путевого листа{" "}
            <span className="text-[#6B1D24]">по специальным тарифам</span>
          </h1>

          <p className="text-sm font-medium text-gray-500">
            Все документы оформляются круглосуточно
          </p>

          {/* 4 ta afzallik (Grid) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 pt-2">
            <div className="flex items-start gap-3">
              {/* SVG ikonka qo'yish kerak, emoji o'rniga */}
              <div className="w-8 h-8 rounded-lg bg-[#2C5261] flex items-center justify-center shrink-0 text-white font-bold text-xs">
                📄
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">от 55 ₽/осмотр</p>
                <p className="text-xs text-gray-400">Для парков от 10 ТС</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#2C5261] flex items-center justify-center shrink-0 text-white font-bold text-xs">
                💳
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">2000 ₽/мес</p>
                <p className="text-xs text-gray-400 leading-snug">
                  Стоимость за одно ТС, за медицинский и технический осмотр
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#2C5261] flex items-center justify-center shrink-0 text-white font-bold text-xs">
                🕒
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">3 минуты</p>
                <p className="text-xs text-gray-400">среднее время осмотра</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#2C5261] flex items-center justify-center shrink-0 text-white font-bold text-xs">
                📊
              </div>
              <div>
                <p className="font-bold text-sm text-gray-900">от 55 ₽/осмотр</p>
                <p className="text-xs text-gray-400">Для парков от 10 ТС</p>
              </div>
            </div>
          </div>

          {/* Input va Button */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full">
            <input
              type="text"
              placeholder="+7 (___) ___-__-__"
              className="border border-gray-300 rounded-full px-6 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2C5261] w-full sm:w-64 text-center placeholder-gray-400"
            />
            <button className="bg-[#2C5261] hover:bg-[#1E3A45] text-white font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition shadow-md w-full sm:w-auto whitespace-nowrap">
              Заказать консультацию
            </button>
          </div>
        </div>

        {/* O'ng tomondagi tikka (vertical) Rasm qismi */}
        <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end w-full">
          <div className="w-full max-w-[420px] h-[520px] rounded-[24px] overflow-hidden shadow-2xl bg-gray-100">
            <img
              src="./image-1.jpg"
              alt="Скорая помощь"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>

      </section>

      {/* =========================================================================
          2. ADVANTAGES BAR
          ========================================================================= */}
      <section className="w-full bg-[#4d8a9c] text-white py-7 sm:py-8 px-3 xs:px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:divide-x md:divide-white/20">
          <div className="flex items-center gap-3 sm:gap-4 px-1 sm:px-2">
            <span className="text-3xl sm:text-4xl opacity-90 shrink-0">⏱️</span>
            <div className="space-y-1 min-w-0">
              <h4 className="font-bold text-xs sm:text-sm leading-tight">Сокращение времени</h4>
              <p className="text-[11px] sm:text-xs opacity-90 leading-normal">
                на прохождение осмотров до 70%. Среднее время проведения одного осмотра ~1.5 мин
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 md:pl-6 px-1 sm:px-2">
            <span className="text-3xl sm:text-4xl opacity-90 shrink-0">🕒</span>
            <div className="space-y-1 min-w-0">
              <h4 className="font-bold text-xs sm:text-sm leading-tight">
                Возможность проходить осмотры 24 часа в сутки 7 дней
              </h4>
              <p className="text-[11px] sm:text-xs opacity-90 leading-normal">
                в неделю в любое удобное вашей компании время
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 md:pl-6 px-1 sm:px-2">
            <span className="text-3xl sm:text-4xl opacity-90 shrink-0">💼</span>
            <div className="space-y-1 min-w-0">
              <h4 className="font-bold text-xs sm:text-sm leading-tight">Экономию до 300 000 рублей</h4>
              <p className="text-[11px] sm:text-xs opacity-90 leading-normal">
                на открытии собственного медицинского кабинета и сопутствующих затрат
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
    3. НАШИ УСЛУГИ (Pixel-Perfect Figma)
    ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        {/* Sarlavha */}
        <h2 className="text-2xl sm:text-3xl md:text-[32px] font-black uppercase text-[#48828F] text-center tracking-wide font-heading">
          Наши услуги
        </h2>

        {/* Subtitle / Tavsif */}
        <div className="mt-4 space-y-1 text-center text-xs sm:text-sm text-gray-500 max-w-3xl mx-auto leading-relaxed">
          <p>
            Мы владеем собственным передвижным пунктом медицинского освидетельствования. Чтобы пройти медицинский осмотр и получить необходимые документы, обращайтесь в компанию «ТехМедРейс».
          </p>
          <p>
            Вы можете пройти медицинский осмотр в нашем передвижном медицинском пункте на любой удобной для вас территории
          </p>
        </div>

        {/* Kartalar gridi */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between border border-gray-100"
            >
              {/* Yuqori qism: Rasm va Matn */}
              <div>
                {/* Rasm konteyneri */}
                <div className="w-full h-[200px] sm:h-[220px] overflow-hidden bg-gray-50">
                  <img
                    src={s.img}
                    alt={s.title}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Sarlavha matni */}
                <div className="p-5 pb-2">
                  <h3 className="text-xs sm:text-sm font-bold text-gray-800 leading-snug">
                    {s.title}
                  </h3>
                </div>
              </div>

              {/* Pastki qism: Podrobnee havolasi */}
              <div className="p-5 pt-0 mt-auto">
                <a
                  href="#"
                  className="inline-block text-xs sm:text-sm font-semibold text-[#48828F] hover:text-[#2C5261] transition-colors"
                >
                  Подробнее
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
    4. CTA: ПОЛУЧИ РАСЧЕТ СТОИМОСТИ (Pastga tushib ketishsiz yechim)
    ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 my-16">
        {/* Asosiy konteyner */}
        <div className="relative bg-[#48828F] rounded-[36px] sm:rounded-[44px] px-6 sm:px-12 py-8 sm:py-12">

          {/* Chap tomondagi matnlar */}
          <div className="w-full lg:w-2/3 text-white space-y-4 z-10 relative">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-black uppercase leading-tight font-heading tracking-wide">
              Получи расчет стоимости за 5 минут
            </h3>

            <p className="font-bold text-xs sm:text-sm uppercase tracking-wide opacity-90">
              Наш специалист поможет вам и расскажет:
            </p>

            <ul className="text-xs sm:text-sm space-y-2 list-disc list-inside opacity-95 pt-1 font-medium">
              <li>Как сэкономить на осмотре</li>
              <li>Сориентирует по цене и срокам</li>
              <li>Расскажет о всех выгодных предложениях в нашей компании</li>
            </ul>

            {/* Input va Button */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full max-w-md">
              <input
                type="text"
                placeholder="+7 (___) ___-__-__"
                className="bg-white text-gray-800 placeholder-gray-400 rounded-full px-6 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#1E3A45] w-full sm:w-60 text-center font-medium shadow-inner"
              />
              <button className="bg-[#2C5261] hover:bg-[#1E3A45] text-white font-heading font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-full transition shadow-lg w-full sm:w-auto whitespace-nowrap">
                Заказать консультацию
              </button>
            </div>
          </div>

          {/* O'ng tomondagi rasm - Absolute va aniq positsiya bilan */}
          <div className="hidden lg:block absolute bottom-0 right-4 sm:right-8 w-[380px] xl:w-[420px] pointer-events-none">
            <img
              src="./public/n-u5.png"
              alt="Специалист"
              className="w-full h-auto object-contain -mb-1 transform translate-y-[-10%]"
            />
          </div>

        </div>
      </section>

      {/* =========================================================================
    5. 6 ПРИЧИН ОБРАТИТЬСЯ К НАМ (Pixel-Perfect)
    ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        {/* Sarlavha - Figma font va rangida */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-[#2C5261] text-center tracking-widest font-heading mb-10 sm:mb-14">
          6 причин обратиться к нам
        </h2>

        {/* 6 ta sabab grid ro'yxati */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 max-w-5xl mx-auto">
          {reasons.map((r, i) => (
            <div key={i} className="flex items-start gap-4 sm:gap-5">
              {/* Ikonka bloki */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#2C5261] text-white flex items-center justify-center text-lg sm:text-xl shrink-0 shadow-md">
                {r.icon}
              </div>

              {/* Matn qismi */}
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-black uppercase text-[#2C5261] tracking-wide font-heading leading-snug">
                  {r.title}
                </h4>
                <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-normal">
                  {r.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          6. ЦЕНЫ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 py-12 sm:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] text-center tracking-wide">
          Цены
        </h2>

        <div className="mt-8 sm:mt-10 overflow-x-auto">
          <table className="w-full min-w-\[720px] border-collapse text-xs sm:text-sm">
            <thead>
              <tr>
                <th className="w-1/4"></th>
                {priceColumns.map((c, i) => (
                  <th
                    key={i}
                    className={`align-bottom p-4 rounded-t-2xl text-white ${i === 1 ? "bg-[#2C5261]" : "bg-[#4d8a9c]"}`}
                  >
                    <p className="font-bold leading-snug">{c.title}</p>
                    {c.note && <p className="mt-1 text-[10px] font-normal opacity-90 leading-snug">{c.note}</p>}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {priceFeatures.map((f, ri) => (
                <tr key={ri} className="border-b border-gray-100">
                  <td className="py-3 pr-4 text-gray-600 leading-snug align-top">{f.label}</td>
                  {f.cells.map((c, ci) => (
                    <td key={ci} className={`py-3 px-4 text-center align-middle ${ci === 1 ? "bg-[#2C5261]/5" : ""}`}>
                      <Mark value={c} />
                    </td>
                  ))}
                </tr>
              ))}
              <tr>
                <td className="pt-6 align-top text-gray-500 text-[11px] sm:text-xs leading-relaxed">
                  <p className="font-bold text-slate-800 text-xs sm:text-sm mb-1">Стоимость</p>
                  Расчет стоимости зависит от типа ТС и кол-ва осмотров.
                </td>
                {priceColumns.map((c, i) => (
                  <td key={i} className="pt-6 text-center">
                    <button
                      className={`px-5 sm:px-6 py-3 rounded-full text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap ${i === 1 ? "bg-[#4d8a9c]" : "bg-[#2C5261]"
                        }`}
                    >
                      {c.price}
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* =========================================================================
          7. КАК ПРОХОДЯТ ОСМОТРЫ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 py-12 sm:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] text-center tracking-wide">
          Как проходят осмотры
        </h2>

        <div className="mt-8 sm:mt-10 bg-gray-50 rounded-2xl px-4 sm:px-6 py-6 flex flex-wrap justify-center gap-y-6">
          {processSteps.map((s, i) => (
            <div key={i} className="flex items-center">
              <div className="flex flex-col items-center text-center w-24 sm:w-28">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-[#2C5261] text-white flex items-center justify-center text-base sm:text-lg">
                  {s.icon}
                </div>
                <p className="mt-2 text-[10px] sm:text-[11px] text-gray-600 leading-tight">{s.label}</p>
              </div>
              {i < processSteps.length - 1 && (
                <div className="hidden sm:block w-6 md:w-10 border-t-2 border-dashed border-gray-300 mx-1 sm:mx-2 mt-[-1.25rem]" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 flex flex-col md:flex-row items-center gap-6 md:gap-8">
          <div className="w-full md:w-2/5 aspect-\[4/3] rounded-2xl overflow-hidden bg-gray-100 shadow-lg">
            <img
              src="./public/n-u6.png"
              alt="Автопарк передвижных пунктов"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="w-full md:w-3/5">
            <h4 className="text-sm sm:text-base font-black uppercase text-[#2C5261]">
              Проведение визуального осмотра
            </h4>
            <p className="mt-2 text-xs sm:text-sm text-gray-500 leading-relaxed">
              Приезжаем в любой населенный пункт находящийся в СПБ и Лен области. Осмотры проводятся на вашей территории передвижным пунктом предрейсового медицинского и технического осмотра или в нашем лицензированном медицинском кабинете
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
    11. FAQ (Pixel-Perfect)
    ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        {/* Sarlavha */}
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-[#2C5261] text-center tracking-widest font-heading mb-10 sm:mb-12">
          Часто задаваемые вопросы
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-start">

          {/* Chap tomondagi Akkordeon (FAQ list) */}
          <div className="lg:col-span-2 space-y-4">
            {faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className="bg-white rounded-[24px] shadow-sm border border-gray-100 overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 text-left focus:outline-none"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#2C5261] font-heading tracking-wide">
                      {f.q}
                    </span>
                    <span className="text-2xl text-[#2C5261] font-bold shrink-0 leading-none">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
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

          {/* O'ng tomondagi Qayta Aloqa Formasi (Figma-dagidek oq inputlar bilan) */}
          <div className="bg-[#48828F] rounded-[32px] p-6 sm:p-8 text-white shadow-lg">
            <h4 className="font-black uppercase text-xl sm:text-2xl text-center font-heading tracking-wide">
              Остались вопросы
            </h4>
            <p className="mt-2 text-xs sm:text-sm opacity-90 text-center font-medium leading-snug">
              Оставьте свой вопрос и мы с Вами свяжемся
            </p>

            <div className="mt-6 space-y-3.5">
              <input
                type="text"
                placeholder="+7 (___) ___-__-__"
                className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-full px-6 py-3.5 text-sm text-center font-medium focus:outline-none focus:ring-2 focus:ring-[#1E3A45] shadow-inner"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-full px-6 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1E3A45] shadow-inner"
              />
              <textarea
                placeholder="Ваш вопрос"
                rows={4}
                className="w-full bg-white text-gray-800 placeholder-gray-400 rounded-[24px] px-6 py-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1E3A45] resize-none shadow-inner"
              />
              <button className="w-full bg-[#22434F] hover:bg-[#19333D] text-white font-heading font-bold text-xs uppercase tracking-wider py-4 rounded-full transition shadow-md mt-2">
                Задать вопрос
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          8. ОТЛИЧИЯ ОТ КОНКУРЕНТОВ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 py-12 sm:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] text-center tracking-wide">
          Отличия от конкурентов
        </h2>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <div className="order-2 md:order-1 bg-gray-50 rounded-2xl p-5 sm:p-6">
            <h4 className="text-sm sm:text-base font-black uppercase text-center mb-4">Конкурент</h4>
            <ul className="space-y-3">
              {competitorRows.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                  <Mark value={r.comp} />
                  <span>{r.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="order-1 md:order-2 bg-[#4d8a9c] text-white rounded-2xl p-5 sm:p-6 shadow-xl md:-translate-y-4">
            <h4 className="text-sm sm:text-base font-black uppercase text-center mb-4">Наша команда</h4>
            <ul className="space-y-3">
              {competitorRows.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm">
                  <Mark value={r.us} />
                  <span>{r.text}</span>
                </li>
              ))}
            </ul>
            <button className="mt-6 w-full bg-[#1E3A45] hover:bg-[#16292f] text-white font-bold text-xs uppercase tracking-wider py-3 rounded-full transition">
              Получить консультацию
            </button>
          </div>

          <div className="order-3 bg-gray-50 rounded-2xl p-5 sm:p-6">
            <h4 className="text-sm sm:text-base font-black uppercase text-center mb-4">Конкурент</h4>
            <ul className="space-y-3">
              {competitorRows.map((r, i) => (
                <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-gray-600">
                  <Mark value={r.comp} />
                  <span>{r.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* =========================================================================
    9. О НАС + ЛИЦЕНЗИИ + ПАРТНЕРЫ (Pixel-Perfect)
    ========================================================================= */}
      <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

          {/* Chap tomondagi matnlar */}
          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-[#2C5261] tracking-widest font-heading">
              О нас
            </h2>

            <div className="space-y-3.5 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium pt-2">
              <p>Хотите быстро и качественно пройти предрейсовый медицинский осмотр?</p>
              <p>Тогда вы попали по адресу. Компания МедТехРейс работает с 2011 года, имеет большой опыт и положительные отзывы.</p>
              <p>В штате фирмы — высококвалифицированные медицинские специалисты с большим стажем. Они профессионально оценят состояние водителя и примут решение о том, стоит ли допускать сотрудника в рейс.</p>
              <p>Передвижной пункт предрейсового медицинского и технического осмотров оснащен современным оборудованием, что позволяет на месте проводить тестирования различного рода.</p>
            </div>

            <button className="mt-4 bg-[#2C5261] hover:bg-[#1E3A45] text-white font-heading font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition shadow-md">
              Подробнее
            </button>
          </div>

          {/* O'ng tomondagi Licenziyalar Slider (Strelkalar ustida joylashgan) */}
          <div className="flex flex-col items-center">
            {/* Slider Konteyneri */}
            <div className="relative w-full px-4 sm:px-6">

              {/* Chap Strelka (Absolute) */}
              <button
                onClick={() => setCertIndex((i) => Math.max(0, i - 1))}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#48828F] hover:bg-[#2C5261] text-white flex items-center justify-center transition shadow-lg focus:outline-none"
                aria-label="Previous"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Rasmlar (2 ta licenziya) */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-[20px] overflow-hidden shadow-sm border border-gray-100 bg-white aspect-[3/4]">
                  <img
                    src="./public/n-u7.png"
                    alt="Свидетельство 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-[20px] overflow-hidden shadow-sm border border-gray-100 bg-white aspect-[3/4]">
                  <img
                    src="./public/n-u8.png"
                    alt="Свидетельство 2"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* O'ng Strelka (Absolute) */}
              <button
                onClick={() => setCertIndex((i) => i + 1)}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#48828F] hover:bg-[#2C5261] text-white flex items-center justify-center transition shadow-lg focus:outline-none"
                aria-label="Next"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </button>

            </div>

            {/* Link */}
            <a
              href="#"
              className="mt-6 text-xs sm:text-sm font-bold text-[#48828F] hover:text-[#2C5261] uppercase tracking-wider font-heading underline underline-offset-4 transition"
            >
              Посмотреть все лицензии
            </a>
          </div>

        </div>
      </section>

      {/* =========================================================================
      HAMKORLAR LOGOTIPLARI (Partners Logos)
      ========================================================================= */}
      {/* 
      Eslatib o'tamiz: Figma-dan logotiplarni SVG yoki PNG qilib eksport qilib, 
      public/partners/ papkasiga tashlang (masalan: gazprom.svg, metro.svg...)
      */}
      <div className="mt-12 sm:mt-16 pt-8 border-t border-gray-100">
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 opacity-80">
          {[
            { name: "Газпром", src: "./public/h-1.png" },
            { name: "METRO", src: "./public/h-2.png" },
            { name: "Эмблема", src: "./public/h-3.png" },
            { name: "Carglass", src: "./public/h-4.png" },
            { name: "Parmalat", src: "./public/h-5.png" },
            { name: "МВД", src: "./public/h-6.png" },
          ].map((partner, index) => (
            <div
              key={index}
              className="h-8 sm:h-10 md:h-12 flex items-center justify-center transition-all duration-300 hover:scale-105"
            >
              <img
                src={partner.src}
                alt={partner.name}
                className="max-h-full w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* =========================================================================
          10. ОТЗЫВЫ + ПРОБЛЕМЫ КОТОРЫЕ МЫ РЕШАЕМ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 py-12 sm:py-16">
        {/* =========================================================================
    ОТЗЫВЫ НАШИХ КЛИЕНТОВ (Pixel-Perfect)
    ========================================================================= */}

        <section id="news" className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
          {/* Sarlavha */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-[#2C5261] text-center tracking-widest font-heading">
            Отзывы наших клиентов
          </h2>

          {/* Tablar (Яндекс / Благодарственные письма) */}
          <div className="mt-3 flex justify-center gap-6 text-xs sm:text-sm font-bold uppercase tracking-wider font-heading">
            <button className="text-[#2C5261] border-b-2 border-[#2C5261] pb-1 font-extrabold focus:outline-none">
              Яндекс
            </button>
            <button className="text-gray-300 hover:text-gray-400 transition pb-1 focus:outline-none">
              Благодарственные письма
            </button>
          </div>

          {/* Slider qismi */}
          <div className="mt-8 sm:mt-12 relative flex items-center justify-between gap-4 sm:gap-8">
            {/* Chap Strelka */}
            <button
              onClick={() => setReviewIndex((i) => Math.max(0, i - 1))}
              className="text-gray-400 hover:text-[#2C5261] transition text-2xl sm:text-3xl font-light px-2 shrink-0 focus:outline-none"
              aria-label="Предыдущий отзыв"
            >
              ‹
            </button>

            {/* Otziv kartochkalari */}
            <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
              {reviews.map((r, i) => (
                <div key={i} className="flex flex-col items-start space-y-3">
                  {/* Kompaniya Logotipi (Oddiy matn o'rniga rasm) */}
                  <img
                    src="./public/h-1.png"
                    alt="Logo"
                    className="h-8 sm:h-10 w-auto object-contain mb-1"
                  />

                  {/* Matn */}
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-normal">
                    {r.text}
                  </p>

                  {/* Sana */}
                  <p className="text-[11px] sm:text-xs text-gray-400 pt-1">
                    {r.date}
                  </p>
                </div>
              ))}
            </div>

            {/* O'ng Strelka */}
            <button
              onClick={() => setReviewIndex((i) => i + 1)}
              className="text-gray-400 hover:text-[#2C5261] transition text-2xl sm:text-3xl font-light px-2 shrink-0 focus:outline-none"
              aria-label="Следующий отзыв"
            >
              ›
            </button>
          </div>
        </section>
        {/* =========================================================================
        ПРОБЛЕМЫ КОТОРЫЕ МЫ РЕШАЕМ (Pixel-Perfect)
        ========================================================================= */}
        <section id="faq" className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
          {/* Sarlavha */}
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase text-[#2C5261] text-center tracking-widest font-heading mb-10 sm:mb-12">
            Проблемы которые мы решаем
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">

            {/* Chap tomondagi Rasm (Background Offset bilan) */}
            <div className="relative w-full max-w-lg mx-auto lg:mx-0 p-3 sm:p-4">
              {/* Orqadagi Ko'k Fon (Offset) */}
              <div className="absolute inset-0 top-0 left-0 w-[92%] h-[92%] bg-[#48828F] rounded-[24px]" />

              {/* Asosiy Rasm */}
              <div className="relative z-10 w-full aspect-[5/4] rounded-[24px] overflow-hidden shadow-md bg-white">
                <img
                  src="./public/last-img.png"
                  alt="Автопарк ТехМедРейс"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>

            {/* O'ng tomondagi Ro'yxat va Forma */}
            <div className="space-y-6 sm:space-y-8">
              {/* Muammolar ro'yxati */}
              <ul className="space-y-3.5 text-xs sm:text-sm text-gray-600 leading-relaxed font-medium">
                <li className="flex items-start gap-2.5">
                  <span className="text-[#2C5261] font-bold text-base leading-none">•</span>
                  <span>Проблемы с ГИБДД и другими инспекциями, которые возникают на дороге или во время проверок</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#2C5261] font-bold text-base leading-none">•</span>
                  <span>Организуем безупречный документооборот — спасаем вашего бухгалтера!</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-[#2C5261] font-bold text-base leading-none">•</span>
                  <span>Надежно защищаем от крупных штрафов, выплат ущербов</span>
                </li>
              </ul>

              {/* Qayta Aloqa Bloki (Forma) */}
              <div className="bg-[#48828F] rounded-[28px] p-6 sm:p-8 text-white shadow-lg">
                <h4 className="font-black uppercase text-xl sm:text-2xl font-heading tracking-wide">
                  Остались вопросы
                </h4>
                <p className="mt-1 text-xs sm:text-sm opacity-90 font-medium">
                  Оставьте заявку и мы с Вами свяжемся
                </p>

                <div className="mt-5 flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="+7 (___) ___-__-__"
                    className="w-full sm:flex-1 bg-white text-gray-800 placeholder-gray-400 rounded-full px-6 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1E3A45] text-center sm:text-left shadow-inner"
                  />
                  <button className="w-full sm:w-auto bg-[#22434F] hover:bg-[#19333D] text-white font-heading font-bold text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition shadow-md whitespace-nowrap">
                    Оставить заявку
                  </button>
                </div>
              </div>
            </div>

          </div>
        </section>
      </section>

      {/* =========================================================================
          12. FOOTER
          ========================================================================= */}
      <footer className="w-full bg-[#4d8a9c] text-white pt-12 sm:pt-16 pb-6 px-3 xs:px-4">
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

export default Home;