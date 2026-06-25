import { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import { Palette, Check } from "lucide-react";
import { DashboardTheme, dashboardThemes } from "../dashboardStyleTokens";

const SelectorContainer = styled.div`
  position: relative;
`;

const SelectorButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: #ffffff;
  border: 1px solid #e6e8ea;
  border-radius: 6px;
  color: #8a949e;
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: #f9fafb;
    border-color: #009178;
    color: #009178;
  }
`;

const Dropdown = styled.div<{ $isOpen: boolean }>`
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  min-width: 200px;
  background: #ffffff;
  border: 1px solid #e6e8ea;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  opacity: ${(props) => (props.$isOpen ? 1 : 0)};
  visibility: ${(props) => (props.$isOpen ? "visible" : "hidden")};
  transform: ${(props) =>
    props.$isOpen ? "translateY(0)" : "translateY(-8px)"};
  transition: all 0.2s;
  z-index: 1000;
  overflow: hidden;
`;

const DropdownHeader = styled.div`
  padding: 12px 16px;
  border-bottom: 1px solid #e6e8ea;
  font-size: 11px;
  font-weight: 600;
  color: #8a949e;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ThemeList = styled.div`
  padding: 8px;
`;

const ThemeOption = styled.button<{ $isActive: boolean }>`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  background: ${(props) =>
    props.$isActive ? "rgba(0, 145, 120, 0.08)" : "transparent"};
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${(props) =>
      props.$isActive ? "rgba(0, 145, 120, 0.12)" : "#f9fafb"};
  }
`;

const ThemeInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  text-align: left;
`;

const ThemeColorPreview = styled.div<{ $colors: string[] }>`
  display: flex;
  gap: 2px;
  flex-shrink: 0;
`;

const ColorDot = styled.div<{ $color: string }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${(props) => props.$color};
`;

const ThemeLabel = styled.span<{ $isActive: boolean }>`
  font-size: 13px;
  font-weight: 500;
  color: ${(props) => (props.$isActive ? "#009178" : "#1e2124")};
`;

const CheckIcon = styled(Check)`
  width: 16px;
  height: 16px;
  color: #009178;
  flex-shrink: 0;
`;

interface ThemeSelectorProps {
  currentTheme: DashboardTheme;
  onThemeChange: (theme: DashboardTheme) => void;
}

export default function ThemeSelector({
  currentTheme,
  onThemeChange,
}: ThemeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleThemeSelect = (theme: DashboardTheme) => {
    onThemeChange(theme);
    setIsOpen(false);
  };

  return (
    <SelectorContainer ref={containerRef}>
      <SelectorButton onClick={() => setIsOpen(!isOpen)}>
        <Palette size={14} />
        스타일: {dashboardThemes[currentTheme].displayName}
      </SelectorButton>
      <Dropdown $isOpen={isOpen}>
        <DropdownHeader>테마 선택</DropdownHeader>
        <ThemeList>
          {Object.entries(dashboardThemes).map(([key, theme]) => (
            <ThemeOption
              key={key}
              $isActive={currentTheme === key}
              onClick={() => handleThemeSelect(key as DashboardTheme)}
            >
              <ThemeInfo>
                <ThemeColorPreview
                  $colors={[
                    theme.chart.primary,
                    theme.chart.secondary,
                    theme.chart.tertiary,
                  ]}
                >
                  <ColorDot $color={theme.chart.primary} />
                  <ColorDot $color={theme.chart.secondary} />
                  <ColorDot $color={theme.chart.tertiary} />
                </ThemeColorPreview>
                <ThemeLabel $isActive={currentTheme === key}>
                  {theme.displayName}
                </ThemeLabel>
              </ThemeInfo>
              {currentTheme === key && <CheckIcon />}
            </ThemeOption>
          ))}
        </ThemeList>
      </Dropdown>
    </SelectorContainer>
  );
}
