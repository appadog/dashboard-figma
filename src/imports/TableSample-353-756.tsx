import svgPaths from "./svg-8prc8t5n99";

function LucideMinus() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_minus">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_minus">
          <path d="M2.50049 6H9.50049" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function RadioCheckAtomic() {
  return (
    <div className="bg-[#009178] content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[1.5px] border-[rgba(255,255,255,0.25)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <LucideMinus />
    </div>
  );
}

function Th1() {
  return (
    <div className="bg-[#f4f5f9] content-center flex flex-wrap gap-[8px] h-[44px] items-center justify-center overflow-clip px-[16px] py-[8px] relative rounded-[4px] shrink-0 w-[48px]" data-name="TH">
      <RadioCheckAtomic />
    </div>
  );
}

function Th2() {
  return (
    <div className="bg-[#f4f5f9] flex-[1_0_0] h-[44px] min-h-px min-w-[64px] relative rounded-[4px]" data-name="TH">
      <div className="flex flex-row items-center justify-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[8px] items-center justify-center min-w-[inherit] px-[16px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#8a949e] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
            <p className="leading-[1.5] whitespace-pre-wrap">파일명</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Th3() {
  return (
    <div className="bg-[#f4f5f9] content-center flex flex-wrap gap-[8px] h-[44px] items-center justify-center min-w-[64px] overflow-clip px-[16px] py-[8px] relative rounded-[4px] shrink-0 w-[100px]" data-name="TH">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#8a949e] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">파일종류</p>
      </div>
    </div>
  );
}

function Th4() {
  return (
    <div className="bg-[#f4f5f9] content-center flex flex-wrap gap-[8px] h-[44px] items-center justify-center min-w-[64px] overflow-clip px-[16px] py-[8px] relative rounded-[4px] shrink-0 w-[100px]" data-name="TH">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#8a949e] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">청크 수</p>
      </div>
    </div>
  );
}

function Th5() {
  return (
    <div className="bg-[#f4f5f9] content-center flex flex-wrap gap-[8px] h-[44px] items-center justify-center min-w-[64px] overflow-clip px-[16px] py-[8px] relative rounded-[4px] shrink-0 w-[100px]" data-name="TH">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#8a949e] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">생성자</p>
      </div>
    </div>
  );
}

function Th6() {
  return (
    <div className="bg-[#f4f5f9] content-center flex flex-wrap gap-[8px] h-[44px] items-center justify-center min-w-[64px] overflow-clip px-[16px] py-[8px] relative rounded-[4px] shrink-0 w-[180px]" data-name="TH">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#8a949e] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">추가 날짜</p>
      </div>
    </div>
  );
}

function Th7() {
  return (
    <div className="bg-[#f4f5f9] content-center flex flex-wrap gap-[8px] h-[44px] items-center justify-center overflow-clip px-[16px] py-[8px] relative rounded-[4px] shrink-0 w-[64px]" data-name="TH">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#8a949e] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">보기</p>
      </div>
    </div>
  );
}

function Th() {
  return (
    <div className="content-stretch flex gap-[2px] items-start overflow-clip relative shrink-0 w-full" data-name="TH">
      <Th1 />
      <Th2 />
      <Th3 />
      <Th4 />
      <Th5 />
      <Th6 />
      <Th7 />
    </div>
  );
}

function LucideCheck() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_check">
          <path d={svgPaths.p14708300} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function RadioCheckAtomic1() {
  return (
    <div className="bg-[#009178] content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[1.5px] border-[rgba(255,255,255,0.25)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <LucideCheck />
    </div>
  );
}

function Td1() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic1 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.md</p>
      </div>
    </div>
  );
}

function Td2() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame8 />
        </div>
      </div>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#eaf6ec] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#3fa654] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">MD</p>
      </div>
    </div>
  );
}

function Td3() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge />
    </div>
  );
}

function Td4() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">7</p>
      </div>
    </div>
  );
}

function Td5() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td6() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td7() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner />
    </div>
  );
}

function Td() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td1 />
        <Td2 />
        <Td3 />
        <Td4 />
        <Td5 />
        <Td6 />
        <Td7 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function RadioCheckAtomic2() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Td9() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic2 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.pdf</p>
      </div>
    </div>
  );
}

function Td10() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame />
        </div>
      </div>
    </div>
  );
}

function Badge1() {
  return (
    <div className="bg-[#fdefec] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">PDF</p>
      </div>
    </div>
  );
}

function Td11() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge1 />
    </div>
  );
}

function Td12() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">8</p>
      </div>
    </div>
  );
}

function Td13() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td14() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td15() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner1 />
    </div>
  );
}

function Td8() {
  return (
    <div className="relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td9 />
        <Td10 />
        <Td11 />
        <Td12 />
        <Td13 />
        <Td14 />
        <Td15 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function RadioCheckAtomic3() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Td17() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic3 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.pdf</p>
      </div>
    </div>
  );
}

function Td18() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame1 />
        </div>
      </div>
    </div>
  );
}

function Badge2() {
  return (
    <div className="bg-[#fdefec] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">PDF</p>
      </div>
    </div>
  );
}

function Td19() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge2 />
    </div>
  );
}

function Td20() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">3</p>
      </div>
    </div>
  );
}

function Td21() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td22() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td23() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner2 />
    </div>
  );
}

function Td16() {
  return (
    <div className="relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td17 />
        <Td18 />
        <Td19 />
        <Td20 />
        <Td21 />
        <Td22 />
        <Td23 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function RadioCheckAtomic4() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Td25() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic4 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.txt</p>
      </div>
    </div>
  );
}

function Td26() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame2 />
        </div>
      </div>
    </div>
  );
}

function Badge3() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#58616a] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">TXT</p>
      </div>
    </div>
  );
}

function Td27() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge3 />
    </div>
  );
}

function Td28() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">7</p>
      </div>
    </div>
  );
}

function Td29() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td30() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td31() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner3 />
    </div>
  );
}

function Td24() {
  return (
    <div className="relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td25 />
        <Td26 />
        <Td27 />
        <Td28 />
        <Td29 />
        <Td30 />
        <Td31 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function RadioCheckAtomic5() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Td33() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic5 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.pdf</p>
      </div>
    </div>
  );
}

function Td34() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame3 />
        </div>
      </div>
    </div>
  );
}

function Badge4() {
  return (
    <div className="bg-[#fdefec] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">PDF</p>
      </div>
    </div>
  );
}

function Td35() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge4 />
    </div>
  );
}

function Td36() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">8</p>
      </div>
    </div>
  );
}

function Td37() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td38() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td39() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner4 />
    </div>
  );
}

function Td32() {
  return (
    <div className="relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td33 />
        <Td34 />
        <Td35 />
        <Td36 />
        <Td37 />
        <Td38 />
        <Td39 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function LucideCheck1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_check">
          <path d={svgPaths.p14708300} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function RadioCheckAtomic6() {
  return (
    <div className="bg-[#009178] content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[1.5px] border-[rgba(255,255,255,0.25)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <LucideCheck1 />
    </div>
  );
}

function Td41() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic6 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.pdf</p>
      </div>
    </div>
  );
}

function Td42() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame4 />
        </div>
      </div>
    </div>
  );
}

function Badge5() {
  return (
    <div className="bg-[#fdefec] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">PDF</p>
      </div>
    </div>
  );
}

function Td43() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge5 />
    </div>
  );
}

function Td44() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">2</p>
      </div>
    </div>
  );
}

function Td45() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td46() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td47() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner5 />
    </div>
  );
}

function Td40() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td41 />
        <Td42 />
        <Td43 />
        <Td44 />
        <Td45 />
        <Td46 />
        <Td47 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function RadioCheckAtomic7() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Td49() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic7 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.md</p>
      </div>
    </div>
  );
}

function Td50() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame5 />
        </div>
      </div>
    </div>
  );
}

function Badge6() {
  return (
    <div className="bg-[#eaf6ec] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#3fa654] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">MD</p>
      </div>
    </div>
  );
}

function Td51() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge6 />
    </div>
  );
}

function Td52() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">3</p>
      </div>
    </div>
  );
}

function Td53() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td54() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td55() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner6 />
    </div>
  );
}

function Td48() {
  return (
    <div className="relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td49 />
        <Td50 />
        <Td51 />
        <Td52 />
        <Td53 />
        <Td54 />
        <Td55 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function RadioCheckAtomic8() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Td57() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic8 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.pdf</p>
      </div>
    </div>
  );
}

function Td58() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame6 />
        </div>
      </div>
    </div>
  );
}

function Badge7() {
  return (
    <div className="bg-[#fdefec] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">PDF</p>
      </div>
    </div>
  );
}

function Td59() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge7 />
    </div>
  );
}

function Td60() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">5</p>
      </div>
    </div>
  );
}

function Td61() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td62() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td63() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner7 />
    </div>
  );
}

function Td56() {
  return (
    <div className="relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td57 />
        <Td58 />
        <Td59 />
        <Td60 />
        <Td61 />
        <Td62 />
        <Td63 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function LucideCheck2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_check">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_check">
          <path d={svgPaths.p14708300} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function RadioCheckAtomic9() {
  return (
    <div className="bg-[#009178] content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[1.5px] border-[rgba(255,255,255,0.25)] border-solid inset-0 pointer-events-none rounded-[6px]" />
      <LucideCheck2 />
    </div>
  );
}

function Td65() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic9 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.pdf</p>
      </div>
    </div>
  );
}

function Td66() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame7 />
        </div>
      </div>
    </div>
  );
}

function Badge8() {
  return (
    <div className="bg-[#fdefec] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">PDF</p>
      </div>
    </div>
  );
}

function Td67() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge8 />
    </div>
  );
}

function Td68() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">4</p>
      </div>
    </div>
  );
}

function Td69() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td70() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td71() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner8 />
    </div>
  );
}

function Td64() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td65 />
        <Td66 />
        <Td67 />
        <Td68 />
        <Td69 />
        <Td70 />
        <Td71 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function RadioCheckAtomic10() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center p-[8px] relative rounded-[6px] shrink-0 size-[20px]" data-name="RadioCheck_Atomic">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[6px]" />
    </div>
  );
}

function Td73() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[48px]" data-name="TD">
      <RadioCheckAtomic10 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex flex-[1_0_0] font-['Pretendard:Medium',sans-serif] items-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap">
      <div className="flex flex-[1_0_0] flex-col justify-center min-h-px min-w-px overflow-hidden relative text-ellipsis" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">01.예금상품_01.정기예금_행복Knowhow연금예금(상품설명서)</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">.txt</p>
      </div>
    </div>
  );
}

function Td74() {
  return (
    <div className="flex-[1_0_0] min-h-[40px] min-w-px relative" data-name="TD">
      <div className="flex flex-row items-center justify-center min-h-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[inherit] px-[16px] py-[8px] relative w-full">
          <Frame9 />
        </div>
      </div>
    </div>
  );
}

function Badge9() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] content-stretch flex h-[24px] items-center justify-center px-[8px] py-[4px] relative rounded-[99px] shrink-0 w-[48px]" data-name="Badge">
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#58616a] text-[11px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] overflow-hidden">TXT</p>
      </div>
    </div>
  );
}

function Td75() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative shrink-0 w-[100px]" data-name="TD">
      <Badge9 />
    </div>
  );
}

function Td76() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">7</p>
      </div>
    </div>
  );
}

function Td77() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[100px]" data-name="TD">
      <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[#1e2124] text-[14px] text-center tracking-[-0.1px]" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5] whitespace-pre-wrap">김하나</p>
      </div>
    </div>
  );
}

function Td78() {
  return (
    <div className="content-center flex flex-wrap font-['Pretendard:Medium',sans-serif] gap-[8px] items-center justify-center leading-[0] min-h-[40px] not-italic overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] w-[180px] whitespace-nowrap" data-name="TD">
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">2025.00.00</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0" style={{ fontFeatureSettings: "\'case\'" }}>
        <p className="leading-[1.5]">00:00</p>
      </div>
    </div>
  );
}

function LucideFileSearchCorner9() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="lucide_file-search-corner">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="lucide_file-search-corner">
          <path d={svgPaths.p1862f800} id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Td79() {
  return (
    <div className="content-center flex flex-wrap gap-[4px] items-center justify-center min-h-[40px] overflow-clip px-[16px] py-[8px] relative self-stretch shrink-0 w-[64px]" data-name="TD">
      <LucideFileSearchCorner9 />
    </div>
  );
}

function Td72() {
  return (
    <div className="relative shrink-0 w-full" data-name="TD">
      <div className="content-stretch flex gap-[2px] items-start overflow-clip relative rounded-[inherit] w-full">
        <Td73 />
        <Td74 />
        <Td75 />
        <Td76 />
        <Td77 />
        <Td78 />
        <Td79 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-b border-solid inset-0 pointer-events-none" />
    </div>
  );
}

export default function TableSample() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-start relative size-full" data-name="Table_Sample">
      <Th />
      <Td />
      <Td8 />
      <Td16 />
      <Td24 />
      <Td32 />
      <Td40 />
      <Td48 />
      <Td56 />
      <Td64 />
      <Td72 />
    </div>
  );
}