const IcoClock = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#2d5be3" strokeWidth="1.5"/><path d="M16 10v6l4 2" stroke="#2d5be3" strokeWidth="1.5" strokeLinecap="round"/></svg>
);
const IcoCheck = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#2d5be3" strokeWidth="1.5"/><path d="M10 16l4 4 8-8" stroke="#2d5be3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const IcoStar = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M16 6l2.5 7H26l-6 4.5 2.5 7L16 20l-6.5 4.5 2.5-7L6 13h7.5L16 6z" stroke="#2d5be3" strokeWidth="1.5" strokeLinejoin="round"/></svg>
);
const IcoGlobe = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="12" stroke="#2d5be3" strokeWidth="1.5"/><path d="M16 4c-4 4-4 16 0 24M16 4c4 4 4 16 0 24M4 16h24" stroke="#2d5be3" strokeWidth="1.5"/></svg>
);
const IcoSupport = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M16 6a10 10 0 100 20A10 10 0 0016 6z" stroke="#2d5be3" strokeWidth="1.5"/><path d="M12 14c0-2.2 1.8-4 4-4s4 1.8 4 4c0 1.8-1 3.4-2.5 4.2L17 20h-2l-.5-1.8C13 17.4 12 15.8 12 14z" stroke="#2d5be3" strokeWidth="1.5"/><circle cx="16" cy="23" r="1" fill="#2d5be3"/></svg>
);
const IcoShield = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none"><path d="M16 5L6 9v8c0 5.5 4.3 10.7 10 12 5.7-1.3 10-6.5 10-12V9L16 5z" stroke="#2d5be3" strokeWidth="1.5" strokeLinejoin="round"/><path d="M11 16l3 3 6-6" stroke="#2d5be3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);

export default function BenefitsSection() {
  const benefits = [
    {
      value: '12',
      label: 'месяцев',
      title: 'Фиксированный срок',
      desc: 'Контракт со сроком внедрения. Не «сколько потребуется», а конкретный дедлайн, который мы соблюдаем.',
      Icon: IcoClock
    },
    {
      value: '100%',
      label: '',
      title: 'Соответствие законодательству',
      desc: 'Работаем строго по 125-ФЗ «Об архивном деле», нормам Росархива и ГОСТ Р 7.0.8-2013.',
      Icon: IcoCheck
    },
    {
      value: '12',
      label: 'лет',
      title: 'Опыт в архивном деле',
      desc: 'Команда сертифицированных архивистов с профильным образованием и практикой в государственных архивах.',
      Icon: IcoStar
    },
    {
      value: '500+',
      label: 'клиентов',
      title: 'Федеральное покрытие',
      desc: 'Проекты в Москве, Санкт-Петербурге, регионах. Работаем как на месте, так и удалённо.',
      Icon: IcoGlobe
    },
    {
      value: '24/7',
      label: '',
      title: 'Поддержка после внедрения',
      desc: 'Выделенный менеджер, горячая линия, ежеквартальный аудит состояния архива после завершения проекта.',
      Icon: IcoSupport
    },
    {
      value: '0',
      label: 'штрафов',
      title: 'Гарантия результата',
      desc: 'Ни один клиент не получал штрафов по архивным нарушениям после нашего внедрения. Гарантируем это документально.',
      Icon: IcoShield
    }
  ];

  return (
    <div className="bg-[#faf9f7] py-[120px]" data-node-id="1:3067">
      <div className="max-w-6xl mx-auto px-[32px]">
        <div className="mb-16">
          <p className="text-sm font-medium text-[#1e1e2e] opacity-40 tracking-[1.44px] uppercase mb-4">
            Почему Свой Архив
          </p>
          <h2 className="text-4xl font-semibold  text-[#1e1e2e] mb-4">
            Конкретные <span className="text-[#2d5be3] italic">преимущества</span>
            <br />
            <span className="text-[#1e1e2e]">без воды</span>
          </h2>
          <p className="text-[#1e1e2e] opacity-60 max-w-2xl mt-8">
            Мы не рассказываем об «индивидуальном подходе» и «команде профессионалов». Вот что вы получаете на самом деле.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8">
          {benefits.map((benefit, i) => (
            <div key={i} className="bg-white rounded-lg p-8 border border-[rgba(30,30,46,0.07)]">
              <div className="flex items-start gap-6 mb-6">
                <div className="text-4xl font-bold text-[#2d5be3]">
                  {benefit.value}
                  {benefit.label && <div className="text-sm font-normal text-[#1e1e2e] opacity-60 mt-1">{benefit.label}</div>}
                </div>
                <div>
                  <benefit.Icon />
                </div>
              </div>
              <h3 className="text-lg font-semibold text-[#1e1e2e] mb-3">{benefit.title}</h3>
              <p className="text-sm text-[#1e1e2e] opacity-70">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
