const JobDetail = () => {
  return (
    <div className="w-full font-sans text-slate-800 bg-white overflow-x-hidden">
      
      {/* =========================================================================
          1. HEADER (Top Navigation/Header qismi Figmaga asoslangan)
          ========================================================================= */}
      {/* Diqqat: Asl loyihangizda bu qism global Header/Navbar komponentida bo'lishi mumkin. 
          Lekin maketdagi ko'rinishni to'liq berish uchun shu yerga ham qo'shdim. */}
      <header className="max-w-6xl mx-auto px-4 py-6 border-b border-gray-100 hidden md:block">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-6">
            <h1 className="text-3xl font-black text-[#2C5261] tracking-tighter uppercase">ТЕХМЕДРЕЙС</h1>
            <div className="text-[10px] text-gray-500 leading-tight">
              Предрейсовые, послерейсовые <br /> осмотры водителей и техники
            </div>
          </div>

          <div className="flex items-center gap-8 text-xs text-gray-600">
            <div>
              <p className="flex items-center gap-1"><span>📍</span> г. Москва, Волоколамское шоссе, д. 110</p>
              <p className="flex items-center gap-1 font-bold mt-1"><span>🕒</span> Работаем 24/7</p>
            </div>
            <div className="flex gap-2 text-lg text-gray-400">
               <a href="#" className="hover:text-[#2C5261]">▶</a>
               <a href="#" className="hover:text-[#2C5261]">f</a>
               <a href="#" className="hover:text-[#2C5261]">vk</a>
               <a href="#" className="hover:text-[#2C5261]">📷</a>
            </div>
            <div className="text-right">
              <a href="tel:88005552244" className="text-lg font-black text-slate-800 hover:underline block">8 800 555 22 44</a>
              <div className="flex justify-end gap-2 mt-1 text-gray-400">
                <a href="#" className="hover:text-[#2C5261]">💬</a>
                <a href="#" className="hover:text-[#2C5261]">✈️</a>
              </div>
            </div>
          </div>
        </div>

        <nav className="flex justify-between items-center">
          <ul className="flex gap-6 text-sm font-medium text-gray-700">
            <li className="flex items-center gap-1 cursor-pointer hover:text-[#2C5261]">Услуги <span>▾</span></li>
            <li className="flex items-center gap-1 cursor-pointer hover:text-[#2C5261]">О нас <span>▾</span></li>
            <li className="cursor-pointer hover:text-[#2C5261]">Вакансии</li>
            <li className="cursor-pointer hover:text-[#2C5261]">Новости</li>
            <li className="cursor-pointer hover:text-[#2C5261]">FAQ</li>
            <li className="cursor-pointer hover:text-[#2C5261]">Контакты</li>
            <li className="cursor-pointer text-[#2C5261] font-bold flex items-center gap-1"><span>%</span> Акции</li>
          </ul>
          
          <div className="flex gap-3">
             <button className="bg-[#2C5261] hover:bg-[#23424e] text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-wide flex items-center gap-1">
                <span>📄</span> Скачать КП
             </button>
             <button className="bg-[#2C5261] hover:bg-[#23424e] text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-wide flex items-center gap-1">
                <span>🤝</span> Скачать договор
             </button>
             <button className="bg-[#2C5261] hover:bg-[#23424e] text-white text-[10px] font-bold px-4 py-2 rounded-full uppercase tracking-wide">
                Рассчитать стоимость
             </button>
          </div>
        </nav>
      </header>

      {/* =========================================================================
          2. ВАКАНСИЯ: ЗАГОЛОВОК И ИНФО (Job Header)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 pt-12 pb-8">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase text-[#4C90A0] tracking-wide mb-8">
          СПЕЦИАЛИСТ ПО РАБОТЕ С КЛИЕНТАМИ B2B
        </h1>

        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center py-6 border-y border-gray-200 gap-6">
          
          <div className="flex flex-wrap gap-x-8 gap-y-4 text-xs md:text-sm text-gray-500">
            <div className="space-y-1">
              <p>12 июля 2022</p>
              <div className="flex gap-3">
                <span>Опыт: 1–3 года</span>
                <span>Постоянная занятость</span>
                <span>График 5/2</span>
              </div>
            </div>

            <div className="space-y-1">
              <p>Заработная плата:</p>
              <p className="font-black text-slate-800 text-base">от 89 000 ₽</p>
            </div>

            <div className="space-y-1">
              <p>Город:</p>
              <p className="font-bold text-slate-800 text-base">Санкт-Петербург</p>
            </div>
          </div>

          <button className="w-full lg:w-auto bg-[#2C5261] hover:bg-[#23424e] text-white font-bold uppercase tracking-wider text-sm rounded-full py-4 px-10 transition-colors shadow-md">
            ОТКЛИКНУТЬСЯ
          </button>

        </div>
      </section>

      {/* =========================================================================
          3. ОПИСАНИЕ ВАКАНСИИ (Job Description)
          ========================================================================= */}
      <section className="max-w-3xl mx-auto px-4 pb-16 ml-0 md:ml-[auto] lg:ml-0 xl:ml-[auto] lg:mx-auto">
        <div className="space-y-10 text-sm md:text-base text-gray-600 leading-relaxed">
          
          {/* Вступление */}
          <div className="space-y-6">
            <p>
              В связи с развитием нового направления по обслуживанию и продаже инженерного 
              оборудования мы открываем вакансию «Менеджера по работе с клиентами».
            </p>
            <p>
              Мы ищем специалиста с опытом дистанционных продаж, который будет выстраивать 
              отношения с нашими партнёрскими сервис-центрами и развивать с ними 
              сотрудничество (без поиска).
            </p>
          </div>

          {/* Что нужно делать */}
          <div>
            <h3 className="flex items-center gap-3 text-xl font-black text-slate-800 mb-4">
              <span className="w-6 h-6 rounded-full bg-[#2C5261] text-white flex items-center justify-center text-xs shrink-0">✓</span>
              Что нужно делать:
            </h3>
            <ul className="space-y-3 pl-2">
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Развивать продажи с нашими партнёрскими сервис-центрами;
              </li>
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Поддерживать коммуникации с СЦ, выявлять их потребности;
              </li>
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Делать заказ коммерческому отделу на расширение ассортимента согласно потребностям и запросам сервис-центров (новые группы товаров или новые производители);
              </li>
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Управлять ценовой политикой, своевременно уведомлять СЦ об изменении цен, акциях;
              </li>
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Вести документооборот по своей зоне ответственности;
              </li>
            </ul>
          </div>

          {/* Наши ожидания */}
          <div>
            <h3 className="flex items-center gap-3 text-xl font-black text-slate-800 mb-4">
              <span className="w-6 h-6 rounded-full bg-[#2C5261] text-white flex items-center justify-center text-xs shrink-0">✓</span>
              Наши ожидания от кандидата:
            </h3>
            <ul className="space-y-3 pl-2">
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Опыт работы менеджером по продажам / категорийным менеджером в строительной сфере от 2-х лет;
              </li>
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Знание ассортимента и основных производителей инженерной сантехники;
              </li>
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Владение программами MS Office, 1С (желательно);
              </li>
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Самостоятельность, коммуникабельность, активность;
              </li>
            </ul>
          </div>

          {/* Мы предлагаем */}
          <div>
            <h3 className="flex items-center gap-3 text-xl font-black text-slate-800 mb-4">
              <span className="w-6 h-6 rounded-full bg-[#2C5261] text-white flex items-center justify-center text-xs shrink-0">✓</span>
              Мы предлагаем:
            </h3>
            <ul className="space-y-3 pl-2">
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Самостоятельный блок работы с возможность профессионального и финансового роста;
              </li>
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Конкурентную «белую» заработную плату (гарантированный оклад + система премирования), обсуждается индивидуально с финальным кандидатом;
              </li>
              <li className="flex items-start gap-2 before:content-['•'] before:text-gray-400 before:font-bold">
                Пятидневная рабочая неделя с 09:00 до 18: 00, современный офис в 5 мин от ст. м. Беговая.
              </li>
            </ul>
          </div>

        </div>
      </section>

      {/* =========================================================================
          4. ФОРМА ОБРАТНОЙ СВЯЗИ (Оставьте заявку)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-[#5B92A2] rounded-[32px] p-8 md:p-12 text-white relative overflow-hidden shadow-lg">
          
          <div className="absolute right-0 bottom-0 opacity-15 pointer-events-none select-none hidden md:block">
            <svg width="400" height="200" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 150C100 150 150 50 250 50C350 50 380 120 500 120" stroke="white" strokeWidth="2" fill="none"/>
              <path d="M20 170C120 170 170 70 270 70C370 70 400 140 520 140" stroke="white" strokeWidth="2" fill="none"/>
            </svg>
          </div>

          <div className="relative z-10 max-w-3xl">
            <h3 className="text-2xl md:text-3xl font-black uppercase tracking-wide mb-2">
              ОСТАВЬТЕ ЗАЯВКУ
            </h3>
            <p className="text-xs md:text-sm text-blue-50/90 mb-8 font-light">
              Наши hr-специалисты откликнутся в течение 3-х дней!
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <input 
                type="text" 
                placeholder="+7 (___)-___-__-__" 
                className="w-full bg-white text-slate-800 placeholder-gray-400 rounded-full py-3 px-6 text-sm focus:outline-hidden shadow-inner"
              />
              <input 
                type="text" 
                placeholder="Имя" 
                className="w-full bg-white text-slate-800 placeholder-gray-400 rounded-full py-3 px-6 text-sm focus:outline-hidden shadow-inner"
              />
              <button 
                type="submit" 
                className="w-full bg-[#2C5261] hover:bg-[#23424e] text-white font-bold uppercase tracking-wider text-xs md:text-sm rounded-full py-3 px-6 transition-colors shadow-md"
              >
                ОСТАВИТЬ ЗАЯВКУ
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* =========================================================================
          5. ПОДВАЛ (Footer Section)
          ========================================================================= */}
      <footer className="bg-[#538797] text-white pt-12 pb-6 border-t border-white/10 relative overflow-hidden">
        
        {/* Dekorativ to'lqin fon footer uchu (Figmadagi ko'rinishga mos) */}
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none select-none">
            <svg width="600" height="400" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="500" cy="100" r="300" stroke="white" strokeWidth="2" fill="none"/>
              <circle cx="500" cy="100" r="400" stroke="white" strokeWidth="2" fill="none"/>
            </svg>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-black tracking-wider uppercase leading-none">
                  ТЕХМЕДРЕЙС
                </h2>
                <p className="text-[10px] md:text-xs text-blue-100/70 uppercase tracking-widest mt-2">
                  НАШИ СОЦИАЛЬНЫЕ СЕТИ
                </p>
              </div>
              
              <div className="flex gap-3 text-lg">
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">▶</a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">f</a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">vk</a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">📷</a>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-sm tracking-wide uppercase border-b border-white/10 pb-1">Услуги</h4>
              <ul className="space-y-2 text-xs text-blue-50/80 leading-relaxed">
                <li><a href="#" className="hover:underline">Предрейсовый медицинский осмотр в лицензированном медицинском кабинете</a></li>
                <li><a href="#" className="hover:underline">Предрейсовый осмотр передвижным пунктом на территории заказчика</a></li>
                <li><a href="#" className="hover:underline">Бесконтактное прохождение медицинского осмотра (телемедицина)</a></li>
                <li><a href="#" className="hover:underline">Электронный путевой лист</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-sm tracking-wide uppercase border-b border-white/10 pb-1">Ссылки</h4>
              <ul className="grid grid-cols-2 gap-2 text-xs text-blue-50/80">
                <li><a href="#" className="hover:underline">Услуги</a></li>
                <li><a href="#" className="hover:underline">О нас</a></li>
                <li><a href="#" className="hover:underline">Вакансии</a></li>
                <li><a href="#" className="hover:underline">Новости</a></li>
                <li><a href="#" className="hover:underline">FAQ</a></li>
                <li><a href="#" className="hover:underline">Контакты</a></li>
                <li className="col-span-2"><a href="#" className="hover:underline">Акции</a></li>
              </ul>
            </div>

            <div className="space-y-4 text-xs md:text-sm">
              <div className="space-y-1">
                <a href="tel:88005552244" className="font-black text-base md:text-lg block hover:underline">
                  8 800 555 22 44
                </a>
                <div className="flex gap-2 text-base">
                  <a href="#" className="hover:opacity-80">💬</a>
                  <a href="#" className="hover:opacity-80">✈️</a>
                </div>
              </div>

              <div className="space-y-1 text-xs text-blue-50/90">
                <p className="flex items-start gap-1">
                  <span>📍</span> г. Москва <br /> Волоколамское шоссе, д. 110
                </p>
                <p className="flex items-center gap-1 font-bold mt-2">
                  <span>🕒</span> Работаем 24/7
                </p>
              </div>
            </div>

          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-blue-100/60">
            <a href="#" className="hover:underline">Политика конфиденциальности</a>
            <p>Разработано: <span className="text-white font-medium">SilverDuck</span></p>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default JobDetail;