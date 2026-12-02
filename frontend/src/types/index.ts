export interface SecurityStatus {
  mode: string;
  offline_mode: boolean;
  external_apis_allowed: boolean;
  telemetry_allowed: boolean;
  sandbox_network_access: boolean;
  internet_access: string;
  external_api_calls_count: number;
  local_model_status: string;
  local_knowledge_base: string;
  file_processing: string;
  audit_logging: string;
  security_badge: string;
}

export interface DocumentRecord {
  id: number;
  filename: string;
  file_path: string;
  file_type: string;
  file_size: number;
  page_count: number;
  status: string;
  is_confidential: boolean;
  extracted_text?: string;
  metadata_json?: Record<string, any>;
  created_at: string;
}

export interface KnowledgeDocument {
  id: number;
  title: string;
  category: string;
  filename: string;
  content_summary: string;
  vector_id?: string;
  created_at?: string;
}

export interface RAGSearchResult {
  id: number;
  title: string;
  category: string;
  filename: string;
  snippet: string;
  confidence: number;
  matched_source: string;
}

export interface PlanStep {
  step: number;
  action: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'VERIFIED';
  detail: string;
}

export interface AgentTask {
  id: number;
  task_description: string;
  document_id?: number;
  output_type: string;
  status: string;
  selected_model: string;
  model_reasoning?: string;
  plan_steps?: PlanStep[];
  findings_extracted?: string[];
  sop_matches?: RAGSearchResult[];
  generated_file_path?: string;
  generated_file_type?: string;
  verification_status?: string;
  verification_details?: Record<string, any>;
  created_at?: string;
}

export interface AuditLogItem {
  id: number;
  timestamp: string;
  action: string;
  details: string;
  security_flag: string;
  external_calls_count: number;
}
