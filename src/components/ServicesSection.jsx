// Service icons (white stroke for dark background)
const IconArchive = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
    <path d="M3 5h14v2H3V5zM4 7h12v9a1 1 0 01-1 1H5a1 1 0 01-1-1V7z" stroke="#2d5be3" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M8 11h4" stroke="#2d5be3" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>
);
const IconStorage = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
    <rect x="2" y="4" width="16" height="4" rx="1" stroke="#2d5be3" strokeWidth="1.5"/>
    <rect x="2" y="10" width="16" height="4" rx="1" stroke="#2d5be3" strokeWidth="1.5"/>
    <circle cx="16" cy="6" r="1" fill="#2d5be3"/>
    <circle cx="16" cy="12" r="1" fill="#2d5be3"/>
  </svg>
);
const IconDestroy = () => (
  <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" width="20" height="20">
    <path d="M6 5V4a1 1 0 011-1h6a1 1 0 011 1v1M3 5h14M8 9v6M12 9v6M4 5l1 11a1 1 0 001 1h8a1 1 0 001-1l1-11" stroke="#2d5be3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconArrow = () => (
  <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" width="16" height="16">
    <path d="M3 8h10M9 4l4 4-4 4" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function ServicesSection() {
  return (
    <div id="services" className="bg-[#1e1e2e] relative w-full h-[1120px]" data-name="_e" data-node-id="1:2587">
      <div className="absolute h-[1446.953px] left-0 top-0 w-[1056px]" data-name="Container" data-node-id="1:2588" style={{ backgroundImage: "linear-gradient(180deg, rgba(255, 255, 255, 0.024) 0%, rgba(0, 0, 0, 0) 0%), linear-gradient(90deg, rgba(255, 255, 255, 0.024) 0%, rgba(0, 0, 0, 0) 0%)" }} />
      <div className="absolute border border-[rgba(45,91,227,0.15)] border-solid left-[656px] rounded-[300px] size-[600px] top-[-200px]" data-name="Container" data-node-id="1:2589" />
      <div className="absolute border border-[rgba(45,91,227,0.1)] border-solid left-[756px] rounded-[200px] size-[400px] top-[-100px]" data-name="Container" data-node-id="1:2590" />
      <div className="absolute h-[945px] left-[32px] top-[120.24px] w-[992px]" data-name="Container" data-node-id="1:2591">
        <div className="absolute content-stretch flex flex-col gap-[16px] h-[124px] items-start left-0 top-0 w-[992px]" data-name="Container" data-node-id="1:2592">
          <div className="h-[18px] relative shrink-0 w-full" data-name="Text" data-node-id="1:2593">
            <p className="absolute font-['Inter',sans-serif] font-medium leading-[18px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.35)] top-[0.5px] tracking-[1.44px] uppercase whitespace-nowrap" data-node-id="1:2594">
              Что мы делаем
            </p>
          </div>
          <div className="h-[89.953px] relative shrink-0 w-full" data-name="Container" data-node-id="1:2595">
            <div className="absolute font-semibold h-[89.953px] leading-[44.982px] left-0 text-[37.485px] top-0 tracking-[-0.7497px] w-[274.836px] whitespace-nowrap" data-name="Heading 2" data-node-id="1:2596">
              <p className="absolute font-['Playfair_Display',serif] left-0 text-white top-0" data-node-id="1:2597">
                Полный спектр
              </p>
              <p className="absolute font-['Playfair_Display',serif] italic left-0 text-[#2d5be3] top-[44.98px]" data-node-id="1:2598">
                архивных услуг
              </p>
            </div>
            <div className="absolute h-[21px] left-[892.83px] top-[68.95px] w-[99.172px]" data-name="Link" data-node-id="1:2599">
              <p className="absolute font-['Inter',sans-serif] font-normal leading-[21px] left-0 not-italic text-[14px] text-[rgba(255,255,255,0.5)] top-0 whitespace-nowrap" data-node-id="1:2600">{`Все услуги `}</p>
              <div className="absolute left-[83.17px] size-[16px] top-[2.5px]" data-name="Icon" data-node-id="1:2601">
                <IconArrow />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[748.875px] left-0 top-[195.95px] w-[992px]" data-name="Container" data-node-id="1:2604">
          <div className="absolute bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] border-solid h-[381px] left-0 overflow-clip rounded-[12px] top-0 w-[317px]" data-name="Container" data-node-id="1:2605">
            <div className="absolute bg-[rgba(45,91,227,0.15)] content-stretch flex items-center justify-center left-[28px] px-[12px] rounded-[10px] size-[44px] top-[36px]" data-name="Container" data-node-id="1:2606">
              <div className="relative shrink-0 size-[20px]" data-name="Icon" data-node-id="1:2607">
                <IconArchive />
              </div>
            </div>
            <div className="absolute h-[26px] left-[28px] top-[100px] w-[259.328px]" data-name="Heading 3" data-node-id="1:2611">
              <p className="absolute font-['Playfair_Display',serif] font-semibold leading-[26px] left-0 text-[20px] text-white top-[0.5px] whitespace-nowrap" data-node-id="1:2612">
                Архивная обработка
              </p>
            </div>
            <div className="absolute h-[118.984px] left-[28px] top-[138px] w-[259.328px]" data-name="Paragraph" data-node-id="1:2613">
              <p className="absolute font-['Inter',sans-serif] font-normal leading-[23.8px] left-0 not-italic text-[14px] text-[rgba(255,255,255,0.5)] top-0 w-[242px]" data-node-id="1:2614">
                Систематизация, описание и учёт документов. Составление описей, актов и сдача в государственные архивы. Работаем по ГОСТ Р 7.0.8-2013.
              </p>
            </div>
            <div className="absolute h-[24.5px] left-[28px] top-[276.98px] w-[259.328px]" data-name="Container" data-node-id="1:2615">
              <div className="absolute bg-[rgba(255,255,255,0.06)] h-[24.5px] left-0 rounded-[100px] top-0 w-[102.891px]" data-name="Text" data-node-id="1:2616">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[16.5px] left-[10px] not-italic text-[11px] text-[rgba(255,255,255,0.4)] top-[4.5px] tracking-[0.22px] whitespace-nowrap" data-node-id="1:2617">
                  Номенклатура
                </p>
              </div>
              <div className="absolute bg-[rgba(255,255,255,0.06)] h-[24.5px] left-[110.89px] rounded-[100px] top-0 w-[55.68px]" data-name="Text" data-node-id="1:2618">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[16.5px] left-[10px] not-italic text-[11px] text-[rgba(255,255,255,0.4)] top-[4.5px] tracking-[0.22px] whitespace-nowrap" data-node-id="1:2619">
                  Описи
                </p>
              </div>
              <div className="absolute bg-[rgba(255,255,255,0.06)] h-[24.5px] left-[174.57px] rounded-[100px] top-0 w-[48.523px]" data-name="Text" data-node-id="1:2620">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[16.5px] left-[10px] not-italic text-[11px] text-[rgba(255,255,255,0.4)] top-[4.5px] tracking-[0.22px] whitespace-nowrap" data-node-id="1:2621">
                  Акты
                </p>
              </div>
            </div>
          </div>
          <div className="absolute bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] border-solid h-[381px] left-[337.33px] overflow-clip rounded-[12px] top-0 w-[317px]" data-name="Container" data-node-id="1:2622">
            <div className="absolute bg-[rgba(45,91,227,0.15)] content-stretch flex items-center justify-center left-[28px] px-[12px] rounded-[10px] size-[44px] top-[36px]" data-name="Container" data-node-id="1:2623">
              <div className="relative shrink-0 size-[20px]" data-name="Icon" data-node-id="1:2624">
                <IconStorage />
              </div>
            </div>
            <div className="absolute h-[26px] left-[28px] top-[100px] w-[259.336px]" data-name="Heading 3" data-node-id="1:2628">
              <p className="absolute font-['Playfair_Display',serif] font-semibold leading-[26px] left-0 text-[20px] text-white top-[0.5px] whitespace-nowrap" data-node-id="1:2629">
                Хранение документов
              </p>
            </div>
            <div className="absolute h-[95.188px] left-[28px] top-[138px] w-[259.336px]" data-name="Paragraph" data-node-id="1:2630">
              <p className="absolute font-['Inter',sans-serif] font-normal leading-[23.8px] left-0 not-italic text-[14px] text-[rgba(255,255,255,0.5)] top-0 w-[255px]" data-node-id="1:2631">
                Организация архивных хранилищ на территории клиента или во внешнем архиве. Режим температуры, влажности, пожарная безопасность.
              </p>
            </div>
            <div className="absolute h-[57px] left-[28px] top-[253.19px] w-[259.336px]" data-name="Container" data-node-id="1:2632">
              <div className="absolute bg-[rgba(255,255,255,0.06)] h-[24.5px] left-0 rounded-[100px] top-0 w-[108.453px]" data-name="Text" data-node-id="1:2633">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[16.5px] left-[10px] not-italic text-[11px] text-[rgba(255,255,255,0.4)] top-[4.5px] tracking-[0.22px] whitespace-nowrap" data-node-id="1:2634">
                  Офисный архив
                </p>
              </div>
              <div className="absolute bg-[rgba(255,255,255,0.06)] h-[24.5px] left-[116.45px] rounded-[100px] top-0 w-[127.43px]" data-name="Text" data-node-id="1:2635">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[16.5px] left-[10px] not-italic text-[11px] text-[rgba(255,255,255,0.4)] top-[4.5px] tracking-[0.22px] whitespace-nowrap" data-node-id="1:2636">
                  Внешнее хранение
                </p>
              </div>
              <div className="absolute bg-[rgba(255,255,255,0.06)] h-[24.5px] left-0 rounded-[100px] top-[32.5px] w-[87.227px]" data-name="Text" data-node-id="1:2637">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[16.5px] left-[10px] not-italic text-[11px] text-[rgba(255,255,255,0.4)] top-[4.5px] tracking-[0.22px] whitespace-nowrap" data-node-id="1:2638">
                  Спецрежим
                </p>
              </div>
            </div>
          </div>
          <div className="absolute bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] border-solid h-[381px] left-[674.66px] overflow-clip rounded-[12px] top-0 w-[317px]" data-name="Container" data-node-id="1:2639">
            <div className="absolute bg-[rgba(45,91,227,0.15)] content-stretch flex items-center justify-center left-[28px] px-[12px] rounded-[10px] size-[44px] top-[36px]" data-name="Container" data-node-id="1:2640">
              <div className="relative shrink-0 size-[20px]" data-name="Icon" data-node-id="1:2641">
                <IconDestroy />
              </div>
            </div>
            <div className="absolute h-[26px] left-[28px] top-[100px] w-[259.336px]" data-name="Heading 3" data-node-id="1:2647">
              <p className="absolute font-['Playfair_Display',serif] font-semibold leading-[26px] left-0 text-[20px] text-white top-[0.5px] whitespace-nowrap" data-node-id="1:2648">
                Уничтожение документов
              </p>
            </div>
            <div className="absolute h-[95.188px] left-[28px] top-[138px] w-[259.336px]" data-name="Paragraph" data-node-id="1:2649">
              <p className="absolute font-['Inter',sans-serif] font-normal leading-[23.8px] left-0 not-italic text-[14px] text-[rgba(255,255,255,0.5)] top-0 w-[258px]" data-node-id="1:2650">
                Законное уничтожение документов с истёкшими сроками хранения. Акт, протокол, промышленный шредер. Полная документальная цепочка.
              </p>
            </div>
            <div className="absolute h-[89.5px] left-[28px] top-[253.19px] w-[259.336px]" data-name="Container" data-node-id="1:2651">
              <div className="absolute bg-[rgba(255,255,255,0.06)] h-[24.5px] left-0 rounded-[100px] top-0 w-[158.414px]" data-name="Text" data-node-id="1:2652">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[16.5px] left-[10px] not-italic text-[11px] text-[rgba(255,255,255,0.4)] top-[4.5px] tracking-[0.22px] whitespace-nowrap" data-node-id="1:2653">
                  Промышленный шредер
                </p>
              </div>
              <div className="absolute bg-[rgba(255,255,255,0.06)] h-[24.5px] left-0 rounded-[100px] top-[32.5px] w-[117.609px]" data-name="Text" data-node-id="1:2654">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[16.5px] left-[10px] not-italic text-[11px] text-[rgba(255,255,255,0.4)] top-[4.5px] tracking-[0.22px] whitespace-nowrap" data-node-id="1:2655">
                  Акт уничтожения
                </p>
              </div>
              <div className="absolute bg-[rgba(255,255,255,0.06)] h-[24.5px] left-0 rounded-[100px] top-[65px] w-[141.898px]" data-name="Text" data-node-id="1:2656">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[16.5px] left-[10px] not-italic text-[11px] text-[rgba(255,255,255,0.4)] top-[4.5px] tracking-[0.22px] whitespace-nowrap" data-node-id="1:2657">
                  Соответствие 125-ФЗ
                </p>
              </div>
            </div>
          </div>
          <div className="absolute h-[242px] left-0 overflow-clip rounded-[12px] top-[453.29px] w-[992px]" data-name="Container" data-node-id="1:2674" style={{ backgroundImage: "linear-gradient(166.29037976546107deg, rgb(45, 91, 227) 0%, rgb(30, 63, 160) 100%)" }}>
            <div className="absolute flex items-center justify-center h-[242.125px] left-[692px] opacity-[0.08] top-0 w-[300px]" data-name="Container" data-node-id="1:2675">
              <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="1.5"/>
                <circle cx="100" cy="100" r="60" stroke="white" strokeWidth="1.5"/>
                <circle cx="100" cy="100" r="30" stroke="white" strokeWidth="1.5"/>
                <line x1="100" y1="10" x2="100" y2="190" stroke="white" strokeWidth="1"/>
                <line x1="10" y1="100" x2="190" y2="100" stroke="white" strokeWidth="1"/>
              </svg>
            </div>
            <div className="absolute content-stretch flex flex-col gap-[12px] h-[146.125px] items-start left-[48px] top-[48px] w-[480px]" data-name="Container" data-node-id="1:2682">
              <div className="h-[18px] relative shrink-0 w-full" data-name="Container" data-node-id="1:2683">
                <p className="absolute font-['Inter',sans-serif] font-medium leading-[18px] left-0 not-italic text-[12px] text-[rgba(255,255,255,0.6)] top-[0.5px] tracking-[1.2px] uppercase whitespace-nowrap" data-node-id="1:2684">
                  Флагманское предложение
                </p>
              </div>
              <div className="h-[32.125px] relative shrink-0 w-full" data-name="Heading 3" data-node-id="1:2685">
                <p className="absolute font-['Playfair_Display',serif] font-semibold leading-[32.13px] left-0 text-[26.775px] text-white top-0 whitespace-nowrap" data-node-id="1:2686">
                  Внедрение архива под ключ
                </p>
              </div>
              <div className="h-[72px] relative shrink-0 w-full" data-name="Paragraph" data-node-id="1:2687">
                <p className="absolute font-['Inter',sans-serif] font-normal leading-[24px] left-0 not-italic text-[15px] text-[rgba(255,255,255,0.7)] top-0 w-[449px]" data-node-id="1:2688">
                  Аудит, проектирование, обработка документов, обучение сотрудников и поддержка — всё в одном контракте на 12 месяцев. Фиксированная стоимость, прозрачный результат.
                </p>
              </div>
            </div>
            <div className="absolute bg-white h-[50.5px] left-[747.51px] rounded-[8px] top-[95.81px] w-[196.492px]" data-name="Link" data-node-id="1:2689">
              <p className="absolute font-['Inter',sans-serif] font-medium leading-[22.5px] left-[32px] not-italic text-[#2d5be3] text-[15px] top-[13px] whitespace-nowrap" data-node-id="1:2690">
                Узнать стоимость
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
