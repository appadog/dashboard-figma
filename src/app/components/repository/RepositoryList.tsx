import { useState, useMemo } from "react";
import styled from "styled-components";
import RepositoryCard from "./RepositoryCard";
import { Button } from "../common/Button";
import { colors, spacing } from "../../styles/theme";
import SearchBar from "../common/SearchBar";
import ListEmpty from "../ListEmpty";
import { Txt } from "../typography/Text";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 1000px;
`;

const TopSection = styled.div`
  background-color: ${colors.background.light};
  padding: 32px;
  border-bottom: 1px solid ${colors.border.light};
`;

const TopHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
`;

const TitleSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const Badge = styled.div`
  padding: 6px 16px;
  background-color: ${colors.gray[10]};
  border-radius: 16px;
  font-weight: 500;
`;

const ContentArea = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: ${spacing.xxxl};
  background-color: ${colors.background.light};
`;

const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: ${spacing.xl};

  @media (max-width: 1400px) {
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  }

  @media (max-width: 900px) {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Footer = styled.div`
  padding: ${spacing.lg} ${spacing.xxxl};
  border-top: 1px solid ${colors.border.light};
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: ${colors.background.white};
`;

const PaginationWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.sm};
`;

const PageButton = styled.button<{ $active?: boolean }>`
  min-width: 32px;
  height: 32px;
  padding: 0 6px;
  border: 1px solid
    ${(props) =>
      props.$active ? colors.primary[50] : colors.border.default};
  border-radius: 6px;
  background-color: ${(props) =>
    props.$active ? colors.primary[50] : colors.background.white};
  color: ${(props) =>
    props.$active ? colors.text.white : colors.text.primary};
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  opacity: ${(props) => (props.disabled ? 0.4 : 1)};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: ${(props) => (props.$active ? 600 : 400)};
  transition: all 0.15s;

  &:hover:not(:disabled) {
    background-color: ${(props) =>
      props.$active ? colors.primary[60] : colors.background.hover};
    border-color: ${(props) =>
      props.$active ? colors.primary[60] : colors.border.dark};
  }
`;

const PageEllipsis = styled.span`
  min-width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${colors.text.secondary};
  font-size: 13px;
`;

interface Repository {
  name: string;
  description: string;
  source: "git" | "zip" | "direct";
  lastUpdated: string;
  latestVersion: string;
  status: "running" | "stopped";
}

interface RepositoryListProps {
  repositories?: Repository[];
  onCreateNew: () => void;
  onSelectRepository?: (repo: Repository) => void;
}

const ITEMS_PER_PAGE = 20;

const allRepositories: Repository[] = [
  { name: "ai-chatbot-backend", description: "Main backend service for AI-powered chatbot platform with real-time streaming.", source: "git", lastUpdated: "2 hours ago", latestVersion: "v2.4.1", status: "running" },
  { name: "frontend-dashboard", description: "React-based admin dashboard for managing users and analytics.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.3.0", status: "stopped" },
  { name: "legacy-archive-2023", description: "Archived code for the V1 infrastructure and legacy systems.", source: "zip", lastUpdated: "2 days ago", latestVersion: "v1.0.0", status: "stopped" },
  { name: "internal-tools-script", description: "Python automation scripts for data processing and batch jobs.", source: "direct", lastUpdated: "1 week ago", latestVersion: "v3.2.1", status: "running" },
  { name: "mobile-app-ios", description: "Native iOS application for mobile users with offline support.", source: "git", lastUpdated: "3 hours ago", latestVersion: "v1.8.5", status: "running" },
  { name: "database-migrations", description: "SQL migration scripts and schema definitions for all services.", source: "zip", lastUpdated: "1 day ago", latestVersion: "v2.3.0", status: "stopped" },
  { name: "analytics-service", description: "Real-time analytics and reporting microservice with dashboard.", source: "git", lastUpdated: "6 hours ago", latestVersion: "v1.5.3", status: "running" },
  { name: "payment-gateway", description: "Payment processing integration with Stripe and PayPal.", source: "git", lastUpdated: "12 hours ago", latestVersion: "v2.0.1", status: "running" },
  { name: "documentation-site", description: "Developer documentation and API reference built with Docusaurus.", source: "zip", lastUpdated: "3 days ago", latestVersion: "v1.2.4", status: "stopped" },
  { name: "auth-microservice", description: "Authentication and authorization service with OAuth2 and JWT.", source: "git", lastUpdated: "8 hours ago", latestVersion: "v3.1.2", status: "running" },
  { name: "rag-pipeline-core", description: "Retrieval-Augmented Generation pipeline for document Q&A systems.", source: "git", lastUpdated: "30 min ago", latestVersion: "v1.0.5", status: "running" },
  { name: "vector-db-connector", description: "Connector service for Pinecone, Weaviate, and Chroma vector databases.", source: "git", lastUpdated: "4 hours ago", latestVersion: "v0.9.2", status: "running" },
  { name: "llm-inference-engine", description: "High-performance LLM inference engine with vLLM backend.", source: "git", lastUpdated: "2 days ago", latestVersion: "v2.1.0", status: "stopped" },
  { name: "data-pipeline-etl", description: "ETL pipeline for ingesting and transforming large datasets.", source: "direct", lastUpdated: "5 hours ago", latestVersion: "v1.4.7", status: "running" },
  { name: "model-registry-api", description: "Central API for registering, versioning, and serving ML models.", source: "git", lastUpdated: "1 day ago", latestVersion: "v2.0.0", status: "running" },
  { name: "k8s-config-manifests", description: "Kubernetes configuration files and Helm charts for all services.", source: "zip", lastUpdated: "2 days ago", latestVersion: "v1.1.3", status: "stopped" },
  { name: "notification-service", description: "Push and email notification service with template management.", source: "git", lastUpdated: "7 hours ago", latestVersion: "v1.6.0", status: "running" },
  { name: "file-storage-api", description: "S3-compatible file storage API with chunked upload support.", source: "git", lastUpdated: "3 days ago", latestVersion: "v1.3.9", status: "stopped" },
  { name: "search-indexer", description: "Full-text search indexer powered by Elasticsearch.", source: "git", lastUpdated: "10 hours ago", latestVersion: "v2.2.1", status: "running" },
  { name: "user-profile-service", description: "User profile management service with GDPR compliance features.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.7.4", status: "running" },
  { name: "mobile-app-android", description: "Native Android application with Material Design 3 components.", source: "git", lastUpdated: "5 hours ago", latestVersion: "v1.8.3", status: "running" },
  { name: "api-gateway", description: "Central API gateway with rate limiting, auth, and routing.", source: "git", lastUpdated: "20 min ago", latestVersion: "v3.0.2", status: "running" },
  { name: "data-warehouse-scripts", description: "BigQuery and Redshift transformation scripts and stored procedures.", source: "zip", lastUpdated: "4 days ago", latestVersion: "v1.0.8", status: "stopped" },
  { name: "chat-history-store", description: "Conversation history persistence layer with Redis and PostgreSQL.", source: "git", lastUpdated: "9 hours ago", latestVersion: "v1.2.0", status: "running" },
  { name: "embedding-service", description: "Text and image embedding generation service with caching layer.", source: "git", lastUpdated: "6 hours ago", latestVersion: "v1.1.5", status: "running" },
  { name: "ci-cd-pipelines", description: "GitHub Actions and Jenkins pipeline definitions for all projects.", source: "direct", lastUpdated: "2 days ago", latestVersion: "v2.5.0", status: "stopped" },
  { name: "recommendation-engine", description: "Collaborative filtering recommendation engine for personalized content.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.9.1", status: "running" },
  { name: "content-moderation-api", description: "AI-powered content moderation with multi-language support.", source: "git", lastUpdated: "3 hours ago", latestVersion: "v2.3.4", status: "running" },
  { name: "billing-service", description: "Subscription and usage-based billing service with Stripe webhooks.", source: "git", lastUpdated: "2 days ago", latestVersion: "v1.4.2", status: "stopped" },
  { name: "config-center", description: "Centralized configuration management with hot reload capability.", source: "git", lastUpdated: "5 days ago", latestVersion: "v1.0.3", status: "stopped" },
  { name: "log-aggregator", description: "Log collection and aggregation service with ELK stack integration.", source: "git", lastUpdated: "11 hours ago", latestVersion: "v1.8.0", status: "running" },
  { name: "event-streaming-hub", description: "Kafka-based event streaming hub for distributed system events.", source: "git", lastUpdated: "4 hours ago", latestVersion: "v2.6.1", status: "running" },
  { name: "image-processor", description: "Asynchronous image processing and thumbnail generation service.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.5.7", status: "stopped" },
  { name: "geo-locator-service", description: "IP geolocation and timezone detection API with CDN caching.", source: "git", lastUpdated: "6 days ago", latestVersion: "v1.2.2", status: "stopped" },
  { name: "ab-test-framework", description: "A/B testing framework with statistical significance calculations.", source: "direct", lastUpdated: "3 days ago", latestVersion: "v1.3.0", status: "stopped" },
  { name: "feature-flag-service", description: "Feature flag management service with gradual rollout support.", source: "git", lastUpdated: "2 hours ago", latestVersion: "v2.0.5", status: "running" },
  { name: "workflow-orchestrator", description: "DAG-based workflow orchestration engine for ML pipelines.", source: "git", lastUpdated: "8 hours ago", latestVersion: "v1.7.3", status: "running" },
  { name: "security-scanner", description: "Automated security vulnerability scanner for container images.", source: "zip", lastUpdated: "1 week ago", latestVersion: "v1.1.0", status: "stopped" },
  { name: "report-generator", description: "PDF and Excel report generation service with scheduled exports.", source: "git", lastUpdated: "2 days ago", latestVersion: "v1.6.8", status: "stopped" },
  { name: "session-manager", description: "Distributed session management service with Redis backend.", source: "git", lastUpdated: "15 hours ago", latestVersion: "v2.1.4", status: "running" },
  { name: "translation-service", description: "Multi-language translation API with DeepL and Google integration.", source: "git", lastUpdated: "3 days ago", latestVersion: "v1.4.0", status: "stopped" },
  { name: "media-transcoder", description: "Video and audio transcoding service with HLS output support.", source: "git", lastUpdated: "2 hours ago", latestVersion: "v1.3.2", status: "running" },
  { name: "webhook-dispatcher", description: "Reliable webhook delivery service with retry and dead-letter queue.", source: "git", lastUpdated: "5 hours ago", latestVersion: "v1.9.6", status: "running" },
  { name: "cache-invalidator", description: "Cache invalidation service for CDN and Redis cache layers.", source: "direct", lastUpdated: "1 day ago", latestVersion: "v1.0.9", status: "stopped" },
  { name: "data-anonymizer", description: "PII data anonymization and masking service for compliance.", source: "git", lastUpdated: "4 days ago", latestVersion: "v1.2.7", status: "stopped" },
  { name: "tenant-provisioner", description: "Multi-tenant provisioning service for SaaS onboarding flows.", source: "git", lastUpdated: "6 hours ago", latestVersion: "v2.4.0", status: "running" },
  { name: "audit-log-service", description: "Immutable audit logging service for compliance and debugging.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.5.1", status: "running" },
  { name: "task-scheduler", description: "Distributed cron job scheduler with failure recovery.", source: "git", lastUpdated: "3 hours ago", latestVersion: "v2.2.3", status: "running" },
  { name: "graph-api-service", description: "GraphQL API service wrapping multiple backend microservices.", source: "git", lastUpdated: "7 hours ago", latestVersion: "v1.8.9", status: "running" },
  { name: "data-quality-checker", description: "Data validation and quality checking service for ingested data.", source: "direct", lastUpdated: "2 days ago", latestVersion: "v1.1.4", status: "stopped" },
  { name: "cloud-cost-optimizer", description: "Cloud resource usage monitoring and cost optimization tool.", source: "git", lastUpdated: "5 days ago", latestVersion: "v1.0.2", status: "stopped" },
  { name: "token-counter-api", description: "LLM token counting and cost estimation API for budget control.", source: "git", lastUpdated: "10 hours ago", latestVersion: "v1.3.5", status: "running" },
  { name: "prompt-template-store", description: "Centralized prompt template management with versioning.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.6.2", status: "running" },
  { name: "feedback-collector", description: "User feedback collection and sentiment analysis service.", source: "git", lastUpdated: "4 hours ago", latestVersion: "v1.2.8", status: "running" },
  { name: "rate-limiter", description: "Distributed rate limiting service using sliding window algorithm.", source: "git", lastUpdated: "3 days ago", latestVersion: "v2.0.7", status: "stopped" },
  { name: "schema-registry", description: "Avro and Protobuf schema registry for Kafka event contracts.", source: "zip", lastUpdated: "1 week ago", latestVersion: "v1.4.3", status: "stopped" },
  { name: "health-check-monitor", description: "Service health monitoring with alerting and incident management.", source: "git", lastUpdated: "2 hours ago", latestVersion: "v1.7.0", status: "running" },
  { name: "dark-mode-assets", description: "Design tokens and asset packs for dark mode theming.", source: "zip", lastUpdated: "6 days ago", latestVersion: "v1.0.1", status: "stopped" },
  { name: "integration-test-suite", description: "End-to-end and integration test suite for all microservices.", source: "direct", lastUpdated: "2 days ago", latestVersion: "v3.1.0", status: "stopped" },
  { name: "devops-runbooks", description: "Operational runbooks and incident response playbooks.", source: "zip", lastUpdated: "1 week ago", latestVersion: "v1.0.5", status: "stopped" },
  { name: "semantic-search-api", description: "Semantic similarity search API using sentence transformers.", source: "git", lastUpdated: "9 hours ago", latestVersion: "v1.5.0", status: "running" },
  { name: "ocr-service", description: "Optical character recognition service with multi-language support.", source: "git", lastUpdated: "5 hours ago", latestVersion: "v1.4.6", status: "running" },
  { name: "speech-to-text-api", description: "Real-time speech transcription API with speaker diarization.", source: "git", lastUpdated: "1 day ago", latestVersion: "v2.0.3", status: "running" },
  { name: "text-to-speech-api", description: "Natural language text-to-speech API with voice cloning.", source: "git", lastUpdated: "3 hours ago", latestVersion: "v1.8.1", status: "running" },
  { name: "face-recognition-svc", description: "Face detection and recognition service for access control.", source: "git", lastUpdated: "2 days ago", latestVersion: "v1.3.4", status: "stopped" },
  { name: "anomaly-detector", description: "Time series anomaly detection using isolation forest algorithm.", source: "git", lastUpdated: "6 hours ago", latestVersion: "v1.6.9", status: "running" },
  { name: "classifier-api", description: "Multi-class text classification API with custom model support.", source: "git", lastUpdated: "4 days ago", latestVersion: "v1.2.0", status: "stopped" },
  { name: "summarization-service", description: "Document summarization service with adjustable length control.", source: "git", lastUpdated: "8 hours ago", latestVersion: "v1.5.8", status: "running" },
  { name: "entity-extractor", description: "Named entity recognition and extraction pipeline service.", source: "git", lastUpdated: "1 day ago", latestVersion: "v2.1.2", status: "stopped" },
  { name: "sentiment-analyzer", description: "Real-time sentiment analysis with emotion detection capability.", source: "direct", lastUpdated: "3 hours ago", latestVersion: "v1.7.5", status: "running" },
  { name: "qa-evaluation-tool", description: "Automated Q&A system evaluation with RAGAS metrics.", source: "git", lastUpdated: "2 days ago", latestVersion: "v1.0.4", status: "stopped" },
  { name: "data-labeling-ui", description: "Web-based data labeling interface for training dataset creation.", source: "git", lastUpdated: "5 hours ago", latestVersion: "v1.4.1", status: "running" },
  { name: "model-fine-tuner", description: "Fine-tuning pipeline for LLMs with LoRA and QLoRA support.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.2.6", status: "running" },
  { name: "benchmark-runner", description: "Performance benchmarking tool for ML models and APIs.", source: "direct", lastUpdated: "4 days ago", latestVersion: "v1.1.2", status: "stopped" },
  { name: "knowledge-graph-api", description: "Knowledge graph construction and query API using Neo4j.", source: "git", lastUpdated: "7 hours ago", latestVersion: "v1.3.7", status: "running" },
  { name: "document-parser", description: "PDF, DOCX, and HTML document parsing and extraction service.", source: "git", lastUpdated: "2 hours ago", latestVersion: "v2.0.0", status: "running" },
  { name: "chunking-service", description: "Intelligent document chunking service for RAG pipelines.", source: "git", lastUpdated: "5 hours ago", latestVersion: "v1.4.4", status: "running" },
  { name: "reranker-api", description: "Cross-encoder reranking API to improve retrieval precision.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.1.0", status: "stopped" },
  { name: "prompt-guard", description: "Prompt injection detection and prevention security layer.", source: "git", lastUpdated: "3 hours ago", latestVersion: "v1.0.7", status: "running" },
  { name: "hallucination-detector", description: "LLM output validation and hallucination detection service.", source: "git", lastUpdated: "6 hours ago", latestVersion: "v1.2.3", status: "running" },
  { name: "context-window-manager", description: "Context window compression and optimization for long conversations.", source: "git", lastUpdated: "2 days ago", latestVersion: "v1.0.6", status: "stopped" },
  { name: "multi-agent-framework", description: "Multi-agent orchestration framework with tool use capabilities.", source: "git", lastUpdated: "4 hours ago", latestVersion: "v0.8.5", status: "running" },
  { name: "tool-registry", description: "Dynamic tool registration and discovery service for AI agents.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.1.8", status: "running" },
  { name: "memory-store", description: "Long-term memory store for AI agents with semantic retrieval.", source: "git", lastUpdated: "9 hours ago", latestVersion: "v1.0.3", status: "running" },
  { name: "guardrail-service", description: "Content safety and guardrail enforcement service for LLM outputs.", source: "git", lastUpdated: "3 days ago", latestVersion: "v1.3.1", status: "stopped" },
  { name: "model-router", description: "Intelligent model routing based on query type and cost.", source: "git", lastUpdated: "5 hours ago", latestVersion: "v2.1.6", status: "running" },
  { name: "inference-cache", description: "Semantic cache for LLM inference results to reduce API costs.", source: "git", lastUpdated: "2 hours ago", latestVersion: "v1.5.2", status: "running" },
  { name: "stream-processor", description: "LLM streaming response processor with chunked output handling.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.4.0", status: "running" },
  { name: "conversation-manager", description: "Multi-turn conversation state management with context injection.", source: "git", lastUpdated: "6 hours ago", latestVersion: "v2.3.7", status: "running" },
  { name: "policy-enforcer", description: "RBAC and ABAC policy enforcement engine for API access control.", source: "git", lastUpdated: "4 days ago", latestVersion: "v1.2.5", status: "stopped" },
  { name: "metrics-collector", description: "Prometheus metrics collection and Grafana dashboard configs.", source: "zip", lastUpdated: "1 week ago", latestVersion: "v1.0.9", status: "stopped" },
  { name: "load-tester", description: "Load testing suite with k6 scripts for all critical endpoints.", source: "direct", lastUpdated: "5 days ago", latestVersion: "v1.1.6", status: "stopped" },
  { name: "dependency-updater", description: "Automated dependency update bot with compatibility checks.", source: "git", lastUpdated: "3 days ago", latestVersion: "v1.0.2", status: "stopped" },
  { name: "release-manager", description: "Release orchestration and changelog generation automation.", source: "git", lastUpdated: "2 days ago", latestVersion: "v1.3.3", status: "stopped" },
  { name: "training-data-pipeline", description: "Training data curation and quality filtering pipeline for LLMs.", source: "git", lastUpdated: "7 hours ago", latestVersion: "v1.6.4", status: "running" },
  { name: "evaluation-harness", description: "LLM evaluation harness with configurable benchmark suites.", source: "git", lastUpdated: "1 day ago", latestVersion: "v1.2.9", status: "running" },
  { name: "dataset-versioner", description: "Dataset versioning and lineage tracking service.", source: "git", lastUpdated: "3 hours ago", latestVersion: "v1.0.8", status: "running" },
  { name: "experiment-tracker", description: "ML experiment tracking with MLflow and W&B integrations.", source: "git", lastUpdated: "8 hours ago", latestVersion: "v2.0.4", status: "running" },
  { name: "model-compressor", description: "Model quantization and pruning service for edge deployment.", source: "git", lastUpdated: "2 days ago", latestVersion: "v1.1.7", status: "stopped" },
  { name: "edge-deployment-kit", description: "Deployment toolkit for running models on edge devices.", source: "zip", lastUpdated: "1 week ago", latestVersion: "v1.4.5", status: "stopped" },
  { name: "synthetic-data-gen", description: "Synthetic data generation service for privacy-preserving ML.", source: "git", lastUpdated: "4 hours ago", latestVersion: "v1.3.6", status: "running" },
];

function getPaginationRange(current: number, total: number): (number | "ellipsis")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const delta = 1;
  const range: (number | "ellipsis")[] = [];
  const left = Math.max(2, current - delta);
  const right = Math.min(total - 1, current + delta);

  range.push(1);
  if (left > 2) range.push("ellipsis");
  for (let i = left; i <= right; i++) range.push(i);
  if (right < total - 1) range.push("ellipsis");
  range.push(total);
  return range;
}

export default function RepositoryList({
  repositories = allRepositories,
  onCreateNew,
  onSelectRepository,
}: RepositoryListProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(repositories.length / ITEMS_PER_PAGE);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = Math.min(startIdx + ITEMS_PER_PAGE, repositories.length);
  const currentItems = useMemo(
    () => repositories.slice(startIdx, endIdx),
    [repositories, startIdx, endIdx]
  );
  const paginationRange = getPaginationRange(currentPage, totalPages);

  const handlePage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <Container>
      <TopSection>
        <TopHeader>
          <TitleSection>
            <Txt variant="heading.xlarge" as="h1" style={{ margin: 0 }}>
              Repositories
            </Txt>
            <Txt
              variant="body.medium"
              weight="medium"
              color={colors.text.secondary}
              style={{ margin: 0 }}
            >
              Welcome back, Alex. You have {repositories.length} active
              repositories.
            </Txt>
          </TitleSection>
          <Button $variant="primary" onClick={onCreateNew}>
            + Create Repository
          </Button>
        </TopHeader>

        <SearchBar
          leftContent={
            <Badge>
              <Txt
                variant="label.small"
                weight="medium"
                color={colors.text.secondary}
              >
                {repositories.length}
              </Txt>
            </Badge>
          }
          onSearch={(value) => console.log("Search:", value)}
          onSortChange={(value) => console.log("Sort:", value)}
          onCountChange={(value) => console.log("Count:", value)}
          onFilterClick={() => console.log("Filter clicked")}
        />
      </TopSection>

      <ContentArea>
        {repositories.length === 0 ? (
          <ListEmpty
            title="레포지토리가 없습니다"
            description="생성된 레포지토리가 없습니다.\n새로운 레포지토리를 생성해주세요."
          />
        ) : (
          <CardsGrid>
            {currentItems.map((repo, index) => (
              <RepositoryCard
                key={`${repo.name}-${startIdx + index}`}
                name={repo.name}
                description={repo.description}
                source={repo.source}
                lastUpdated={repo.lastUpdated}
                latestVersion={repo.latestVersion}
                status={repo.status}
                onClick={() =>
                  onSelectRepository?.({ ...repo, sts_cd: repo.status } as any)
                }
              />
            ))}
          </CardsGrid>
        )}
      </ContentArea>

      <Footer>
        <Txt
          variant="body.medium"
          weight="medium"
          color={colors.text.secondary}
        >
          Showing {startIdx + 1}–{endIdx} of {repositories.length} repositories
        </Txt>

        <PaginationWrapper>
          <PageButton
            onClick={() => handlePage(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={14} />
          </PageButton>

          {paginationRange.map((item, idx) =>
            item === "ellipsis" ? (
              <PageEllipsis key={`ellipsis-${idx}`}>···</PageEllipsis>
            ) : (
              <PageButton
                key={item}
                $active={item === currentPage}
                onClick={() => handlePage(item as number)}
              >
                {item}
              </PageButton>
            )
          )}

          <PageButton
            onClick={() => handlePage(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={14} />
          </PageButton>
        </PaginationWrapper>
      </Footer>
    </Container>
  );
}

export type { Repository };
