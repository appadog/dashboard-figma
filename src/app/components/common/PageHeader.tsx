import styled from 'styled-components';
import { Search, ChevronDown, ArrowLeft } from 'lucide-react';
import { colors, spacing, borderRadius } from '../../styles/theme';
import { Button } from './Button';
import { ReactNode } from 'react';

const Header = styled.div`
  padding: ${spacing.xxl} ${spacing.xxxl};
  border-bottom: 1px solid ${colors.border.light};
`;

const HeaderTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: ${spacing.lg};
`;

const HeaderInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
`;

const BackButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid ${colors.border.default};
  border-radius: ${borderRadius.md};
  background: ${colors.background.white};
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    background: ${colors.background.hover};
    border-color: ${colors.primary};
    color: ${colors.primary};
  }
`;

const TitleWrapper = styled.div``;

const Title = styled.h1`
  font-size: 32px;
  margin: 0;
  color: ${colors.text.primary};
`;

const Subtitle = styled.p`
  color: ${colors.text.secondary};
  margin: 0 0 ${spacing.xl} 0;
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.md};
`;

const SearchInput = styled.div`
  position: relative;
  flex: 1;
  max-width: 400px;
  
  input {
    width: 100%;
    padding: ${spacing.sm} ${spacing.md} ${spacing.sm} 36px;
    border: 1px solid ${colors.border.default};
    border-radius: ${borderRadius.md};
    font-size: 14px;
    
    &:focus {
      outline: none;
      border-color: ${colors.primary};
    }
  }
  
  svg {
    position: absolute;
    left: ${spacing.md};
    top: 50%;
    transform: translateY(-50%);
    color: ${colors.text.secondary};
  }
`;

const FilterButton = styled.button`
  padding: ${spacing.sm} ${spacing.md};
  border: 1px solid ${colors.border.default};
  border-radius: ${borderRadius.md};
  background-color: ${colors.background.white};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  color: ${colors.text.primary};
  
  &:hover {
    background-color: ${colors.background.hover};
  }
`;

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actionButton?: ReactNode;
  showSearch?: boolean;
  showFilters?: boolean;
  onBack?: () => void;
  rightContent?: ReactNode;
}

export default function PageHeader({
  title,
  subtitle,
  actionButton,
  showSearch = false,
  showFilters = false,
  onBack,
  rightContent,
}: PageHeaderProps) {
  return (
    <Header>
      <HeaderTop>
        <HeaderInfo>
          {onBack && (
            <BackButton onClick={onBack}>
              <ArrowLeft size={18} />
            </BackButton>
          )}
          <TitleWrapper>
            <Title>{title}</Title>
            {subtitle && <Subtitle>{subtitle}</Subtitle>}
          </TitleWrapper>
        </HeaderInfo>
        {actionButton || rightContent}
      </HeaderTop>
      
      {showSearch && (
        <SearchBar>
          <SearchInput>
            <Search size={18} />
            <input type="text" placeholder="Search repositories..." />
          </SearchInput>
          {showFilters && (
            <>
              <FilterButton>
                Source Type <ChevronDown size={16} />
              </FilterButton>
              <FilterButton>
                Sort By <ChevronDown size={16} />
              </FilterButton>
            </>
          )}
        </SearchBar>
      )}
    </Header>
  );
}
