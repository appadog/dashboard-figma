import svgPaths from "./svg-unowi15whg";
import imgGuideContents from "figma:asset/e71c079e57296df9995083f97850fffc6671958c.png";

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

function Count() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end leading-[1.5] relative shrink-0 text-[12px] text-right w-[40px]" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        00
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        50
      </p>
    </div>
  );
}

function Inputfiled() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Pretendard:Medium',sans-serif] gap-[8px] items-center not-italic px-[12px] py-[4px] relative size-full text-ellipsis tracking-[-0.1px]">
          <div className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#b1b8be] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <Count />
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

function Form() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title />
      <InputMessageSet />
    </div>
  );
}

function LucideAsterisk1() {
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

function Title1() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk1 />
    </div>
  );
}

function LucideX() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_x">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_x">
          <path d="M9 3L3 9M3 3L9 9" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function FormAtomic() {
  return (
    <div className="bg-[#e6e8ea] content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideX />
    </div>
  );
}

function Count1() {
  return (
    <div className="content-stretch flex font-['Pretendard:Medium',sans-serif] h-[18px] items-center justify-end leading-[1.5] not-italic relative shrink-0 text-[12px] text-ellipsis text-right tracking-[-0.1px] w-[40px]" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        00
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        50
      </p>
    </div>
  );
}

function Inputfiled1() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#009178] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#1e2124] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <FormAtomic />
          <Count1 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled1 />
    </div>
  );
}

function Form1() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title1 />
      <InputMessageSet1 />
    </div>
  );
}

function LucideAsterisk2() {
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

function Title2() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk2 />
    </div>
  );
}

function Count2() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end leading-[1.5] relative shrink-0 text-[12px] text-right w-[40px]" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        00
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        50
      </p>
    </div>
  );
}

function Inputfiled2() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Pretendard:Medium',sans-serif] gap-[8px] items-center not-italic px-[12px] py-[4px] relative size-full text-ellipsis tracking-[-0.1px]">
          <div className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1e2124] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <Count2 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled2 />
    </div>
  );
}

function Form2() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title2 />
      <InputMessageSet2 />
    </div>
  );
}

function LucideAsterisk3() {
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

function Title3() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk3 />
    </div>
  );
}

function Count3() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end leading-[1.5] relative shrink-0 text-[12px] text-right w-[40px]" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        00
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        50
      </p>
    </div>
  );
}

function Inputfiled3() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Pretendard:Medium',sans-serif] gap-[8px] items-center not-italic px-[12px] py-[4px] relative size-full text-ellipsis tracking-[-0.1px]">
          <div className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#b1b8be] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <Count3 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled3 />
    </div>
  );
}

function Form3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title3 />
      <InputMessageSet3 />
    </div>
  );
}

function LucideAsterisk4() {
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

function Title4() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk4 />
    </div>
  );
}

function Count4() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end leading-[1.5] relative shrink-0 text-[12px] text-right w-[40px]" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        00
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        50
      </p>
    </div>
  );
}

function Inputfiled4() {
  return (
    <div className="bg-[#e6e8ea] h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Pretendard:Medium',sans-serif] gap-[8px] items-center not-italic px-[12px] py-[4px] relative size-full text-ellipsis tracking-[-0.1px]">
          <div className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1e2124] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <Count4 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled4 />
    </div>
  );
}

function Form4() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title4 />
      <InputMessageSet4 />
    </div>
  );
}

function LucideAsterisk5() {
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

function Title5() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk5 />
    </div>
  );
}

function CustomForm() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Custom_form">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Custom_form">
          <g id="Vector">
            <path d={svgPaths.p80949c0} fill="var(--fill-0, #DE3412)" />
            <path d={svgPaths.pd206300} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.25" />
          </g>
          <path d="M6 4V6" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 8H6.005" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function MessageSet() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="message set">
      <CustomForm />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[12px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5] overflow-hidden">메시지를 입력하세요</p>
      </div>
    </div>
  );
}

function Count5() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end leading-[1.5] relative shrink-0 text-[12px] text-right w-[40px]" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#de3412]" style={{ fontFeatureSettings: "'case'" }}>
        00
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        50
      </p>
    </div>
  );
}

function Inputfiled5() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#de3412] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Pretendard:Medium',sans-serif] gap-[8px] items-center not-italic px-[12px] py-[4px] relative size-full text-ellipsis tracking-[-0.1px]">
          <div className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#de3412] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <Count5 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet5() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input message Set">
      <MessageSet />
      <Inputfiled5 />
    </div>
  );
}

function Form5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title5 />
      <InputMessageSet5 />
    </div>
  );
}

function LucideAsterisk6() {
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

function Title6() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk6 />
    </div>
  );
}

function Count6() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end leading-[1.5] relative shrink-0 text-[12px] text-right w-[40px]" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        00
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        50
      </p>
    </div>
  );
}

function Inputfiled6() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex font-['Pretendard:Medium',sans-serif] gap-[8px] items-center not-italic px-[12px] py-[4px] relative size-full text-ellipsis tracking-[-0.1px]">
          <div className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-h-px min-w-px overflow-hidden relative text-[#1e2124] text-[14px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <Count6 />
        </div>
      </div>
    </div>
  );
}

function CustomForm1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Custom_form">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Custom_form">
          <g id="Vector">
            <path d={svgPaths.p80949c0} fill="var(--fill-0, #3FA654)" />
            <path d={svgPaths.pd206300} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.25" />
          </g>
          <path d={svgPaths.p1fb23100} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function MessageSet1() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="message set">
      <CustomForm1 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#228738] text-[12px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5] overflow-hidden">메시지를 입력하세요</p>
      </div>
    </div>
  );
}

function InputMessageSet6() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled6 />
      <MessageSet1 />
    </div>
  );
}

function Form6() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title6 />
      <InputMessageSet6 />
    </div>
  );
}

function LucideAsterisk7() {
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

function Title7() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk7 />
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

function Inputfiled7() {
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

function InputMessageSet7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled7 />
    </div>
  );
}

function Form7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title7 />
      <InputMessageSet7 />
    </div>
  );
}

function LucideAsterisk8() {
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

function Title8() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk8 />
    </div>
  );
}

function LucideCalendar1() {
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

function LucideX1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_x">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_x">
          <path d="M9 3L3 9M3 3L9 9" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function FormAtomic1() {
  return (
    <div className="bg-[#e6e8ea] content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideX1 />
    </div>
  );
}

function Inputfiled8() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#009178] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <LucideCalendar1 />
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#1e2124] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <FormAtomic1 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled8 />
    </div>
  );
}

function Form8() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title8 />
      <InputMessageSet8 />
    </div>
  );
}

function LucideAsterisk9() {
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

function Title9() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk9 />
    </div>
  );
}

function LucideCalendar2() {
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

function Inputfiled9() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <LucideCalendar2 />
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#1e2124] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputMessageSet9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled9 />
    </div>
  );
}

function Form9() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title9 />
      <InputMessageSet9 />
    </div>
  );
}

function LucideAsterisk10() {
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

function Title10() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk10 />
    </div>
  );
}

function LucideCalendar3() {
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

function Inputfiled10() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <LucideCalendar3 />
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#b1b8be] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputMessageSet10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled10 />
    </div>
  );
}

function Form10() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title10 />
      <InputMessageSet10 />
    </div>
  );
}

function LucideAsterisk11() {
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

function Title11() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk11 />
    </div>
  );
}

function LucideCalendar4() {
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

function Inputfiled11() {
  return (
    <div className="bg-[#e6e8ea] h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <LucideCalendar4 />
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#1e2124] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InputMessageSet11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled11 />
    </div>
  );
}

function Form11() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title11 />
      <InputMessageSet11 />
    </div>
  );
}

function LucideAsterisk12() {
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

function Title12() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk12 />
    </div>
  );
}

function LucideCalendar5() {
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

function Inputfiled12() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#de3412] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <LucideCalendar5 />
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#de3412] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomForm2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Custom_form">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Custom_form">
          <g id="Vector">
            <path d={svgPaths.p80949c0} fill="var(--fill-0, #DE3412)" />
            <path d={svgPaths.pd206300} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.25" />
          </g>
          <path d="M6 4V6" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 8H6.005" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function MessageSet2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="message set">
      <CustomForm2 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[12px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5] overflow-hidden">메시지를 입력하세요</p>
      </div>
    </div>
  );
}

function InputMessageSet12() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled12 />
      <MessageSet2 />
    </div>
  );
}

function Form12() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title12 />
      <InputMessageSet12 />
    </div>
  );
}

function LucideAsterisk13() {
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

function Title13() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk13 />
    </div>
  );
}

function LucideCalendar6() {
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

function Inputfiled13() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <LucideCalendar6 />
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#1e2124] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomForm3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Custom_form">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Custom_form">
          <g id="Vector">
            <path d={svgPaths.p80949c0} fill="var(--fill-0, #3FA654)" />
            <path d={svgPaths.pd206300} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.25" />
          </g>
          <path d={svgPaths.p1fb23100} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function MessageSet3() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="message set">
      <CustomForm3 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#228738] text-[12px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5] overflow-hidden">메시지를 입력하세요</p>
      </div>
    </div>
  );
}

function InputMessageSet13() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled13 />
      <MessageSet3 />
    </div>
  );
}

function Form13() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title13 />
      <InputMessageSet13 />
    </div>
  );
}

function LucideAsterisk14() {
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

function Title14() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk14 />
    </div>
  );
}

function LucideEyeOff() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_eye-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_345_5064)" id="lucide_eye-off">
          <path d={svgPaths.p32baa460} id="Vector" stroke="var(--stroke-0, #B1B8BE)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_345_5064">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function FormAtomic2() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideEyeOff />
    </div>
  );
}

function Inputfiled14() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#b1b8be] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <FormAtomic2 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled14 />
    </div>
  );
}

function Form14() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title14 />
      <InputMessageSet14 />
    </div>
  );
}

function LucideAsterisk15() {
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

function Title15() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk15 />
    </div>
  );
}

function LucideX2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_x">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="lucide_x">
          <path d="M9 3L3 9M3 3L9 9" id="Vector" stroke="var(--stroke-0, #6D7882)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function FormAtomic3() {
  return (
    <div className="bg-[#e6e8ea] content-stretch flex flex-col items-center justify-center p-[2px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideX2 />
    </div>
  );
}

function LucideEyeOff1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_eye-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_345_5064)" id="lucide_eye-off">
          <path d={svgPaths.p32baa460} id="Vector" stroke="var(--stroke-0, #B1B8BE)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_345_5064">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function FormAtomic4() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideEyeOff1 />
    </div>
  );
}

function Inputfiled15() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#009178] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#1e2124] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <FormAtomic3 />
          <FormAtomic4 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled15 />
    </div>
  );
}

function Form15() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title15 />
      <InputMessageSet15 />
    </div>
  );
}

function LucideAsterisk16() {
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

function Title16() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk16 />
    </div>
  );
}

function LucideEyeOff2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_eye-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_345_5064)" id="lucide_eye-off">
          <path d={svgPaths.p32baa460} id="Vector" stroke="var(--stroke-0, #B1B8BE)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_345_5064">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function FormAtomic5() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideEyeOff2 />
    </div>
  );
}

function Inputfiled16() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#1e2124] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <FormAtomic5 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled16 />
    </div>
  );
}

function Form16() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title16 />
      <InputMessageSet16 />
    </div>
  );
}

function LucideAsterisk17() {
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

function Title17() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk17 />
    </div>
  );
}

function LucideEyeOff3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_eye-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_345_5064)" id="lucide_eye-off">
          <path d={svgPaths.p32baa460} id="Vector" stroke="var(--stroke-0, #B1B8BE)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_345_5064">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function FormAtomic6() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideEyeOff3 />
    </div>
  );
}

function Inputfiled17() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#b1b8be] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <FormAtomic6 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled17 />
    </div>
  );
}

function Form17() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title17 />
      <InputMessageSet17 />
    </div>
  );
}

function LucideAsterisk18() {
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

function Title18() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk18 />
    </div>
  );
}

function LucideEyeOff4() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_eye-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_345_5064)" id="lucide_eye-off">
          <path d={svgPaths.p32baa460} id="Vector" stroke="var(--stroke-0, #B1B8BE)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_345_5064">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function FormAtomic7() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideEyeOff4 />
    </div>
  );
}

function Inputfiled18() {
  return (
    <div className="bg-[#e6e8ea] h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#1e2124] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <FormAtomic7 />
        </div>
      </div>
    </div>
  );
}

function InputMessageSet18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled18 />
    </div>
  );
}

function Form18() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title18 />
      <InputMessageSet18 />
    </div>
  );
}

function LucideAsterisk19() {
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

function Title19() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk19 />
    </div>
  );
}

function LucideEyeOff5() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_eye-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_345_5064)" id="lucide_eye-off">
          <path d={svgPaths.p32baa460} id="Vector" stroke="var(--stroke-0, #B1B8BE)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_345_5064">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function FormAtomic8() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideEyeOff5 />
    </div>
  );
}

function Inputfiled19() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#de3412] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#de3412] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <FormAtomic8 />
        </div>
      </div>
    </div>
  );
}

function CustomForm4() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Custom_form">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Custom_form">
          <g id="Vector">
            <path d={svgPaths.p80949c0} fill="var(--fill-0, #DE3412)" />
            <path d={svgPaths.pd206300} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.25" />
          </g>
          <path d="M6 4V6" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 8H6.005" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function MessageSet4() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="message set">
      <CustomForm4 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[12px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5] overflow-hidden">메시지를 입력하세요</p>
      </div>
    </div>
  );
}

function InputMessageSet19() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled19 />
      <MessageSet4 />
    </div>
  );
}

function Form19() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title19 />
      <InputMessageSet19 />
    </div>
  );
}

function LucideAsterisk20() {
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

function Title20() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk20 />
    </div>
  );
}

function LucideEyeOff6() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="lucide_eye-off">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g clipPath="url(#clip0_345_5064)" id="lucide_eye-off">
          <path d={svgPaths.p32baa460} id="Vector" stroke="var(--stroke-0, #B1B8BE)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
          <clipPath id="clip0_345_5064">
            <rect fill="white" height="12" width="12" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function FormAtomic9() {
  return (
    <div className="bg-[rgba(255,255,255,0)] content-stretch flex flex-col items-center justify-center p-[4px] relative rounded-[99px] shrink-0" data-name="Form_Atomic">
      <LucideEyeOff6 />
    </div>
  );
}

function Inputfiled20() {
  return (
    <div className="bg-white h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="inputfiled">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative size-full">
          <div className="flex flex-[1_0_0] flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] min-h-px min-w-px not-italic overflow-hidden relative text-[#1e2124] text-[14px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
            <p className="leading-[1.5] overflow-hidden">내용을 입력하세요</p>
          </div>
          <FormAtomic9 />
        </div>
      </div>
    </div>
  );
}

function CustomForm5() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Custom_form">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Custom_form">
          <g id="Vector">
            <path d={svgPaths.p80949c0} fill="var(--fill-0, #3FA654)" />
            <path d={svgPaths.pd206300} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.25" />
          </g>
          <path d={svgPaths.p1fb23100} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function MessageSet5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="message set">
      <CustomForm5 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#228738] text-[12px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5] overflow-hidden">메시지를 입력하세요</p>
      </div>
    </div>
  );
}

function InputMessageSet20() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input message Set">
      <Inputfiled20 />
      <MessageSet5 />
    </div>
  );
}

function Form20() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title20 />
      <InputMessageSet20 />
    </div>
  );
}

function LucideAsterisk21() {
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

function Title21() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk21 />
    </div>
  );
}

function Count7() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0 text-[12px] text-right w-full" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        0
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        1,000
      </p>
    </div>
  );
}

function Textarea() {
  return (
    <div className="bg-white h-[160px] min-h-[160px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col font-['Pretendard:Medium',sans-serif] gap-[8px] items-start leading-[1.5] min-h-[inherit] not-italic p-[12px] relative size-full text-ellipsis tracking-[-0.1px]">
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-[#b1b8be] text-[14px] w-full whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
          내용을 입력하세요
        </p>
        <Count7 />
      </div>
    </div>
  );
}

function InputMessageSet21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Textarea />
    </div>
  );
}

function Form21() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title21 />
      <InputMessageSet21 />
    </div>
  );
}

function LucideAsterisk22() {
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

function Title22() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk22 />
    </div>
  );
}

function Count8() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0 text-[12px] text-right w-full" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        0
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        1,000
      </p>
    </div>
  );
}

function Textarea1() {
  return (
    <div className="bg-white h-[160px] min-h-[160px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <div aria-hidden="true" className="absolute border-[#009178] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col font-['Pretendard:Medium',sans-serif] gap-[8px] items-start leading-[1.5] min-h-[inherit] not-italic p-[12px] relative size-full text-ellipsis tracking-[-0.1px]">
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-[#1e2124] text-[14px] w-full whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
          내용을 입력하세요
        </p>
        <Count8 />
      </div>
    </div>
  );
}

function InputMessageSet22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Textarea1 />
    </div>
  );
}

function Form22() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title22 />
      <InputMessageSet22 />
    </div>
  );
}

function LucideAsterisk23() {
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

function Title23() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk23 />
    </div>
  );
}

function Count9() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0 text-[12px] text-right w-full" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        0
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        1,000
      </p>
    </div>
  );
}

function Textarea2() {
  return (
    <div className="bg-white h-[160px] min-h-[160px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col font-['Pretendard:Medium',sans-serif] gap-[8px] items-start leading-[1.5] min-h-[inherit] not-italic p-[12px] relative size-full text-ellipsis tracking-[-0.1px]">
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-[#1e2124] text-[14px] w-full whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
          내용을 입력하세요
        </p>
        <Count9 />
      </div>
    </div>
  );
}

function InputMessageSet23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Textarea2 />
    </div>
  );
}

function Form23() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title23 />
      <InputMessageSet23 />
    </div>
  );
}

function LucideAsterisk24() {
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

function Title24() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk24 />
    </div>
  );
}

function Count10() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0 text-[12px] text-right w-full" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        0
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        1,000
      </p>
    </div>
  );
}

function Textarea3() {
  return (
    <div className="bg-white h-[160px] min-h-[160px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col font-['Pretendard:Medium',sans-serif] gap-[8px] items-start leading-[1.5] min-h-[inherit] not-italic p-[12px] relative size-full text-ellipsis tracking-[-0.1px]">
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-[#b1b8be] text-[14px] w-full whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
          내용을 입력하세요
        </p>
        <Count10 />
      </div>
    </div>
  );
}

function InputMessageSet24() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Textarea3 />
    </div>
  );
}

function Form24() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title24 />
      <InputMessageSet24 />
    </div>
  );
}

function LucideAsterisk25() {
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

function Title25() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk25 />
    </div>
  );
}

function Count11() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0 text-[12px] text-right w-full" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#1e2124]" style={{ fontFeatureSettings: "'case'" }}>
        0
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        1,000
      </p>
    </div>
  );
}

function Textarea4() {
  return (
    <div className="bg-[#e6e8ea] h-[160px] min-h-[160px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <div aria-hidden="true" className="absolute border-[#cdd1d5] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col font-['Pretendard:Medium',sans-serif] gap-[8px] items-start leading-[1.5] min-h-[inherit] not-italic p-[12px] relative size-full text-ellipsis tracking-[-0.1px]">
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-[#1e2124] text-[14px] w-full whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
          내용을 입력하세요
        </p>
        <Count11 />
      </div>
    </div>
  );
}

function InputMessageSet25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="input message Set">
      <Textarea4 />
    </div>
  );
}

function Form25() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title25 />
      <InputMessageSet25 />
    </div>
  );
}

function LucideAsterisk26() {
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

function Title26() {
  return (
    <div className="content-stretch flex gap-[2px] items-center relative shrink-0 w-full" data-name="Title">
      <p className="font-['Pretendard:SemiBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#8a949e] text-[14px] tracking-[-0.1px]" style={{ fontFeatureSettings: "'case'" }}>
        타이틀
      </p>
      <LucideAsterisk26 />
    </div>
  );
}

function Count12() {
  return (
    <div className="content-stretch flex h-[18px] items-center justify-end relative shrink-0 text-[12px] text-right w-full" data-name="Count">
      <p className="overflow-hidden relative shrink-0 text-[#de3412]" style={{ fontFeatureSettings: "'case'" }}>
        0
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        /
      </p>
      <p className="overflow-hidden relative shrink-0 text-[#b1b8be]" style={{ fontFeatureSettings: "'case'" }}>
        1,000
      </p>
    </div>
  );
}

function Textarea5() {
  return (
    <div className="bg-white h-[160px] min-h-[160px] relative rounded-[8px] shrink-0 w-full" data-name="Textarea">
      <div aria-hidden="true" className="absolute border-[#de3412] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="content-stretch flex flex-col font-['Pretendard:Medium',sans-serif] gap-[8px] items-start leading-[1.5] min-h-[inherit] not-italic p-[12px] relative size-full text-ellipsis tracking-[-0.1px]">
        <p className="flex-[1_0_0] min-h-px min-w-px overflow-hidden relative text-[#de3412] text-[14px] w-full whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
          내용을 입력하세요
        </p>
        <Count12 />
      </div>
    </div>
  );
}

function CustomForm6() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Custom_form">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Custom_form">
          <g id="Vector">
            <path d={svgPaths.p80949c0} fill="var(--fill-0, #DE3412)" />
            <path d={svgPaths.pd206300} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.25" />
          </g>
          <path d="M6 4V6" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 8H6.005" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function MessageSet6() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative shrink-0 w-full" data-name="message set">
      <CustomForm6 />
      <div className="flex flex-col font-['Pretendard:Medium',sans-serif] justify-center leading-[0] not-italic overflow-hidden relative shrink-0 text-[#de3412] text-[12px] text-ellipsis tracking-[-0.1px] whitespace-nowrap" style={{ fontFeatureSettings: "'case'" }}>
        <p className="leading-[1.5] overflow-hidden">메시지를 입력하세요</p>
      </div>
    </div>
  );
}

function InputMessageSet26() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full" data-name="input message Set">
      <Textarea5 />
      <MessageSet6 />
    </div>
  );
}

function Form26() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-[240px]" data-name="form">
      <Title26 />
      <InputMessageSet26 />
    </div>
  );
}

function Frame() {
  return (
    <div className="content-start flex flex-wrap gap-[48px] items-start relative shrink-0 w-[1968px]">
      <Form />
      <Form1 />
      <Form2 />
      <Form3 />
      <Form4 />
      <Form5 />
      <Form6 />
      <Form7 />
      <Form8 />
      <Form9 />
      <Form10 />
      <Form11 />
      <Form12 />
      <Form13 />
      <Form14 />
      <Form15 />
      <Form16 />
      <Form17 />
      <Form18 />
      <Form19 />
      <Form20 />
      <Form21 />
      <Form22 />
      <Form23 />
      <Form24 />
      <Form25 />
      <Form26 />
    </div>
  );
}

function Th() {
  return (
    <div className="bg-[#e6e8ea] relative shrink-0 w-full" data-name="TH">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:ExtraBold',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Asset Name
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-l border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Td() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px min-w-px relative w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative size-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Inputfiled
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Component() {
  return (
    <div className="content-stretch flex flex-col h-full items-start relative shrink-0 w-[200px]" data-name="1">
      <Th />
      <Td />
    </div>
  );
}

function Th1() {
  return (
    <div className="bg-[#e6e8ea] relative shrink-0 w-full" data-name="TH">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:ExtraBold',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Name
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-l border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Td1() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Type
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td2() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Size
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td3() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Style
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td4() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Status
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td5() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Selected
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td6() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Disabled
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td7() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Error
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td8() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Success
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td9() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Title view(Boolean)
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td10() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Essential mark(Boolean)
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td11() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Title(Text)
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td12() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Label(Text)
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td13() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Message set(Boolean)
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td14() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Message(Text)
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td15() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Count(Boolean)
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Component2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[200px]" data-name="3">
      <Th1 />
      <Td1 />
      <Td2 />
      <Td3 />
      <Td4 />
      <Td5 />
      <Td6 />
      <Td7 />
      <Td8 />
      <Td9 />
      <Td10 />
      <Td11 />
      <Td12 />
      <Td13 />
      <Td14 />
      <Td15 />
    </div>
  );
}

function Th2() {
  return (
    <div className="bg-[#e6e8ea] relative shrink-0 w-full" data-name="TH">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:ExtraBold',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Value
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-l border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Td16() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Inputfiled, Calendar, Password, Textarea
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td17() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Large, Medium
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td18() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            default
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td19() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>{`default, focused, completed,disabled, error,  readonly`}</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td20() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            on / off
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td21() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            on / off
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td22() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            on / off
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td23() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            on / off
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td24() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            True / False
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td25() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            True / False
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td26() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Value
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td27() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Value
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td28() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            True / False
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td29() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Value
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td30() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            True / False
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Component1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[400px]" data-name="2">
      <Th2 />
      <Td16 />
      <Td17 />
      <Td18 />
      <Td19 />
      <Td20 />
      <Td21 />
      <Td22 />
      <Td23 />
      <Td24 />
      <Td25 />
      <Td26 />
      <Td27 />
      <Td28 />
      <Td29 />
      <Td30 />
    </div>
  );
}

function Th3() {
  return (
    <div className="bg-[#e6e8ea] relative shrink-0 w-full" data-name="TH">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:ExtraBold',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#1e2124] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            Description
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[rgba(0,0,0,0.1)] border-l border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Td31() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            사용 영역(형태) 구분
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td32() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            크기 구분
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td33() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            스타일 구분
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td34() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            상태 값 구분
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td35() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            상태 값 구분
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td36() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            상태 값 구분
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td37() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            상태 값 구분
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td38() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            상태 값 구분
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td39() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            타이틀 출력/숨김
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td40() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            필수 항목 마크 출력/숨김
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td41() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            타이틀 입력
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td42() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            레이블 입력
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td43() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            에러, 성공 메시지 출력/숨김
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td44() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            에러, 성공 메시지 입력
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Td45() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="TD">
      <div className="flex flex-row items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center justify-center px-[12px] py-[8px] relative w-full">
          <p className="flex-[1_0_0] font-['Pretendard:Medium',sans-serif] leading-[1.5] min-h-px min-w-[72px] not-italic relative text-[#58616a] text-[12px] tracking-[-0.1px] whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
            텍스트 카운트(데이터, 글자 수) 출력/숨김
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border-[#e6e8ea] border-l border-solid border-t inset-0 pointer-events-none" />
    </div>
  );
}

function Component3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[320px]" data-name="4">
      <Th3 />
      <Td31 />
      <Td32 />
      <Td33 />
      <Td34 />
      <Td35 />
      <Td36 />
      <Td37 />
      <Td38 />
      <Td39 />
      <Td40 />
      <Td41 />
      <Td42 />
      <Td43 />
      <Td44 />
      <Td45 />
    </div>
  );
}

function Table() {
  return (
    <div className="relative shrink-0 w-full" data-name="Table">
      <div className="content-stretch flex items-center overflow-clip relative rounded-[inherit] w-full">
        <div className="flex flex-row items-center self-stretch">
          <Component />
        </div>
        <Component2 />
        <Component1 />
        <Component3 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#cdd1d5] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function PropertySet() {
  return (
    <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0" data-name="Property Set">
      <p className="font-['Pretendard:ExtraBold',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#1e2124] text-[14px] tracking-[-0.1px] w-full whitespace-pre-wrap" style={{ fontFeatureSettings: "'case'" }}>
        Property
      </p>
      <Table />
    </div>
  );
}

function Wrap() {
  return (
    <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0" data-name="Wrap">
      <Frame />
      <PropertySet />
    </div>
  );
}

export default function GuideContents() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip p-[80px] relative rounded-[12px] size-full" data-name="Guide contents">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[12px]">
        <div className="absolute bg-white inset-0 rounded-[12px]" />
        <div className="absolute bg-size-[120.00000178813934px_80.0000011920929px] bg-top-left inset-0 opacity-30 rounded-[12px]" style={{ backgroundImage: `url('${imgGuideContents}')` }} />
      </div>
      <Wrap />
    </div>
  );
}