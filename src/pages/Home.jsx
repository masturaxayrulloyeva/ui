import { useState } from "react";

/* =========================================================================
   MA'LUMOTLAR (Content arrays)
   ========================================================================= */

const services = [
  {
    img: "/assets/services/med-cabinet.jpg",
    title: "Предрейсовый медицинский осмотр в лицензированном медицинском кабинете",
  },
  {
    img: "/assets/services/mobile-point.jpg",
    title: "Предрейсовый осмотр передвижным пунктом на территории заказчика",
  },
  {
    img: "/assets/services/telemed.jpg",
    title: "Бесконтактное прохождение медицинского осмотра (телемедицина)",
  },
  {
    img: "/assets/services/e-waybill.jpg",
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

const partners = ["Газпром", "METRO", "CARGLASS", "Parmalat"];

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
      <section className="max-w-7xl mx-auto px-3 xs:px-4 pt-5 sm:pt-6 pb-10 sm:pb-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">

        <div className="order-2 lg:order-1 lg:col-span-7 space-y-5 sm:space-y-6 w-full min-w-0">

          <h1 className="text-lg xs:text-xl sm:text-2xl md:text-[34px] font-black uppercase text-[#2C5261] leading-tight tracking-wide break-words">
            Бесконтактное (удаленное) прохождение предрейсового осмотра, контроль передвижными пунктами и оформление электронного путевого листа{" "}
            <span className="text-[#6B1D24]">по специальным тарифам</span>
          </h1>

          <p className="text-xs sm:text-sm font-semibold text-gray-500">
            Все документы оформляются круглосуточно
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-4 pt-2">
            <div className="flex items-start gap-3">
              <span className="text-xl sm:text-2xl text-[#2C5261] mt-0.5 shrink-0">📋</span>
              <div>
                <p className="font-bold text-xs sm:text-sm">от 55 ₽/осмотр</p>
                <p className="text-[11px] sm:text-xs text-gray-400">Для парков от 10 ТС</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl sm:text-2xl text-[#2C5261] mt-0.5 shrink-0">💳</span>
              <div>
                <p className="font-bold text-xs sm:text-sm">2000 ₽/мес</p>
                <p className="text-[11px] sm:text-xs text-gray-400 leading-tight">
                  Стоимость за одно ТС, за медицинский и технический осмотр
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl sm:text-2xl text-[#2C5261] mt-0.5 shrink-0">🕒</span>
              <div>
                <p className="font-bold text-xs sm:text-sm">3 минуты</p>
                <p className="text-[11px] sm:text-xs text-gray-400">среднее время осмотра</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="text-xl sm:text-2xl text-[#2C5261] mt-0.5 shrink-0">📊</span>
              <div>
                <p className="font-bold text-xs sm:text-sm">от 55 ₽/осмотр</p>
                <p className="text-[11px] sm:text-xs text-gray-400">Для парков от 10 ТС</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full max-w-xl">
            <input
              type="text"
              placeholder="+7 (___) ___-__-__"
              className="border border-gray-400 rounded-full px-4 sm:px-6 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#2C5261] w-full sm:w-60 text-center min-w-0"
            />
            <button className="bg-[#2C5261] hover:bg-[#1E3A45] text-white font-bold text-xs uppercase tracking-wider px-4 sm:px-8 py-3 rounded-full transition shadow-md w-full sm:w-auto whitespace-nowrap">
              Заказать консультацию
            </button>
          </div>
        </div>

        <div className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end w-full">
          <div className="w-full max-w-\[480px] aspect-\[4/3] rounded-[20px] sm:rounded-\[32px] overflow-hidden shadow-xl border-4 border-white bg-gray-50">
            <img
              src="https://rmaspecialvehicles.com/wp-content/uploads/2024/03/Ford-Life-Support-Ambulance-Van.jpg"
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
          3. НАШИ УСЛУГИ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 py-12 sm:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] text-center tracking-wide">
          Наши услуги
        </h2>

        <p className="mt-4 text-center text-xs sm:text-sm text-gray-500 max-w-3xl mx-auto leading-relaxed">
          Мы владеем собственным передвижным пунктом медицинского освидетельствования. Чтобы пройти медицинский осмотр и получить необходимые документы, обращайтесь в компанию «ТехМедРейс».
        </p>
        <p className="mt-2 text-center text-xs sm:text-sm text-gray-500 max-w-3xl mx-auto leading-relaxed">
          Вы можете пройти медицинский осмотр в нашем передвижном медицинском пункте на любой удобной для вас территории
        </p>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {services.map((s, i) => (
            <div key={i} className="flex flex-col">
              <div className="w-full aspect-\[4/3] rounded-2xl overflow-hidden bg-gray-100">
                <img src={s.img} alt={s.title} className="w-full h-full object-cover object-center" />
              </div>
              <p className="mt-4 text-xs sm:text-sm font-semibold leading-snug min-h-\[3.5rem]">{s.title}</p>
              <a href="#" className="mt-2 text-xs sm:text-sm font-bold text-[#4d8a9c] hover:text-[#2C5261] transition">
                Подробнее
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          4. CTA: ПОЛУЧИ РАСЧЕТ СТОИМОСТИ ЗА 5 МИНУТ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 pb-4 sm:pb-6">
        <div className="relative bg-[#4d8a9c] rounded-\[24px] sm:rounded-\[32px] overflow-hidden px-6 sm:px-10 py-8 sm:py-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <div className="flex-1 text-white space-y-4 text-center md:text-left w-full">
            <h3 className="text-lg sm:text-xl md:text-2xl font-black uppercase leading-snug">
              Получи расчет стоимости за 5 минут
            </h3>
            <p className="font-bold text-xs sm:text-sm uppercase">
              Наш специалист поможет вам и расскажет:
            </p>
            <ul className="text-xs sm:text-sm space-y-1 list-disc list-inside text-left inline-block">
              <li>Как сэкономить на осмотре</li>
              <li>Сориентирует по цене и срокам</li>
              <li>Расскажет о всех выгодных предложениях в нашей компании</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-3 pt-2 max-w-md mx-auto md:mx-0">
              <input
                type="text"
                placeholder="+7 (___) ___-__-__"
                className="border border-white/40 bg-white/10 placeholder-white\/70 rounded-full px-4 sm:px-6 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white w-full sm:w-60 text-center min-w-0"
              />
              <button className="bg-[#1E3A45] hover:bg-[#16292f] text-white font-bold text-xs uppercase tracking-wider px-4 sm:px-8 py-3 rounded-full transition shadow-md w-full sm:w-auto whitespace-nowrap">
                Заказать консультацию
              </button>
            </div>
          </div>

          <div className="flex-1 flex justify-center md:justify-end w-full max-w-xs md:max-w-sm">
            <img
              src="/assets/doctor-thumbs-up.png"
              alt="Специалист даёт консультацию"
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. 6 ПРИЧИН ОБРАТИТЬСЯ К НАМ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 py-12 sm:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] text-center tracking-wide">
          6 причин обратиться к нам
        </h2>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {reasons.map((r, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#2C5261] text-white flex items-center justify-center text-base sm:text-lg shrink-0">
                {r.icon}
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black uppercase text-[#2C5261]">{r.title}</h4>
                <p className="mt-1 text-xs sm:text-sm text-gray-500 leading-relaxed">{r.text}</p>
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
                      className={`px-5 sm:px-6 py-3 rounded-full text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider whitespace-nowrap ${
                        i === 1 ? "bg-[#4d8a9c]" : "bg-[#2C5261]"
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
              src="/assets/vans-fleet.jpg"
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
          9. О НАС + ЛИЦЕНЗИИ + ПАРТНЕРЫ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 items-center">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] tracking-wide">
              О нас
            </h2>
            <div className="mt-4 space-y-4 text-xs sm:text-sm text-gray-500 leading-relaxed">
              <p>Хотите быстро и качественно пройти предрейсовый медицинский осмотр?</p>
              <p>Тогда вы попали по адресу. Компания МедТехРейс работает с 2011 года, имеет большой опыт и положительные отзывы.</p>
              <p>В штате фирмы — высококвалифицированные медицинские специалисты с большим стажем. Они профессионально оценят состояние водителя и примут решение о том, стоит ли допускать сотрудника в рейс.</p>
              <p>Передвижной пункт предрейсового медицинского и технического осмотров оснащен современным оборудованием, что позволяет на месте проводить тестирования различного рода.</p>
            </div>
            <button className="mt-6 bg-[#2C5261] hover:bg-[#1E3A45] text-white font-bold text-xs uppercase tracking-wider px-8 py-3 rounded-full transition shadow-md">
              Подробнее
            </button>
          </div>

          <div>
            <div className="relative flex items-center gap-3">
              <button
                onClick={() => setCertIndex((i) => Math.max(0, i - 1))}
                className="hidden sm:flex w-9 h-9 rounded-full bg-[#2C5261] text-white items-center justify-center shrink-0"
                aria-label="Предыдущий сертификат"
              >
                ‹
              </button>
              <div className="flex-1 grid grid-cols-2 gap-4">
                <div className="aspect-\[3/4] rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                  <img src="/assets/certificates/cert-1.jpg" alt="Свидетельство о поверке" className="w-full h-full object-cover" />
                </div>
                <div className="aspect-\[3/4] rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                  <img src="/assets/certificates/cert-2.jpg" alt="Свидетельство о поверке" className="w-full h-full object-cover" />
                </div>
              </div>
              <button
                onClick={() => setCertIndex((i) => i + 1)}
                className="hidden sm:flex w-9 h-9 rounded-full bg-[#2C5261] text-white items-center justify-center shrink-0"
                aria-label="Следующий сертификат"
              >
                ›
              </button>
            </div>
            <a href="#" className="mt-4 block text-center text-xs sm:text-sm font-bold text-[#4d8a9c] hover:text-[#2C5261] transition underline underline-offset-4">
              Посмотреть все лицензии
            </a>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 pt-8 border-t border-gray-100 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          {partners.map((p, i) => (
            <span key={i} className="text-gray-400 font-black uppercase text-base sm:text-lg tracking-wide grayscale opacity-80">
              {p}
            </span>
          ))}
        </div>
      </section>

      {/* =========================================================================
          10. ОТЗЫВЫ + ПРОБЛЕМЫ КОТОРЫЕ МЫ РЕШАЕМ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 py-12 sm:py-16">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] text-center tracking-wide">
          Отзывы наших клиентов
        </h2>

        <div className="mt-4 flex justify-center gap-6 text-xs sm:text-sm font-bold">
          <span className="text-[#2C5261] border-b-2 border-[#2C5261] pb-1">Яндекс</span>
          <span className="text-gray-300">Благодарственные письма</span>
        </div>

        <div className="mt-8 sm:mt-10 flex items-center gap-3 sm:gap-4">
          <button
            onClick={() => setReviewIndex((i) => Math.max(0, i - 1))}
            className="hidden sm:flex w-9 h-9 rounded-full border border-gray-300 text-gray-400 items-center justify-center shrink-0"
            aria-label="Предыдущий отзыв"
          >
            ‹
          </button>

          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {reviews.map((r, i) => (
              <div key={i}>
                <p className="font-black text-[#1E88C7]">{r.company}</p>
                <p className="mt-2 text-xs sm:text-sm text-gray-500 leading-relaxed">{r.text}</p>
                <p className="mt-3 text-[11px] sm:text-xs text-gray-400">{r.date}</p>
              </div>
            ))}
          </div>

          <button
            onClick={() => setReviewIndex((i) => i + 1)}
            className="hidden sm:flex w-9 h-9 rounded-full border border-gray-300 text-gray-400 items-center justify-center shrink-0"
            aria-label="Следующий отзыв"
          >
            ›
          </button>
        </div>

        <h3 className="mt-16 sm:mt-20 text-lg sm:text-xl md:text-2xl font-black uppercase text-[#2C5261] text-center tracking-wide">
          Проблемы которые мы решаем
        </h3>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
          <div className="relative w-full aspect-\[4/3] max-w-md mx-auto lg:mx-0">
            <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#4d8a9c] rounded-2xl" />
            <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg">
              <img src="/assets/vans-fleet-2.jpg" alt="Автопарк ТехМедРейс" className="w-full h-full object-cover object-center" />
            </div>
          </div>

          <div className="space-y-6">
            <ul className="space-y-3 text-xs sm:text-sm text-gray-600 leading-relaxed">
              <li className="flex gap-2">
                <span className="text-[#2C5261]">•</span>
                Проблемы с ГИБДД и другими инспекциями, которые возникают на дороге или во время проверок
              </li>
              <li className="flex gap-2">
                <span className="text-[#2C5261]">•</span>
                Организуем безупречный документооборот — спасаем вашего бухгалтера!
              </li>
              <li className="flex gap-2">
                <span className="text-[#2C5261]">•</span>
                Надежно защищаем от крупных штрафов, выплат ущербов
              </li>
            </ul>

            <div className="bg-[#4d8a9c] rounded-2xl p-5 sm:p-6 text-white">
              <h4 className="font-black uppercase text-sm sm:text-base">Остались вопросы</h4>
              <p className="mt-1 text-xs sm:text-sm opacity-90">Оставьте заявку и мы с Вами свяжемся</p>
              <div className="mt-4 flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="+7 (___) ___-__-__"
                  className="border border-white/40 bg-white/10 placeholder-white/70 rounded-full px-4 sm:px-6 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white w-full sm:w-52 text-center min-w-0"
                />
                <button className="bg-[#1E3A45] hover:bg-[#16292f] text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-full transition shadow-md w-full sm:w-auto whitespace-nowrap">
                  Оставить заявку
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          11. FAQ
          ========================================================================= */}
      <section className="max-w-7xl mx-auto px-3 xs:px-4 py-12 sm:py-16">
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
                className="w-full border border-white/40 bg-white/10 placeholder-white\/70 rounded-full px-5 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white text-center"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border border-white/40 bg-white/10 placeholder-white\/70 rounded-full px-5 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white"
              />
              <textarea
                placeholder="Ваш вопрос"
                rows={4}
                className="w-full border border-white/40 bg-white/10 placeholder-white\/70 rounded-2xl px-5 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white resize-none"
              />
              <button className="w-full bg-[#1E3A45] hover:bg-[#16292f] text-white font-bold text-xs uppercase tracking-wider py-3 rounded-full transition shadow-md">
                Задать вопрос
              </button>
            </div>
          </div>
        </div>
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