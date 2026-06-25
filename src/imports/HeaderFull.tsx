import svgPaths from "./svg-anryqui1y9";

function Num() {
  return (
    <div className="bg-[#262b45] content-stretch flex h-[20px] items-center justify-center min-w-[20px] p-[4px] relative rounded-[99px] shrink-0" data-name="Num">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[11px] text-center text-white tracking-[-0.1px]">
        <p className="leading-none whitespace-pre-wrap">999+</p>
      </div>
    </div>
  );
}

function LabelNum() {
  return (
    <div className="content-stretch flex gap-[8px] items-center min-w-[80px] p-[8px] relative rounded-[4px] shrink-0" data-name="Label+Num">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#262b45] text-[14px] tracking-[-0.1px]">
        <p className="leading-[1.5] whitespace-pre-wrap">내 프롬프트</p>
      </div>
      <Num />
    </div>
  );
}

function On() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0" data-name="ON">
      <LabelNum />
    </div>
  );
}

function Num1() {
  return (
    <div className="bg-[#b1b8be] content-stretch flex h-[20px] items-center justify-center min-w-[20px] p-[4px] relative rounded-[99px] shrink-0" data-name="Num">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[11px] text-center text-white tracking-[-0.1px]">
        <p className="leading-none whitespace-pre-wrap">9,999+</p>
      </div>
    </div>
  );
}

function LabelNum1() {
  return (
    <div className="content-stretch flex gap-[8px] items-center min-w-[80px] p-[8px] relative rounded-[4px] shrink-0" data-name="Label+Num">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#b1b8be] text-[14px] tracking-[-0.1px]">
        <p className="leading-[1.5] whitespace-pre-wrap">전체 프롬프트</p>
      </div>
      <Num1 />
    </div>
  );
}

function Off() {
  return (
    <div className="content-stretch flex flex-col h-full items-start justify-center relative shrink-0" data-name="OFF">
      <LabelNum1 />
    </div>
  );
}

function TabUi() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[8px] h-full items-center min-h-px min-w-px relative" data-name="Tab UI">
      <On />
      <Off />
    </div>
  );
}

function LucideArrowUpDown() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_arrow-up-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_arrow-up-down">
          <path d="M10.5 8L8.5 10L6.5 8" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 10V2" id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 4L3.5 2L5.5 4" id="Vector_3" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 2V10" id="Vector_4" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Set1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Set">
      <LucideArrowUpDown />
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-nowrap">
        <p className="leading-[1.5] whitespace-pre">최신순</p>
      </div>
    </div>
  );
}

function LucideChevronDown() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_chevron-down">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function SelectSort() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[8px] py-0 relative rounded-[4px] shrink-0" data-name="Select_Sort">
      <Set1 />
      <LucideChevronDown />
    </div>
  );
}

function LucideGrip() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_grip">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_grip">
          <path d={svgPaths.p6cfc780} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p1b4a7280} id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p29e1c700} id="Vector_3" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p188b9f0} id="Vector_4" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p271343f2} id="Vector_5" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p1f96f380} id="Vector_6" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p1c6d7100} id="Vector_7" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p2b96e800} id="Vector_8" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p15192c00} id="Vector_9" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Set2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="Set">
      <LucideGrip />
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-nowrap">
        <p className="leading-[1.5] whitespace-pre">10개</p>
      </div>
    </div>
  );
}

function LucideChevronDown1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_chevron-down">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function SelectSort1() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-center px-[8px] py-0 relative rounded-[4px] shrink-0" data-name="Select_Sort">
      <Set2 />
      <LucideChevronDown1 />
    </div>
  );
}

function LucideX() {
  return (
    <div className="relative size-[16px]" data-name="lucide_x">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_x">
          <path d="M12 4L4 12" id="Vector" stroke="var(--stroke-0, #464C53)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 4L12 12" id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function BtnClose() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-[2px] relative rounded-[99px] shrink-0 size-[32px]" data-name="Btn_Close">
      <div aria-hidden="true" className="absolute border border-[#e6e8ea] border-solid inset-0 pointer-events-none rounded-[99px]" />
      <div className="flex items-center justify-center relative shrink-0">
        <div className="flex-none rotate-[180deg]">
          <LucideX />
        </div>
      </div>
    </div>
  );
}

function WrapSelect() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Wrap_Select">
      <SelectSort />
      <SelectSort1 />
      <BtnClose />
    </div>
  );
}

function SearchSet() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Search set">
      <div className="flex flex-[1_0_0] flex-row items-center self-stretch">
        <TabUi />
      </div>
      <WrapSelect />
    </div>
  );
}

function LucideSearch() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_search">
          <path d="M10.5 10.5L8.33 8.33" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p1c92f080} id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function TextinputMotion() {
  return (
    <div className="absolute h-[14px] left-0 top-[3px] w-px" data-name="textinput-motion">
      <div className="absolute bg-[#1e2124] inset-0 rounded-[1px]" />
    </div>
  );
}

function Input() {
  return (
    <div className="content-stretch flex flex-[1_0_0] items-center min-h-px min-w-px relative" data-name="input">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#b1b8be] text-[12px] tracking-[-0.1px]">
        <p className="leading-[1.5] whitespace-pre-wrap">검색어를 입력해주세요.</p>
      </div>
      <TextinputMotion />
    </div>
  );
}

function Frame() {
  return (
    <div className="bg-white flex-[1_0_0] h-full min-h-px min-w-px relative rounded-bl-[8px] rounded-tl-[8px]">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4px] items-center px-[12px] py-0 relative size-full">
          <LucideSearch />
          <Input />
        </div>
      </div>
    </div>
  );
}

function SearchInput() {
  return (
    <div className="bg-[#f4f5f9] h-[36px] relative rounded-[99px] shrink-0 w-full" data-name="search input">
      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] size-full">
        <Frame />
      </div>
      <div aria-hidden="true" className="absolute border border-[#009178] border-solid inset-0 pointer-events-none rounded-[99px]" />
    </div>
  );
}

function LucideTag() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_tag">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_120_1025)" id="lucide_tag">
          <path d={svgPaths.p840f880} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p1c722400} fill="var(--fill-0, #6D7882)" id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_120_1025">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Set4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Set">
      <LucideTag />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px]">
        <p className="leading-[1.5] whitespace-pre-wrap">전체</p>
      </div>
    </div>
  );
}

function LucideChevronDown2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_chevron-down">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #464C53)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function SelectDate() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[100px] overflow-clip px-[8px] py-0 relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[100px]" data-name="Select_Date">
      <Set4 />
      <LucideChevronDown2 />
    </div>
  );
}

function LucideHourglass() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_hourglass">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_hourglass">
          <path d="M2.5 11H9.5" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M2.5 1H9.5" id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p1d45fbc0} id="Vector_3" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3bc64180} id="Vector_4" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Set5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Set">
      <LucideHourglass />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px]">
        <p className="leading-[1.5] whitespace-pre-wrap">전체</p>
      </div>
    </div>
  );
}

function LucideChevronDown3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_chevron-down">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function SelectDate1() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[100px] overflow-clip px-[8px] py-0 relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[100px]" data-name="Select_Date">
      <Set5 />
      <LucideChevronDown3 />
    </div>
  );
}

function LucideSettings() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_settings-2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_settings-2">
          <path d="M7 8.5H2.5" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 3.5H5" id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.pe801500} id="Vector_3" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3d5bac80} id="Vector_4" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Set6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Set">
      <LucideSettings />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px]">
        <p className="leading-[1.5] whitespace-pre-wrap">전체</p>
      </div>
    </div>
  );
}

function LucideChevronDown4() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_chevron-down">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function SelectDate2() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-center min-w-[100px] overflow-clip px-[8px] py-0 relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[100px]" data-name="Select_Date">
      <Set6 />
      <LucideChevronDown4 />
    </div>
  );
}

function Selected() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="selected">
      <SelectDate />
      <SelectDate1 />
      <SelectDate2 />
    </div>
  );
}

function Divide() {
  return (
    <div className="h-full relative shrink-0 w-[16px]" data-name="divide">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 32">
        <g id="divide">
          <path d="M8 4V28" id="Vector 373" stroke="var(--stroke-0, #E6E8EA)" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}

function LucideClock() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_clock-3">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_120_1056)" id="lucide_clock-3">
          <path d="M6 3V6H8" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p3e7757b0} id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_120_1056">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Set7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-px relative" data-name="Set">
      <LucideClock />
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px]">
        <p className="leading-[1.5] whitespace-pre-wrap">전체</p>
      </div>
    </div>
  );
}

function LucideChevronDown5() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_chevron-down">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_chevron-down">
          <path d="M3 4.5L6 7.5L9 4.5" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function SelectDate3() {
  return (
    <div className="bg-white content-stretch flex gap-[8px] h-[32px] items-center justify-center overflow-clip px-[8px] py-0 relative rounded-tl-[4px] rounded-tr-[4px] shrink-0 w-[112px]" data-name="Select_Date">
      <Set7 />
      <LucideChevronDown5 />
    </div>
  );
}

function LucdeiCalendarCheck() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucdei_calendar-check-2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucdei_calendar-check-2">
          <path d="M4 1V3" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 1V3" id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p44daf00} id="Vector_3" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 5H10.5" id="Vector_4" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 10L9 11L11 9" id="Vector_5" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Num2() {
  return (
    <div className="bg-[#f4f5f9] h-[32px] relative rounded-[4px] shrink-0 w-[128px]" data-name="Num">
      <div className="content-stretch flex gap-[4px] items-center overflow-clip px-[8px] py-[4px] relative rounded-[inherit] size-full">
        <LucdeiCalendarCheck />
        <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b1b8be] text-[12px] tracking-[-0.1px] whitespace-nowrap">
          <p className="leading-[1.5] whitespace-pre">시작일</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#cdd1d5] border-solid inset-0 pointer-events-none rounded-[4px]" />
    </div>
  );
}

function LucdeiCalendarCheck1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucdei_calendar-check-2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucdei_calendar-check-2">
          <path d="M4 1V3" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
          <path d="M8 1V3" id="Vector_2" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p44daf00} id="Vector_3" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M1.5 5H10.5" id="Vector_4" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8 10L9 11L11 9" id="Vector_5" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Num3() {
  return (
    <div className="bg-[#f4f5f9] content-stretch flex gap-[4px] h-[32px] items-center px-[8px] py-[4px] relative rounded-[4px] shrink-0 w-[128px]" data-name="Num">
      <div aria-hidden="true" className="absolute border border-[#cdd1d5] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <LucdeiCalendarCheck1 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#b1b8be] text-[12px] tracking-[-0.1px] whitespace-nowrap">
        <p className="leading-[1.5] whitespace-pre">종료일</p>
      </div>
    </div>
  );
}

function Inputs() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0" data-name="inputs">
      <Num2 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-nowrap">
        <p className="leading-[1.5] whitespace-pre">~</p>
      </div>
      <Num3 />
    </div>
  );
}

function WrapSelectDate() {
  return (
    <div className="content-stretch flex gap-[8px] h-[32px] items-center relative shrink-0 w-[388px]" data-name="Wrap_select-date">
      <SelectDate3 />
      <Inputs />
    </div>
  );
}

function Set3() {
  return (
    <div className="content-stretch flex items-center relative self-stretch shrink-0 w-[720px]" data-name="set">
      <Selected />
      <Divide />
      <WrapSelectDate />
    </div>
  );
}

function LucideSearch1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_search">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_search">
          <path d="M14 14L11.1067 11.1067" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d={svgPaths.p107a080} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#262b45] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[32px]" data-name="Button">
      <LucideSearch1 />
    </div>
  );
}

function Filters() {
  return (
    <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-name="filters">
      <Set3 />
      <Button />
    </div>
  );
}

function Set() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-h-px min-w-px relative" data-name="Set">
      <SearchSet />
      <SearchInput />
      <Filters />
    </div>
  );
}

export default function HeaderFull() {
  return (
    <div className="bg-white relative rounded-[8px] size-full" data-name="Header_Full">
      <div className="content-stretch flex items-start overflow-clip pb-[16px] pt-[12px] px-[16px] relative rounded-[inherit] size-full">
        <Set />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e6e8ea] border-solid inset-0 pointer-events-none rounded-[8px] shadow-[0px_-2px_4px_0px_rgba(0,0,0,0.04),2px_4px_12px_0px_rgba(0,0,0,0.12)]" />
    </div>
  );
}