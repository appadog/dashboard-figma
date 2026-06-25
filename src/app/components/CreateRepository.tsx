import { useState } from "react";
import styled from "styled-components";
import {
  GitBranch,
  Upload,
  Archive,
  ChevronRight,
  Link as LinkIcon,
  Lock,
  Info,
  X,
  Download,
  FileText,
  AlertTriangle,
  FileCode,
} from "lucide-react";
import { useForm, Controller } from "react-hook-form";
import Input from "./common/Input";
import Textarea from "./common/Textarea";
import { colors } from "../styles/theme";
import { Txt } from "./typography/Text";

const Container = styled.div`
  min-width: 1000px;
  height: 100%;
  background-color: #ffffff;
  display: flex;
  flex-direction: column;
`;

const Header = styled.div`
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: #6b7280;
  font-size: 14px;

  span {
    cursor: pointer;

    &:hover {
      color: #2563eb;
    }
  }

  .current {
    color: #111827;
    font-weight: 500;
  }
`;

const HeaderActions = styled.div`
  display: flex;
  gap: 12px;
`;

const CancelButton = styled.button`
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: white;
  cursor: pointer;
  color: #374151;
  font-size: 14px;
  font-weight: 500;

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

  &:hover {
    background-color: #1d4ed8;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Content = styled.div`
  flex: 1;
  overflow: auto;
  padding: 40px;
  display: flex;
  gap: 32px;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
`;

const LeftPanel = styled.div`
  width: 400px;
  flex-shrink: 0;
`;

const PanelTitle = styled.h2`
  font-size: 20px;
  color: #111827;
  margin: 0 0 8px 0;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;

  svg {
    color: #2563eb;
  }
`;

const PanelSubtitle = styled.p`
  color: #6b7280;
  font-size: 14px;
  margin: 0 0 32px 0;
  line-height: 1.5;
`;

const FormGroup = styled.div`
  margin-bottom: 24px;
`;

const Label = styled.label`
  display: block;
  font-size: 13px;
  color: ${colors.text.primary};
  margin-bottom: 8px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.3px;

  .required {
    color: ${colors.red[50]};
  }
`;

// Remove old styled Input and Textarea - we'll use the new components instead

const HelpText = styled.div`
  font-size: 12px;
  color: ${colors.text.secondary};
  margin-top: 4px;
`;

const TagsInput = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 10px 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  min-height: 42px;
  cursor: text;
  transition: all 0.2s;

  &:focus-within {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const Tag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  background-color: #dbeafe;
  color: #1e40af;
  border-radius: 4px;
  font-size: 13px;

  button {
    background: none;
    border: none;
    color: #1e40af;
    cursor: pointer;
    padding: 0;
    margin-left: 4px;
    display: flex;
    align-items: center;

    &:hover {
      color: #1e3a8a;
    }
  }
`;

const TagInput = styled.input`
  flex: 1;
  min-width: 100px;
  border: none;
  outline: none;
  font-size: 14px;

  &::placeholder {
    color: #9ca3af;
  }
`;

const RadioGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const RadioOption = styled.label`
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  transition: all 0.2s;

  &:hover {
    border-color: #2563eb;
    background-color: #f9fafb;
  }

  input[type="radio"] {
    margin-top: 2px;
    cursor: pointer;
  }

  .content {
    flex: 1;

    .title {
      font-size: 14px;
      color: #111827;
      margin-bottom: 4px;
      font-weight: 500;
    }

    .description {
      font-size: 12px;
      color: #6b7280;
    }
  }
`;

const RightPanel = styled.div`
  flex: 1;
`;

const TabBar = styled.div`
  display: flex;
  gap: 2px;
  border-bottom: 2px solid #e5e7eb;
  margin-bottom: 32px;
`;

const Tab = styled.button<{ $active: boolean }>`
  padding: 12px 24px;
  border: none;
  background: none;
  cursor: pointer;
  color: ${(props) => (props.$active ? "#2563eb" : "#6b7280")};
  border-bottom: 2px solid
    ${(props) => (props.$active ? "#2563eb" : "transparent")};
  margin-bottom: -2px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;

  &:hover {
    color: #2563eb;
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

const ImportSection = styled.div`
  text-align: center;
  padding: 60px 40px;
`;

const Icon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto 24px;
  background-color: #dbeafe;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    color: #2563eb;
  }
`;

const SectionTitle = styled.h3`
  font-size: 24px;
  color: #111827;
  margin: 0 0 12px 0;
  font-weight: 600;
`;

const SectionDescription = styled.p`
  color: #6b7280;
  font-size: 14px;
  margin: 0 0 40px 0;
  line-height: 1.6;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
`;

const UrlInputGroup = styled.div`
  max-width: 600px;
  margin: 0 auto 32px;
  display: flex;
  gap: 12px;
`;

const UrlInput = styled.div`
  flex: 1;
  position: relative;

  input {
    width: 100%;
    padding: 12px 16px 12px 44px;
    border: 1px solid #d1d5db;
    border-radius: 6px;
    font-size: 14px;
    box-sizing: border-box;
    transition: all 0.2s;

    &:focus {
      outline: none;
      border-color: #2563eb;
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
    }

    &::placeholder {
      color: #9ca3af;
    }
  }

  svg {
    position: absolute;
    left: 16px;
    top: 50%;
    transform: translateY(-50%);
    color: #6b7280;
  }
`;

const LinkButton = styled.button`
  padding: 12px 16px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  background-color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  color: #374151;
  transition: all 0.2s;

  &:hover {
    background-color: #f9fafb;
    border-color: #2563eb;
  }
`;

const AuthToggle = styled.div`
  max-width: 600px;
  margin: 0 auto 32px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background-color: #f9fafb;
  border-radius: 6px;
  border: 1px solid #e5e7eb;

  .label {
    display: flex;
    align-items: center;
    gap: 10px;
    color: #111827;
    font-size: 14px;
    font-weight: 500;

    svg {
      color: #6b7280;
    }
  }
`;

const Switch = styled.label`
  position: relative;
  display: inline-block;
  width: 48px;
  height: 26px;

  input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  span {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #d1d5db;
    transition: 0.3s;
    border-radius: 26px;

    &:before {
      position: absolute;
      content: "";
      height: 20px;
      width: 20px;
      left: 3px;
      bottom: 3px;
      background-color: white;
      transition: 0.3s;
      border-radius: 50%;
    }
  }

  input:checked + span {
    background-color: #2563eb;
  }

  input:checked + span:before {
    transform: translateX(22px);
  }
`;

const AuthFields = styled.div`
  max-width: 600px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
`;

const ValidateButton = styled.button`
  padding: 12px 32px;
  border: none;
  border-radius: 6px;
  background-color: #2563eb;
  color: white;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background-color: #1d4ed8;
    box-shadow: 0 4px 6px rgba(37, 99, 235, 0.2);
  }
`;

const InfoNote = styled.div`
  max-width: 600px;
  margin: 32px auto 0;
  padding: 14px 18px;
  background-color: #dbeafe;
  border: 1px solid #93c5fd;
  border-radius: 6px;
  display: flex;
  gap: 12px;

  svg {
    color: #2563eb;
    flex-shrink: 0;
    margin-top: 2px;
  }

  p {
    margin: 0;
    font-size: 13px;
    color: #1e40af;
    line-height: 1.6;
  }
`;

// Zip Upload specific styles
const ZipSection = styled.div`
  padding: 40px;
  text-align: left;
`;

const ZipHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;

  .icon {
    color: #2563eb;
  }

  h3 {
    font-size: 20px;
    color: #111827;
    margin: 0;
    font-weight: 600;
  }
`;

const ZipDescription = styled.p`
  color: #6b7280;
  font-size: 14px;
  margin: 0 0 32px 0;
  line-height: 1.6;
`;

const CodeExample = styled.div`
  margin-bottom: 32px;
`;

const CodeHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;

  .tab {
    padding: 8px 16px;
    background-color: #f3f4f6;
    border-radius: 6px 6px 0 0;
    font-size: 12px;
    color: #374151;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 6px;

    svg {
      width: 14px;
      height: 14px;
    }
  }
`;

const CodeContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 32px;
`;

const CodeBlock = styled.div`
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;

  .title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    color: #374151;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 16px;

    svg {
      color: #2563eb;
    }
  }

  .code-title {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 11px;
    color: #6b7280;
    margin-bottom: 12px;

    svg {
      color: #f59e0b;
    }
  }
`;

const CodePre = styled.pre`
  margin: 0;
  padding: 16px;
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 12px;
  font-family: "Courier New", monospace;
  color: #374151;
  overflow-x: auto;
  line-height: 1.7;

  .folder {
    color: #2563eb;
  }

  .file {
    color: #6b7280;
  }

  .optional {
    color: #9ca3af;
    font-style: italic;
  }

  .keyword {
    color: #dc2626;
  }

  .function {
    color: #7c3aed;
  }

  .string {
    color: #059669;
  }

  .comment {
    color: #9ca3af;
  }
`;

const TreeLine = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
  padding-left: ${(props) =>
    props.level ? props.level * 20 : 0}px;
`;

const WarningBox = styled.div`
  padding: 16px 20px;
  background-color: #fef3c7;
  border: 1px solid #fbbf24;
  border-radius: 8px;
  display: flex;
  gap: 12px;
  margin-bottom: 32px;

  svg {
    color: #f59e0b;
    flex-shrink: 0;
    margin-top: 2px;
  }

  .content {
    flex: 1;

    .title {
      font-size: 14px;
      color: #92400e;
      font-weight: 600;
      margin-bottom: 4px;
    }

    .description {
      font-size: 13px;
      color: #92400e;
      line-height: 1.6;
    }
  }
`;

const DownloadButton = styled.button`
  padding: 12px 24px;
  border: 1px solid #2563eb;
  border-radius: 6px;
  background-color: white;
  color: #2563eb;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.2s;

  &:hover {
    background-color: #2563eb;
    color: white;
  }
`;

interface CreateRepositoryProps {
  onValidate?: (type: "git" | "zip") => void;
  onBack?: () => void;
}

// Form type definitions
interface BaseFormData {
  name: string;
  description: string;
  tags: string[];
  visibility: "private" | "public";
}

interface DirectInputFormData extends BaseFormData {
  type: "direct";
}

interface GitImportFormData extends BaseFormData {
  type: "git";
  gitUrl: string;
  authRequired: boolean;
  username?: string;
  password?: string;
}

interface ZipUploadFormData extends BaseFormData {
  type: "zip";
  zipFile?: File;
}

type RepositoryFormData =
  | DirectInputFormData
  | GitImportFormData
  | ZipUploadFormData;

export default function CreateRepository({ 
  onValidate = () => {}, 
  onBack = () => {} 
}: CreateRepositoryProps = {}) {
  const [activeTab, setActiveTab] = useState<
    "direct" | "git" | "zip"
  >("direct");
  const [authRequired, setAuthRequired] = useState(false);
  const [tagInput, setTagInput] = useState("");

  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RepositoryFormData>({
    defaultValues: {
      type: "git",
      name: "",
      description: "",
      tags: ["utility"],
      gitUrl: "",
      username: "",
      password: "",
      authRequired: false,
    },
  });

  // Watch values for clearable button
  const nameValue = watch("name");
  const descriptionValue = watch("description");
  const gitUrlValue = watch("gitUrl");
  const usernameValue = watch("username");
  const passwordValue = watch("password");

  const tags = watch("tags") || [];
  const visibility = watch("visibility");

  const handleAddTag = (
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Enter" && tagInput.trim()) {
      e.preventDefault();
      setValue("tags", [...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const removeTag = (index: number) => {
    setValue(
      "tags",
      tags.filter((_, i) => i !== index),
    );
  };

  const handleTabChange = (tab: "direct" | "git" | "zip") => {
    setActiveTab(tab);
    setValue("type", tab);
  };

  const onSubmit = (data: RepositoryFormData) => {
    console.log("Form Data:", data);

    // Validate based on type
    if (data.type === "git") {
      if (!data.gitUrl) {
        alert("Please enter a Git repository URL");
        return;
      }
      if (
        data.authRequired &&
        (!data.username || !data.password)
      ) {
        alert(
          "Please enter username and password for authentication",
        );
        return;
      }
    }

    // Call onValidate with appropriate type
    onValidate(data.type === "git" ? "git" : "zip");
  };

  return (
    <Container>
      <Header>
        <Breadcrumb>
          <span onClick={onBack}>Repositories</span>
          <ChevronRight size={16} />
          <span className="current">Create New</span>
        </Breadcrumb>
        <HeaderActions>
          <CancelButton onClick={onBack}>Cancel</CancelButton>
          <CreateButton onClick={handleSubmit(onSubmit)}>
            Create Repository
          </CreateButton>
        </HeaderActions>
      </Header>

      <Content>
        <LeftPanel>
          <PanelTitle>
            <GitBranch size={24} />
            Repository Details
          </PanelTitle>
          <PanelSubtitle>
            Configure the core settings for your new project.
          </PanelSubtitle>

          <FormGroup>
            <Input
              label="Name"
              required
              type="text"
              placeholder="e.g. quantum-engine-v2"
              error={errors.name?.message}
              clearable={true}
              value={nameValue}
              {...register("name", {
                required: "Name is required",
              })}
            />
            {!errors.name && (
              <HelpText>
                Great repository names are short and memorable.
              </HelpText>
            )}
          </FormGroup>

          <FormGroup>
            <Textarea
              label="Description"
              placeholder="What is this project about?"
              minHeight="80px"
              value={descriptionValue}
              {...register("description")}
            />
          </FormGroup>

          <FormGroup>
            <Label>Tags</Label>
            <TagsInput>
              {tags.map((tag, index) => (
                <Tag key={index}>
                  {tag}
                  <button
                    onClick={() => removeTag(index)}
                    type="button"
                  >
                    <X size={14} />
                  </button>
                </Tag>
              ))}
              <TagInput
                type="text"
                placeholder="Add tags..."
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleAddTag}
              />
            </TagsInput>
          </FormGroup>

          <FormGroup>
            <Label>Visibility</Label>
            <RadioGroup>
              <RadioOption>
                <input
                  type="radio"
                  value="private"
                  {...register("visibility")}
                  checked={visibility === "private"}
                />
                <div className="content">
                  <div className="title">🔒 Private</div>
                  <div className="description">
                    Only you and contributors can see this.
                  </div>
                </div>
              </RadioOption>
              <RadioOption>
                <input
                  type="radio"
                  value="public"
                  {...register("visibility")}
                  checked={visibility === "public"}
                />
                <div className="content">
                  <div className="title">👁 Public</div>
                  <div className="description">
                    Anyone on the internet can see this
                    repository.
                  </div>
                </div>
              </RadioOption>
            </RadioGroup>
          </FormGroup>
        </LeftPanel>

        <RightPanel>
          <TabBar>
            <Tab
              $active={activeTab === "direct"}
              onClick={() => handleTabChange("direct")}
            >
              <Upload size={18} />
              Direct Input
            </Tab>
            <Tab
              $active={activeTab === "git"}
              onClick={() => handleTabChange("git")}
            >
              <GitBranch size={18} />
              Git Import
            </Tab>
            <Tab
              $active={activeTab === "zip"}
              onClick={() => handleTabChange("zip")}
            >
              <Archive size={18} />
              Zip Upload
            </Tab>
          </TabBar>

          {activeTab === "direct" && (
            <ImportSection>
              <Icon>
                <Upload size={40} />
              </Icon>
              <SectionTitle>Direct Input</SectionTitle>
              <SectionDescription>
                Manually input your repository data directly.
              </SectionDescription>
            </ImportSection>
          )}

          {activeTab === "git" && (
            <ImportSection>
              <Icon>
                <GitBranch size={40} />
              </Icon>
              <SectionTitle>
                Import from Version Control
              </SectionTitle>
              <SectionDescription>
                Migrate an existing repository from another Git
                provider securely.
              </SectionDescription>

              <UrlInputGroup>
                <Input
                  type="text"
                  placeholder="github.com/username/repo.git"
                  leftIcon={<LinkIcon size={16} />}
                  clearable
                  value={gitUrlValue}
                  {...register("gitUrl")}
                />
              </UrlInputGroup>

              <AuthToggle>
                <div className="label">
                  <Lock size={18} />
                  <span>Authentication Required?</span>
                </div>
                <Switch>
                  <Controller
                    name="authRequired"
                    control={control}
                    render={({ field }) => (
                      <input
                        type="checkbox"
                        checked={field.value}
                        onChange={(e) => {
                          field.onChange(e.target.checked);
                          setAuthRequired(e.target.checked);
                        }}
                      />
                    )}
                  />
                  <span></span>
                </Switch>
              </AuthToggle>

              {authRequired && (
                <AuthFields>
                  <Input
                    label="Username"
                    type="text"
                    placeholder="git-user"
                    value={usernameValue}
                    {...register("username")}
                  />
                  <Input
                    label="Access Token / Password"
                    type="password"
                    placeholder="••••••••••••"
                    value={passwordValue}
                    {...register("password")}
                  />
                </AuthFields>
              )}

              <InfoNote>
                <Info size={16} />
                <p>
                  We do not store your credentials permanently.
                  They are only used for the initial clone.
                </p>
              </InfoNote>

              <div style={{ marginTop: "40px" }}>
                <ValidateButton
                  type="button"
                  onClick={handleSubmit(onSubmit)}
                >
                  Validate Git Repository
                </ValidateButton>
              </div>

              <div style={{ marginTop: "20px" }}>
                <a
                  href="#"
                  style={{
                    color: "#2563eb",
                    fontSize: "14px",
                    textDecoration: "none",
                  }}
                >
                  Need help connecting? →
                </a>
              </div>
            </ImportSection>
          )}

          {activeTab === "zip" && (
            <ZipSection>
              <ZipHeader>
                <Archive className="icon" size={24} />
                <h3>Zip Archive Configuration</h3>
              </ZipHeader>
              <ZipDescription>
                Please ensure your archive matches the following
                structure for optimal compatibility. The root of
                your zip file must contain these specific files.
              </ZipDescription>

              <CodeContainer>
                <CodeBlock>
                  <div className="title">
                    <Archive size={14} />
                    Directory Structure
                  </div>
                  <CodePre>
                    <div>project-root/</div>
                    <div style={{ paddingLeft: "20px" }}>
                      ├── <span className="folder">src/</span>
                    </div>
                    <div style={{ paddingLeft: "40px" }}>
                      │ ├──{" "}
                      <span className="file">main.py</span>
                    </div>
                    <div style={{ paddingLeft: "40px" }}>
                      │ └──{" "}
                      <span className="file">utils.py</span>
                    </div>
                    <div style={{ paddingLeft: "20px" }}>
                      ├──{" "}
                      <span className="file">
                        requirements.txt
                      </span>
                    </div>
                    <div style={{ paddingLeft: "20px" }}>
                      ├──{" "}
                      <span className="file">Dockerfile</span>
                    </div>
                    <div style={{ paddingLeft: "20px" }}>
                      <span className="optional">Optional</span>
                    </div>
                    <div style={{ paddingLeft: "20px" }}>
                      └──{" "}
                      <span className="file">README.md</span>
                    </div>
                  </CodePre>
                </CodeBlock>

                <CodeBlock>
                  <div className="title">
                    <FileCode size={14} />
                    main.py example
                  </div>
                  <CodePre>
                    <span className="keyword">import</span> os
                    {"\n"}
                    <span className="keyword">
                      from
                    </span> flask{" "}
                    <span className="keyword">import</span>{" "}
                    Flask{"\n"}
                    {"\n"}
                    app = Flask(
                    <span className="function">__name__</span>)
                    {"\n"}
                    {"\n"}
                    <span className="comment">
                      @app.route("/")
                    </span>
                    {"\n"}
                    <span className="keyword">def</span>{" "}
                    <span className="function">hello</span>():
                    {"\n"}
                    {"    "}
                    <span className="keyword">return</span>{" "}
                    <span className="string">
                      "Hello World!"
                    </span>
                  </CodePre>
                </CodeBlock>
              </CodeContainer>

              <WarningBox>
                <AlertTriangle size={20} />
                <div className="content">
                  <div className="title">
                    Root Level Requirement
                  </div>
                  <div className="description">
                    Files must be placed directly at the root of
                    the ZIP archive. Do not nest your project
                    inside a parent folder, or the build process
                    will fail.
                  </div>
                </div>
              </WarningBox>

              <div style={{ textAlign: "center" }}>
                <DownloadButton>
                  <Download size={18} />
                  Download Sample ZIP File
                </DownloadButton>
              </div>

              <div
                style={{
                  marginTop: "32px",
                  textAlign: "center",
                }}
              >
                <ValidateButton
                  onClick={() => onValidate("zip")}
                >
                  Validate & Process ZIP
                </ValidateButton>
              </div>

              <div
                style={{
                  marginTop: "16px",
                  textAlign: "center",
                }}
              >
                <a
                  href="#"
                  style={{
                    color: "#2563eb",
                    fontSize: "14px",
                    textDecoration: "none",
                  }}
                >
                  Having trouble with your ZIP? →
                </a>
              </div>
            </ZipSection>
          )}
        </RightPanel>
      </Content>
    </Container>
  );
}