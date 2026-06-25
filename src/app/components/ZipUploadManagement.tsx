import { useState } from 'react';
import styled from 'styled-components';
import { FolderGit2, ChevronRight, Archive } from 'lucide-react';
import ConfigureRelease from './version/ConfigureRelease';
import VersionHistory from './version/VersionHistory';
import UploadZip from './UploadZip';

const Container = styled.div`
  min-width: 1000px;
  height: 100%;
  background-color: #f9fafb;
  display: flex;
  flex-direction: column;
`;

const TopBar = styled.div`
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const ProjectInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  
  .icon-box {
    width: 36px;
    height: 36px;
    background-color: #dbeafe;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #2563eb;
  }
  
  .details {
    display: flex;
    flex-direction: column;
    gap: 3px;
    
    .project-name {
      color: #111827;
      font-size: 15px;
      font-weight: 600;
    }
    
    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
      color: #6b7280;
      
      svg {
        width: 12px;
        height: 12px;
      }
    }
  }
`;

const TopBarActions = styled.div`
  display: flex;
  gap: 12px;
`;

const CancelButton = styled.button`
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: white;
  color: #374151;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background-color: #f9fafb;
  }
`;

const CreateButton = styled.button`
  padding: 8px 20px;
  border: none;
  border-radius: 6px;
  background-color: #2563eb;
  color: white;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;
  
  &:hover {
    background-color: #1d4ed8;
  }
`;

const ContentWrapper = styled.div`
  flex: 1;
  overflow: hidden;
  padding: 24px;
  display: flex;
  gap: 20px;
`;

const LeftColumn = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const RightColumns = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 20px;
  height: 100%;
`;

const RightSidebar = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
`;

interface ZipUploadManagementProps {
  onBack: () => void;
}

interface VersionFormData {
  versionTag: string;
  description: string;
  filePath: string;
  className: string;
  requirements: string;
}

export default function ZipUploadManagement({ onBack }: ZipUploadManagementProps) {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [formData, setFormData] = useState<VersionFormData>({
    versionTag: 'v 1.5.0',
    description: '',
    filePath: 'auth.router',
    className: 'UserLoginSchema',
    requirements: `fastapi==0.95.0
uvicorn[standard]==0.21.1
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
pydantic[email]==1.10.7`
  });

  const handleCreateVersion = async () => {
    if (!uploadedFile) {
      alert('ZIP 파일을 업로드해주세요.');
      return;
    }

    // Create FormData for multipart/form-data
    const formDataToSend = new FormData();
    
    // Add the ZIP file
    formDataToSend.append('file', uploadedFile);
    
    // Add version information
    formDataToSend.append('versionTag', formData.versionTag);
    formDataToSend.append('description', formData.description);
    formDataToSend.append('filePath', formData.filePath);
    formDataToSend.append('className', formData.className);
    formDataToSend.append('requirements', formData.requirements);
    
    // Add repository name (from the UI)
    formDataToSend.append('repositoryName', 'backend-service');

    try {
      // Example API call - replace with your actual endpoint
      const response = await fetch('/api/versions/create', {
        method: 'POST',
        body: formDataToSend,
        // Don't set Content-Type header - browser will set it automatically with boundary
      });

      if (response.ok) {
        const result = await response.json();
        console.log('Version created successfully:', result);
        alert('버전이 성공적으로 생성되었습니다!');
        onBack();
      } else {
        const error = await response.json();
        console.error('Failed to create version:', error);
        alert(`버전 생성 실패: ${error.message || '알 수 없는 오류'}`);
      }
    } catch (error) {
      console.error('Error creating version:', error);
      alert('버전 생성 중 오류가 발생했습니다.');
    }
  };

  return (
    <Container>
      <TopBar>
        <ProjectInfo>
          <div className="icon-box">
            <FolderGit2 size={18} />
          </div>
          <div className="details">
            <div className="project-name">backend-service</div>
            <div className="breadcrumb">
              <Archive size={12} />
              <span>versions</span>
              <ChevronRight size={12} />
              <span>new</span>
            </div>
          </div>
        </ProjectInfo>
        <TopBarActions>
          <CancelButton onClick={onBack}>Cancel</CancelButton>
          <CreateButton onClick={handleCreateVersion}>Create Version</CreateButton>
        </TopBarActions>
      </TopBar>

      <ContentWrapper>
        <LeftColumn>
          <UploadZip onFileChange={setUploadedFile} uploadedFile={uploadedFile} />
        </LeftColumn>

        <RightColumns>
          <ConfigureRelease showNumber={2} editable={true} />
          <RightSidebar>
            <VersionHistory />
          </RightSidebar>
        </RightColumns>
      </ContentWrapper>
    </Container>
  );
}