import { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import {
  User,
  Users,
  Code,
  Menu,
  Zap,
  Shield,
  Settings,
  ChevronDown,
  ChevronRight,
  PanelLeftClose,
  PanelLeft,
  LayoutDashboard,
  FolderGit,
  BarChart3,
} from "lucide-react";

const Container = styled.div<{
  $isCollapsed: boolean;
  $theme: "dark" | "light";
}>`
  width: ${(props) => (props.$isCollapsed ? "56px" : "200px")};
  height: 100vh;
  background-color: ${(props) =>
    themes[props.$theme].background};
  display: flex;
  flex-direction: column;
  transition: width 0.3s ease;
  position: relative;
  flex-shrink: 0;
  border-right: ${(props) =>
    props.$theme === "light"
      ? "1px solid rgba(0, 0, 0, 0.08)"
      : "none"};
`;

const NavArea = styled.div<{ $theme: "dark" | "light" }>`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 12px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${(props) =>
      themes[props.$theme].scrollbarThumb};
    border-radius: 2px;

    &:hover {
      background: ${(props) =>
        themes[props.$theme].scrollbarThumbHover};
    }
  }
`;

const MenuItem = styled.div<{
  $isCollapsed: boolean;
  $hasChildren?: boolean;
}>`
  position: relative;
`;

const MenuButton = styled.button<{
  $isActive?: boolean;
  $isCollapsed: boolean;
  $isExpanded?: boolean;
  $isHovered?: boolean;
  $theme: "dark" | "light";
}>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: ${(props) =>
    props.$isCollapsed ? "8px 0" : "4px 8px"};
  background: ${(props) =>
    props.$isActive
      ? themes[props.$theme].menuBgActive
      : props.$isHovered
        ? themes[props.$theme].menuBgHover
        : "transparent"};
  border: none;
  border-radius: 4px;
  color: ${(props) =>
    props.$isActive
      ? themes[props.$theme].menuTextActive
      : props.$isHovered
        ? themes[props.$theme].menuTextHover
        : themes[props.$theme].menuText};
  cursor: pointer;
  transition: all 0.2s;
  justify-content: ${(props) =>
    props.$isCollapsed ? "center" : "flex-start"};

  &:hover {
    background: ${(props) =>
      props.$isActive
        ? themes[props.$theme].menuBgActive
        : themes[props.$theme].menuBgHover};
    color: ${(props) =>
      props.$isActive
        ? themes[props.$theme].menuTextActive
        : themes[props.$theme].menuTextHover};
  }

  .icon {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  .label {
    font-size: 12px;
    font-weight: 500;
    flex: 1;
    text-align: left;
    white-space: nowrap;
    opacity: ${(props) => (props.$isCollapsed ? 0 : 1)};
    transition: opacity 0.2s;
    display: ${(props) =>
      props.$isCollapsed ? "none" : "block"};
  }

  .chevron {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    transition: transform 0.2s;
    opacity: ${(props) => (props.$isCollapsed ? 0 : 1)};
    display: ${(props) =>
      props.$isCollapsed ? "none" : "block"};

    &.expanded {
      transform: rotate(0deg);
    }

    &.collapsed {
      transform: rotate(-90deg);
    }
  }
`;

const SubMenuList = styled.div<{
  $isOpen: boolean;
  $isCollapsed: boolean;
  $theme: "dark" | "light";
}>`
  display: ${(props) => (props.$isCollapsed ? "none" : "block")};
  max-height: ${(props) => (props.$isOpen ? "500px" : "0")};\
  overflow: hidden;
  transition: max-height 0.3s ease;
  margin-left: 16px;
  padding-left: 16px;
  border-left: 1px solid ${(props) => themes[props.$theme].subMenuBorder};
`;

const SubMenuItem = styled.button<{
  $isActive?: boolean;
  $theme: "dark" | "light";
}>`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 10px 0 10px 16px;
  background: transparent;
  border: none;
  color: ${(props) =>
    props.$isActive
      ? themes[props.$theme].subMenuTextActive
      : themes[props.$theme].subMenuText};
  cursor: pointer;
  font-size: 12px;
  text-align: left;
  transition: all 0.2s;
  position: relative;
  margin-left: -16px;
  padding-left: 16px;
  border-left: 1px solid
    ${(props) =>
      props.$isActive
        ? themes[props.$theme].subMenuBorderActive
        : "transparent"};

  &:hover {
    color: ${(props) =>
      props.$isActive
        ? themes[props.$theme].subMenuTextActive
        : themes[props.$theme].subMenuTextHover};
  }

  &:first-child {
    margin-top: 4px;
  }

  &:last-child {
    margin-bottom: 4px;
  }
`;

const HoverPopover = styled.div<{
  $show: boolean;
  $theme: "dark" | "light";
}>`
  position: fixed;
  left: 40px;
  background-color: ${(props) =>
    themes[props.$theme].popoverBg};
  border-radius: 8px;
  box-shadow: ${(props) =>
    props.$theme === "light"
      ? "0 4px 12px rgba(0, 0, 0, 0.15)"
      : "0 4px 12px rgba(0, 0, 0, 0.4)"};
  padding: 8px 12px;
  min-width: 200px;
  max-height: 80vh;
  overflow-y: auto;
  opacity: ${(props) => (props.$show ? 1 : 0)};
  visibility: ${(props) =>
    props.$show ? "visible" : "hidden"};
  transition:
    opacity 0.15s,
    visibility 0.15s;
  z-index: 1000;
  pointer-events: ${(props) => (props.$show ? "auto" : "none")};

  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: ${(props) =>
      themes[props.$theme].scrollbarThumb};
    border-radius: 2px;

    &:hover {
      background: ${(props) =>
        themes[props.$theme].scrollbarThumbHover};
    }
  }
`;

const PopoverTitle = styled.div<{ $theme: "dark" | "light" }>`
  padding: 10px 16px 10px 28px;
  color: ${(props) =>
    props.$theme === "light" ? "#1E2124" : "#e5e7eb"};
  font-size: 12px;
  font-weight: 600;
  background-color: ${(props) =>
    themes[props.$theme].popoverTitleBg};
  border-radius: 8px 8px 0 0;
  margin: -8px -12px 0 -12px;
  padding: 12px 16px 12px 28px;
  border-bottom: ${(props) =>
    props.$theme === "light"
      ? "1px solid var(--Border-Basic-Gray-lighter, #e6e8ea)"
      : ""};
`;

const PopoverItemsWrapper = styled.div<{
  $theme: "dark" | "light";
}>`
  position: relative;
  padding: 8px 0;
  margin: 0 -12px;
  padding-left: 40px;
  margin-left: 0;
  background-color: ${(props) =>
    themes[props.$theme].popoverItemsBg};
  border-radius: 0 0 8px 8px;
`;

const PopoverItem = styled.button<{
  $isActive?: boolean;
  $theme: "dark" | "light";
}>`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 10px 0 10px 16px;
  background: transparent;
  border: none;
  color: ${(props) =>
    props.$isActive
      ? themes[props.$theme].popoverItemBorderActive
      : themes[props.$theme].subMenuText};
  cursor: pointer;
  font-size: 12px;
  text-align: left;
  transition: all 0.2s;
  position: relative;
  margin-left: -28px;
  padding-left: 28px;
  border-left: 1px solid
    ${(props) =>
      props.$isActive
        ? themes[props.$theme].popoverItemBorderActive
        : themes[props.$theme].popoverItemBorder};

  &:hover {
    color: ${(props) =>
      props.$isActive
        ? themes[props.$theme].popoverItemBorderActive
        : themes[props.$theme].subMenuTextHover};
  }

  &:first-child {
    margin-top: 4px;
  }

  &:last-child {
    margin-bottom: 4px;
  }
`;

const ToggleButton = styled.button<{
  $isCollapsed: boolean;
  $theme: "dark" | "light";
}>`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: ${(props) =>
    props.$isCollapsed ? "center" : "flex-end"};
  padding: 12px;
  background: ${(props) => themes[props.$theme].toggleBg};
  border: none;
  border-top: 1px solid
    ${(props) => themes[props.$theme].toggleBorder};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    background: ${(props) =>
      themes[props.$theme].toggleBgHover};
  }

  .toggle-icon {
    width: 28px;
    height: 18px;
    background: ${(props) =>
      props.$isCollapsed
        ? themes[props.$theme].toggleIconBg
        : themes[props.$theme].toggleIconBg};
    border-radius: 2px;
    border: 1px solid
      ${(props) => themes[props.$theme].toggleIconBg};
    position: relative;
    display: flex;
    align-items: center;
    gap: 2px;
    transition: all 0.2s;

    &::before,
    &::after {
      content: "";
      position: absolute;
      width: 14px;
      height: 16px;
      border-radius: 2px;
      transition: all 0.2s;
    }

    &::before {
      left: 0;
      background: ${(props) =>
        props.$isCollapsed
          ? themes[props.$theme].toggleIconArrow
          : ""};
      clip-path: ${(props) =>
        props.$isCollapsed
          ? "polygon(0% 0%, 50% 0%, 80% 50%, 50% 100%, 0% 100%)"
          : ""};
    }

    &::after {
      right: 0;
      background: ${(props) =>
        props.$isCollapsed
          ? ""
          : themes[props.$theme].toggleIconArrow};
      clip-path: ${(props) =>
        props.$isCollapsed
          ? ""
          : "polygon(50% 0%, 100% 0%, 100% 100%, 50% 100%, 20% 50%)"};
    }
  }

  &:hover .toggle-icon {
    &::before {
      background: ${(props) =>
        props.$isCollapsed
          ? themes[props.$theme].toggleIconArrowHover
          : ""};
    }
    &::after {
      background: ${(props) =>
        props.$isCollapsed
          ? ""
          : themes[props.$theme].toggleIconArrowHover};
    }
  }
`;

interface SubMenu {
  id: string;
  label: string;
  path?: string;
}

interface MenuItemData {
  id: string;
  label: string;
  icon: React.ReactNode;
  path?: string;
  children?: SubMenu[];
}

interface LNBProps {
  activeItem?: string;
  onNavigate?: (path: string) => void;
  theme?: "dark" | "light";
}

// 테마별 색상 정의
const themes = {
  dark: {
    background: "#0F111C",
    menuText: "#4F5469",
    menuTextActive: "#E0E2E8",
    menuTextHover: "#c7d2fe",
    menuBgActive: "#262B45",
    menuBgHover: "rgba(99, 102, 241, 0.1)",
    subMenuBorder: "rgba(255, 255, 255, 0.1)",
    subMenuTextActive: "#E0E2E8",
    subMenuText: "#4F5469",
    subMenuBorderActive: "rgba(255, 255, 255, 0.5)",
    subMenuTextHover: "#9ca3af",
    popoverBg: "#0F111C",
    popoverTitleBg: "#171A29",
    popoverItemsBg: "#262B45",
    popoverBorderLeft: "#171A29",
    popoverItemBorderActive: "#E0E2E8",
    popoverItemBorder: "#171A29",
    scrollbarThumb: "rgba(255, 255, 255, 0.5)",
    scrollbarThumbHover: "rgba(255, 255, 255, 0.7)",
    toggleBg: "#151925",
    toggleBgHover: "#1A1F2E",
    toggleBorder: "rgba(255, 255, 255, 0.05)",
    toggleIconBg: "#4F5469",
    toggleIconArrow: "#E5E7EB",
    toggleIconArrowHover: "#FFFFFF",
  },
  light: {
    background: "#FFFFFF",
    menuText: "#8A949E",
    menuTextActive: "#FFFFFF",
    menuTextHover: "#009178",
    menuBgActive: "#009178",
    menuBgHover: "rgba(0, 145, 120, 0.08)",
    subMenuBorder: "rgba(0, 0, 0, 0.08)",
    subMenuTextActive: "#009178",
    subMenuText: "#8A949E",
    subMenuBorderActive: "#009178",
    subMenuTextHover: "#009178",
    popoverBg: "#FFFFFF",
    popoverTitleBg: "#F4F5F6",
    popoverItemsBg: "#FFFFFF",
    popoverBorderLeft: "rgba(0, 0, 0, 0.08)",
    popoverItemBorderActive: "#009178",
    popoverItemBorder: "#E6E8EA",
    scrollbarThumb: "rgba(0, 0, 0, 0.2)",
    scrollbarThumbHover: "rgba(0, 0, 0, 0.3)",
    toggleBg: "#FFFFFF",
    toggleBgHover: "#F9FAFB",
    toggleBorder: "rgba(0, 0, 0, 0.08)",
    toggleIconBg: "#009178",
    toggleIconArrow: "#FFFFFF",
    toggleIconArrowHover: "#FFFFFF",
  },
};

const menuData: MenuItemData[] = [
  {
    id: "dashboard",
    label: "대시보드",
    icon: <LayoutDashboard className="icon" />,
    path: "/dashboard",
  },
  {
    id: "overview",
    label: "프로젝트 오버뷰",
    icon: <BarChart3 className="icon" />,
    path: "/overview",
  },
  {
    id: "repositories",
    label: "저장소",
    icon: <FolderGit className="icon" />,
    path: "/repositories",
  },
  {
    id: "account",
    label: "계정",
    icon: <User className="icon" />,
    children: [
      {
        id: "account-general",
        label: "일반 회원 관리",
        path: "/account/general",
      },
      {
        id: "account-admin",
        label: "관리자 관리",
        path: "/account/admin",
      },
      {
        id: "account-dormant",
        label: "휴면 계정 관리",
        path: "/account/dormant",
      },
      {
        id: "account-delete",
        label: "계정 폐기 관리",
        path: "/account/delete",
      },
    ],
  },
  {
    id: "permission",
    label: "권한",
    icon: <Users className="icon" />,
    children: [
      {
        id: "permission-group",
        label: "권한 그룹 관리",
        path: "/permission/group",
      },
      {
        id: "permission-manage",
        label: "권한 관리",
        path: "/permission/manage",
      },
    ],
  },
  {
    id: "technical",
    label: "기술정보",
    icon: <Code className="icon" />,
    children: [
      {
        id: "technical-taxonomy",
        label: "분류 체계 관리",
        path: "/technical/taxonomy",
      },
      {
        id: "technical-code",
        label: "코드 관리",
        path: "/technical/code",
      },
    ],
  },
  {
    id: "menu",
    label: "메뉴 관리",
    icon: <Menu className="icon" />,
    path: "/menu",
  },
  {
    id: "api",
    label: "API",
    icon: <Zap className="icon" />,
    children: [
      {
        id: "api-manage",
        label: "API 관리",
        path: "/api/manage",
      },
      {
        id: "api-key",
        label: "API 인증키 관리",
        path: "/api/key",
      },
    ],
  },
  {
    id: "system",
    label: "시스템",
    icon: <Shield className="icon" />,
    children: [
      {
        id: "system-security",
        label: "보안 관리",
        path: "/system/security",
      },
      {
        id: "system-access",
        label: "접속 이력 관리",
        path: "/system/access",
      },
      {
        id: "system-privacy",
        label: "개인 정보 접근 이력",
        path: "/system/privacy",
      },
    ],
  },
  {
    id: "operation",
    label: "운영 관리",
    icon: <Settings className="icon" />,
    children: [
      {
        id: "operation-send",
        label: "송신 관리",
        path: "/operation/send",
      },
      {
        id: "operation-notice",
        label: "공지사항 관리",
        path: "/operation/notice",
      },
      {
        id: "operation-faq",
        label: "FAQ 관리",
        path: "/operation/faq",
      },
      {
        id: "operation-special",
        label: "특정 관리",
        path: "/operation/special",
      },
      {
        id: "operation-monitor",
        label: "모니터링",
        path: "/operation/monitor",
      },
      {
        id: "operation-resource",
        label: "리소스 관리",
        path: "/operation/resource",
      },
    ],
  },
];

const STORAGE_KEY_EXPANDED_MENUS = "lnb_expanded_menus";

// 로컬 스토리지에서 확장된 메뉴 불러오기
const loadExpandedMenus = (): Set<string> => {
  try {
    const saved = localStorage.getItem(
      STORAGE_KEY_EXPANDED_MENUS,
    );
    if (saved) {
      const parsed = JSON.parse(saved);
      return new Set(parsed);
    }
  } catch (error) {
    console.error("Failed to load expanded menus:", error);
  }
  return new Set(); // 기본값: 모든 메뉴 닫힘
};

// 로컬 스토리지에 확장된 메뉴 저장하기
const saveExpandedMenus = (menus: Set<string>) => {
  try {
    localStorage.setItem(
      STORAGE_KEY_EXPANDED_MENUS,
      JSON.stringify([...menus]),
    );
  } catch (error) {
    console.error("Failed to save expanded menus:", error);
  }
};

export default function LNB({
  activeItem,
  onNavigate,
  theme = "dark",
}: LNBProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [expandedMenus, setExpandedMenus] = useState<
    Set<string>
  >(loadExpandedMenus);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(
    null,
  );
  const [popoverPosition, setPopoverPosition] = useState({
    top: 0,
  });
  const [isHoveringPopover, setIsHoveringPopover] =
    useState(false);
  const hideTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isHoveringPopoverRef = useRef(false);
  const expandedMenusBeforeCollapseRef = useRef<Set<string>>(
    new Set(),
  );

  // expandedMenus가 변경될 때마다 로컬 스토리지에 저장
  useEffect(() => {
    saveExpandedMenus(expandedMenus);
  }, [expandedMenus]);

  // isHoveringPopover state와 ref를 동기화
  useEffect(() => {
    isHoveringPopoverRef.current = isHoveringPopover;
  }, [isHoveringPopover]);

  // LNB가 접힐 때/펼쳐질 때 메뉴 상태 관리
  useEffect(() => {
    if (isCollapsed) {
      // 접힐 때: 현재 열린 메뉴들을 저장하고 초기화
      expandedMenusBeforeCollapseRef.current = new Set(
        expandedMenus,
      );
      setExpandedMenus(new Set());
    } else {
      // 펼쳐질 때: 이전에 열려있던 메뉴들을 복원
      if (expandedMenusBeforeCollapseRef.current.size > 0) {
        setExpandedMenus(
          new Set(expandedMenusBeforeCollapseRef.current),
        );
      }
    }
  }, [isCollapsed]);

  // 하위메뉴가 활성화되었을 때 부모 메뉴 찾기
  const getActiveParentMenu = (
    itemId?: string,
  ): string | null => {
    if (!itemId) return null;

    for (const menu of menuData) {
      if (menu.children) {
        const hasActiveChild = menu.children.some(
          (child) => child.id === itemId,
        );
        if (hasActiveChild) {
          return menu.id;
        }
      }
    }
    return null;
  };

  // activeItem이 변경될 때 해당 메뉴를 자동으로 확장
  const activeParent = getActiveParentMenu(activeItem);

  // activeItem이 있고 부모 메뉴가 확장되지 않았다면 확장 (접힌 상태가 아닐 때만)
  useEffect(() => {
    if (
      !isCollapsed &&
      activeParent &&
      !expandedMenus.has(activeParent)
    ) {
      setExpandedMenus(
        (prev) => new Set([...prev, activeParent]),
      );
    }
  }, [activeItem, activeParent, isCollapsed]);

  const toggleMenu = (menuId: string) => {
    const newExpanded = new Set(expandedMenus);
    if (newExpanded.has(menuId)) {
      newExpanded.delete(menuId);
    } else {
      newExpanded.add(menuId);
    }
    setExpandedMenus(newExpanded);
  };

  const handleMenuHover = (
    menuId: string,
    event: React.MouseEvent<HTMLButtonElement>,
  ) => {
    if (isCollapsed) {
      // 기존 타이머 취소
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      setPopoverPosition({ top: rect.top });
      setHoveredMenu(menuId);
      setIsHoveringPopover(false);
    }
  };

  const handleMenuLeave = (menuId: string) => {
    if (isCollapsed) {
      // 항상 타이머 설정 (팝오버 진입하면 취소됨)
      const timeout = setTimeout(() => {
        // 타이머 실행 시점에 hoveredMenu가 여전히 현재 메뉴이고, 팝오버에 없을 때만 숨김
        if (!isHoveringPopoverRef.current) {
          setHoveredMenu((current) =>
            current === menuId ? null : current,
          );
        }
      }, 300);
      hideTimeoutRef.current = timeout;
    }
  };

  const handlePopoverMouseEnter = () => {
    // 팝오버에 마우스가 들어오면 타이머 취소
    setIsHoveringPopover(true);
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  };

  const handlePopoverMouseLeave = () => {
    // 팝오버에서 마우스가 나가면 상태 업데트 후 숨기기
    setIsHoveringPopover(false);
    setHoveredMenu(null);
  };

  const handleItemClick = (path?: string, itemId?: string) => {
    if (itemId) {
      // itemId를 사용하여 activeItem 업데이트
      if (path && onNavigate) {
        onNavigate(path);
      }
    } else if (path && onNavigate) {
      onNavigate(path);
    }
  };

  return (
    <Container $isCollapsed={isCollapsed} $theme={theme}>
      <NavArea $theme={theme}>
        {menuData.map((menu) => {
          const isExpanded = expandedMenus.has(menu.id);
          const hasChildren =
            menu.children && menu.children.length > 0;
          const isParentActive = activeParent === menu.id;
          const isMenuActive =
            activeItem === menu.id || isParentActive;

          return (
            <MenuItem
              key={menu.id}
              $isCollapsed={isCollapsed}
              $hasChildren={hasChildren}
            >
              <MenuButton
                $isActive={isMenuActive}
                $isCollapsed={isCollapsed}
                $isExpanded={isExpanded}
                $isHovered={
                  isCollapsed && hoveredMenu === menu.id
                }
                onClick={() => {
                  if (hasChildren) {
                    toggleMenu(menu.id);
                  } else {
                    handleItemClick(menu.path);
                  }
                }}
                onMouseEnter={(e) =>
                  handleMenuHover(menu.id, e)
                }
                onMouseLeave={() => handleMenuLeave(menu.id)}
                $theme={theme}
              >
                {menu.icon}
                <span className="label">{menu.label}</span>
                {hasChildren && (
                  <ChevronDown
                    className={`chevron ${isExpanded ? "expanded" : "collapsed"}`}
                  />
                )}
              </MenuButton>

              {hasChildren && (
                <SubMenuList
                  $isOpen={isExpanded}
                  $isCollapsed={isCollapsed}
                  $theme={theme}
                >
                  {menu.children?.map((subItem) => (
                    <SubMenuItem
                      key={subItem.id}
                      $isActive={activeItem === subItem.id}
                      onClick={() =>
                        handleItemClick(
                          subItem.path,
                          subItem.id,
                        )
                      }
                      $theme={theme}
                    >
                      {subItem.label}
                    </SubMenuItem>
                  ))}
                </SubMenuList>
              )}

              {/* Hover Popover for collapsed state */}
              {isCollapsed &&
                hasChildren &&
                hoveredMenu === menu.id && (
                  <HoverPopover
                    $show={true}
                    style={{
                      top: `${popoverPosition.top + 20}px`,
                    }}
                    onMouseEnter={handlePopoverMouseEnter}
                    onMouseLeave={handlePopoverMouseLeave}
                    $theme={theme}
                  >
                    <PopoverTitle $theme={theme}>
                      {menu.label}
                    </PopoverTitle>
                    <PopoverItemsWrapper $theme={theme}>
                      {menu.children?.map((subItem) => (
                        <PopoverItem
                          key={subItem.id}
                          $isActive={activeItem === subItem.id}
                          onClick={() =>
                            handleItemClick(
                              subItem.path,
                              subItem.id,
                            )
                          }
                          $theme={theme}
                        >
                          {subItem.label}
                        </PopoverItem>
                      ))}
                    </PopoverItemsWrapper>
                  </HoverPopover>
                )}
            </MenuItem>
          );
        })}
      </NavArea>

      <ToggleButton
        $isCollapsed={isCollapsed}
        onClick={() => setIsCollapsed(!isCollapsed)}
        $theme={theme}
      >
        <div className="toggle-icon" />
      </ToggleButton>
    </Container>
  );
}