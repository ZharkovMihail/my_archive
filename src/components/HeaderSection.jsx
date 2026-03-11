import { useState } from 'react';

export default function HeaderSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[rgba(0,0,0,0.1)]" data-node-id="1:3485">
      <div className="max-w-6xl mx-auto px-[32px] py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <div className="w-10 h-10 bg-[#1e1e2e] rounded-lg flex items-center justify-center">
            <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="18" height="2" rx="1" fill="white"/>
              <rect y="6" width="18" height="2" rx="1" fill="white"/>
              <rect y="12" width="18" height="2" rx="1" fill="white"/>
            </svg>
          </div>
          <span className="ml-3 font-semibold text-[#1e1e2e]">Свой Архив</span>
        </div>

        {/* Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-[#1e1e2e] text-sm hover:text-[#2d5be3] transition">
            Услуги
          </a>
          <a href="#process" className="text-[#1e1e2e] text-sm hover:text-[#2d5be3] transition">
            Процесс
          </a>
          <a href="#industries" className="text-[#1e1e2e] text-sm hover:text-[#2d5be3] transition">
            Отрасли
          </a>
          <a href="#cases" className="text-[#1e1e2e] text-sm hover:text-[#2d5be3] transition">
            Кейсы
          </a>
          <a href="#contact" className="text-[#1e1e2e] text-sm hover:text-[#2d5be3] transition">
            Контакты
          </a>
        </nav>

        {/* CTA Button - Desktop */}
        <div className="hidden md:block">
          <a href="#contact" className="bg-[#2d5be3] hover:bg-[#2249c1] text-white px-6 py-2.5 rounded-lg font-medium text-sm transition flex items-center gap-2">
            <span>→</span> Получить предложение
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex flex-col gap-1.5"
        >
          <div className={`w-6 h-0.5 bg-[#1e1e2e] transition ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
          <div className={`w-6 h-0.5 bg-[#1e1e2e] transition ${isOpen ? 'opacity-0' : ''}`}></div>
          <div className={`w-6 h-0.5 bg-[#1e1e2e] transition ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-[rgba(0,0,0,0.1)] p-4 space-y-3">
          <a href="#services" className="block text-[#1e1e2e] py-2 hover:text-[#2d5be3]">Услуги</a>
          <a href="#process" className="block text-[#1e1e2e] py-2 hover:text-[#2d5be3]">Процесс</a>
          <a href="#industries" className="block text-[#1e1e2e] py-2 hover:text-[#2d5be3]">Отрасли</a>
          <a href="#cases" className="block text-[#1e1e2e] py-2 hover:text-[#2d5be3]">Кейсы</a>
          <a href="#contact" className="block text-[#1e1e2e] py-2 hover:text-[#2d5be3]">Контакты</a>
          <button className="w-full bg-[#2d5be3] hover:bg-[#2249c1] text-white px-6 py-2.5 rounded-lg font-medium text-sm transition flex items-center justify-center gap-2 mt-4">
            <span>→</span> Получить предложение
          </button>
        </div>
      )}
    </header>
  );
}
