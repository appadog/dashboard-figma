import { forwardRef, TextareaHTMLAttributes, useState, useRef, useImperativeHandle } from 'react';
import styled from 'styled-components';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { colors, borderRadius, spacing } from '../../styles/theme';
import { Txt } from '../typography/Text';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  required?: boolean;
  error?: string;
  success?: string;
  maxLength?: number;
  showCount?: boolean;
  minHeight?: string;
}

const FormWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${spacing.sm};
  width: 100%;
`;

const LabelWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 2px;
`;

const Asterisk = styled.svg`
  width: 12px;
  height: 12px;
  flex-shrink: 0;
`;

const TextareaWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const TextareaContainer = styled.div<{ 
  $hasError?: boolean; 
  $hasSuccess?: boolean; 
  $isFocused?: boolean;
  $isHovered?: boolean;
  $isDisabled?: boolean;
  $minHeight?: string;
}>`
  position: relative;
  background-color: ${props => props.$isDisabled ? '#e6e8ea' : colors.background.white};
  border-radius: ${borderRadius.md};
  min-height: ${props => props.$minHeight || '100px'};
  width: 100%;
  transition: all 0.15s ease;
  
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border: 1.5px solid ${props => {
      if (props.$hasError) return '#de3412';
      if (props.$isFocused || props.$isHovered) return colors.primary[50];
      return '#cdd1d5';
    }};
    border-radius: ${borderRadius.md};
    pointer-events: none;
    transition: border-color 0.15s ease;
  }
`;

const TextareaInner = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 12px;
  gap: ${spacing.sm};
`;

const StyledTextarea = styled.textarea`
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  background: transparent;
  font-family: 'Pretendard', sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #1e2124;
  letter-spacing: -0.1px;
  line-height: 1.5;
  resize: vertical;
  
  &::placeholder {
    color: #b1b8be;
  }
  
  &:disabled {
    color: #1e2124;
    cursor: not-allowed;
    resize: none;
  }
`;

const CountTextWrapper = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: 18px;
`;

const CountText = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 18px;
  min-width: 40px;
  font-size: 12px;
  line-height: 1.5;
`;

const MessageWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 4px;
`;

const MessageIcon = styled.div<{ $isError?: boolean }>`
  width: 12px;
  height: 12px;
  flex-shrink: 0;
  
  svg {
    width: 100%;
    height: 100%;
  }
`;

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      required = false,
      error,
      success,
      maxLength,
      showCount = false,
      minHeight,
      value,
      onChange,
      onBlur,
      onFocus,
      disabled,
      ...props
    },
    ref
  ) => {
    const [isFocused, setIsFocused] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    
    // Forward the ref to parent
    useImperativeHandle(ref, () => textareaRef.current!);
    
    const currentLength = String(value || '').length;

    const handleBlur = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const handleFocus = (e: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(true);
      onFocus?.(e);
    };

    return (
      <FormWrapper>
        {label && (
          <LabelWrapper>
            <Txt variant="body.medium" weight="semibold" color="#8a949e">
              {label}
            </Txt>
            {required && (
              <Asterisk viewBox="0 0 12 12" fill="none">
                <path
                  d="M6 1.5V10.5M2.25 4.5L9.75 7.5M9.75 4.5L2.25 7.5"
                  stroke="#DE3412"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Asterisk>
            )}
          </LabelWrapper>
        )}
        <TextareaWrapper>
          <TextareaContainer
            $hasError={!!error}
            $hasSuccess={!!success}
            $isFocused={isFocused}
            $isHovered={isHovered}
            $isDisabled={disabled}
            $minHeight={minHeight}
            onMouseEnter={() => !disabled && setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <TextareaInner>
              <StyledTextarea
                ref={textareaRef}
                value={value}
                onChange={onChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                maxLength={maxLength}
                disabled={disabled}
                {...props}
              />
              {showCount && maxLength && (
                <CountTextWrapper>
                  <CountText>
                    <Txt variant="label.small" weight="medium" color="#1e2124">
                      {currentLength}
                    </Txt>
                    <Txt variant="label.small" weight="medium" color="#b1b8be">
                      /
                    </Txt>
                    <Txt variant="label.small" weight="medium" color="#b1b8be">
                      {maxLength}
                    </Txt>
                  </CountText>
                </CountTextWrapper>
              )}
            </TextareaInner>
          </TextareaContainer>
          {error && (
            <MessageWrapper>
              <MessageIcon $isError>
                <AlertCircle color="#de3412" />
              </MessageIcon>
              <Txt variant="label.small" weight="medium" color="#de3412">
                {error}
              </Txt>
            </MessageWrapper>
          )}
          {success && !error && (
            <MessageWrapper>
              <MessageIcon>
                <CheckCircle2 color="#228738" />
              </MessageIcon>
              <Txt variant="label.small" weight="medium" color="#228738">
                {success}
              </Txt>
            </MessageWrapper>
          )}
        </TextareaWrapper>
      </FormWrapper>
    );
  }
);

Textarea.displayName = 'Textarea';

export default Textarea;
