import styled from "styled-components";
import { DashboardStyleTokens } from "../dashboardStyleTokens";

export const WidgetContainer = styled.div<{ $theme: DashboardStyleTokens }>`
  background: linear-gradient(
    135deg,
    ${(props) => props.$theme.background.card} 0%,
    ${(props) => props.$theme.background.hover} 100%
  );
  border-radius: 12px;
  padding: 20px;
  height: 100%;
  display: flex;
  flex-direction: column;
  box-shadow: ${(props) => props.$theme.widget.shadow},
    0 0 0 1px ${(props) => props.$theme.border.default};
  border: 1px solid ${(props) => props.$theme.border.default};
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(
      90deg,
      ${(props) => props.$theme.chart.primary},
      ${(props) => props.$theme.chart.secondary},
      ${(props) => props.$theme.chart.tertiary}
    );
    opacity: 0.8;
  }
`;

export const WidgetHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
`;

export const WidgetTitle = styled.h3<{ $theme: DashboardStyleTokens }>`
  font-size: 14px;
  font-weight: 600;
  color: ${(props) => props.$theme.text.primary};
  margin: 0;
  flex: 1;
  transition: color 0.3s ease;
`;

export const IconWrapper = styled.div<{ $theme: DashboardStyleTokens }>`
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  background: linear-gradient(
    135deg,
    ${(props) => props.$theme.accent},
    ${(props) => props.$theme.chart.secondary}
  );
  color: #ffffff;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px ${(props) => props.$theme.accent}30;
`;
