import React from 'react';
import styled from 'styled-components';
import { Txt } from './typography/Text';
import { colors } from '../styles/theme';

interface ListEmptyProps {
  type?: 'empty' | 'no-result';
  title?: string;
  description?: string;
}

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  padding: 80px 20px;
`;

const ComponentWrapper = styled.div`
  position: relative;
  width: 360px;
  height: 360px;
  flex-shrink: 0;
`;

const BackgroundCard1 = styled.div`
  position: absolute;
  right: -0.26px;
  top: 0;
  width: 213.934px;
  height: 232.868px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BackgroundCard1Inner = styled.div`
  flex: none;
  transform: rotate(15deg);
`;

const BackgroundRect1 = styled.div`
  width: 169.018px;
  height: 195.795px;
  background: rgba(0, 0, 0, 0.03);
  border: 1.5px dashed rgba(0, 0, 0, 0.1);
  border-radius: 20px;
`;

const BackgroundCard2 = styled.div`
  position: absolute;
  bottom: -0.1px;
  left: -0.37px;
  width: 249.486px;
  height: 263.104px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BackgroundCard2Inner = styled.div`
  flex: none;
  transform: rotate(150deg) scaleY(-1);
`;

const BackgroundRect2 = styled.div`
  width: 169.018px;
  height: 206.224px;
  background: rgba(0, 0, 0, 0.03);
  border: 1.5px dashed rgba(0, 0, 0, 0.1);
  border-radius: 20px;
`;

const MainCard = styled.div`
  position: absolute;
  left: 64px;
  top: 48px;
  width: 232px;
  height: 264px;
  background: ${colors.background.light};
  border: 1.5px dashed ${colors.border.default};
  border-radius: 20px;
`;

const TextContentWrapper = styled.div`
  position: absolute;
  left: 84px;
  top: 200px;
  width: 192px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  text-align: center;
  letter-spacing: -0.1px;
`;

const IconFrameWrapper = styled.div`
  position: absolute;
  left: 144px;
  top: 96px;
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 17px 19px;
  background: ${colors.gray[10]};
  border-radius: 99px;
`;

const IconFrameBorder = styled.div`
  position: absolute;
  inset: 0;
  border: 1.5px dashed ${colors.border.default};
  border-radius: 99px;
  pointer-events: none;
`;

const IconWrapper = styled.div`
  position: relative;
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  
  svg {
    display: block;
    width: 100%;
    height: 100%;
  }
`;

function TextContent({ title, description }: { title: string; description: string }) {
  return (
    <TextContentWrapper>
      <Txt variant="heading.small" weight="extrabold" style={{ width: '100%', textAlign: 'center' }}>
        {title}
      </Txt>
      <Txt variant="body.medium" weight="medium" color={colors.gray[40]} style={{ width: '100%', textAlign: 'center', whiteSpace: 'pre-line' }}>
        {description}
      </Txt>
    </TextContentWrapper>
  );
}

function LucideX() {
  return (
    <IconWrapper>
      <svg fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g>
          <path 
            d="M18 6L6 18M6 6L18 18" 
            stroke={colors.gray[30]}
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth="2" 
          />
        </g>
      </svg>
    </IconWrapper>
  );
}

function IconFrame() {
  return (
    <IconFrameWrapper>
      <IconFrameBorder />
      <LucideX />
    </IconFrameWrapper>
  );
}

function EmptyComponent({ title, description }: { title: string; description: string }) {
  return (
    <ComponentWrapper>
      <BackgroundCard1>
        <BackgroundCard1Inner>
          <BackgroundRect1 />
        </BackgroundCard1Inner>
      </BackgroundCard1>
      <BackgroundCard2>
        <BackgroundCard2Inner>
          <BackgroundRect2 />
        </BackgroundCard2Inner>
      </BackgroundCard2>
      <MainCard />
      <TextContent title={title} description={description} />
      <IconFrame />
    </ComponentWrapper>
  );
}

const ListEmpty: React.FC<ListEmptyProps> = ({
  type = 'empty',
  title,
  description,
}) => {
  // 타입에 따른 기본 메시지 설정
  const defaultMessages = {
    empty: {
      title: '목록이 없어요!',
      description: '생성된 프로젝트가 없습니다.\n새로 만들기를 시작해주세요.',
    },
    'no-result': {
      title: '검색 결과가 없습니다',
      description: '검색어를 확인하거나\n다른 검색어로 시도해보세요.',
    },
  };

  const displayTitle = title || defaultMessages[type].title;
  const displayDescription = description || defaultMessages[type].description;

  return (
    <Container>
      <EmptyComponent title={displayTitle} description={displayDescription} />
    </Container>
  );
};

export default ListEmpty;