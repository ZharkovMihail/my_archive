export default function FooterSection() {
  return (
    <footer className="bg-[#1e1e2e] border-t border-[rgba(255,255,255,0.1)]" data-node-id="1:3396">
      <div className="max-w-6xl mx-auto px-[32px] py-[80px]">
        <div className="grid grid-cols-4 gap-12 mb-12">
          {/* Column 1: Company Info */}
          <div>
            <div className="mb-6">
              <div className="w-12 h-12 bg-[#1e1e2e] border border-[rgba(255,255,255,0.15)] rounded-lg flex items-center justify-center mb-4">
                <svg width="18" height="14" viewBox="0 0 18 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="18" height="2" rx="1" fill="white"/>
                  <rect y="6" width="18" height="2" rx="1" fill="white"/>
                  <rect y="12" width="18" height="2" rx="1" fill="white"/>
                </svg>
              </div>
              <h3 className="text-white font-semibold mb-2">Свой Архив</h3>
            </div>
            <p className="text-white opacity-60 text-sm mb-6 leading-relaxed">
              Сервис для работы с документами в соответствии с требованиями архивного законодательства
            </p>
            <div className="space-y-2 mb-6">
              <p className="text-white opacity-60 text-xs">
                <span className="opacity-40">Телефон:</span> +7 (495) 120-12-12
              </p>
              <p className="text-white opacity-60 text-xs">
                <span className="opacity-40">Email:</span> hello@lina.ru
              </p>
            </div>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.2)] flex items-center justify-center text-white opacity-60 hover:opacity-100">
                <span className="text-xs">f</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.2)] flex items-center justify-center text-white opacity-60 hover:opacity-100">
                <span className="text-xs">in</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.2)] flex items-center justify-center text-white opacity-60 hover:opacity-100">
                <span className="text-xs">tg</span>
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider opacity-80">
              Услуги
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Архивирование</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Оцифровка</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Комплектование</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Уничтожение</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Поиск документов</a></li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider opacity-80">
              Компания
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">О нас</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Процесс работы</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Исполненные проекты</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Блог</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Контакты</a></li>
            </ul>
          </div>

          {/* Column 4: Legal */}
          <div>
            <h4 className="text-white font-semibold mb-6 text-sm uppercase tracking-wider opacity-80">
              Правовая информация
            </h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Политика конфиденциальности</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Условия использования</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Публичная оферта</a></li>
              <li><a href="#" className="text-white opacity-60 hover:opacity-100 text-sm">Лицензии</a></li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-[rgba(255,255,255,0.1)] pt-8 flex items-center justify-between">
          <p className="text-white opacity-50 text-xs">
            © 2024 Свой Архив. Все права защищены.
          </p>
          <p className="text-white opacity-50 text-xs">
            Пн-пт: 9:00-18:00, Сб-вс: выходной
          </p>
        </div>
      </div>
    </footer>
  );
}
