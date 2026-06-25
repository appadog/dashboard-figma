import styled from 'styled-components';
import { spacing, borderRadius, colors } from '../../styles/theme';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'negative' | 'transparent' | 'outline';
type ButtonSize = 'lg' | 'md' | 'sm';

interface ButtonProps {
  $variant?: ButtonVariant;
  $size?: ButtonSize;
}

const getButtonStyles = ($variant: ButtonVariant = 'primary') => {
  const styles = {
    primary: {
      background: colors.primary[50],
      hoverBackground: colors.primary[60],
      activeBackground: colors.primary[70],
      border: 'none',
      color: colors.text.white,
    },
    secondary: {
      background: colors.gray[80],
      hoverBackground: colors.gray[70],
      activeBackground: colors.gray[60],
      border: 'none',
      color: colors.text.white,
    },
    tertiary: {
      background: colors.background.white,
      hoverBackground: `linear-gradient(0deg, ${colors.alpha.black[5]} 0%, ${colors.alpha.black[5]} 100%), #FFF`,
      activeBackground: colors.alpha.black[10],
      border: `1px solid ${colors.gray[40]}`,
      color: colors.gray[70],
    },
    outline: {
      background: 'transparent',
      hoverBackground: colors.alpha.white[5],
      activeBackground: colors.alpha.white[10],
      border: `1px solid ${colors.primary[50]}`,
      color: colors.primary[50],
    },
    negative: {
      background: colors.red[5],
      hoverBackground: colors.red[10],
      activeBackground: colors.red[20],
      border: `1px solid ${colors.red[50]}`,
      color: colors.red[50],
    },
    transparent: {
      background: 'transparent',
      hoverBackground: colors.alpha.black[5],
      activeBackground: colors.alpha.black[10],
      border: 'none',
      color: colors.gray[70],
    },
  };

  return styles[$variant];
};

const getButtonSize = ($size: ButtonSize = 'md') => {
  const sizes = {
    lg: {
      padding: '12px 16px',
      fontSize: '16px',
    },
    md: {
      padding: '10px 12px',
      fontSize: '14px',
    },
    sm: {
      padding: '7px 12px',
      fontSize: '12px',
    },
  };

  return sizes[$size];
};

export const Button = styled.button<ButtonProps>`
  padding: ${props => getButtonSize(props.$size).padding};
  border: ${props => getButtonStyles(props.$variant).border};
  border-radius: ${borderRadius.md};
  background: ${props => getButtonStyles(props.$variant).background};
  color: ${props => getButtonStyles(props.$variant).color};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${spacing.sm};
  font-size: ${props => getButtonSize(props.$size).fontSize};
  font-weight: 500;
  transition: all 0.2s ease;
  outline: none;
  
  &:hover {
    background: ${props => getButtonStyles(props.$variant).hoverBackground};
  }
  
  &:active {
    background: ${props => getButtonStyles(props.$variant).activeBackground};
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

export const ActionButton = styled(Button)``;

export default Button;