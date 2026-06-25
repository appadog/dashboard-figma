import svgPaths from "./svg-r7vubhukzn";

function LucideAsterisk() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_asterisk">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_asterisk">
          <path d={svgPaths.p3f07e960} id="Vector" stroke="var(--stroke-0, #DE3412)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Title() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk />
    </div>
  );
}

function LucideCalendar() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_calendar">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_calendar">
          <path d={svgPaths.p7bc1600} id="Vector" stroke="var(--stroke-0, #B1B8BE)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Inputfiled() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <LucideCalendar />
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#b1b8be] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputMessageSet() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled />
    </div>
  );
}

export default function Form() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative size-full" data-name="form">
      <Title />
      <InputMessageSet />
    </div>
  );
}