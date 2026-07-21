const About = () => {
  return (
    <div className="w-full font-sans text-slate-800 bg-white overflow-x-hidden">
      
      {/* =========================================================================
          1. ВВОДНЫЙ БЛОК (Header Section)
          ========================================================================= */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-[#2C5261] leading-tight tracking-wide">
            КОМПАНИЯ «ТЕХМЕДРЕЙС» <br className="hidden sm:inline" />
            СУЩЕСТВУЕТ НА РЫНКЕ РОССИИ С 2011 ГОДА
          </h1>
          <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed">
            В штате фирмы - высококвалифицированные медицинские специалисты с большим стажем. 
            Они профессионально оценят состояние водителя и примут решение о том, стоит ли 
            допускать сотрудника в рейс.
          </p>
        </div>
      </section>

      {/* =========================================================================
          2. БЛОК СТАТИСТИКИ С ФОТОГРАФИЕЙ
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Фотография врачей с фирменной подложкой */}
          <div className="relative p-4">
            <div className="absolute inset-0 bg-[#4d8a9c] rounded-[24px] transform -rotate-2 -translate-x-2 -translate-y-2 opacity-20"></div>
            <img 
              src="./public/o-n1.png" 
              alt="Медицинские специалисты" 
              className="w-full h-auto rounded-[24px] shadow-lg relative z-10 object-cover aspect-[4/3]"
            />
          </div>

          {/* Цифры / Статистика */}
          <div className="grid grid-cols-2 gap-x-8 gap-y-10">
            <div>
              <p className="text-3xl sm:text-4xl font-black text-[#2C5261]">150+</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">сотрудников</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-black text-[#2C5261]">6</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">городов России</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-black text-[#2C5261]">11</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">лет на рынке</p>
            </div>
            <div>
              <p className="text-3xl sm:text-4xl font-black text-[#2C5261]">99%</p>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">заказов доставляем точно в срок</p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
          3. ЧЕРЕДУЮЩИЕСЯ БЛОКИ (Текст + Автопарк)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 py-12 space-y-16">
        
        {/* Блок 1: Текст слева, фото справа */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
            <p className="font-bold text-slate-800 text-sm sm:text-base">
              Хотите быстро и качественно пройти предрейсовый медицинский осмотр?
            </p>
            <p>
              Тогда вы попали по адресу. Компания МедТехРейс работает с 2011 года, имеет большой опыт и положительные отзывы.
            </p>
            <p>
              Передвижной пункт предрейсового медицинского и технического осмотра оснащен современным оборудованием, что позволяет на месте проводить тестирования различного рода. Компания оборудована самым большим собственным автопарком в городе.
            </p>
            <p className="italic text-[#2C5261]">
              Самое приятное - это отсутствие очередей и стоимость осмотров. Качество обслуживания компании МедТехРейс на высшем уровне.
            </p>
          </div>
          <div className="relative">
            <img 
              src="./public/about-1.png" 
              alt="Служебный транспорт" 
              className="w-full h-auto rounded-[24px] shadow-md object-cover aspect-[16/10]"
            />
          </div>
        </div>

        {/* Блок 2: Фото слева, текст справа */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center md:flex-row-reverse">
          <div className="relative md:order-2">
            <img 
              src="./public/about-2.png" 
              alt="Фургоны на парковке" 
              className="w-full h-auto rounded-[24px] shadow-md object-cover aspect-[16/10]"
            />
          </div>
          <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed md:order-1">
            <p className="font-bold text-slate-800 text-sm sm:text-base">
              Хотите быстро и качественно пройти предрейсовый медицинский осмотр?
            </p>
            <p>
              Тогда вы попали по адресу. Компания МедТехРейс работает с 2011 года, имеет большой опыт и положительные отзывы.
            </p>
            <p>
              Передвижной пункт предрейсового медицинского и технического осмотра оснащен современным оборудованием, что позволяет на месте проводить тестирования различного рода. Компания оборудована самым большим собственным автопарком в городе.
            </p>
          </div>
        </div>

        {/* Блок 3: Текст слева, фото справа */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-xs sm:text-sm text-gray-600 leading-relaxed">
            <p className="font-bold text-slate-800 text-sm sm:text-base">
              Хотите быстро и качественно пройти предрейсовый медицинский осмотр?
            </p>
            <p>
              Тогда вы попали по адресу. Компания МедТехРейс работает с 2011 года, имеет большой опыт и положительные отзывы.
            </p>
            <p>
              Передвижной пункт предрейсового медицинского и технического осмотра оснащен современным оборудованием, что позволяет на месте проводить тестирования различного рода. Компания оборудована самым большим собственным автопарком в городе.
            </p>
            <p className="italic text-[#2C5261]">
              Самое приятное - это отсутствие очередей и стоимость осмотров. Качество обслуживания компании МедТехРейс на высшем уровне.
            </p>
          </div>
          <div className="relative">
            <img 
              src="./public/about-3.png" 
              alt="Служебный транспорт" 
              className="w-full h-auto rounded-[24px] shadow-md object-cover aspect-[16/10]"
            />
          </div>
        </div>

      </section>

      {/* =========================================================================
          4. АВТОПАРК ТЕХМЕДРЕЙС (Слайдер / Галерея)
          ========================================================================= */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-xl sm:text-2xl font-black text-center uppercase text-[#2C5261] tracking-wide mb-8">
            АВТОПАРК ТЕХМЕДРЕЙС
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <img src="./public/about-6.png" alt="Авто 1" className="w-full h-48 object-cover rounded-2xl shadow-sm" />
            <img src="./public/about-4.png" alt="Авто 2" className="w-full h-48 object-cover rounded-2xl shadow-sm border-2 border-[#4d8a9c]" />
            <img src="./public/about-8.png" alt="Авто 3" className="w-full h-48 object-cover rounded-2xl shadow-sm" />
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. 6 ПРИЧИН ОБРАТИТЬСЯ К НАМ
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-xl sm:text-2xl font-black text-center uppercase text-[#2C5261] tracking-wide mb-12">
          6 ПРИЧИН ОБРАТИТЬСЯ К НАМ
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 text-xs sm:text-sm">
          
          {/* Причина 1 */}
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-[#2C5261] text-white flex items-center justify-center font-bold shrink-0">📉</div>
            <div>
              <h4 className="font-bold text-[#2C5261] uppercase mb-1">СОКРАЩЕНИЕ СТОИМОСТИ</h4>
              <p className="text-gray-500 leading-normal">Сокращение стоимости проведения медицинских осмотров от 30%</p>
            </div>
          </div>

          {/* Причина 2 */}
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-[#2C5261] text-white flex items-center justify-center font-bold shrink-0">🌐</div>
            <div>
              <h4 className="font-bold text-[#2C5261] uppercase mb-1">ОСМОТРЫ В ОТДАЛЕННЫХ ТОЧКАХ РОССИИ</h4>
              <p className="text-gray-500 leading-normal">Возможность проводить предрейсовые медицинские осмотры даже в самых отдаленных точках России</p>
            </div>
          </div>

          {/* Причина 3 */}
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-[#2C5261] text-white flex items-center justify-center font-bold shrink-0">⚙️</div>
            <div>
              <h4 className="font-bold text-[#2C5261] uppercase mb-1">АВТОМАТИЗАЦИЯ РУТИННЫХ</h4>
              <p className="text-gray-500 leading-normal">Полную автоматизацию рутинных процессов, возможность контроля процесса и быстрого реагирования</p>
            </div>
          </div>

          {/* Причина 4 */}
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-[#2C5261] text-white flex items-center justify-center font-bold shrink-0">🧠</div>
            <div>
              <h4 className="font-bold text-[#2C5261] uppercase mb-1">ОБЪЕКТИВНОСТЬ ФИКСАЦИИ ДАННЫХ</h4>
              <p className="text-gray-500 leading-normal">Максимальную объективность фиксации данных, исключение человеческого фактора (сговор между сотрудником и мед. работником, ошибок персонала и т.д.)</p>
            </div>
          </div>

          {/* Причина 5 */}
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-[#2C5261] text-white flex items-center justify-center font-bold shrink-0">❗️</div>
            <div>
              <h4 className="font-bold text-[#2C5261] uppercase mb-1">МИНИМИЗАЦИЯ ОТВЕТСТВЕННОСТИ</h4>
              <p className="text-gray-500 leading-normal">Минимизацию ответственности компании в случае ЧП с сотрудником, прошедшим осмотр</p>
            </div>
          </div>

          {/* Причина 6 */}
          <div className="flex gap-4 items-start">
            <div className="w-10 h-10 rounded-xl bg-[#2C5261] text-white flex items-center justify-center font-bold shrink-0">⚖️</div>
            <div>
              <h4 className="font-bold text-[#2C5261] uppercase mb-1">В РАМКАХ ЗАКОНОДАТЕЛЬСТВА РФ</h4>
              <p className="text-gray-500 leading-normal">Организацию процесса предрейсовых осмотров в рамках законодательства РФ</p>
            </div>
          </div>

        </div>
      </section>

      {/* =========================================================================
        ПРОБЛЕМЫ КОТОРЫЕ МЫ РЕШАЕМ (Pixel-Perfect)
        ========================================================================= */}
        <section className="max-w-7xl mx-auto px-4 py-12 sm:py-16">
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

              
            </div>

          </div>
        </section>

      {/* =========================================================================
          6. ЛИЦЕНЗИИ
          ========================================================================= */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-xl sm:text-2xl font-black uppercase text-[#2C5261] tracking-wide mb-8">
            ЛИЦЕНЗИИ
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <img src="./public/s-1.png" alt="Лицензия 1" className="w-full h-64 object-cover rounded-lg mb-2" />
              <p className="text-xs font-bold text-gray-400">СВИДЕТЕЛЬСТВО № 784398</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <img src="./public/s-2.png" alt="Лицензия 2" className="w-full h-64 object-cover rounded-lg mb-2" />
              <p className="text-xs font-bold text-gray-400">СВИДЕТЕЛЬСТВО № 768710</p>
            </div>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <img src="./public/s-3.png" alt="Лицензия 3" className="w-full h-64 object-cover rounded-lg mb-2" />
              <p className="text-xs font-bold text-gray-400">ЛИЦЕНЗИЯ № 78-01-004585</p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          7. НАША КОМАНДА
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-xl sm:text-2xl font-black text-center uppercase text-[#2C5261] tracking-wide mb-12">
          НАША КОМАНДА
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 text-center space-y-3">
              <img 
                src="./public/about-7.png " 
                alt="Печкуров Леонид" 
                className="w-24 h-24 mx-auto rounded-full object-cover border-2 border-[#4d8a9c]"
              />
              <div className="text-xs">
                <p className="font-bold text-slate-900 text-sm">Печкуров</p>
                <p className="font-bold text-slate-700">Леонид Александрович</p>
                <p className="text-gray-400 mt-1">Генеральный директор</p>
              </div>
              <div className="text-[11px] text-gray-500 pt-2 border-t border-gray-100 space-y-0.5">
                <p>Тел.: 648-24-84 доб. 22</p>
                <a href="mailto:pechkuroff@obogrev-lux.ru" className="text-[#4d8a9c] hover:underline block truncate">
                  pechkuroff@obogrev-lux.ru
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          8. ФОРМА ОБРАТНОЙ СВЯЗИ (Оставьте заявку)
          ========================================================================= */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="bg-[#5B92A2] rounded-[32px] p-8 md:p-12 text-white relative overflow-hidden shadow-lg">
          
          {/* Orqa fondagi chiziqli dekoratsiya (Figmadagidek) */}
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

            {/* Inputlar va Tugma */}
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
          9. ПОДВАЛ (Footer Section)
          ========================================================================= */}
      <footer className="bg-[#538797] text-white pt-12 pb-6 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            
            {/* 1-Kolonka: Logo va Ijtimoiy tarmoqlar */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-black tracking-wider uppercase leading-none">
                  ТЕХМЕДРЕЙС
                </h2>
                <p className="text-[10px] md:text-xs text-blue-100/70 uppercase tracking-widest mt-2">
                  НАШИ СОЦИАЛЬНЫЕ СЕТИ
                </p>
              </div>
              
              {/* Ijtimoiy tarmoq ikonkalari (oddiy matnli/emoji yoki SVG o'rniga qulay qilib joylandi) */}
              <div className="flex gap-3 text-lg">
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">▶</a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">f</a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">vk</a>
                <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">📷</a>
              </div>
            </div>

            {/* 2-Kolonka: Услуги */}
            <div className="space-y-3">
              <h4 className="font-bold text-sm tracking-wide uppercase border-b border-white/10 pb-1">Услуги</h4>
              <ul className="space-y-2 text-xs text-blue-50/80 leading-relaxed">
                <li><a href="#" className="hover:underline">Предрейсовый медицинский осмотр в лицензированном медицинском кабинете</a></li>
                <li><a href="#" className="hover:underline">Предрейсовый осмотр передвижным пунктом на территории заказчика</a></li>
                <li><a href="#" className="hover:underline">Бесконтактное прохождение медицинского осмотра (телемедицина)</a></li>
                <li><a href="#" className="hover:underline">Электронный путевой лист</a></li>
              </ul>
            </div>

            {/* 3-Kolonka: Ссылки */}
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

            {/* 4-Kolonka: Контакты */}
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

          {/* Pastki chiziq va Mualliflik huquqlari */}
          <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-blue-100/60">
            <a href="#" className="hover:underline">Политика конфиденциальности</a>
            <p>Разработано: <span className="text-white font-medium">SilverDuck</span></p>
          </div>

        </div>
      </footer>

    </div>
  );
};

export default About;