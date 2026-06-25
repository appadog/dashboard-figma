import svgPaths from "./svg-h22woqnkao";

function TotalNumArea() {
  return (
    <div className="content-stretch flex flex-[1_0_0] gap-[4px] items-center min-h-px min-w-[160px] relative" data-name="total num area">
      <p className="font-['Pretendard:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[0px] text-[12px] text-black" style={{ fontFeatureSettings: "'case'" }}>
        <span className="leading-[1.5]">{`전체 `}</span>
        <span className="font-['Pretendard:Bold',sans-serif] leading-[1.5]" style={{ fontFeatureSettings: "'case'" }}>
          9,999
        </span>
        <span className="leading-[1.5] text-[#8c8c8c]">건</span>
      </p>
      <div className="bg-[#bfbfbf] h-[12px] shrink-0 w-px" data-name="divide_line" />
      <p className="font-['Pretendard:Regular',sans-serif] leading-[0] not-italic relative shrink-0 text-[0px] text-[12px] text-black" style={{ fontFeatureSettings: "'case'" }}>
        <span className="leading-[1.5]">{`현재 페이지 `}</span>
        <span className="font-['Pretendard:Bold',sans-serif] leading-[1.5]" style={{ fontFeatureSettings: "'case'" }}>
          1
        </span>
        <span className="leading-[1.5] text-[#8c8c8c]">/99</span>
      </p>
    </div>
  );
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_472_1476)" id="icon">
          <path d={svgPaths.p3e7757b0} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 6H8" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 4V8" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_472_1476">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#262b45] content-stretch flex gap-[4px] h-[28px] items-center max-h-[28px] px-[12px] relative rounded-[4px] shrink-0" data-name="button">
      <Icon />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">신규 등록</p>
      </div>
    </div>
  );
}

function ButtonSet() {
  return (
    <div className="content-stretch flex items-center relative rounded-[4px] shrink-0" data-name="button set">
      <Button />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_472_1901)" id="icon">
          <path d="M6 7.5V1.5" id="Vector" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p2752e200} id="Vector_2" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M3.5 5L6 7.5L8.5 5" id="Vector_3" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
        <defs>
          <clipPath id="clip0_472_1901">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] h-[28px] items-center max-h-[28px] pl-[8px] pr-[12px] relative rounded-[4px] shrink-0" data-name="button">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[1.25px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Icon1 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#454545] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">다운로드</p>
      </div>
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_472_1562)" id="icon">
          <path d={svgPaths.p16816e80} id="Vector" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M4.5 1.5V10.5" id="Vector_2" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d="M7.5 1.5V10.5" id="Vector_3" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
        <defs>
          <clipPath id="clip0_472_1562">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="bg-white content-stretch flex gap-[4px] h-[28px] items-center max-h-[28px] pl-[8px] pr-[12px] relative rounded-[4px] shrink-0" data-name="button">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-[1.25px] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <Icon2 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#454545] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">칼럼 조정</p>
      </div>
    </div>
  );
}

function TableControlSet() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-name="table control set">
      <Button1 />
      <Button2 />
    </div>
  );
}

function UiArea() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0" data-name="ui area">
      <ButtonSet />
      <div className="bg-[#bfbfbf] h-[20px] shrink-0 w-px" data-name="divide_line" />
      <TableControlSet />
    </div>
  );
}

function TableTopUi() {
  return (
    <div className="content-center flex flex-wrap gap-[8px] items-center justify-between relative rounded-[4px] shrink-0 w-full" data-name="table top ui">
      <TotalNumArea />
      <UiArea />
    </div>
  );
}

function CheckBox() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableHeader() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <CheckBox />
        </div>
      </div>
    </div>
  );
}

function CheckBox1() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox1 />
        </div>
      </div>
    </div>
  );
}

function CheckBox2() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell1() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox2 />
        </div>
      </div>
    </div>
  );
}

function CheckBox3() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell2() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox3 />
        </div>
      </div>
    </div>
  );
}

function CheckBox4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="check-box">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g filter="url(#filter0_ii_472_1987)" id="check-box">
          <rect fill="var(--fill-0, #009178)" height="16" rx="3" width="16" />
          <path clipRule="evenodd" d={svgPaths.pc724d00} fill="var(--fill-0, white)" fillRule="evenodd" id="Shape" />
        </g>
        <defs>
          <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="17" id="filter0_ii_472_1987" width="16" x="0" y="-1">
            <feFlood floodOpacity="0" result="BackgroundImageFix" />
            <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
            <feMorphology in="SourceAlpha" operator="erode" radius="1" result="effect1_innerShadow_472_1987" />
            <feOffset />
            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0862745 0 0 0 0 0.101961 0 0 0 0.2 0" />
            <feBlend in2="shape" mode="normal" result="effect1_innerShadow_472_1987" />
            <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
            <feOffset dy="-1" />
            <feGaussianBlur stdDeviation="0.5" />
            <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
            <feColorMatrix type="matrix" values="0 0 0 0 0.0627451 0 0 0 0 0.0862745 0 0 0 0 0.101961 0 0 0 0.1 0" />
            <feBlend in2="effect1_innerShadow_472_1987" mode="normal" result="effect2_innerShadow_472_1987" />
          </filter>
        </defs>
      </svg>
    </div>
  );
}

function TableCell3() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox4 />
        </div>
      </div>
    </div>
  );
}

function CheckBox5() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell4() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox5 />
        </div>
      </div>
    </div>
  );
}

function CheckBox6() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell5() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox6 />
        </div>
      </div>
    </div>
  );
}

function CheckBox7() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell6() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox7 />
        </div>
      </div>
    </div>
  );
}

function CheckBox8() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell7() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox8 />
        </div>
      </div>
    </div>
  );
}

function CheckBox9() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell8() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox9 />
        </div>
      </div>
    </div>
  );
}

function CheckBox10() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell9() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox10 />
        </div>
      </div>
    </div>
  );
}

function CheckBox11() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell10() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox11 />
        </div>
      </div>
    </div>
  );
}

function CheckBox12() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell11() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox12 />
        </div>
      </div>
    </div>
  );
}

function CheckBox13() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell12() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox13 />
        </div>
      </div>
    </div>
  );
}

function CheckBox14() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell13() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox14 />
        </div>
      </div>
    </div>
  );
}

function CheckBox15() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell14() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox15 />
        </div>
      </div>
    </div>
  );
}

function CheckBox16() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell15() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox16 />
        </div>
      </div>
    </div>
  );
}

function CheckBox17() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell16() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox17 />
        </div>
      </div>
    </div>
  );
}

function CheckBox18() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell17() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox18 />
        </div>
      </div>
    </div>
  );
}

function CheckBox19() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell18() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox19 />
        </div>
      </div>
    </div>
  );
}

function CheckBox20() {
  return (
    <div className="bg-white relative rounded-[3px] shrink-0 size-[16px]" data-name="check-box">
      <div className="absolute inset-0 pointer-events-none rounded-[inherit] shadow-[inset_0px_-1px_1px_0px_rgba(16,22,26,0.1),inset_0px_0px_0px_1px_rgba(16,22,26,0.2)]" />
    </div>
  );
}

function TableCell19() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <CheckBox20 />
        </div>
      </div>
    </div>
  );
}

function TableColumn() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="table-column">
      <TableHeader />
      <TableCell />
      <TableCell1 />
      <TableCell2 />
      <TableCell3 />
      <TableCell4 />
      <TableCell5 />
      <TableCell6 />
      <TableCell7 />
      <TableCell8 />
      <TableCell9 />
      <TableCell10 />
      <TableCell11 />
      <TableCell12 />
      <TableCell13 />
      <TableCell14 />
      <TableCell15 />
      <TableCell16 />
      <TableCell17 />
      <TableCell18 />
      <TableCell19 />
    </div>
  );
}

function TableHeader1() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[12px] text-black text-center">
            <p className="leading-[1.5] whitespace-pre-wrap">순번</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell20() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">1000</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell21() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">999</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell22() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">998</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell23() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">997</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell24() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">996</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell25() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">995</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell26() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">994</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell27() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">993</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell28() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">992</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell29() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">991</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell30() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">990</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell31() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">989</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell32() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">988</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell33() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">987</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell34() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">986</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell35() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">985</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell36() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">984</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell37() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">983</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell38() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">982</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell39() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">981</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumn1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[56px]" data-name="table-column">
      <TableHeader1 />
      <TableCell20 />
      <TableCell21 />
      <TableCell22 />
      <TableCell23 />
      <TableCell24 />
      <TableCell25 />
      <TableCell26 />
      <TableCell27 />
      <TableCell28 />
      <TableCell29 />
      <TableCell30 />
      <TableCell31 />
      <TableCell32 />
      <TableCell33 />
      <TableCell34 />
      <TableCell35 />
      <TableCell36 />
      <TableCell37 />
      <TableCell38 />
      <TableCell39 />
    </div>
  );
}

function TableHeader2() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[12px] text-black text-center">
            <p className="leading-[1.5] whitespace-pre-wrap">회원 상태</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell40() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge />
        </div>
      </div>
    </div>
  );
}

function Badge1() {
  return (
    <div className="bg-[#fff8e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#d99c1f] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">휴면</p>
      </div>
    </div>
  );
}

function TableCell41() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge1 />
        </div>
      </div>
    </div>
  );
}

function Badge2() {
  return (
    <div className="bg-[#fdefec] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#de3412] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">삭제</p>
      </div>
    </div>
  );
}

function TableCell42() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge2 />
        </div>
      </div>
    </div>
  );
}

function Badge3() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell43() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge3 />
        </div>
      </div>
    </div>
  );
}

function Badge4() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell44() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge4 />
        </div>
      </div>
    </div>
  );
}

function Badge5() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell45() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge5 />
        </div>
      </div>
    </div>
  );
}

function Badge6() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell46() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge6 />
        </div>
      </div>
    </div>
  );
}

function Badge7() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell47() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge7 />
        </div>
      </div>
    </div>
  );
}

function Badge8() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell48() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge8 />
        </div>
      </div>
    </div>
  );
}

function Badge9() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell49() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge9 />
        </div>
      </div>
    </div>
  );
}

function Badge10() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell50() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge10 />
        </div>
      </div>
    </div>
  );
}

function Badge11() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell51() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge11 />
        </div>
      </div>
    </div>
  );
}

function Badge12() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell52() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge12 />
        </div>
      </div>
    </div>
  );
}

function Badge13() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell53() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge13 />
        </div>
      </div>
    </div>
  );
}

function Badge14() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell54() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge14 />
        </div>
      </div>
    </div>
  );
}

function Badge15() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell55() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge15 />
        </div>
      </div>
    </div>
  );
}

function Badge16() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell56() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge16 />
        </div>
      </div>
    </div>
  );
}

function Badge17() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell57() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge17 />
        </div>
      </div>
    </div>
  );
}

function Badge18() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell58() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge18 />
        </div>
      </div>
    </div>
  );
}

function Badge19() {
  return (
    <div className="bg-[#e6f3e9] content-stretch flex h-[24px] items-center justify-center max-h-[24px] px-[8px] relative rounded-[4px] shrink-0" data-name="badge">
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#008a1e] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">정상</p>
      </div>
    </div>
  );
}

function TableCell59() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <Badge19 />
        </div>
      </div>
    </div>
  );
}

function TableColumn2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[72px]" data-name="table-column">
      <TableHeader2 />
      <TableCell40 />
      <TableCell41 />
      <TableCell42 />
      <TableCell43 />
      <TableCell44 />
      <TableCell45 />
      <TableCell46 />
      <TableCell47 />
      <TableCell48 />
      <TableCell49 />
      <TableCell50 />
      <TableCell51 />
      <TableCell52 />
      <TableCell53 />
      <TableCell54 />
      <TableCell55 />
      <TableCell56 />
      <TableCell57 />
      <TableCell58 />
      <TableCell59 />
    </div>
  );
}

function TableHeader3() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[12px] text-black text-center">
            <p className="leading-[1.5] whitespace-pre-wrap">이름</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell60() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell61() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell62() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell63() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell64() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell65() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell66() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell67() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell68() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell69() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell70() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell71() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell72() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell73() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell74() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell75() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell76() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell77() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell78() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell79() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">김하나</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumn3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[64px]" data-name="table-column">
      <TableHeader3 />
      <TableCell60 />
      <TableCell61 />
      <TableCell62 />
      <TableCell63 />
      <TableCell64 />
      <TableCell65 />
      <TableCell66 />
      <TableCell67 />
      <TableCell68 />
      <TableCell69 />
      <TableCell70 />
      <TableCell71 />
      <TableCell72 />
      <TableCell73 />
      <TableCell74 />
      <TableCell75 />
      <TableCell76 />
      <TableCell77 />
      <TableCell78 />
      <TableCell79 />
    </div>
  );
}

function TableHeader4() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[12px] text-black text-center">
            <p className="leading-[1.5] whitespace-pre-wrap">사번</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell80() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell81() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell82() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell83() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell84() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell85() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell86() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell87() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell88() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell89() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell90() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell91() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell92() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell93() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell94() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell95() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell96() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell97() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell98() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell99() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">710411</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumn4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[64px]" data-name="table-column">
      <TableHeader4 />
      <TableCell80 />
      <TableCell81 />
      <TableCell82 />
      <TableCell83 />
      <TableCell84 />
      <TableCell85 />
      <TableCell86 />
      <TableCell87 />
      <TableCell88 />
      <TableCell89 />
      <TableCell90 />
      <TableCell91 />
      <TableCell92 />
      <TableCell93 />
      <TableCell94 />
      <TableCell95 />
      <TableCell96 />
      <TableCell97 />
      <TableCell98 />
      <TableCell99 />
    </div>
  );
}

function TableHeader5() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[12px] text-black text-center">
            <p className="leading-[1.5] whitespace-pre-wrap">휴대폰 번호</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell100() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell101() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell102() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell103() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell104() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell105() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell106() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell107() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell108() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell109() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell110() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell111() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell112() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell113() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell114() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell115() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell116() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell117() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell118() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell119() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">010-****-1234</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumn5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[110px]" data-name="table-column">
      <TableHeader5 />
      <TableCell100 />
      <TableCell101 />
      <TableCell102 />
      <TableCell103 />
      <TableCell104 />
      <TableCell105 />
      <TableCell106 />
      <TableCell107 />
      <TableCell108 />
      <TableCell109 />
      <TableCell110 />
      <TableCell111 />
      <TableCell112 />
      <TableCell113 />
      <TableCell114 />
      <TableCell115 />
      <TableCell116 />
      <TableCell117 />
      <TableCell118 />
      <TableCell119 />
    </div>
  );
}

function TableHeader6() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[12px] text-black text-center">
            <p className="leading-[1.5] whitespace-pre-wrap">소속사</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell120() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell121() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell122() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell123() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell124() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell125() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell126() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell127() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell128() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell129() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell130() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell131() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell132() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell133() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell134() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell135() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell136() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell137() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell138() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell139() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">하나은행신반포금융</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumn6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="table-column">
      <TableHeader6 />
      <TableCell120 />
      <TableCell121 />
      <TableCell122 />
      <TableCell123 />
      <TableCell124 />
      <TableCell125 />
      <TableCell126 />
      <TableCell127 />
      <TableCell128 />
      <TableCell129 />
      <TableCell130 />
      <TableCell131 />
      <TableCell132 />
      <TableCell133 />
      <TableCell134 />
      <TableCell135 />
      <TableCell136 />
      <TableCell137 />
      <TableCell138 />
      <TableCell139 />
    </div>
  );
}

function TableHeader7() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[12px] text-black text-center">
            <p className="leading-[1.5] whitespace-pre-wrap">소속부서</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell140() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell141() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell142() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell143() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell144() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell145() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell146() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell147() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell148() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell149() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell150() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell151() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell152() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell153() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell154() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell155() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell156() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell157() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell158() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell159() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">창구영업팀</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumn7() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="table-column">
      <TableHeader7 />
      <TableCell140 />
      <TableCell141 />
      <TableCell142 />
      <TableCell143 />
      <TableCell144 />
      <TableCell145 />
      <TableCell146 />
      <TableCell147 />
      <TableCell148 />
      <TableCell149 />
      <TableCell150 />
      <TableCell151 />
      <TableCell152 />
      <TableCell153 />
      <TableCell154 />
      <TableCell155 />
      <TableCell156 />
      <TableCell157 />
      <TableCell158 />
      <TableCell159 />
    </div>
  );
}

function TableHeader8() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[12px] text-black text-center">
            <p className="leading-[1.5] whitespace-pre-wrap">가입일시</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell160() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell161() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell162() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell163() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell164() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell165() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell166() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell167() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell168() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell169() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell170() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell171() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell172() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell173() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell174() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell175() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell176() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell177() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell178() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell179() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">2025.12.31 08:00:30</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumn8() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="table-column">
      <TableHeader8 />
      <TableCell160 />
      <TableCell161 />
      <TableCell162 />
      <TableCell163 />
      <TableCell164 />
      <TableCell165 />
      <TableCell166 />
      <TableCell167 />
      <TableCell168 />
      <TableCell169 />
      <TableCell170 />
      <TableCell171 />
      <TableCell172 />
      <TableCell173 />
      <TableCell174 />
      <TableCell175 />
      <TableCell176 />
      <TableCell177 />
      <TableCell178 />
      <TableCell179 />
    </div>
  );
}

function TableHeader9() {
  return (
    <div className="bg-[#f5f5f5] h-[36px] relative shrink-0 w-full" data-name="table-header">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic relative text-[12px] text-black text-center">
            <p className="leading-[1.5] whitespace-pre-wrap">로그인 실패 횟수</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell180() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">1</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell181() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">9</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell182() {
  return (
    <div className="bg-[rgba(0,0,0,0.03)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell183() {
  return (
    <div className="bg-[rgba(0,0,0,0.05)] h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell184() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell185() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell186() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell187() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell188() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell189() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell190() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell191() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell192() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell193() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell194() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell195() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell196() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell197() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell198() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-[#d9d9d9] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableCell199() {
  return (
    <div className="bg-white h-[36px] relative shrink-0 w-full" data-name="table-cell">
      <div aria-hidden="true" className="absolute border-0 border-[#d9d9d9] border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center p-[12px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[12px] text-black text-center text-ellipsis whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">0</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TableColumn9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[110px]" data-name="table-column">
      <TableHeader9 />
      <TableCell180 />
      <TableCell181 />
      <TableCell182 />
      <TableCell183 />
      <TableCell184 />
      <TableCell185 />
      <TableCell186 />
      <TableCell187 />
      <TableCell188 />
      <TableCell189 />
      <TableCell190 />
      <TableCell191 />
      <TableCell192 />
      <TableCell193 />
      <TableCell194 />
      <TableCell195 />
      <TableCell196 />
      <TableCell197 />
      <TableCell198 />
      <TableCell199 />
    </div>
  );
}

function Scroll() {
  return (
    <div className="absolute h-[576px] right-px shadow-[0px_0px_2px_0px_rgba(0,0,0,0.08)] top-[37px] w-[8px]" data-name="Scroll">
      <div className="-translate-x-1/2 absolute bg-[rgba(0,0,0,0.5)] h-[440px] left-1/2 rounded-[13px] top-[2px] w-[4px]" data-name="Element" />
    </div>
  );
}

function Table() {
  return (
    <div className="relative shrink-0 w-full" data-name="table">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start p-px relative w-full">
          <TableColumn />
          <TableColumn1 />
          <TableColumn2 />
          <TableColumn3 />
          <TableColumn4 />
          <TableColumn5 />
          <TableColumn6 />
          <TableColumn7 />
          <TableColumn8 />
          <TableColumn9 />
          <Scroll />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function TableSet() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="table set">
      <TableTopUi />
      <Table />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon">
          <path d={svgPaths.p6153ec0} id="Vector" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p29881d00} id="Vector_2" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[40px] shrink-0 size-[24px]">
      <Icon3 />
    </div>
  );
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon">
          <path d="M10 12L6 8L10 4" id="Vector" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[40px] shrink-0 size-[24px]">
      <Icon4 />
    </div>
  );
}

function Frame7() {
  return (
    <div className="bg-[#141414] content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">1</p>
      </div>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">2</p>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">3</p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">4</p>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">5</p>
      </div>
    </div>
  );
}

function Frame11() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">6</p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">7</p>
      </div>
    </div>
  );
}

function Frame13() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">8</p>
      </div>
    </div>
  );
}

function Frame14() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">9</p>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">10</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">...</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="content-stretch flex items-center justify-center relative rounded-[40px] shrink-0 size-[24px]">
      <div className="flex flex-col font-['Pretendard:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#8c8c8c] text-[12px] text-center whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">99</p>
      </div>
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon">
          <path d="M6 12L10 8L6 4" id="Vector" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[40px] shrink-0 size-[24px]">
      <Icon5 />
    </div>
  );
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="icon">
          <path d={svgPaths.p1ab7c740} id="Vector" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
          <path d={svgPaths.p30c11e00} id="Vector_2" stroke="var(--stroke-0, #8C8C8C)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" />
        </g>
      </svg>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[40px] shrink-0 size-[24px]">
      <Icon6 />
    </div>
  );
}

function Pagination() {
  return (
    <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-full" data-name="pagination">
      <Frame3 />
      <Frame4 />
      <Frame7 />
      <Frame />
      <Frame1 />
      <Frame8 />
      <Frame9 />
      <Frame11 />
      <Frame12 />
      <Frame13 />
      <Frame14 />
      <Frame15 />
      <Frame2 />
      <Frame10 />
      <Frame6 />
      <Frame5 />
    </div>
  );
}

export default function TableUi() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative size-full" data-name="table UI">
      <TableSet />
      <Pagination />
    </div>
  );
}