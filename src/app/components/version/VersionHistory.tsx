import styled from 'styled-components';
import { History } from 'lucide-react';

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
`;

const VersionHistoryCard = styled.div`
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 18px 20px;
  margin-bottom: 16px;
  
  .header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 8px;
    
    .icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      background-color: #dbeafe;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #2563eb;
    }
    
    .details {
      flex: 1;
      
      .title {
        color: #111827;
        font-size: 14px;
        font-weight: 600;
        margin-bottom: 4px;
      }
      
      .link {
        color: #2563eb;
        font-size: 12px;
        cursor: pointer;
        
        &:hover {
          text-decoration: underline;
        }
      }
    }
  }
`;

const VersionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  flex: 1;
`;

const VersionItem = styled.div`
  padding: 16px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  transition: all 0.2s;
  
  &:hover {
    border-color: #d1d5db;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  }
  
  .version-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 6px;
    
    .version-tag {
      color: #111827;
      font-size: 14px;
      font-weight: 600;
    }
    
    .date {
      color: #9ca3af;
      font-size: 11px;
    }
  }
  
  .description {
    color: #6b7280;
    font-size: 12px;
    line-height: 1.5;
  }
`;

export default function VersionHistory() {
  return (
    <Container>
      <VersionHistoryCard>
        <div className="header">
          <div className="icon">
            <History size={20} />
          </div>
          <div className="details">
            <div className="title">VERSION HISTORY</div>
            <div className="link">View all versions →</div>
          </div>
        </div>
      </VersionHistoryCard>

      <VersionList>
        <VersionItem>
          <div className="version-header">
            <div className="version-tag">v 1.4.2</div>
            <div className="date">Oct 23, 2023</div>
          </div>
          <div className="description">Hotfix for user session persistence on mobile.</div>
        </VersionItem>
        <VersionItem>
          <div className="version-header">
            <div className="version-tag">v 1.4.1</div>
            <div className="date">Oct 20, 2023</div>
          </div>
          <div className="description">Minor UI updates for dashboard components.</div>
        </VersionItem>
        <VersionItem>
          <div className="version-header">
            <div className="version-tag">v 1.4.0</div>
            <div className="date">Oct 12, 2023</div>
          </div>
          <div className="description">Major release: New Auth Flow Integration.</div>
        </VersionItem>
      </VersionList>
    </Container>
  );
}
