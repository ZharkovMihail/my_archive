export default function CaseStudiesSection() {
  const cases = [
    {
      client: 'Промышленный холдинг',
      industry: 'Производство',
      employees: '1 200 сотрудников',
      problem: 'Накопленный за 30 лет архив из 80 000 дел в ненадлежащем состоянии. Надзорные организации требовали привести в порядок.',
      solution: 'Провели полную архивную обработку: составление описей, формирование дел, актов о выделении к уничтожению, нумизацию.',
      results: [
        { value: '80 000', label: 'дел обработано' },
        { value: '4 мес.', label: 'срок выполнения' },
        { value: '0 ₽', label: 'штрафов по итогам проверки' }
      ],
      color: '#ba3939'
    },
    {
      client: 'Сеть медицинских клиник',
      industry: 'Здравоохранение',
      employees: '12 филиалов',
      problem: 'Разрозненное хранение медкарт и лицензионной документации в разных филиалах. Сложность поиска нужного документа.',
      solution: 'Создали единый архив с централизованным учётом. Переоформили всю документацию под единые стандарты.',
      results: [
        { value: '12', label: 'филиалов объединены' },
        { value: '99,8%', label: 'документов найдено' },
        { value: '1 день', label: 'выдача любой справки' }
      ],
      color: '#8b5cf6'
    },
    {
      client: 'Региональный банк',
      industry: 'Финансы',
      employees: '350 сотрудников',
      problem: 'Истёкшие сроки хранения документов, угроза штрафов от ЦБ за несоответствие требованиям.',
      solution: 'Провели аудит архива, составили акты о выделении к уничтожению, организовали хранилище по стандартам ЦБ.',
      results: [
        { value: '2,5 т', label: 'документов уничтожено' },
        { value: '15 лет', label: 'архива приведено в порядок' },
        { value: '6 мес.', label: 'до полного соответствия ЦБ' }
      ],
      color: '#d9a84c'
    }
  ];

  return (
    <div id="cases" className="bg-[#faf9f7] py-[120px]" data-node-id="1:3164">
      <div className="max-w-6xl mx-auto px-[32px]">
        <div className="mb-16">
          <p className="text-sm font-medium text-[#1e1e2e] opacity-40 tracking-[1.44px] uppercase mb-4">
            Результаты
          </p>
          <h2 className="text-4xl font-semibold text-[#1e1e2e] mb-4">
            Реальные <span className="text-[#2d5be3] italic">кейсы</span> клиентов
          </h2>
          <p className="text-[#1e1e2e] opacity-60 max-w-3xl">
            Изменили названия компаний по запросу клиентов. Все цифры — реальные.
          </p>
        </div>

        <div className="space-y-12">
          {cases.map((caseItem, i) => (
            <div key={i} className="bg-white rounded-lg overflow-hidden border-t-4" style={{ borderColor: caseItem.color }}>
              <div className="grid grid-cols-2 gap-8 p-8">
                <div>
                  <div className="mb-8">
                    <h3 className="text-2xl font-semibold text-[#1e1e2e] mb-2">{caseItem.client}</h3>
                    <p className="text-sm text-[#1e1e2e] opacity-60">
                      {caseItem.industry} · {caseItem.employees}
                    </p>
                  </div>

                  <div className="mb-8">
                    <h4 className="text-xs font-medium text-[#1e1e2e] opacity-50 uppercase tracking-[1.44px] mb-2">Задача</h4>
                    <p className="text-sm text-[#1e1e2e] opacity-70">{caseItem.problem}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium text-[#1e1e2e] opacity-50 uppercase tracking-[1.44px] mb-2">Решение</h4>
                    <p className="text-sm text-[#1e1e2e] opacity-70">{caseItem.solution}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-medium text-[#1e1e2e] opacity-40 uppercase tracking-[1.44px] mb-6">Результаты</h4>
                  <div className="grid grid-cols-3 gap-4 mb-8">
                    {caseItem.results.map((result, j) => (
                      <div key={j}>
                        <div className="text-2xl font-bold mb-2" style={{ color: caseItem.color }}>
                          {result.value}
                        </div>
                        <p className="text-xs text-[#1e1e2e] opacity-60">{result.label}</p>
                      </div>
                    ))}
                  </div>
                  <a href="#" className="text-[#2d5be3] text-sm font-medium hover:opacity-70">
                    Хочу такой же результат →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
