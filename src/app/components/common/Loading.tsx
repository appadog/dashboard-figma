import Lottie from "lottie-react";
import styled, { keyframes } from "styled-components";

interface LoadingProps {
  isLoading: boolean;
  message?: string;
  fullscreen?: boolean;
}

const LoadingOverlay = styled.div<{ $fullscreen: boolean }>`
  ${({ $fullscreen }) =>
    $fullscreen
      ? `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 9999;
  `
      : `
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 999;
  `}
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(1px);
`;

const LoadingContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background-color: transparent;
  padding: 40px;
  border-radius: 12px;
`;

const LottieWrapper = styled.div`
  width: 100px;
  height: 100px;
`;

const LoadingMessage = styled.p`
  font-size: 16px;
  font-weight: 500;
  color: #1e2124;
  margin: 0;
  letter-spacing: -0.2px;
`;

// 간단하고 확실히 작동하는 Lottie loading animation JSON
const loadingAnimation = {
  v: "5.5.7",
  fr: 30,
  ip: 0,
  op: 30,
  w: 200,
  h: 200,
  nm: "loading",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "circle",
      sr: 1,
      ks: {
        o: { a: 0, k: 100, ix: 11 },
        r: {
          a: 1,
          k: [
            {
              i: { x: [0.833], y: [0.833] },
              o: { x: [0.167], y: [0.167] },
              t: 0,
              s: [0]
            },
            { t: 30, s: [360] }
          ],
          ix: 10
        },
        p: { a: 0, k: [100, 100, 0], ix: 2 },
        a: { a: 0, k: [0, 0, 0], ix: 1 },
        s: { a: 0, k: [100, 100, 100], ix: 6 }
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          it: [
            {
              d: 1,
              ty: "el",
              s: { a: 0, k: [100, 100], ix: 2 },
              p: { a: 0, k: [0, 0], ix: 3 },
              nm: "Ellipse Path 1",
              mn: "ADBE Vector Shape - Ellipse",
              hd: false
            },
            {
              ty: "st",
              c: {
                a: 0,
                k: [0, 0.568627450980392, 0.47058823529411764, 1],
                ix: 3
              },
              o: { a: 0, k: 100, ix: 4 },
              w: { a: 0, k: 8, ix: 5 },
              lc: 2,
              lj: 1,
              ml: 4,
              bm: 0,
              nm: "Stroke 1",
              mn: "ADBE Vector Graphic - Stroke",
              hd: false
            },
            {
              ty: "tm",
              s: { a: 0, k: 0, ix: 1 },
              e: { a: 0, k: 75, ix: 2 },
              o: { a: 0, k: 0, ix: 3 },
              m: 1,
              ix: 3,
              nm: "Trim Paths 1",
              mn: "ADBE Vector Filter - Trim",
              hd: false
            },
            {
              ty: "tr",
              p: { a: 0, k: [0, 0], ix: 2 },
              a: { a: 0, k: [0, 0], ix: 1 },
              s: { a: 0, k: [100, 100], ix: 3 },
              r: { a: 0, k: 0, ix: 6 },
              o: { a: 0, k: 100, ix: 7 },
              sk: { a: 0, k: 0, ix: 4 },
              sa: { a: 0, k: 0, ix: 5 },
              nm: "Transform"
            }
          ],
          nm: "Ellipse 1",
          np: 3,
          cix: 2,
          bm: 0,
          ix: 1,
          mn: "ADBE Vector Group",
          hd: false
        }
      ],
      ip: 0,
      op: 30,
      st: 0,
      bm: 0
    }
  ],
  markers: []
};

export default function Loading({
  isLoading,
  message = "로딩 중...",
  fullscreen = false,
}: LoadingProps) {
  if (!isLoading) return null;

  return (
    <LoadingOverlay $fullscreen={fullscreen}>
      <LoadingContent>
        <LottieWrapper>
          <Lottie 
            animationData={loadingAnimation} 
            loop={true}
            autoplay={true}
          />
        </LottieWrapper>
        {message && <LoadingMessage>{message}</LoadingMessage>}
      </LoadingContent>
    </LoadingOverlay>
  );
}
