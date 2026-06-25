import styled from "styled-components";
import {
  Play,
  CheckCircle,
  GitBranch,
  Settings,
  Cpu,
  FileText,
  Box,
  Code,
  Database,
  Globe,
  Layers,
} from "lucide-react";

const Container = styled.div`
  height: 100%;
  overflow-y: auto;
  padding: 12px 8px 12px 0px;
  background: white;
`;

const Section = styled.div`
  margin-bottom: 28px;
  padding-bottom: 24px;
  border-bottom: 1px solid #e1e4e8;

  &:last-child {
    border-bottom: none;
  }
`;

const SectionTitle = styled.h3`
  font-size: 15px;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0 0 18px 0;
  display: flex;
  align-items: center;
  gap: 10px;

  svg {
    color: #009178;
  }
`;

const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
  
  @media (max-width: 500px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.div`
  font-size: 12px;
  font-weight: 700;
  color: #5a5a5a;
  text-transform: uppercase;
  letter-spacing: 0.8px;
`;

const Value = styled.div`
  font-size: 14px;
  font-weight: 500;
  color: #1a1a1a;
  word-break: break-word;
  line-height: 1.5;
`;

const Badge = styled.span<{ $variant?: string }>`
  display: inline-flex;
  align-items: center;
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  background-color: ${(props) => {
    switch (props.$variant) {
      case "start":
        return "#e6f7f1";
      case "end":
        return "#fee";
      case "condition":
        return "#fff3e0";
      case "processing":
        return "#e3f2fd";
      case "process":
        return "#f3e5f5";
      case "output":
        return "#e8eaf6";
      default:
        return "#f6f8fa";
    }
  }};
  color: ${(props) => {
    switch (props.$variant) {
      case "start":
        return "#059669";
      case "end":
        return "#DC2626";
      case "condition":
        return "#F59E0B";
      case "processing":
        return "#2196F3";
      case "process":
        return "#9C27B0";
      case "output":
        return "#3F51B5";
      default:
        return "#24292e";
    }
  }};
`;

const TypeBadge = styled(Badge)`
  background-color: #f0f6ff;
  color: #0969da;
`;

const ParamsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 8px;
`;

const ParamItem = styled.div`
  padding: 14px;
  background: #f6f8fa;
  border-radius: 6px;
  border-left: 3px solid #009178;
`;

const ParamHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
`;

const ParamKey = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: #1a1a1a;
`;

const ParamType = styled.span`
  font-size: 12px;
  font-weight: 600;
  padding: 3px 8px;
  background: white;
  border-radius: 4px;
  color: #5a5a5a;
  font-family: "Courier New", monospace;
`;

const ParamValue = styled.div`
  font-size: 13px;
  font-weight: 500;
  color: #1a1a1a;
  margin-top: 6px;
  font-family: "Courier New", monospace;
`;

const RequiredTag = styled.span`
  font-size: 10px;
  font-weight: 700;
  padding: 3px 8px;
  background: #dc2626;
  color: white;
  border-radius: 4px;
  margin-left: 8px;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: #6a737d;
  text-align: center;

  svg {
    margin-bottom: 16px;
    color: #d0d7de;
  }

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: #24292e;
    margin: 0 0 8px 0;
  }

  p {
    font-size: 14px;
    color: #6a737d;
    margin: 0;
  }
`;

const CodeValue = styled(Value)`
  font-family: "Courier New", monospace;
  font-size: 12px;
`;

const MonoValue = styled(Value)`
  font-family: "Courier New", monospace;
`;

const BoldValue = styled(Value)`
  font-weight: 600;
  font-size: 14px;
`;

const SmallValue = styled(Value)`
  font-size: 11px;
  color: #6a737d;
`;

const BranchContainer = styled.div`
  margin-top: 8px;
  padding: 10px;
  background: white;
  border: 1px solid #e1e4e8;
  border-radius: 6px;
  font-size: 11px;
`;

const BranchTitle = styled.div`
  font-weight: 600;
  color: #009178;
  margin-bottom: 6px;
`;

const BranchField = styled.div`
  margin-bottom: 4px;
`;

const BranchLabel = styled.span`
  color: #6a737d;
  font-weight: 600;
`;

const RuleBox = styled.div`
  padding: 6px;
  background: #f6f8fa;
  border-radius: 4px;
  margin-bottom: 4px;
  font-size: 10px;
  font-family: "Courier New", monospace;
`;

const ActionBox = styled.div`
  padding: 6px;
  background: #e6f7f1;
  border-radius: 4px;
  margin-bottom: 4px;
  font-size: 10px;
  font-family: "Courier New", monospace;
  color: #059669;
  font-weight: 600;
`;

const RulesList = styled.div`
  margin-top: 6px;
`;

const RulesTitle = styled.div`
  color: #6a737d;
  font-weight: 600;
  margin-bottom: 4px;
`;

const ServiceCard = styled.div<{ $isSelected?: boolean }>`
  padding: 12px;
  background: #f6f8fa;
  border-radius: 8px;
  margin-bottom: 12px;
  border: ${(props) => (props.$isSelected ? "2px" : "1px")}
    solid
    ${(props) => (props.$isSelected ? "#009178" : "#e1e4e8")};
`;

const ServiceHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
`;

const ServiceName = styled.span<{ $isSelected?: boolean }>`
  font-size: 14px;
  font-weight: 600;
  color: ${(props) =>
    props.$isSelected ? "#009178" : "#24292e"};
`;

const MethodBadge = styled.span<{ $method?: string }>`
  font-size: 11px;
  padding: 3px 8px;
  border-radius: 4px;
  font-weight: 600;
  text-transform: uppercase;
  background-color: ${(props) => {
    switch (props.$method?.toLowerCase()) {
      case "post":
        return "#fef3c7";
      case "get":
        return "#dbeafe";
      case "put":
        return "#fce7f3";
      case "delete":
        return "#fee2e2";
      default:
        return "#f3f4f6";
    }
  }};
  color: ${(props) => {
    switch (props.$method?.toLowerCase()) {
      case "post":
        return "#f59e0b";
      case "get":
        return "#3b82f6";
      case "put":
        return "#ec4899";
      case "delete":
        return "#ef4444";
      default:
        return "#6b7280";
    }
  }};
`;

interface NodeInfoProps {
  selectedNode: any;
}

const getRoleIcon = (role: string) => {
  switch (role) {
    case "start":
      return Play;
    case "end":
    case "output":
      return CheckCircle;
    case "condition":
      return GitBranch;
    case "processing":
    case "process":
      return Cpu;
    default:
      return Settings;
  }
};

export default function NodeInfo({
  selectedNode,
}: NodeInfoProps) {
  if (!selectedNode) {
    return (
      <Container>
        <EmptyState>
          <Box size={48} />
          <h3>No Node Selected</h3>
          <p>
            Select a node from the workflow to view its details
          </p>
        </EmptyState>
      </Container>
    );
  }

  const { data } = selectedNode;
  const RoleIcon = getRoleIcon(data?.role);
  const selectedService = data?.services?.find(
    (s: any) => s.service_name === data?.selectedServiceKey,
  );

  return (
    <Container>
      {/* Basic Information */}
      <Section>
        <SectionTitle>
          <RoleIcon size={16} />
          Basic Information
        </SectionTitle>
        <InfoGrid>
          <InfoItem>
            <Label>Node ID</Label>
            <CodeValue>{selectedNode.id}</CodeValue>
          </InfoItem>
          <InfoItem>
            <Label>Node Name</Label>
            <BoldValue>{data?.name || "N/A"}</BoldValue>
          </InfoItem>
          <InfoItem>
            <Label>Role</Label>
            <Value>
              <Badge $variant={data?.role}>
                {data?.role || "N/A"}
              </Badge>
            </Value>
          </InfoItem>
          <InfoItem>
            <Label>Node Type</Label>
            <Value>
              <TypeBadge>{data?.node_type || "N/A"}</TypeBadge>
            </Value>
          </InfoItem>
          {data?.location && (
            <InfoItem>
              <Label>Location</Label>
              <Value>
                <Badge>{data.location}</Badge>
              </Value>
            </InfoItem>
          )}
          {data?.containable !== undefined && (
            <InfoItem>
              <Label>Containable</Label>
              <Value>{data.containable ? "Yes" : "No"}</Value>
            </InfoItem>
          )}
        </InfoGrid>
      </Section>

      {/* Node Info */}
      {data?.node_info && (
        <Section>
          <SectionTitle>
            <FileText size={16} />
            Node Information
          </SectionTitle>
          <InfoGrid>
            <InfoItem>
              <Label>Type</Label>
              <Value>
                <TypeBadge>
                  {data.node_info.type || "N/A"}
                </TypeBadge>
              </Value>
            </InfoItem>
            <InfoItem>
              <Label>Reference ID</Label>
              <CodeValue>
                {data.node_info.ref_id || "N/A"}
              </CodeValue>
            </InfoItem>
            <InfoItem>
              <Label>Version</Label>
              <Value>
                {data.node_info.ref_version || "N/A"}
              </Value>
            </InfoItem>
            {data.node_info.code && (
              <InfoItem>
                <Label>Code</Label>
                <MonoValue>{data.node_info.code}</MonoValue>
              </InfoItem>
            )}
            {data.node_info.title && (
              <InfoItem>
                <Label>Title</Label>
                <Value>{data.node_info.title}</Value>
              </InfoItem>
            )}
            {data.node_info.desc && (
              <InfoItem>
                <Label>Description</Label>
                <Value>{data.node_info.desc}</Value>
              </InfoItem>
            )}
          </InfoGrid>
        </Section>
      )}

      {/* API Info (for external nodes) */}
      {data?.node_type === "external" && data?.api_info && (
        <Section>
          <SectionTitle>
            <Globe size={16} />
            API Information
          </SectionTitle>
          <InfoGrid>
            {data.api_info.base_url && (
              <InfoItem>
                <Label>Base URL</Label>
                <CodeValue>{data.api_info.base_url}</CodeValue>
              </InfoItem>
            )}
          </InfoGrid>
        </Section>
      )}

      {/* Module Info (for module nodes) */}
      {data?.node_type === "module" && data?.module_info && (
        <Section>
          <SectionTitle>
            <Code size={16} />
            Module Information
          </SectionTitle>
          <InfoGrid>
            {data.module_info.module_path && (
              <InfoItem>
                <Label>Module Path</Label>
                <CodeValue>
                  {data.module_info.module_path}
                </CodeValue>
              </InfoItem>
            )}
            {data.module_info.class_name && (
              <InfoItem>
                <Label>Class Name</Label>
                <MonoValue>
                  {data.module_info.class_name}
                </MonoValue>
              </InfoItem>
            )}
          </InfoGrid>
        </Section>
      )}

      {/* Service Information */}
      {selectedService && (
        <Section>
          <SectionTitle>
            <Layers size={16} />
            Service Information
          </SectionTitle>
          <ServiceCard>
            <ServiceHeader>
              <ServiceName>
                {selectedService.service_name}
              </ServiceName>
              {selectedService.api_method && (
                <MethodBadge
                  $method={selectedService.api_method}
                >
                  {selectedService.api_method}
                </MethodBadge>
              )}
            </ServiceHeader>
            {selectedService.function && (
              <InfoItem>
                <Label>Function</Label>
                <CodeValue>
                  {selectedService.function}
                </CodeValue>
              </InfoItem>
            )}
          </ServiceCard>

          {/* Parameters */}
          {selectedService.params &&
            selectedService.params.length > 0 && (
              <InfoItem>
                <Label>
                  Parameters ({selectedService.params.length})
                </Label>
                <ParamsList>
                  {selectedService.params.map(
                    (param: any, idx: number) => (
                      <ParamItem key={idx}>
                        <ParamHeader>
                          <div>
                            <ParamKey>{param.key}</ParamKey>
                            {param.required && (
                              <RequiredTag>
                                Required
                              </RequiredTag>
                            )}
                          </div>
                          <ParamType>{param.type}</ParamType>
                        </ParamHeader>
                        {param.value && (
                          <ParamValue>
                            Value: {param.value}
                          </ParamValue>
                        )}
                        {/* Conditional Node의 branches 같은 복잡한 구조 */}
                        {param.values &&
                          Array.isArray(param.values) && (
                            <div style={{ marginTop: "8px" }}>
                              <Label
                                style={{ marginBottom: "8px" }}
                              >
                                Branches ({param.values.length})
                              </Label>
                              {param.values.map(
                                (
                                  branch: any,
                                  branchIdx: number,
                                ) => (
                                  <BranchContainer
                                    key={branchIdx}
                                  >
                                    <BranchTitle>
                                      {branch.key ||
                                        `Branch ${branchIdx + 1}`}
                                    </BranchTitle>
                                    {branch.value && (
                                      <>
                                        {branch.value.type && (
                                          <BranchField>
                                            <BranchLabel>
                                              Type:
                                            </BranchLabel>{" "}
                                            <Badge
                                              $variant={
                                                branch.value
                                                  .type === "if"
                                                  ? "start"
                                                  : branch.value
                                                        .type ===
                                                      "else"
                                                    ? "end"
                                                    : "condition"
                                              }
                                            >
                                              {
                                                branch.value
                                                  .type
                                              }
                                            </Badge>
                                          </BranchField>
                                        )}
                                        {branch.value.logic && (
                                          <BranchField>
                                            <BranchLabel>
                                              Logic:
                                            </BranchLabel>{" "}
                                            {branch.value.logic}
                                          </BranchField>
                                        )}
                                        {branch.value.rules &&
                                          branch.value.rules
                                            .length > 0 && (
                                            <div
                                              style={{
                                                marginTop:
                                                  "6px",
                                              }}
                                            >
                                              <RulesTitle>
                                                Rules (
                                                {
                                                  branch.value
                                                    .rules
                                                    .length
                                                }
                                                ):
                                              </RulesTitle>
                                              {branch.value.rules.map(
                                                (
                                                  rule: any,
                                                  ruleIdx: number,
                                                ) => (
                                                  <RuleBox
                                                    key={
                                                      ruleIdx
                                                    }
                                                  >
                                                    {
                                                      rule.variable
                                                    }{" "}
                                                    <strong>
                                                      {
                                                        rule.operator
                                                      }
                                                    </strong>
                                                  </RuleBox>
                                                ),
                                              )}
                                            </div>
                                          )}
                                        {branch.value.actions &&
                                          branch.value.actions
                                            .length > 0 && (
                                            <div
                                              style={{
                                                marginTop:
                                                  "6px",
                                              }}
                                            >
                                              <div
                                                style={{
                                                  color:
                                                    "#6a737d",
                                                  fontWeight: 600,
                                                  marginBottom:
                                                    "4px",
                                                }}
                                              >
                                                Actions (
                                                {
                                                  branch.value
                                                    .actions
                                                    .length
                                                }
                                                ):
                                              </div>
                                              {branch.value.actions.map(
                                                (
                                                  action: any,
                                                  actionIdx: number,
                                                ) => (
                                                  <ActionBox
                                                    key={
                                                      actionIdx
                                                    }
                                                  >
                                                    {action.action ===
                                                    "execution"
                                                      ? `→ ${action.value}`
                                                      : action.action}
                                                  </ActionBox>
                                                ),
                                              )}
                                            </div>
                                          )}
                                      </>
                                    )}
                                  </BranchContainer>
                                ),
                              )}
                            </div>
                          )}
                      </ParamItem>
                    ),
                  )}
                </ParamsList>
              </InfoItem>
            )}

          {/* Results */}
          {selectedService.result &&
            selectedService.result.length > 0 && (
              <InfoItem style={{ marginTop: "16px" }}>
                <Label>
                  Results ({selectedService.result.length})
                </Label>
                <ParamsList>
                  {selectedService.result.map(
                    (result: any, idx: number) => (
                      <ParamItem
                        key={idx}
                        style={{ borderLeftColor: "#3b82f6" }}
                      >
                        <ParamHeader>
                          <ParamKey>{result.key}</ParamKey>
                          <ParamType>{result.type}</ParamType>
                        </ParamHeader>
                      </ParamItem>
                    ),
                  )}
                </ParamsList>
              </InfoItem>
            )}
        </Section>
      )}

      {/* All Services List */}
      {data?.services && data.services.length > 1 && (
        <Section>
          <SectionTitle>
            <Database size={16} />
            Available Services ({data.services.length})
          </SectionTitle>
          {data.services.map((service: any, idx: number) => (
            <ServiceCard
              key={idx}
              $isSelected={
                service.service_name ===
                data?.selectedServiceKey
              }
            >
              <ServiceHeader>
                <ServiceName
                  $isSelected={
                    service.service_name ===
                    data?.selectedServiceKey
                  }
                >
                  {service.service_name}
                  {service.service_name ===
                    data?.selectedServiceKey && " ✓"}
                </ServiceName>
                {service.api_method && (
                  <MethodBadge $method={service.api_method}>
                    {service.api_method}
                  </MethodBadge>
                )}
              </ServiceHeader>
              <SmallValue>
                {service.function || "No function specified"}
              </SmallValue>
            </ServiceCard>
          ))}
        </Section>
      )}
    </Container>
  );
}