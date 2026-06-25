import React from 'react';
import styled, { css } from 'styled-components';
import { colors } from '../../styles/theme';

// Typography Variants
type HeadingVariant = 'xlarge' | 'large' | 'medium' | 'small' | 'xsmall';
type BodyVariant = 'large' | 'medium' | 'small';
type UnderlineVariant = 'large' | 'medium' | 'small';
type LabelVariant = 'large' | 'medium' | 'small' | 'xsmall';

type TextVariant = 
  | `heading.${HeadingVariant}`
  | `body.${BodyVariant}`
  | `underline.${UnderlineVariant}`
  | `label.${LabelVariant}`;

type TextWeight = 'extrabold' | 'semibold' | 'medium' | 'bold';
type TextColor = string;
type TextAlign = 'left' | 'center' | 'right';

interface TextProps {
  variant?: TextVariant;
  weight?: TextWeight;
  color?: TextColor;
  align?: TextAlign;
  className?: string;
  children: React.ReactNode;
  as?: keyof JSX.IntrinsicElements;
}

// Typography Styles Configuration
const typographyConfig = {
  heading: {
    xlarge: { size: '24px', lineHeight: '150%', weight: 'extrabold', tracking: '-0.1px' },
    large: { size: '20px', lineHeight: '150%', weight: 'extrabold', tracking: '-0.1px' },
    medium: { size: '18px', lineHeight: '150%', weight: 'extrabold', tracking: '-0.1px' },
    small: { size: '16px', lineHeight: '150%', weight: 'extrabold', tracking: '-0.1px' },
    xsmall: { size: '14px', lineHeight: '160%', weight: 'extrabold', tracking: '-0.1px' },
  },
  body: {
    large: { size: '16px', lineHeight: '150%', weight: 'extrabold', tracking: '-0.1px' },
    medium: { size: '14px', lineHeight: '160%', weight: 'extrabold', tracking: '-0.1px' },
    small: { size: '12px', lineHeight: '133%', weight: 'semibold', tracking: '-0.1px' },
  },
  underline: {
    large: { size: '16px', lineHeight: '150%', weight: 'extrabold', tracking: '-0.1px', underline: true },
    medium: { size: '14px', lineHeight: '150%', weight: 'extrabold', tracking: '-0.1px', underline: true },
    small: { size: '12px', lineHeight: '150%', weight: 'bold', tracking: '-0.1px', underline: true },
  },
  label: {
    large: { size: '16px', lineHeight: '150%', weight: 'extrabold', tracking: '-0.1px' },
    medium: { size: '14px', lineHeight: '150%', weight: 'extrabold', tracking: '-0.1px' },
    small: { size: '12px', lineHeight: '133%', weight: 'semibold', tracking: '-0.1px' },
    xsmall: { size: '11px', lineHeight: '109%', weight: 'bold', tracking: '0px' },
  },
};

// Get style from variant
const getTypographyStyle = (variant: TextVariant) => {
  const [category, size] = variant.split('.') as [keyof typeof typographyConfig, string];
  const config = typographyConfig[category];
  return config[size as keyof typeof config];
};

// Weight mapping
const weightMap = {
  extrabold: 800,
  bold: 700,
  semibold: 600,
  medium: 500,
};

// Styled component
const StyledText = styled.span<{
  $variant: TextVariant;
  $weight?: TextWeight;
  $color?: TextColor;
  $align?: TextAlign;
}>`
  ${({ $variant, $weight, $color, $align }) => {
    const style = getTypographyStyle($variant);
    const weight = $weight || style.weight;
    
    return css`
      font-family: 'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      font-size: ${style.size};
      line-height: ${style.lineHeight};
      font-weight: ${weightMap[weight as keyof typeof weightMap]};
      letter-spacing: ${style.tracking};
      color: ${$color || colors.text.primary};
      text-align: ${$align || 'left'};
      font-style: normal;
      font-feature-settings: 'case';
      
      ${style.underline &&
      css`
        text-decoration: underline;
        text-decoration-skip-ink: none;
        text-decoration-style: solid;
      `}
    `;
  }}
`;

/**
 * Text Component - Typography System
 * 
 * @example
 * // Heading styles
 * <Txt variant="heading.xlarge">페이지 타이틀</Txt>
 * <Txt variant="heading.large">섹션 타이틀</Txt>
 * <Txt variant="heading.medium">콘텐츠 타이틀</Txt>
 * <Txt variant="heading.small">본문 타이틀</Txt>
 * <Txt variant="heading.xsmall">보조 타이틀</Txt>
 * 
 * // Body styles
 * <Txt variant="body.large">본문 텍스트 (큼)</Txt>
 * <Txt variant="body.medium">본문 텍스트 (중간)</Txt>
 * <Txt variant="body.small">본문 텍스트 (작음)</Txt>
 * 
 * // Underline styles (for links)
 * <Txt variant="underline.large">링크 텍스트 (큼)</Txt>
 * <Txt variant="underline.medium">링크 텍스트 (중간)</Txt>
 * <Txt variant="underline.small">링크 텍스트 (작음)</Txt>
 * 
 * // Label styles
 * <Txt variant="label.large">라벨 (큼)</Txt>
 * <Txt variant="label.medium">라벨 (중간)</Txt>
 * <Txt variant="label.small">라벨 (작음)</Txt>
 * <Txt variant="label.xsmall">라벨 (최소)</Txt>
 * 
 * // With custom props
 * <Txt variant="body.medium" weight="semibold" color="#009178">커스텀 텍스트</Txt>
 * <Txt variant="heading.large" align="center" as="h1">중앙 정렬 제목</Txt>
 */
export const Txt: React.FC<TextProps> = ({
  variant = 'body.medium',
  weight,
  color,
  align,
  className,
  children,
  as = 'span',
}) => {
  return (
    <StyledText
      as={as}
      $variant={variant}
      $weight={weight}
      $color={color}
      $align={align}
      className={className}
    >
      {children}
    </StyledText>
  );
};

// Preset components for convenience
export const H1: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Txt variant="heading.xlarge" as="h1" {...props} />
);

export const H2: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Txt variant="heading.large" as="h2" {...props} />
);

export const H3: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Txt variant="heading.medium" as="h3" {...props} />
);

export const H4: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Txt variant="heading.small" as="h4" {...props} />
);

export const H5: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Txt variant="heading.xsmall" as="h5" {...props} />
);

export const Body: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Txt variant="body.medium" {...props} />
);

export const Label: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Txt variant="label.medium" {...props} />
);

export const Link: React.FC<Omit<TextProps, 'variant'>> = (props) => (
  <Txt variant="underline.medium" as="a" {...props} />
);
