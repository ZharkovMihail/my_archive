// Generic industry icon with a letter
const IcoIndustry = ({ letter = '•' }) => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="32" height="32" rx="8" fill="rgba(45,91,227,0.12)"/>
    <text x="16" y="21" textAnchor="middle" fontSize="14" fontFamily="Inter, sans-serif" fontWeight="600" fill="#2d5be3">{letter}</text>
  </svg>
);

export default function IndustriesSection() {
  const industries = [
    { letter: 'Ю', title: 'Юридические компании', desc: 'Договоры, судебные дела, доверенности' },
    { letter: 'М', title: 'Медицина и здравоохранение', desc: 'Медкарты, лицензии, история болезней' },
    { letter: 'П', title: 'Промышленность', desc: 'Техническая документация, ТУ, ГОСТ' },
    { letter: 'С', title: 'Строительство и девелопмент', desc: 'Проектная документация, разрешения' },
    { letter: 'Б', title: 'Банки и финансы', desc: 'Кредитные дела, договоры, отчётность' },
    { letter: 'Т', title: 'Торговля и ритейл', desc: 'Первичка, накладные, договоры поставки' },
    { letter: 'Г', title: 'Государственные органы', desc: 'Административные дела, приказы, регламенты' },
    { letter: 'О', title: 'Образование', desc: 'Учебные дела, дипломы, личные дела учащихся' },
    { letter: 'Э', title: 'Энергетика и ЖКХ', desc: 'Технические паспорта, лицензии, акты' },
    { letter: 'IT', title: 'IT и телеком', desc: 'Договоры, лицензии ПО, НДА, сертификаты' },
    { letter: 'СТ', title: 'Страхование', desc: 'Полисы, договоры, выплатные дела' },
  ];

  return (
    <div id="industries" className="bg-[#1e1e2e] py-[120px]" data-node-id="1:2926">
      <div className="max-w-6xl mx-auto px-[32px]">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-white opacity-50 tracking-[1.44px] uppercase mb-4">
            Наши клиенты
          </p>
          <h2 className="text-[37.485px] font-semibold text-white mb-8">
            Работаем с любой <span className="text-[#2d5be3] italic">отраслью</span>
          </h2>
          <p className="text-white opacity-60 max-w-2xl mx-auto">
            Специфика документооборота в каждой отрасли — разная. Мы знаем её и учитываем.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {industries.map((industry, i) => (
            <div key={i} className="bg-[#2a2a3e] rounded-lg p-6 border border-[rgba(255,255,255,0.1)]">
              <div className="mb-4">
                <IcoIndustry letter={industry.letter} />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">{industry.title}</h3>
              <p className="text-sm text-white opacity-60">{industry.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
