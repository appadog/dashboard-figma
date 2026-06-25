import styled from 'styled-components';
import { LayoutGrid, Settings, User, FileText } from 'lucide-react';
import { colors, spacing, borderRadius } from '../../styles/theme';
import { Txt } from '../typography/Text';

const SidebarContainer = styled.div`
  width: 200px;
  background-color: ${colors.background.light};
  border-right: 1px solid ${colors.border.light};
  padding: ${spacing.xl} 0;
  display: flex;
  flex-direction: column;
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 ${spacing.lg};
  margin-bottom: 30px;
  
  .icon {
    width: 24px;
    height: 24px;
    background-color: ${colors.primary[50]};
    border-radius: ${borderRadius.sm};
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${colors.text.white};
  }
`;

const NavItem = styled.div<{ $active?: boolean }>`
  padding: 10px ${spacing.lg};
  display: flex;
  align-items: center;
  gap: ${spacing.md};
  cursor: pointer;
  background-color: ${props => props.$active ? colors.primary : 'transparent'};
  color: ${props => props.$active ? colors.text.white : colors.text.primary};
  transition: background-color 0.2s;
  
  &:hover {
    background-color: ${props => props.$active ? colors.primary : colors.border.light};
  }
  
  svg {
    width: 18px;
    height: 18px;
  }
`;

interface SidebarProps {
  activeItem?: string;
  onNavigate?: (item: string) => void;
}

export default function Sidebar({ activeItem = 'dashboard', onNavigate }: SidebarProps) {
  return (
    <SidebarContainer>
      <Logo>
        <div className="icon">
          <LayoutGrid size={16} />
        </div>
        <Txt variant="heading.small" weight="bold">RepoManager</Txt>
      </Logo>
      <NavItem $active={activeItem === 'dashboard'} onClick={() => onNavigate?.('dashboard')}>
        <LayoutGrid />
        <Txt variant="body.medium" weight="semibold">Dashboard</Txt>
      </NavItem>
      <NavItem $active={activeItem === 'settings'} onClick={() => onNavigate?.('settings')}>
        <Settings />
        <Txt variant="body.medium" weight="semibold">Settings</Txt>
      </NavItem>
      <NavItem $active={activeItem === 'profile'} onClick={() => onNavigate?.('profile')}>
        <User />
        <Txt variant="body.medium" weight="semibold">Profile</Txt>
      </NavItem>
      <NavItem $active={activeItem === 'documentation'} onClick={() => onNavigate?.('documentation')}>
        <FileText />
        <Txt variant="body.medium" weight="semibold">Documentation</Txt>
      </NavItem>
    </SidebarContainer>
  );
}