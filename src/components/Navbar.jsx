import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? 'text-[#2C5261] font-bold' : 'text-gray-600 hover:text-[#2C5261]';

  return (
    <header className="w-full bg-white font-sans border-b border-gray-100 sticky top-0 z-50">

      {/* 2. Asosiy ma'lumotlar paneli (Oq qismli). Barcha o'lchamlar uchun flex-col (ustunma-ustun) boshlanadi. */}
      <div className="max-w-7xl mx-auto px-4 py-4 md:py-6 flex flex-col items-center gap-4 md:flex-row md:justify-between">
        
        {/* Logo va Telefon raqami (300px da markazlashgan) */}
        <div className="flex flex-col items-center gap-3 w-full md:flex-row md:w-auto md:justify-between">
          <h2 className="h-6 md:h-7" >ТЕХМЕДРЕЙС</h2>
          
          <div className="flex flex-col items-center text-center gap-1 md:items-end md:text-right">
            <a href="tel:88005552244" className="text-lg font-black text-[#2C5261] flex items-center gap-2">
               ☎️ 8 800 555 22 44
            </a>
            <span className="text-[11px] text-gray-500">Работаем 24/7</span>
          </div>
        </div>

        {/* 3. Menu va Tugmalar. 300px da ham flex-wrap bilan chiroyli joylashadi. */}
        <div className="flex flex-col items-center gap-4 w-full pt-4 border-t border-gray-100 md:flex-row md:w-auto md:border-none md:pt-0">
          
          {/* Navigatsiya menyusi (300px da grid ko'rinishida ixcham joylashadi) */}
          <nav className="grid grid-cols-3 gap-x-4 gap-y-2 text-center text-xs font-medium w-full justify-items-center md:flex md:gap-x-5 md:w-auto">
            <Link to="/" className={isActive('/')}>Услуги</Link>
            <Link to="/about" className={isActive('/about')}>О нас</Link>
            <Link to="/jobs" className={isActive('/jobs')}>Вакансии</Link>
            <Link to="/news" className={isActive('/news')}>Новости</Link>
            <Link to="/faq" className={isActive('/faq')}>FAQ</Link>
            <Link to="/contacts" className={isActive('/contacts')}>Контакты</Link>
          </nav>

          {/* Aksiya tugmasi (300px da to'liq kenglikni egallaydi) */}
          <button className="flex items-center gap-2 bg-[#2C5261]/10 text-[#2C5261] font-bold text-[11px] px-4 py-2.5 rounded-full uppercase tracking-wider hover:bg-[#2C5261]/20 transition-colors w-full justify-center md:w-auto">
             ⚙️ Акции
          </button>
          
        </div>

      </div>
    </header>
  );
};

export default Navbar;