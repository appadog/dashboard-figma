function Header() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Style</p>
      </div>
    </div>
  );
}

function Section() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[24px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">XLarge</p>
      </div>
    </div>
  );
}

function Section1() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[20px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">Large</p>
      </div>
    </div>
  );
}

function Section2() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[18px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">Medium</p>
      </div>
    </div>
  );
}

function Section3() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">Small</p>
      </div>
    </div>
  );
}

function Section4() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">XSmall</p>
      </div>
    </div>
  );
}

function Style() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[320px]" data-name="Style">
      <Header />
      <Section />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
    </div>
  );
}

function Header1() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Roll</p>
      </div>
    </div>
  );
}

function Section5() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[24px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">페이지 단위의 섹션, 타이틀 요소, 주요 주제(거버닝)에 사용</p>
      </div>
    </div>
  );
}

function Section6() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[20px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">페이지의 전체 콘텐츠의 섹션 단위의 구분을 위한 타이틀 요소로 사용</p>
      </div>
    </div>
  );
}

function Section7() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[18px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">콘텐츠 단위의 세부 섹션을 구분하는 타이틀 요소로 사용</p>
      </div>
    </div>
  );
}

function Section8() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">본문 및 콘텐츠의 타이틀 요소에 사용</p>
      </div>
    </div>
  );
}

function Section9() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">부가 정보나 보조 설명, 약관 등의 정보 내에서 타이틀 요소가 필요할 시 사용</p>
      </div>
    </div>
  );
}

function Roll() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[820px]" data-name="Roll">
      <Header1 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
    </div>
  );
}

function Header2() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Size</p>
      </div>
    </div>
  );
}

function Section10() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[24px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">24</p>
      </div>
    </div>
  );
}

function Section11() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[20px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">20</p>
      </div>
    </div>
  );
}

function Section12() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[18px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">18</p>
      </div>
    </div>
  );
}

function Section13() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">16</p>
      </div>
    </div>
  );
}

function Section14() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">14</p>
      </div>
    </div>
  );
}

function Size() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="size">
      <Header2 />
      <Section10 />
      <Section11 />
      <Section12 />
      <Section13 />
      <Section14 />
    </div>
  );
}

function Header3() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">{`Weight `}</p>
      </div>
    </div>
  );
}

function Section15() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[24px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
    </div>
  );
}

function Section16() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[20px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
    </div>
  );
}

function Section17() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[18px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
    </div>
  );
}

function Section18() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
    </div>
  );
}

function Section19() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
    </div>
  );
}

function Weight() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Weight">
      <Header3 />
      <Section15 />
      <Section16 />
      <Section17 />
      <Section18 />
      <Section19 />
    </div>
  );
}

function Header4() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Line-height</p>
      </div>
    </div>
  );
}

function Section20() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[24px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function Section21() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[20px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function Section22() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[18px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function Section23() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function Section24() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function LineHeight() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="Line height">
      <Header4 />
      <Section20 />
      <Section21 />
      <Section22 />
      <Section23 />
      <Section24 />
    </div>
  );
}

function Header5() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Letter spacing</p>
      </div>
    </div>
  );
}

function Section25() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[24px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function Section26() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[20px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function Section27() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[18px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function Section28() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function Section29() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function LetterSpacing() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[300px]" data-name="Letter spacing">
      <Header5 />
      <Section25 />
      <Section26 />
      <Section27 />
      <Section28 />
      <Section29 />
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[2426px]" data-name="List">
      <Style />
      <Roll />
      <Size />
      <Weight />
      <LineHeight />
      <LetterSpacing />
    </div>
  );
}

function Li() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-name="li">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Pretendard:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[#1e2124] text-[32px] tracking-[-0.64px] underline">Heading</p>
      <List />
    </div>
  );
}

function Header6() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Style</p>
      </div>
    </div>
  );
}

function Section30() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">Large</p>
      </div>
    </div>
  );
}

function Section31() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">Medium</p>
      </div>
    </div>
  );
}

function Section32() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">Small</p>
      </div>
    </div>
  );
}

function Style1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[320px]" data-name="Style">
      <Header6 />
      <Section30 />
      <Section31 />
      <Section32 />
    </div>
  );
}

function Header7() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Roll</p>
      </div>
    </div>
  );
}

function Section33() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">전체 글에 대한 주요 정보를 전달할 때 사용</p>
      </div>
    </div>
  );
}

function Section34() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">본문 텍스트에 사용되는 기본 크기로 전체 요소에 사용</p>
      </div>
    </div>
  );
}

function Section35() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">중요도가 낮거나 부가적인 설명 문구에 사용되며, 작은 크기로 가독성에 주의하여 사용한다.</p>
      </div>
    </div>
  );
}

function Roll1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[820px]" data-name="Roll">
      <Header7 />
      <Section33 />
      <Section34 />
      <Section35 />
    </div>
  );
}

function Header8() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Size</p>
      </div>
    </div>
  );
}

function Section36() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">16</p>
      </div>
    </div>
  );
}

function Section37() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">14</p>
      </div>
    </div>
  );
}

function Section38() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">12</p>
      </div>
    </div>
  );
}

function Size1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="size">
      <Header8 />
      <Section36 />
      <Section37 />
      <Section38 />
    </div>
  );
}

function Header9() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">{`Weight `}</p>
      </div>
    </div>
  );
}

function Section39() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">SB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">M</p>
      </div>
    </div>
  );
}

function Section40() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">SB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">M</p>
      </div>
    </div>
  );
}

function Section41() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">SB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">M</p>
      </div>
    </div>
  );
}

function Weight1() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Weight">
      <Header9 />
      <Section39 />
      <Section40 />
      <Section41 />
    </div>
  );
}

function Header10() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Line-height</p>
      </div>
    </div>
  );
}

function Section42() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function Section43() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function Section44() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function LineHeight1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="Line height">
      <Header10 />
      <Section42 />
      <Section43 />
      <Section44 />
    </div>
  );
}

function Header11() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Letter spacing</p>
      </div>
    </div>
  );
}

function Section45() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function Section46() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function Section47() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function LetterSpacing1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[300px]" data-name="Letter spacing">
      <Header11 />
      <Section45 />
      <Section46 />
      <Section47 />
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[2426px]" data-name="List">
      <Style1 />
      <Roll1 />
      <Size1 />
      <Weight1 />
      <LineHeight1 />
      <LetterSpacing1 />
    </div>
  );
}

function Li1() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-name="li">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Pretendard:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[#1e2124] text-[32px] tracking-[-0.64px] underline">Body</p>
      <List1 />
    </div>
  );
}

function Header12() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Style</p>
      </div>
    </div>
  );
}

function Section48() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">Large</p>
      </div>
    </div>
  );
}

function Section49() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">Medium</p>
      </div>
    </div>
  );
}

function Section50() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">Small</p>
      </div>
    </div>
  );
}

function Style2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[320px]" data-name="Style">
      <Header12 />
      <Section48 />
      <Section49 />
      <Section50 />
    </div>
  );
}

function Header13() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Roll</p>
      </div>
    </div>
  );
}

function Section51() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">사용 Roll은 Body와 같으며 링크가 걸려 있는 텍스트에 사용</p>
      </div>
    </div>
  );
}

function Section52() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">사용 Roll은 Body와 같으며 링크가 걸려 있는 텍스트에 사용</p>
      </div>
    </div>
  );
}

function Section53() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">사용 Roll은 Body와 같으며 링크가 걸려 있는 텍스트에 사용</p>
      </div>
    </div>
  );
}

function Roll2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[820px]" data-name="Roll">
      <Header13 />
      <Section51 />
      <Section52 />
      <Section53 />
    </div>
  );
}

function Header14() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Size</p>
      </div>
    </div>
  );
}

function Section54() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">16</p>
      </div>
    </div>
  );
}

function Section55() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">14</p>
      </div>
    </div>
  );
}

function Section56() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">12</p>
      </div>
    </div>
  );
}

function Size2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="size">
      <Header14 />
      <Section54 />
      <Section55 />
      <Section56 />
    </div>
  );
}

function Header15() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">{`Weight `}</p>
      </div>
    </div>
  );
}

function Section57() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">SB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">M</p>
      </div>
    </div>
  );
}

function Section58() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">SB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">M</p>
      </div>
    </div>
  );
}

function Section59() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">SB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">M</p>
      </div>
    </div>
  );
}

function Weight2() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Weight">
      <Header15 />
      <Section57 />
      <Section58 />
      <Section59 />
    </div>
  );
}

function Header16() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Line-height</p>
      </div>
    </div>
  );
}

function Section60() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">150%</p>
      </div>
    </div>
  );
}

function Section61() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">150%</p>
      </div>
    </div>
  );
}

function Section62() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">150%</p>
      </div>
    </div>
  );
}

function LineHeight2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="Line height">
      <Header16 />
      <Section60 />
      <Section61 />
      <Section62 />
    </div>
  );
}

function Header17() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Letter spacing</p>
      </div>
    </div>
  );
}

function Section63() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">-0.1px</p>
      </div>
    </div>
  );
}

function Section64() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">-0.1px</p>
      </div>
    </div>
  );
}

function Section65() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="[text-decoration-skip-ink:none] decoration-solid leading-[1.5] underline">-0.1px</p>
      </div>
    </div>
  );
}

function LetterSpacing2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[300px]" data-name="Letter spacing">
      <Header17 />
      <Section63 />
      <Section64 />
      <Section65 />
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[2426px]" data-name="List">
      <Style2 />
      <Roll2 />
      <Size2 />
      <Weight2 />
      <LineHeight2 />
      <LetterSpacing2 />
    </div>
  );
}

function Li2() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-name="li">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Pretendard:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[#1e2124] text-[32px] tracking-[-0.64px] underline">Underline</p>
      <List2 />
    </div>
  );
}

function Header18() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Style</p>
      </div>
    </div>
  );
}

function Section66() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">Large</p>
      </div>
    </div>
  );
}

function Section67() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">Medium</p>
      </div>
    </div>
  );
}

function Section68() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">Small</p>
      </div>
    </div>
  );
}

function Section69() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[11px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">XSmall</p>
      </div>
    </div>
  );
}

function Style3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[320px]" data-name="Style">
      <Header18 />
      <Section66 />
      <Section67 />
      <Section68 />
      <Section69 />
    </div>
  );
}

function Header19() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Roll</p>
      </div>
    </div>
  );
}

function Section70() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">콤포넌트 구성 내의 버튼, 칩 등의 텍스트에 사용</p>
      </div>
    </div>
  );
}

function Section71() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">콤포넌트 구성 내의 버튼, 칩 등의 텍스트에 사용</p>
      </div>
    </div>
  );
}

function Section72() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">콤포넌트 구성 내의 버튼, 칩 등의 텍스트에 사용</p>
      </div>
    </div>
  );
}

function Section73() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[11px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">콤포넌트 구성 내의 버튼, 칩 등의 텍스트에 사용</p>
      </div>
    </div>
  );
}

function Roll3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[820px]" data-name="Roll">
      <Header19 />
      <Section70 />
      <Section71 />
      <Section72 />
      <Section73 />
    </div>
  );
}

function Header20() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Size</p>
      </div>
    </div>
  );
}

function Section74() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">16</p>
      </div>
    </div>
  );
}

function Section75() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">14</p>
      </div>
    </div>
  );
}

function Section76() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">12</p>
      </div>
    </div>
  );
}

function Section77() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[11px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">11</p>
      </div>
    </div>
  );
}

function Size3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="size">
      <Header20 />
      <Section74 />
      <Section75 />
      <Section76 />
      <Section77 />
    </div>
  );
}

function Header21() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">{`Weight `}</p>
      </div>
    </div>
  );
}

function Section78() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">SB</p>
      </div>
    </div>
  );
}

function Section79() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">SB</p>
      </div>
    </div>
  );
}

function Section80() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">SB</p>
      </div>
    </div>
  );
}

function Section81() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[11px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">EB</p>
      </div>
      <div className="flex flex-col font-['Pretendard:SemiBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[11px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">SB</p>
      </div>
    </div>
  );
}

function Weight3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px min-w-px relative" data-name="Weight">
      <Header21 />
      <Section78 />
      <Section79 />
      <Section80 />
      <Section81 />
    </div>
  );
}

function Header22() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Line-height</p>
      </div>
    </div>
  );
}

function Section82() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function Section83() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function Section84() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function Section85() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[11px] tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">150%</p>
      </div>
    </div>
  );
}

function LineHeight3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[300px]" data-name="Line height">
      <Header22 />
      <Section82 />
      <Section83 />
      <Section84 />
      <Section85 />
    </div>
  );
}

function Header23() {
  return (
    <div className="content-stretch flex items-center py-[4px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#6d7882] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.14px] whitespace-nowrap">
        <p className="leading-[1.5]">Letter spacing</p>
      </div>
    </div>
  );
}

function Section86() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[16px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function Section87() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[14px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function Section88() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:ExtraBold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[12px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function Section89() {
  return (
    <div className="content-stretch flex h-[100px] items-center py-[4px] relative shrink-0 w-full" data-name="Section">
      <div aria-hidden="true" className="absolute border-[#b1b8be] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Pretendard:Bold',sans-serif] justify-center leading-[0] min-w-[24px] not-italic relative shrink-0 text-[#1e2124] text-[11px] text-center tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5]">-0.1px</p>
      </div>
    </div>
  );
}

function LetterSpacing3() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center relative shrink-0 w-[300px]" data-name="Letter spacing">
      <Header23 />
      <Section86 />
      <Section87 />
      <Section88 />
      <Section89 />
    </div>
  );
}

function List3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-[2426px]" data-name="List">
      <Style3 />
      <Roll3 />
      <Size3 />
      <Weight3 />
      <LineHeight3 />
      <LetterSpacing3 />
    </div>
  );
}

function Li3() {
  return (
    <div className="content-stretch flex flex-col gap-[40px] items-start relative shrink-0" data-name="li">
      <p className="[text-decoration-skip-ink:none] decoration-solid font-['Pretendard:Bold',sans-serif] leading-none not-italic relative shrink-0 text-[#1e2124] text-[32px] tracking-[-0.64px] underline">Label</p>
      <List3 />
    </div>
  );
}

export default function Typography() {
  return (
    <div className="content-stretch flex flex-col gap-[120px] items-start p-[80px] relative rounded-[16px] size-full" data-name="Typography">
      <Li />
      <Li1 />
      <Li2 />
      <Li3 />
    </div>
  );
}