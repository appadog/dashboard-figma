import { useState, useRef } from 'react';
import styled from 'styled-components';
import { Archive, X, FileArchive, Check } from 'lucide-react';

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
  
  .subtitle {
    color: #6b7280;
    font-size: 12px;
    padding-left: 34px;
  }
`;

const CardContent = styled.div`
  padding: 20px;
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`;

const UploadArea = styled.div<{ $hasFile?: boolean; $isDragging?: boolean }>`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px dashed ${props => props.$isDragging ? '#2563eb' : props.$hasFile ? '#10b981' : '#d1d5db'};
  border-radius: 12px;
  padding: 60px 40px;
  text-align: center;
  cursor: pointer;
  transition: all 0.2s;
  background-color: ${props => props.$isDragging ? '#f0f9ff' : 'transparent'};
  
  &:hover {
    border-color: #2563eb;
    background-color: #f9fafb;
  }
  
  .icon {
    width: 80px;
    height: 80px;
    margin: 0 auto 24px;
    background-color: ${props => props.$hasFile ? '#d1fae5' : '#e5e7eb'};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: ${props => props.$hasFile ? '#10b981' : '#6b7280'};
  }
  
  .title {
    font-size: 18px;
    color: #111827;
    margin-bottom: 12px;
    font-weight: 600;
  }
  
  .description {
    color: #6b7280;
    font-size: 14px;
    margin-bottom: 8px;
    
    .browse {
      color: #2563eb;
      text-decoration: underline;
      cursor: pointer;
      
      &:hover {
        color: #1d4ed8;
      }
    }
  }
  
  .info {
    color: #9ca3af;
    font-size: 12px;
    margin-top: 16px;
  }
`;

const UploadedFileBox = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background-color: #f0fdf4;
  border: 2px solid #10b981;
  border-radius: 12px;
  
  .file-icon {
    width: 56px;
    height: 56px;
    background-color: #10b981;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    flex-shrink: 0;
  }
  
  .file-info {
    flex: 1;
    min-width: 0;
    
    .file-name {
      font-size: 15px;
      font-weight: 600;
      color: #111827;
      margin-bottom: 6px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    
    .file-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 13px;
      color: #6b7280;
      
      .success-badge {
        display: flex;
        align-items: center;
        gap: 5px;
        color: #10b981;
        font-weight: 500;
        
        svg {
          width: 14px;
          height: 14px;
        }
      }
    }
  }
  
  .remove-btn {
    padding: 8px;
    background-color: white;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    color: #6b7280;
    cursor: pointer;
    display: flex;
    align-items: center;
    transition: all 0.2s;
    
    &:hover {
      background-color: #fee2e2;
      border-color: #ef4444;
      color: #ef4444;
    }
  }
`;

interface UploadZipProps {
  onFileChange: (file: File | null) => void;
  uploadedFile?: File | null;
}

export default function UploadZip({ onFileChange, uploadedFile = null }: UploadZipProps) {
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateFile = (file: File): boolean => {
    // Check file type
    if (!file.name.endsWith('.zip')) {
      alert('ZIP 파일만 업로드할 수 있습니다.');
      return false;
    }
    
    // Check file size (100MB limit)
    const maxSize = 100 * 1024 * 1024; // 100MB in bytes
    if (file.size > maxSize) {
      alert('파일 크기는 100MB를 초과할 수 없습니다.');
      return false;
    }
    
    return true;
  };

  const handleFile = (file: File) => {
    if (validateFile(file)) {
      onFileChange(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemoveFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <Card>
      <CardHeader>
        <div className="header-top">
          <div className="number">1</div>
          <h3>Upload Source Code</h3>
        </div>
        <div className="subtitle">Upload a ZIP file containing your project source code</div>
      </CardHeader>
      <CardContent>
        {!uploadedFile ? (
          <UploadArea
            $isDragging={dragActive}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={handleBrowseClick}
          >
            <div className="icon">
              <Archive size={40} />
            </div>
            <div className="title">Drag & drop your ZIP file here</div>
            <div className="description">
              or <span className="browse">browse</span> to upload from your computer.
            </div>
            <div className="description">
              We'll scan for requirements.txt automatically.
            </div>
            <div className="info">Max size: 100MB • ZIP files only</div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".zip"
              onChange={handleFileInputChange}
              style={{ display: 'none' }}
            />
          </UploadArea>
        ) : (
          <UploadedFileBox>
            <div className="file-icon">
              <FileArchive size={28} />
            </div>
            <div className="file-info">
              <div className="file-name">{uploadedFile.name}</div>
              <div className="file-meta">
                <span>{formatFileSize(uploadedFile.size)}</span>
                <div className="success-badge">
                  <Check />
                  <span>업로드 완료</span>
                </div>
              </div>
            </div>
            <button className="remove-btn" onClick={handleRemoveFile}>
              <X size={18} />
            </button>
          </UploadedFileBox>
        )}
      </CardContent>
    </Card>
  );
}
