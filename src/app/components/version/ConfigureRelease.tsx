import styled from 'styled-components';
import { CheckCircle2, FileCode, Settings as SettingsIcon, File, Box, Folder } from 'lucide-react';

const Card = styled.div`
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
`;

const CardHeader = styled.div`
  padding: 18px 20px;
  border-bottom: 1px solid #e5e7eb;
  
  .header-top {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 6px;
    
    .number {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background-color: #2563eb;
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: 600;
    }
    
    h3 {
      margin: 0;
      color: #111827;
      font-size: 15px;
      font-weight: 600;
    }
  }
`;

const CardContent = styled.div`
  padding: 20px;
  flex: 1;
  overflow-y: auto;
`;

const FormGroup = styled.div`
  margin-bottom: 20px;
`;

const Label = styled.label`
  display: block;
  font-size: 11px;
  color: #6b7280;
  margin-bottom: 8px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const VersionInput = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  
  input {
    flex: 1;
    padding: 10px 14px;
    background-color: #ffffff;
    border: 1px solid #10b981;
    border-radius: 6px;
    color: #111827;
    font-size: 14px;
    font-weight: 500;
    
    &:focus {
      outline: none;
      border-color: #10b981;
      box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
    }
  }
  
  .check-icon {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background-color: #10b981;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
  }
  
  .settings-btn {
    padding: 8px;
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 6px;
    color: #6b7280;
    cursor: pointer;
    display: flex;
    align-items: center;
    transition: all 0.2s;
    
    &:hover {
      background-color: #f9fafb;
      border-color: #d1d5db;
    }
  }
`;

const LatestVersion = styled.div`
  font-size: 11px;
  color: #6b7280;
  margin-top: 6px;
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 12px 14px;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  color: #111827;
  font-size: 13px;
  min-height: 100px;
  resize: vertical;
  box-sizing: border-box;
  font-family: inherit;
  
  &:focus {
    outline: none;
    border-color: #2563eb;
    background-color: #ffffff;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
  
  &::placeholder {
    color: #9ca3af;
  }
`;

const ModuleList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 20px;
`;

const ModuleItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  
  .icon {
    width: 32px;
    height: 32px;
    border-radius: 6px;
    background-color: #2563eb;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    flex-shrink: 0;
  }
  
  .info {
    flex: 1;
    min-width: 0;
    
    .name {
      color: #2563eb;
      font-size: 13px;
      margin-bottom: 4px;
      font-weight: 500;
    }

    input {
      width: 100%;
      padding: 6px 10px;
      background-color: #ffffff;
      border: 1px solid #d1d5db;
      border-radius: 4px;
      color: #2563eb;
      font-size: 13px;
      font-weight: 500;
      margin-bottom: 4px;
      box-sizing: border-box;
      
      &:focus {
        outline: none;
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
      }
    }
    
    .status {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 11px;
      color: #6b7280;
      
      svg {
        width: 12px;
        height: 12px;
        color: #10b981;
      }
    }
  }
`;

const RequirementsBox = styled.div`
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px;
  
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 12px;
    
    .title {
      color: #6b7280;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
    }
    
    .path {
      color: #9ca3af;
      font-size: 10px;
      font-family: 'Courier New', monospace;
    }
  }
`;

const EmptyPlaceholder = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 16px;
  text-align: center;
  background-color: #f9fafb;
  border: 1px dashed #d1d5db;
  border-radius: 6px;
  
  .icon-wrapper {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background-color: #e5e7eb;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12px;
    color: #9ca3af;
  }
  
  .title {
    font-size: 13px;
    font-weight: 500;
    color: #6b7280;
    margin-bottom: 4px;
  }
  
  .description {
    font-size: 11px;
    color: #9ca3af;
    line-height: 1.5;
    max-width: 240px;
  }
`;

const RequirementsTextarea = styled.textarea`
  width: 100%;
  margin: 0;
  padding: 14px;
  background-color: #1f2937;
  border: 1px solid #374151;
  border-radius: 6px;
  font-size: 11px;
  font-family: 'Courier New', monospace;
  line-height: 1.7;
  color: #34d399;
  resize: vertical;
  min-height: 120px;
  box-sizing: border-box;
  
  &:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
  
  &::placeholder {
    color: #6b7280;
  }
`;

interface ConfigureReleaseProps {
  showNumber?: boolean | number;
  modules?: {filePath: string, className: string};
  editable?: boolean;
}

export default function ConfigureRelease({ showNumber = false, modules, editable = false }: ConfigureReleaseProps) {
  const defaultModule = { filePath: 'auth.router', className: 'UserLoginSchema' };

  const displayModule = modules || defaultModule;
  
  // 폴더가 선택되지 않았는지 확인
  const isScopeSelected = displayModule.filePath !== 'No scope selected';

  const content = (
    <>
      <FormGroup>
        <Label>NEW VERSION TAG</Label>
        <VersionInput>
          <input type="text" defaultValue="v 1.5.0" />
          <div className="check-icon">
            <CheckCircle2 size={18} />
          </div>
          <button className="settings-btn">
            <SettingsIcon size={18} />
          </button>
        </VersionInput>
        <LatestVersion>Latest: v1.4.2</LatestVersion>
      </FormGroup>

      <FormGroup>
        <Label>VERSION DESCRIPTION</Label>
        <Textarea placeholder="Enter release notes or summary..." />
      </FormGroup>

      <FormGroup>
        <Label>DETECTED MODULES</Label>
        {isScopeSelected ? (
          <ModuleList>
            <ModuleItem>
              <div className="icon">
                <File size={16} />
              </div>
              <div className="info">
                {editable ? (
                  <input 
                    type="text" 
                    defaultValue={displayModule.filePath}
                    placeholder="Enter file path..."
                  />
                ) : (
                  <div className="name">{displayModule.filePath}</div>
                )}
                <div className="status">
                  <CheckCircle2 />
                  File Path
                </div>
              </div>
            </ModuleItem>
            <ModuleItem>
              <div className="icon">
                <Box size={16} />
              </div>
              <div className="info">
                {editable ? (
                  <input 
                    type="text" 
                    defaultValue={displayModule.className}
                    placeholder="Enter class name..."
                  />
                ) : (
                  <div className="name">{displayModule.className}</div>
                )}
                <div className="status">
                  <CheckCircle2 />
                  Class Name
                </div>
              </div>
            </ModuleItem>
          </ModuleList>
        ) : (
          <EmptyPlaceholder>
            <div className="icon-wrapper">
              <Folder size={20} />
            </div>
            <div className="title">폴더가 선택되지 않았습니다</div>
            <div className="description">
              Select Scope에서 폴더를 선택하면<br />
              프로젝트의 모듈이 감지됩니다
            </div>
          </EmptyPlaceholder>
        )}
      </FormGroup>

      <RequirementsBox>
        <div className="header">
          <div className="title">REQUIREMENTS.TXT</div>
          <div className="path">src/auth/requirements.txt</div>
        </div>
        {isScopeSelected ? (
          <RequirementsTextarea 
            defaultValue={`fastapi==0.95.0
uvicorn[standard]==0.21.1
python-jose[cryptography]==3.3.0
passlib[bcrypt]==1.7.4
pydantic[email]==1.10.7`}
            placeholder="Enter package requirements..."
          />
        ) : (
          <EmptyPlaceholder>
            <div className="icon-wrapper">
              <File size={20} />
            </div>
            <div className="title">requirements를 찾을 수 없습니다</div>
            <div className="description">
              폴더를 선택하면 requirements.txt를<br />
              불러와서 수정할 수 있습니다
            </div>
          </EmptyPlaceholder>
        )}
      </RequirementsBox>
    </>
  );

  if (showNumber !== false) {
    const numberToShow = typeof showNumber === 'number' ? showNumber : 3;
    return (
      <Card>
        <CardHeader>
          <div className="header-top">
            <div className="number">{numberToShow}</div>
            <h3>Configure Release</h3>
          </div>
        </CardHeader>
        <CardContent>
          {content}
        </CardContent>
      </Card>
    );
  }

  return <>{content}</>;
}