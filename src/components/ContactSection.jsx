
export default function ContactSection() {
  return (
    <div id="contact" className="bg-[#1e1e2e] py-[120px]" data-node-id="1:3325">
      <div className="max-w-6xl mx-auto px-[32px]">
        <div className="grid grid-cols-2 gap-16">
          <div>
            <p className="text-sm font-medium text-white opacity-50 tracking-[1.44px] uppercase mb-4">
              Начните сейчас
            </p>
            <h2 className="text-4xl font-semibold text-white mb-8">
              Оставьте заявку —<br />
              <span className="text-[#2d5be3]">ответим за 2 часа</span>
            </h2>
            <p className="text-white opacity-70 mb-8 text-sm leading-relaxed">
              Опишите ситуацию — наш специалист проведёт бесплатную консультацию и расскажет о вашем конкретном случае.
            </p>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-[#2d5be3] flex-shrink-0 mt-0.5 flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#2d5be3] rounded-full"></div>
                </div>
                <p className="text-white text-sm">Бесплатная первичная консультация</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-[#2d5be3] flex-shrink-0 mt-0.5 flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#2d5be3] rounded-full"></div>
                </div>
                <p className="text-white text-sm">Коммерческое предложение в течение 24 часов</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full border-2 border-[#2d5be3] flex-shrink-0 mt-0.5 flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#2d5be3] rounded-full"></div>
                </div>
                <p className="text-white text-sm">Без обязательств — звоните и спрашивайте</p>
              </div>
            </div>
          </div>

          <div className="bg-[#2a2a3e] rounded-xl p-8 border border-[rgba(255,255,255,0.1)]">
            <h3 className="text-2xl font-semibold text-white mb-8">Получить предложение</h3>
            <form className="space-y-6">
              <div>
                <label className="block text-sm text-white opacity-70 mb-2">Ваше имя</label>
                <input 
                  type="text" 
                  placeholder="Иван Петров"
                  className="w-full bg-[#1e1e2e] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white placeholder-opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm text-white opacity-70 mb-2">Компания</label>
                <input 
                  type="text" 
                  placeholder="ООО «Название»"
                  className="w-full bg-[#1e1e2e] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white placeholder-opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm text-white opacity-70 mb-2">Телефон или Email</label>
                <input 
                  type="text" 
                  placeholder="+7 (999) 123-45-67"
                  className="w-full bg-[#1e1e2e] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white placeholder-opacity-50"
                />
              </div>

              <div>
                <label className="block text-sm text-white opacity-70 mb-2">Кратко опишите задачу (необязательно)</label>
                <textarea 
                  placeholder="Например: нужно разобрать архив за 15 лет, 3 000 дел..."
                  rows="4"
                  className="w-full bg-[#1e1e2e] border border-[rgba(255,255,255,0.1)] rounded-lg px-4 py-3 text-white placeholder-opacity-50"
                ></textarea>
              </div>

              <button className="w-full bg-[#2d5be3] hover:bg-[#2249c1] text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition">
                <span>→</span> Отправить заявку
              </button>

              <p className="text-xs text-white opacity-50 text-center">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности.
                <br />
                Данные не передаются третьим лицам.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
