import { useState } from 'react';

const IcoHR = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="5" r="3" stroke="currentColor" strokeWidth="1.5"/><path d="M2 14c0-3.314 2.686-6 6-6s6 2.686 6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
);
const IcoArchivist = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="3" width="12" height="3" rx="1" stroke="currentColor" strokeWidth="1.5"/><rect x="3" y="6" width="10" height="8" rx="1" stroke="currentColor" strokeWidth="1.5"/><path d="M6 10h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
);
const IcoLawyer = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2v12M4 6l-2 4h4L4 6zM12 6l-2 4h4L12 6z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M3 14h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
);
const IcoAccountant = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="2" y="2" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.5"/><path d="M5 8h6M5 5h6M5 11h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
);
const IcoCEO = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2l1.5 3h3l-2.5 2 1 3L8 8.5 5 10l1-3L3.5 5h3L8 2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>
);

export default function RoleSection() {
  const [activeRole, setActiveRole] = useState('hr-director');

  const roles = {
    'hr-director': {
      title: 'Кадровый архив в порядке',
      desc: 'Трудовые договоры, личные дела, приказы и кадровые документы хранятся в строгом соответствии со сроками. Ни один документ не потеряется при проверке Роструда.',
      stat: '75 лет',
      statLabel: 'Срок хранения личных дел',
      items: [
        'Личные дела сотрудников систематизированы по срокам хранения',
        'Автоматическое уведомление о приближении срока хранения',
        'Выдача архивных справок в течение 1 рабочего дня',
        'Полная подготовка к проверкам Роструда',
        'Уничтожение документов с составлением акта'
      ]
    }
  };

  const currentRole = roles[activeRole];

  return (
    <div className="bg-white border-t border-[rgba(30,30,46,0.07)] py-[120px]" data-node-id="1:2830">
      <div className="max-w-6xl mx-auto px-[32px]">
        <div className="text-center mb-16">
          <p className="text-sm font-medium text-[#1e1e2e] opacity-40 tracking-[1.44px] uppercase mb-4">
            Персональные сервисы
          </p>
          <h2 className="text-[37.485px] font-semibold text-[#1e1e2e] mb-4">
            Решения для каждой <span className="text-[#2d5be3] italic">роли в компании</span>
          </h2>
        </div>

        <div className="flex gap-4 justify-center mb-16">
          <button className="px-6 py-3 bg-[#1e1e2e] text-white rounded-lg border-[1.5px] border-[#1e1e2e] font-medium flex items-center gap-2">
            <IcoHR />
            HR-директор
          </button>
          <button className="px-6 py-3 text-[#1e1e2e] rounded-lg border-[1.5px] border-[rgba(30,30,46,0.15)] font-normal flex items-center gap-2">
            <IcoArchivist />
            Архивист
          </button>
          <button className="px-6 py-3 text-[#1e1e2e] rounded-lg border-[1.5px] border-[rgba(30,30,46,0.15)] font-normal flex items-center gap-2">
            <IcoLawyer />
            Юрист
          </button>
          <button className="px-6 py-3 text-[#1e1e2e] rounded-lg border-[1.5px] border-[rgba(30,30,46,0.15)] font-normal flex items-center gap-2">
            <IcoAccountant />
            Бухгалтер
          </button>
          <button className="px-6 py-3 text-[#1e1e2e] rounded-lg border-[1.5px] border-[rgba(30,30,46,0.15)] font-normal flex items-center gap-2">
            <IcoCEO />
            Генеральный директор
          </button>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-semibold text-[#1e1e2e] mb-4">{currentRole.title}</h3>
            <p className="text-[#1e1e2e] opacity-60 line-height-[1.6] mb-8">{currentRole.desc}</p>

            <div className="bg-[#1e1e2e] text-white rounded-xl p-8 mb-8 w-fit">
              <div className="text-4xl font-bold mb-2">{currentRole.stat}</div>
              <div className="text-sm opacity-70">{currentRole.statLabel}</div>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-[#1e1e2e] opacity-40 uppercase tracking-[1.44px] mb-6">
              ЧТО ПОЛУЧАЕТ HR-ДИРЕКТОР
            </p>
            <div className="space-y-4">
              {currentRole.items.map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-5 h-5 rounded-full border-2 border-[#2d5be3] flex-shrink-0 mt-0.5 flex items-center justify-center">
                    <div className="w-2 h-2 bg-[#2d5be3] rounded-full"></div>
                  </div>
                  <p className="text-[#1e1e2e] text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
