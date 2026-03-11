// Decorative archive document rows illustration
const ArchiveIllustration = () => (
  <svg width="100%" height="432" viewBox="0 0 408 432" fill="none" xmlns="http://www.w3.org/2000/svg">
    {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(i => (
      <g key={i} transform={`translate(0, ${i * 24})`}>
        <rect x="0" y="4" width="24" height="8" rx="2" fill="#1e1e2e" opacity="0.3"/>
        <rect x="32" y="6" width={60 + (i % 5) * 20} height="4" rx="2" fill="#1e1e2e" opacity="0.15"/>
        <rect x={100 + (i % 5) * 20} y="6" width={40 + (i % 3) * 15} height="4" rx="2" fill="#1e1e2e" opacity="0.1"/>
        <rect x="260" y="6" width="50" height="4" rx="2" fill="#2d5be3" opacity="0.2"/>
        <rect x="320" y="6" width="32" height="4" rx="2" fill="#1e1e2e" opacity="0.1"/>
      </g>
    ))}
  </svg>
);

export default function HeroSection() {
  return (
    <div className="bg-[#faf9f7] relative w-full h-[961px]" data-name="De" data-node-id="1:2294">
      <div className="absolute h-[960.758px] left-0 top-0 w-[1056px]" data-name="Container" data-node-id="1:2295" style={{ backgroundImage: "linear-gradient(180deg, rgba(30, 30, 46, 0.04) 0.10408%, rgba(0, 0, 0, 0) 0.10408%), linear-gradient(90deg, rgba(30, 30, 46, 0.04) 0%, rgba(0, 0, 0, 0) 0%)" }} />
      <div className="absolute h-[888.758px] left-0 top-[72px] w-[1056px]" data-name="Container" data-node-id="1:2296">
        <div className="absolute h-[729px] left-[32px] top-[80px] w-[456px]" data-name="Container" data-node-id="1:2297">
          <div className="absolute bg-[rgba(45,91,227,0.08)] border border-[rgba(45,91,227,0.2)] border-solid h-[33.5px] left-0 rounded-[100px] top-0 w-[301.086px]" data-name="Container" data-node-id="1:2298">
            <div className="absolute bg-[#2d5be3] left-[16px] rounded-[3px] size-[6px] top-[12.75px]" data-name="Container" data-node-id="1:2299" />
            <div className="absolute h-[19.5px] left-[30px] top-[6px] w-[253.086px]" data-name="Text" data-node-id="1:2300">
              <p className="absolute font-['Inter',sans-serif] font-medium leading-[19.5px] left-0 not-italic text-[#2d5be3] text-[13px] top-px tracking-[0.26px] whitespace-nowrap" data-node-id="1:2301">
                Профессиональный архивный сервис
              </p>
            </div>
          </div>
          <div className="absolute h-[221.688px] left-0 top-[65.5px] w-[456px]" data-name="Heading 1" data-node-id="1:2302">
            <p className="absolute font-['Playfair_Display',serif] font-semibold leading-[0] left-0 text-[#1e1e2e] text-[0px] text-[48.195px] top-[-0.5px] tracking-[-0.9639px] w-[407px]" data-node-id="1:2303">
              <span className="leading-[55.424px]">{`Внедряем корпоративный архив `}</span>
              <span className="font-['Playfair_Display',serif] italic leading-[55.424px] text-[#2d5be3]">под ключ</span>
              <span className="leading-[55.424px]">{` за 12 месяцев`}</span>
            </p>
          </div>
          <div className="absolute h-[91.781px] left-0 opacity-65 top-[311.19px] w-[456px]" data-name="Paragraph" data-node-id="1:2304">
            <p className="absolute font-['Inter',sans-serif] font-normal leading-[30.6px] left-0 not-italic text-[#1e1e2e] text-[18px] top-0 w-[442px]" data-node-id="1:2305">
              Приводим в порядок документы, выстраиваем номенклатуру и систему хранения. Соответствие законодательству с первого дня.
            </p>
          </div>
          <div className="absolute h-[120px] left-0 top-[545.97px] w-[456px]" data-name="Container" data-node-id="1:2306">
            <div className="absolute bg-[#2d5be3] h-[50.5px] left-0 rounded-[8px] top-0 w-[355.461px]" data-name="Link" data-node-id="1:2307">
              <p className="absolute font-['Inter',sans-serif] font-medium leading-[22.5px] left-[32px] not-italic text-[15px] text-white top-[13px] whitespace-nowrap" data-node-id="1:2308">
                Получить коммерческое предложение
              </p>
            </div>
            <div className="absolute border-[1.5px] border-[rgba(30,30,46,0.2)] border-solid h-[53.5px] left-0 rounded-[8px] top-[66.5px] w-[212.391px]" data-name="Link" data-node-id="1:2309">
              <p className="absolute font-['Inter',sans-serif] font-normal leading-[22.5px] left-[32px] not-italic text-[#1e1e2e] text-[15px] top-[13px] whitespace-nowrap" data-node-id="1:2310">
                Как это работает →
              </p>
            </div>
          </div>
          <div className="absolute border-[rgba(30,30,46,0.1)] border-solid border-t content-stretch flex gap-[40px] h-[109.789px] items-start left-0 pt-[21px] top-[417.97px] w-[456px]" data-name="Container" data-node-id="1:2311">
            <div className="h-[68.789px] relative shrink-0 w-[100px]" data-name="Container" data-node-id="1:2312">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                <div className="h-[31.195px] relative shrink-0 w-full" data-name="Container" data-node-id="1:2313">
                  <p className="absolute font-['Playfair_Display',serif] font-semibold leading-[31.2px] left-0 text-[#1e1e2e] text-[26px] top-0 whitespace-nowrap" data-node-id="1:2314">
                    12 лет
                  </p>
                </div>
                <div className="h-[33.594px] opacity-50 relative shrink-0 w-full" data-name="Container" data-node-id="1:2315">
                  <p className="absolute font-['Inter',sans-serif] font-normal leading-[16.8px] left-0 not-italic text-[#1e1e2e] text-[12px] top-0 w-[93px]" data-node-id="1:2316">
                    на рынке архивных услуг
                  </p>
                </div>
              </div>
            </div>
            <div className="h-[68.789px] relative shrink-0 w-[100px]" data-name="Container" data-node-id="1:2317">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                <div className="h-[31.195px] relative shrink-0 w-full" data-name="Container" data-node-id="1:2318">
                  <p className="absolute font-['Playfair_Display',serif] font-semibold leading-[31.2px] left-0 text-[#1e1e2e] text-[26px] top-0 whitespace-nowrap" data-node-id="1:2319">
                    500+
                  </p>
                </div>
                <div className="h-[33.594px] opacity-50 relative shrink-0 w-full" data-name="Container" data-node-id="1:2320">
                  <p className="absolute font-['Inter',sans-serif] font-normal leading-[16.8px] left-0 not-italic text-[#1e1e2e] text-[12px] top-0 w-[64px]" data-node-id="1:2321">
                    компаний-клиентов
                  </p>
                </div>
              </div>
            </div>
            <div className="h-[68.789px] relative shrink-0 w-[100px]" data-name="Container" data-node-id="1:2322">
              <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
                <div className="h-[31.195px] relative shrink-0 w-full" data-name="Container" data-node-id="1:2323">
                  <p className="absolute font-['Playfair_Display',serif] font-semibold leading-[31.2px] left-0 text-[#1e1e2e] text-[26px] top-0 whitespace-nowrap" data-node-id="1:2324">
                    100%
                  </p>
                </div>
                <div className="h-[34px] opacity-50 relative shrink-0 w-full" data-name="Container" data-node-id="1:2325">
                  <p className="absolute font-['Inter',sans-serif] font-normal leading-[16.8px] left-0 not-italic text-[#1e1e2e] text-[12px] top-0 w-[80px]" data-node-id="1:2326">
                    соответсвие требованиям
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute h-[480px] left-[568px] top-[204.38px] w-[456px]" data-name="Container" data-node-id="1:2327">
          <div className="absolute bg-[rgba(255,255,255,0.4)] border border-[rgba(30,30,46,0.08)] border-solid h-[480px] left-0 rounded-[16px] top-0 w-[456px]" data-name="Container" data-node-id="1:2328" />
          <div className="absolute content-stretch flex flex-col h-[480px] items-start left-0 pt-[24px] px-[24px] top-0 w-[456px]" data-name="Container" data-node-id="1:2329">
            <div className="h-[432px] opacity-[0.18] overflow-clip relative shrink-0 w-full" data-name="We" data-node-id="1:2330">
              <ArchiveIllustration />
            </div>
            <div className="absolute h-[43.5px] left-[138.195px] top-[404.5px] w-[285.805px]" data-name="Container" data-node-id="1:2522">
              <div className="absolute bg-[#10c442] left-[20px] rounded-[2px] size-[8px] top-[17.75px]" data-name="Container" data-node-id="1:2523" />
              <div className="absolute h-[19.5px] left-[38px] top-[12px] w-[227.805px]" data-name="Text" data-node-id="1:2524">
                <p className="absolute font-['Inter',sans-serif] font-normal leading-[19.5px] left-0 not-italic text-[#1e1e2e] text-[13px] top-px whitespace-nowrap" data-node-id="1:2525">
                  Архив работает в штатном режиме
                </p>
              </div>
            </div>
            <div className="absolute h-[46px] left-[32px] top-[32px] w-[184.031px]" data-name="Container" data-node-id="1:2526">
              <p className="absolute font-['Inter',sans-serif] font-normal leading-[18px] left-[17px] not-italic text-[#1e1e2e] text-[12px] top-[14px] whitespace-nowrap" data-node-id="1:2527">
                Архивная система · 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
