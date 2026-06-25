import svgPaths from "./svg-5stozsvylz";

function CustomLottiebackicon() {
  return (
    <div className="absolute left-0 size-[28px] top-0" data-name="Custom_lottiebackicon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 28 28">
        <g id="Custom_lottiebackicon">
          <g id="Vector">
            <path d={svgPaths.p3769fb00} fill="var(--fill-0, #E5621C)" />
            <path d={svgPaths.p17568ec0} stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.25" strokeWidth="2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function CustomAlert() {
  return (
    <div className="absolute left-[8px] size-[12px] top-[8px]" data-name="Custom_alert">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Custom_alert">
          <g id="Vector (Stroke)">
            <path d={svgPaths.p2c5c0200} fill="var(--fill-0, white)" />
            <path d={svgPaths.p8e5ff00} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.05" />
          </g>
          <g id="Vector (Stroke)_2">
            <path d={svgPaths.p1cf92f00} fill="var(--fill-0, white)" />
            <path d={svgPaths.p6478928} stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.05" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default function BadgeStatus() {
  return (
    <div className="relative size-full" data-name="Badge_Status">
      <CustomLottiebackicon />
      <CustomAlert />
    </div>
  );
}