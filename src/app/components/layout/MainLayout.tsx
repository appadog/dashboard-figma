import styled from 'styled-components';
import Sidebar from '../common/Sidebar';
import { ReactNode } from 'react';

const Container = styled.div`
  display: flex;
  width: 100%;
  height: 100%;
`;

const Content = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: auto;
  min-width: 0;
`;

interface MainLayoutProps {
  children: ReactNode;
  activeNav?: string;
  onNavigate?: (item: string) => void;
}

export default function MainLayout({ children, activeNav, onNavigate }: MainLayoutProps) {
  return (
    <Container>
      <Sidebar activeItem={activeNav} onNavigate={onNavigate} />
      <Content>{children}</Content>
    </Container>
  );
}