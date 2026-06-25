import styled from 'styled-components';
import { GitBranch, Upload, Package } from 'lucide-react';
import { colors, spacing, borderRadius } from '../../styles/theme';
import { ActionButton } from '../common/Button';
import Lottie from 'lottie-react';
import runningAnimation from './runningAnimation.json';
import stoppedAnimation from './stoppedAnimation.json';
import { Txt } from '../typography/Text';

const Card = styled.div`
  background-color: ${colors.background.white};
  border: 1px solid ${colors.border.light};
  border-radius: ${borderRadius.xl};
  padding: ${spacing.xl};
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    border-color: ${colors.primary};
    box-shadow: ${colors.shadow.card};
    transform: translateY(-2px);
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.md};
  margin-bottom: ${spacing.lg};
`;

const CardIcon = styled.div<{ $type: 'git' | 'zip' | 'direct' }>`
  width: 40px;
  height: 40px;
  border-radius: ${borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  background-color: ${props => {
    switch (props.$type) {
      case 'git': return colors.status.git.bg;
      case 'zip': return colors.status.zip.bg;
      case 'direct': return colors.status.direct.bg;
      default: return colors.background.light;
    }
  }};
  color: ${props => {
    switch (props.$type) {
      case 'git': return colors.status.git.text;
      case 'zip': return colors.status.zip.text;
      case 'direct': return colors.status.direct.text;
      default: return colors.text.secondary;
    }
  }};
`;

const CardInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: ${spacing.lg};
  padding-top: ${spacing.lg};
  border-top: 1px solid ${colors.border.light};
`;

const CardMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
  font-size: 12px;
  color: ${colors.text.secondary};
`;

const TimeAgo = styled.span`
  color: ${colors.text.secondary};
  font-size: 12px;
`;

const StatusBadge = styled.div<{ $status: 'running' | 'stopped' }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 20px;
  background-color: ${props => props.$status === 'running' 
    ? colors.status.running.bg 
    : colors.status.stopped.bg};
  border: 1px solid ${props => props.$status === 'running' 
    ? colors.blue[20] 
    : colors.orange[20]};
`;

const LottieWrapper = styled.div`
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

interface RepositoryCardProps {
  name: string;
  description: string;
  source: 'git' | 'zip' | 'direct';
  lastUpdated: string;
  latestVersion: string;
  status?: 'running' | 'stopped';
  onClick?: () => void;
  onActionClick?: () => void;
}

export default function RepositoryCard({
  name,
  description,
  source,
  lastUpdated,
  latestVersion,
  status,
  onClick,
  onActionClick,
}: RepositoryCardProps) {
  const getSourceIcon = () => {
    switch (source) {
      case 'git':
        return <GitBranch size={20} />;
      case 'zip':
        return <Upload size={20} />;
      case 'direct':
        return <Package size={20} />;
      default:
        return <Package size={20} />;
    }
  };

  return (
    <Card onClick={onClick}>
      <CardHeader>
        <CardIcon $type={source}>
          {getSourceIcon()}
        </CardIcon>
        <CardInfo>
          <Txt variant="heading.small" weight="semibold" as="h3" style={{ margin: '0 0 6px 0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {name}
          </Txt>
          <Txt variant="body.small" weight="medium" color={colors.text.secondary} as="p" style={{ margin: 0, lineHeight: '1.5', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {description}
          </Txt>
        </CardInfo>
      </CardHeader>
      <CardFooter>
        <CardMeta>
          <MetaRow>
            <Package size={14} />
            <Txt variant="label.small" weight="medium" color={colors.text.secondary}>
              {latestVersion}
            </Txt>
          </MetaRow>
          <MetaRow>
            <Txt variant="label.small" weight="medium" color={colors.text.secondary}>
              {lastUpdated}
            </Txt>
          </MetaRow>
          {status && (
            <MetaRow>
              <StatusBadge $status={status}>
                <LottieWrapper>
                  <Lottie
                    animationData={status === 'running' ? runningAnimation : stoppedAnimation}
                    loop
                    autoplay
                    style={{ width: '100%', height: '100%' }}
                  />
                </LottieWrapper>
                <Txt 
                  variant="label.small" 
                  weight="bold" 
                  color={status === 'running' ? colors.status.running.text : colors.status.stopped.text}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </Txt>
              </StatusBadge>
            </MetaRow>
          )}
        </CardMeta>
        <ActionButton onClick={(e) => {
          e.stopPropagation();
          onActionClick?.();
        }}>
          •••
        </ActionButton>
      </CardFooter>
    </Card>
  );
}