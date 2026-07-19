import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#4d8a9c] text-white pt-12 pb-6 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Asosiy qism grid tizimida */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10">
          
          {/* 1-Ustun: Logo va Ijtimoiy tarmoqlar */}
          <div className="space-y-4">
            <h2 className="text-3xl font-black tracking-wider font-sans">ТЕХМЕДРЕЙС</h2>
            <div className="space-y-2 pt-2">
              <p className="text-xs tracking-wider opacity-90 font-medium">НАШИ СОЦИАЛЬНЫЕ СЕТИ</p>
              <div className="flex space-x-3 text-lg">
                {/* Ikonkalar o'rniga vaqtincha ramzlar yoki shriftlar (agar font-awesome bo'lsa o'zgartirasiz) */}
                <a href="#" className="hover:opacity-80 transition">▶</a>
                <a href="#" className="hover:opacity-80 transition">f</a>
                <a href="#" className="hover:opacity-80 transition">вк</a>
                <a href="#" className="hover:opacity-80 transition">📷</a>
              </div>
            </div>
          </div>

          {/* 2-Ustun: Xizmatlar (Услуги) */}
          <div className="space-y-3">
            <h4 className="font-bold text-lg border-b border-white/20 pb-1">Услуги</h4>
            <ul className="space-y-2 text-sm opacity-90 leading-relaxed">
              <li>Предрейсовый медицинский осмотр в лицензированном медицинском кабинете</li>
              <li>Предрейсовый осмотр передвижным пунктом на территории заказчика</li>
              <li>Бесконтактное прохождение медицинского осмотра (телемедицина)</li>
              <li>Электронный путевой лист</li>
            </ul>
          </div>

          {/* 3-Ustun: Linklar (Ссылки) */}
          <div className="space-y-3 md:pl-6">
            <h4 className="font-bold text-lg border-b border-white/20 pb-1">Ссылки</h4>
            <ul className="space-y-2 text-sm opacity-90">
              <li><Link to="/services" className="hover:underline">Услуги</Link></li>
              <li><Link to="/about" className="hover:underline">О нас</Link></li>
              <li><Link to="/jobs" className="hover:underline">Вакансии</Link></li>
              <li><Link to="/news" className="hover:underline">Новости</Link></li>
              <li><Link to="/faq" className="hover:underline">FAQ</Link></li>
              <li><Link to="/contacts" className="hover:underline">Контакты</Link></li>
              <li><Link to="/promo" className="hover:underline">Акции</Link></li>
            </ul>
          </div>

          {/* 4-Ustun: Kontaktlar */}
          <div className="space-y-4 text-sm">
            {/* Telefon */}
            <div className="flex items-center space-x-2">
              <span>📞</span>
              <a href="tel:88005552244" className="text-lg font-bold hover:underline">8 800 555 22 44</a>
            </div>
            
            {/* Messengerlar */}
            <div className="flex space-x-3 text-lg pl-6">
              <a href="#" className="hover:opacity-80">💬</a>
              <a href="#" className="hover:opacity-80">✈️</a>
            </div>

            {/* Manzil */}
            <div className="flex items-start space-x-2 pt-2">
              <span className="mt-0.5">📍</span>
              <p className="opacity-90 leading-tight">
                г. Москва<br />
                Волоколамское шоссе, д. 110
              </p>
            </div>

            {/* Ish vaqti */}
            <div className="flex items-center space-x-2 pt-2">
              <span>🕒</span>
              <p className="font-bold text-base">Работаем 24/7</p>
            </div>
          </div>

        </div>

        {/* Pastki chiziq va mualliflik huquqlari */}
        <div className="border-t border-white/40 pt-4 flex flex-col sm:flex-row justify-between text-xs opacity-80 gap-2">
          <a href="#" className="hover:underline">Политика конфиденциальности</a>
          <p>Разработано: SilverDuck</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;