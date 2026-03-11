// System architecture diagram illustration
const SystemDiagram = () => (
  <svg width="100%" height="320" viewBox="0 0 380 320" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Background dot grid */}
    {Array.from({ length: 7 }).map((_, row) =>
      Array.from({ length: 9 }).map((_, col) => (
        <circle key={`${row}-${col}`} cx={20 + col * 42} cy={20 + row * 44} r="1.5" fill="rgba(30,30,46,0.07)" />
      ))
    )}

    {/* Outer cabinet rectangle */}
    <rect x="80" y="70" width="180" height="130" rx="5" fill="white" stroke="rgba(30,30,46,0.18)" strokeWidth="1.5" />

    {/* Inner folder rectangle */}
    <rect x="104" y="94" width="132" height="82" rx="4" fill="rgba(30,30,46,0.03)" stroke="rgba(30,30,46,0.14)" strokeWidth="1" />

    {/* Right-side connection lines */}
    <line x1="260" y1="108" x2="330" y2="88" stroke="rgba(30,30,46,0.14)" strokeWidth="1" />
    <line x1="260" y1="135" x2="330" y2="135" stroke="rgba(30,30,46,0.14)" strokeWidth="1" />
    <line x1="260" y1="162" x2="330" y2="182" stroke="rgba(30,30,46,0.14)" strokeWidth="1" />

    {/* Right dots with mini lines */}
    <circle cx="330" cy="88" r="4" fill="rgba(30,30,46,0.18)" />
    <rect x="338" y="85.5" width="30" height="5" rx="2.5" fill="rgba(30,30,46,0.12)" />

    <circle cx="330" cy="135" r="4" fill="rgba(45,91,227,0.5)" />
    <rect x="338" y="132.5" width="22" height="5" rx="2.5" fill="rgba(45,91,227,0.3)" />

    <circle cx="330" cy="182" r="4" fill="rgba(30,30,46,0.18)" />
    <rect x="338" y="179.5" width="26" height="5" rx="2.5" fill="rgba(30,30,46,0.12)" />

    {/* Left-side connection lines */}
    <line x1="80" y1="108" x2="20" y2="90" stroke="rgba(30,30,46,0.1)" strokeWidth="1" />
    <line x1="80" y1="135" x2="20" y2="135" stroke="rgba(30,30,46,0.1)" strokeWidth="1" />

    <circle cx="20" cy="90" r="3.5" fill="rgba(30,30,46,0.12)" />
    <circle cx="20" cy="135" r="3.5" fill="rgba(30,30,46,0.12)" />

    {/* Bottom connection lines */}
    <line x1="150" y1="200" x2="120" y2="255" stroke="rgba(30,30,46,0.1)" strokeWidth="1" />
    <line x1="210" y1="200" x2="240" y2="255" stroke="rgba(30,30,46,0.1)" strokeWidth="1" />

    <circle cx="120" cy="255" r="4" fill="rgba(30,30,46,0.12)" />
    <circle cx="240" cy="255" r="4" fill="rgba(45,91,227,0.3)" />
  </svg>
);

export default function HeroSection() {
  return (
    <section className="bg-[#faf9f7] w-full py-20 px-8">
      <div className="flex items-center gap-16">
        {/* Left side */}
        <div className="flex-1">
          {/* Top badge */}
          <div className="inline-flex items-center gap-2 bg-[rgba(45,91,227,0.08)] border border-[rgba(45,91,227,0.2)] rounded-full px-4 py-2 mb-8">
            <div className="w-1.5 h-1.5 bg-[#2d5be3] rounded-full flex-shrink-0" />
            <span className="text-[#2d5be3] text-[13px] font-medium tracking-[0.26px]">
              Профессиональный архивный сервис
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-['Playfair_Display',serif] text-[48px] font-semibold text-[#1e1e2e] leading-[1.15] tracking-[-0.02em] mb-6 max-w-[440px]">
            Внедряем корпоративный архив{' '}
            <span className="text-[#2d5be3] italic">под ключ</span>{' '}
            за 12 месяцев
          </h1>

          {/* Subtitle */}
          <p className="text-[#1e1e2e] text-[18px] opacity-65 mb-10 leading-relaxed max-w-[442px]">
            Приводим в порядок документы, выстраиваем номенклатуру и систему хранения. Соответствие законодательству с первого дня.
          </p>

          {/* Buttons */}
          <div className="flex flex-col gap-4 mb-12">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-[#2d5be3] hover:bg-[#2249c1] text-white font-medium px-8 py-3.5 rounded-lg transition text-[15px] w-fit"
            >
              Получить коммерческое предложение
            </a>
            <a
              href="#process"
              className="inline-flex items-center border-[1.5px] border-[rgba(30,30,46,0.2)] text-[#1e1e2e] px-8 py-3.5 rounded-lg hover:border-[rgba(30,30,46,0.4)] transition text-[15px] w-fit"
            >
              Как это работает →
            </a>
          </div>

        </div>

        {/* Right side — diagram card */}
        <div className="flex-1 max-w-[456px]">
          <div className="bg-white/40 border border-[rgba(30,30,46,0.08)] rounded-2xl p-6 relative">
            {/* Label */}
            <div className="inline-flex items-center bg-[rgba(45,91,227,0.08)] border border-[rgba(45,91,227,0.15)] rounded-full px-3 py-1.5 mb-2">
              <span className="text-xs text-[#2d5be3] font-medium">Архивная система · 2025</span>
            </div>

            {/* Diagram */}
            <SystemDiagram />

            {/* Status badge */}
            <div className="flex items-center gap-2 bg-[#1e1e2e] rounded-full px-5 py-3 w-fit ml-auto">
              <div className="w-2 h-2 bg-[#10c442] rounded-full flex-shrink-0" />
              <span className="text-white text-[13px] font-normal whitespace-nowrap">
                Архив работает в штатном режиме
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
