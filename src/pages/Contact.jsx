const Contacts = () => {
  return (
    <div className="w-full font-sans text-slate-800 bg-white overflow-x-hidden">
      
      {/* =========================================================================
          1. ЗАГОЛОВОК СТРАНИЦЫ И ОПИСАНИЕ
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-4">
        <h1 className="text-2xl sm:text-3xl font-black uppercase text-[#2C5261] tracking-wide mb-2">
          Контакты
        </h1>
        <p className="text-gray-400 text-xs sm:text-sm max-w-xl leading-relaxed">
          Небольшое описание страницы длиной не более чем в две строки может располагаться здесь
        </p>
        
        {/* Кнопка выбора города */}
        <div className="mt-6">
          <button className="bg-[#2C5261] text-white text-xs sm:text-sm font-bold uppercase tracking-wider px-8 py-3 rounded-full shadow-md transition hover:bg-[#1E3A45]">
            Москва
          </button>
        </div>
      </section>

      {/* =========================================================================
          2. БЛОК ИНФОРМАЦИИ И КАРТА (Grid)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Левая колонка: Контактные данные */}
          <div className="space-y-6 text-xs sm:text-sm">
            
            {/* Адрес */}
            <div className="border-b border-gray-100 pb-4">
              <span className="text-gray-400 block mb-1">адрес:</span>
              <p className="font-bold text-[#2C5261] text-sm sm:text-base">
                Россия, Ленинградская обл., Санкт-Петербург, ул. Савушкина, д.89
              </p>
            </div>

            {/* Часы работы */}
            <div className="border-b border-gray-100 pb-4">
              <span className="text-gray-400 block mb-2">часы работы:</span>
              <div className="grid grid-cols-3 gap-2 font-bold text-[#2C5261]">
                <div>
                  <p className="text-gray-400 font-normal">ПН - ПТ</p>
                  <p>09:00 - 18:00</p>
                </div>
                <div>
                  <p className="text-gray-400 font-normal">СБ:</p>
                  <p>10:00 - 17:00</p>
                </div>
                <div>
                  <p className="text-gray-400 font-normal">ВС:</p>
                  <p className="text-[#6B1D24]">Выходной</p>
                </div>
              </div>
            </div>

            {/* Телефоны */}
            <div className="border-b border-gray-100 pb-4">
              <span className="text-gray-400 block mb-2">телефоны:</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-bold text-[#2C5261]">
                <div>
                  <p className="text-gray-400 font-normal text-[11px] uppercase">по Санкт-Петербургу</p>
                  <a href="tel:+78126482484" className="hover:underline">+7 (812) 648-24-84</a>
                </div>
                <div>
                  <p className="text-gray-400 font-normal text-[11px] uppercase">бесплатный по всей россии</p>
                  <a href="tel:+78005553284" className="hover:underline text-[#6B1D24]">+7 (800) 555-32-84</a>
                </div>
                <div>
                  <p className="text-gray-400 font-normal text-[11px] uppercase">WhatsApp / Viber</p>
                  <a href="tel:+79531757277" className="hover:underline">+7 (953) 175-72-77</a>
                </div>
              </div>
            </div>

            {/* Почтовый адрес */}
            <div className="border-b border-gray-100 pb-4">
              <span className="text-gray-400 block mb-1">почтовый адрес:</span>
              <a href="mailto:info@obogrev-lux.ru" className="font-bold text-[#2C5261] text-sm sm:text-base hover:underline">
                info@obogrev-lux.ru
              </a>
            </div>

            {/* Как нас найти */}
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
              <span className="text-[#2C5261] font-black uppercase flex items-center gap-2 mb-2">
                Как нас найти: ^
              </span>
              <p className="text-gray-600 leading-relaxed text-xs sm:text-sm">
                Санкт-Петербург, ул. Савушкина, 89. Правая часть здания, второй этаж. 
                Ориентиры: стоя спиной к зелёной заправке Neste, посередине здания "Шиномонтаж", 
                вторая дверь направо - наш офис. Поднимайтесь на второй этаж.
              </p>
            </div>

          </div>

          {/* Правая колонка: Интерактивная карта по адресу ул. Савушкина, 89 */}
          <div className="w-full relative rounded-[24px] overflow-hidden shadow-lg border border-gray-100 aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-[450px]">
            <iframe 
              title="Адрес офиса"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1994.6978160408546!2d30.237274477435105!3d59.98669527494593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46963445839fffff%3A0x6fb3df551cd7ad0!2syl.%20Savushkina%2C%2089%2C%20Sankt-Peterburg%2C%20Russia%2C%20197374!5e0!3m2!1sru!2sru!4v1700000000000!5m2!1sru!2sru"
              className="w-full h-full border-0 absolute inset-0"
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>
      </section>

      {/* =========================================================================
          3. ФОРМА ОБРАТНОЙ СВЯЗИ (ОСТАВЬТЕ ЗАЯВКУ)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="w-full bg-[#4d8a9c] text-white rounded-[24px] sm:rounded-[32px] p-6 sm:p-10 md:p-12 shadow-xl relative overflow-hidden">
          
          <div className="space-y-2 mb-8 text-center sm:text-left">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-wide">
              ОСТАВЬТЕ ЗАЯВКУ
            </h2>
            <p className="text-xs sm:text-sm opacity-90">
              Наши hr-специалисты откликнутся в течение 3-х дней!
            </p>
          </div>

          {/* Адаптивные инпуты под любые экраны до 300px */}
          <div className="flex flex-col lg:flex-row gap-4 items-center w-full">
            <input 
              type="text" 
              placeholder="+7 (___) ___-__-__" 
              className="w-full lg:flex-1 bg-white text-slate-800 rounded-full px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#2C5261] text-center sm:text-left placeholder-gray-400"
            />
            <input 
              type="text" 
              placeholder="Имя" 
              className="w-full lg:flex-1 bg-white text-slate-800 rounded-full px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#2C5261] text-center sm:text-left placeholder-gray-400"
            />
            <button className="w-full lg:w-auto bg-[#2C5261] hover:bg-[#1E3A45] text-white font-black text-xs sm:text-sm uppercase tracking-wider px-10 py-4 rounded-full transition shadow-md whitespace-nowrap">
              ОСТАВИТЬ ЗАЯВКУ
            </button>
          </div>

        </div>
      </section>

        <footer className="w-full bg-[#4d8a9c] text-white pt-12 pb-6 border-t border-[#5b9bb0] font-sans overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Asosiy Grid qismi: 300px gacha to'liq moslashuvchan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-[#5b9bb0]/50 text-xs sm:text-sm">
          
          {/* 1-Ustun: Logo va Ijtimoiy tarmoqlar */}
          <div className="space-y-4">
            {/* Logo nomi */}
            <h2 className="text-2xl font-black uppercase tracking-wider text-white">
              ТЕХМЕДРЕЙС
            </h2>
            <div className="space-y-2">
              <span className="text-[11px] text-white/70 uppercase block">
                НАШИ СОЦИАЛЬНЫЕ СЕТИ
              </span>
              {/* Ijtimoiy tarmoqlar piktogrammalari (Doira ichida chiroyli UI) */}
              <div className="flex items-center gap-3">
                <a href="#youtube" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
                  <span className="text-xs">▶️</span>
                </a>
                <a href="#facebook" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition font-bold">
                  f
                </a>
                <a href="#vk" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition text-xs font-bold">
                  ВК
                </a>
                <a href="#instagram" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition">
                  📸
                </a>
              </div>
            </div>
          </div>

          {/* 2-Ustun: Услуги (Xizmatlar) */}
          <div className="space-y-3">
            <h3 className="font-bold uppercase tracking-wider border-b border-white/20 pb-2">
              Услуги
            </h3>
            <ul className="space-y-2 text-white/80 leading-relaxed">
              <li>
                <a href="#med-osmotr" className="hover:text-white transition">
                  Предрейсовый медицинский осмотр в лицензированном медицинском кабинете
                </a>
              </li>
              <li>
                <a href="#peredvijnoy" className="hover:text-white transition">
                  Предрейсовый осмотр передвижным пунктом на территории заказчика
                </a>
              </li>
              <li>
                <a href="#telemed" className="hover:text-white transition">
                  Бесконтактное прохождение медицинского осмотра (телемедицина)
                </a>
              </li>
              <li>
                <a href="#putevoy" className="hover:text-white transition">
                  Электронный путевой лист
                </a>
              </li>
            </ul>
          </div>

          {/* 3-Ustun: Ссылки (Foydali havolalar) */}
          <div className="space-y-3">
            <h3 className="font-bold uppercase tracking-wider border-b border-white/20 pb-2">
              Ссылки
            </h3>
            <ul className="space-y-2 text-white/80">
              <li><a href="#services" className="hover:text-white transition">Услуги</a></li>
              <li><a href="#about" className="hover:text-white transition">О нас</a></li>
              <li><a href="#vacancies" className="hover:text-white transition">Вакансии</a></li>
              <li><a href="#news" className="hover:text-white transition">Новости</a></li>
              <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
              <li><a href="#contacts" className="hover:text-white transition">Контакты</a></li>
              <li><a href="#promo" className="hover:text-white transition text-yellow-300 font-bold">● Акции</a></li>
            </ul>
          </div>

          {/* 4-Ustun: Kontaktlar va Telefonlar */}
          <div className="space-y-4 font-medium">
            <div className="space-y-1">
              <a href="tel:88005552244" className="text-base sm:text-lg font-black hover:underline block">
                📞 8 800 555 22 44
              </a>
              {/* Messenjerlar */}
              <div className="flex items-center gap-2 text-xs text-white/80">
                <a href="#whatsapp" className="hover:text-white flex items-center gap-1">🟢 WhatsApp</a>
                <a href="#telegram" className="hover:text-white flex items-center gap-1">🔵 Telegram</a>
              </div>
            </div>

            <div className="text-white/90 space-y-2">
              <p className="leading-relaxed">
                📍 г. Москва<br />
                Волоколамское шоссе, д. 110
              </p>
              <p className="text-yellow-300 font-bold flex items-center gap-1">
                🕐 Работаем 24/7
              </p>
            </div>
          </div>

        </div>

        {/* Pastki chiziq: Mualliflik huquqi va Dasturchi */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 text-[11px] text-white/60 gap-4">
          <a href="#privacy" className="hover:text-white hover:underline transition">
            Политика конфиденциальности
          </a>
          <p className="tracking-wide">
            Разработано: <span className="text-white font-bold">SilverDuck</span>
          </p>
        </div>

      </div>
    </footer>

    </div>
  );
};

export default Contacts;