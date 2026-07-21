import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? 'text-[#2C5261] font-extrabold border-b-2 border-[#2C5261] pb-1'
      : 'text-gray-600 hover:text-[#2C5261] font-medium transition pb-1';

  return (
    <header className="w-full bg-white font-sans sticky top-0 z-50 shadow-xs">
      
      {/* 1. YUQORI qavat (Logo, Manzil va Ko'k Kontakt bloki) */}
      <div className="w-full border-b border-gray-100 flex flex-col md:flex-row items-stretch justify-between">
        
        {/* Chap qism: Logo va Manzil */}
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex-1 flex flex-wrap items-center justify-between gap-4">
          
          {/* Logo + Subtitle */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link to="/" className="text-2xl sm:text-3xl font-black text-[#1E3A45] tracking-tight uppercase font-heading">
              ТЕХМЕДРЕЙС
            </Link>
            <span className="hidden sm:inline-block text-[11px] text-gray-500 leading-tight max-w-[170px]">
              Предрейсовые, послерейсовые осмотры водителей и техники
            </span>
          </div>

          {/* Manzil va Vaqt */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-gray-600">
            <span className="text-[#E5484D]">📍</span>
            <div>
              <p className="font-medium text-gray-700">г. Москва, Волоколамское шоссе, д. 110</p>
              <p className="font-bold text-[#1E3A45] text-[11px] flex items-center gap-1">
                <span>🕐</span> Работаем 24/7
              </p>
            </div>
          </div>

        </div>

        {/* O'ng qism: Firuza (Ko'k) Fonli Kontaktlar */}
        <div className="bg-[#48828F] text-white px-6 py-3 flex items-center justify-between md:justify-end gap-6 w-full md:w-auto shrink-0">
          
          {/* Sotsial tarmoqlar */}
          <div className="flex items-center gap-3 text-sm opacity-90">
            <a href="#" className="hover:opacity-100 transition">▶</a>
            <a href="#" className="hover:opacity-100 transition font-bold">f</a>
            <a href="#" className="hover:opacity-100 transition font-bold">vk</a>
            <a href="#" className="hover:opacity-100 transition">📷</a>
          </div>

          {/* Telefon va Messendjerlar */}
          <div className="flex items-center gap-3">
            <a href="tel:88005552244" className="text-base sm:text-lg font-black tracking-tight hover:underline flex items-center gap-1.5">
              📞 8 800 555 22 44
            </a>
            
            <div className="flex items-center gap-1.5">
              <a href="#" className="bg-white/20 hover:bg-white/30 p-1.5 rounded-full transition text-xs">💬</a>
              <a href="#" className="bg-white/20 hover:bg-white/30 p-1.5 rounded-full transition text-xs">✈</a>
            </div>
          </div>

        </div>

      </div>

      {/* 2. PASTKI qavat (Menyu chapda, 3 ta Tugma o'ngda) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        
        {/* Menyular (Chap tarafga taqalgan) */}
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm">
          <Link to="/" className={`${isActive('/')} flex items-center gap-1`}>
            Услуги <span className="text-[10px]">∨</span>
          </Link>
          <Link to="/about" className={`${isActive('/about')} flex items-center gap-1`}>
            О нас <span className="text-[10px]">∨</span>
          </Link>
          <Link to="/jobs" className={isActive('/jobs')}>Вакансии</Link>
          <a href="/#news" className={isActive('/news')}>Новости</a>
          <a href="/#faq" className={isActive('/faq')}>FAQ</a>
          <Link to="/contacts" className={isActive('/contacts')}>Контакты</Link>
          <a to="#" className="flex items-center gap-1 font-bold text-[#2C5261] hover:opacity-80 transition pb-1">
            ⚙ Акции
          </a>
        </nav>

        {/* 3 ta Oval Tugma (To'g'ri O'ng tarafga taqalgan) */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 ml-auto">
          <button className="bg-[#22434F] hover:bg-[#19333D] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-full transition flex items-center gap-1.5 shadow-xs cursor-pointer">
            📄 Скачать КП
          </button>
          <button className="bg-[#22434F] hover:bg-[#19333D] text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2.5 rounded-full transition flex items-center gap-1.5 shadow-xs cursor-pointer">
            🤝 Скачать договор
          </button>
          <button className="bg-[#22434F] hover:bg-[#19333D] text-white text-[11px] font-bold uppercase tracking-wider px-5 py-2.5 rounded-full transition flex items-center gap-1.5 shadow-xs cursor-pointer">
            Рассчитать стоимость
          </button>
        </div>

      </div>

    </header>
  );
};

export default Navbar;