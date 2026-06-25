import { forwardRef, InputHTMLAttributes, useState, ReactNode, useRef, useImperativeHandle } from 'react';
import styled from 'styled-components';
import { X, AlertCircle, CheckCircle2 } from 'lucide-react';
import { colors, borderRadius, spacing } from '../../styles/theme';
import { Txt } from '../typography/Text';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  required?: boolean;
  error?: string;
  success?: string;
  maxLength?: number;
  showCount?: boolean;
  clearable?: boolean;
  onClear?: () => void;
  leftIcon?: ReactNode;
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

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

const InputContainer = styled.div<{ 
  $hasError?: boolean; 
  $hasSuccess?: boolean; 
  $isFocused?: boolean;
  $isHovered?: boolean;
  $isDisabled?: boolean;
}>`
  position: relative;
  background-color: ${props => props.$isDisabled ? '#e6e8ea' : colors.background.white};
  border-radius: ${borderRadius.md};
  height: 40px;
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

const InputInner = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
  padding: 4px 12px;
  gap: ${spacing.sm};
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: #b1b8be;
`;

const StyledInput = styled.input`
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
  
  &::placeholder {
    color: #b1b8be;
  }
  
  &:disabled {
    color: #1e2124;
    cursor: not-allowed;
  }
`;

const ClearButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  padding: 2px;
  background-color: #e6e8ea;
  border: none;
  border-radius: 99px;
  cursor: pointer;
  flex-shrink: 0;
  transition: background-color 0.15s ease;
  
  &:hover {
    background-color: #cdd1d5;
  }
  
  svg {
    width: 12px;
    height: 12px;
    color: #6d7882;
  }
`;

const CountText = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  height: 18px;
  min-width: 40px;
  font-size: 12px;
  line-height: 1.5;
  flex-shrink: 0;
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

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      required = false,
      error,
      success,
      maxLength,
      showCount = false,
      clearable = false,
      onClear,
      leftIcon,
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
    const inputRef = useRef<HTMLInputElement>(null);
    
    // Forward the ref to parent
    useImperativeHandle(ref, () => inputRef.current!);
    
    const currentLength = String(value || '').length;
    const hasValue = currentLength > 0;

    const handleClear = (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      
      if (onClear) {
        onClear();
      } else if (onChange && inputRef.current) {
        // Simulate a change event with empty value
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
          window.HTMLInputElement.prototype,
          'value'
        )?.set;
        
        if (nativeInputValueSetter) {
          nativeInputValueSetter.call(inputRef.current, '');
          const event = new Event('input', { bubbles: true });
          inputRef.current.dispatchEvent(event);
        }
        
        // Also call onChange directly
        const syntheticEvent = {
          target: inputRef.current,
          currentTarget: inputRef.current,
        } as React.ChangeEvent<HTMLInputElement>;
        onChange(syntheticEvent);
      }
      
      // Keep focus on input after clearing
      inputRef.current?.focus();
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
      setIsFocused(false);
      onBlur?.(e);
    };

    const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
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
        <InputWrapper>
          <InputContainer
            $hasError={!!error}
            $hasSuccess={!!success}
            $isFocused={isFocused}
            $isHovered={isHovered}
            $isDisabled={disabled}
            onMouseEnter={() => !disabled && setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <InputInner>
              {leftIcon && (
                <IconWrapper>
                  {leftIcon}
                </IconWrapper>
              )}
              <StyledInput
                ref={inputRef}
                value={value}
                onChange={onChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                maxLength={maxLength}
                disabled={disabled}
                {...props}
              />
              {clearable && hasValue && !disabled && (
                <ClearButton 
                  type="button" 
                  onClick={handleClear}
                  onMouseDown={(e) => e.preventDefault()}
                  tabIndex={-1}
                >
                  <X />
                </ClearButton>
              )}
              {showCount && maxLength && (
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
              )}
            </InputInner>
          </InputContainer>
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
        </InputWrapper>
      </FormWrapper>
    );
  }
);

Input.displayName = 'Input';

export default Input;