import type { SecurityStatus, DocumentRecord, KnowledgeDocument, AgentTask, AuditLogItem } from '../types';

const API_BASE = '/api';

export const api = {
  async getHealth() {
    const res = await fetch(`${API_BASE}/health`);
    return res.json();
  },

  async getSecurityStatus(): Promise<SecurityStatus> {
    const res = await fetch(`${API_BASE}/security/status`);
    return res.json();
  },

  async getDocuments(): Promise<DocumentRecord[]> {
    const res = await fetch(`${API_BASE}/documents`);
    return res.json();
  },

  async uploadDocument(file: File): Promise<DocumentRecord> {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE}/documents/upload`, {
      method: 'POST',
      body: formData,
    });
    return res.json();
  },

  async analyzeDocument(docId?: number) {
    const res = await fetch(`${API_BASE}/documents/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ document_id: docId }),
    });
    return res.json();
  },

  async getTasks(): Promise<AgentTask[]> {
    const res = await fetch(`${API_BASE}/agent/tasks`);
    return res.json();
  },

  async runAgentTask(task: string, docId?: number, outputType: string = 'Approval Note'): Promise<AgentTask> {
    const res = await fetch(`${API_BASE}/agent/task`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, document_id: docId, output_type: outputType }),
    });
    return res.json();
  },

  async routeModel(task: string, docType: string = 'pdf') {
    const res = await fetch(`${API_BASE}/agent/route-model`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task, document_type: docType }),
    });
    return res.json();
  },

  async getKnowledge(): Promise<KnowledgeDocument[]> {
    const res = await fetch(`${API_BASE}/knowledge/documents`);
    return res.json();
  },

  async searchKnowledge(query: string) {
    const res = await fetch(`${API_BASE}/knowledge/search`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query }),
    });
    return res.json();
  },

  async generateDocx(payload: { title: string; asset_id: string; findings: string[]; sop_references: string[] }) {
    const res = await fetch(`${API_BASE}/generate/docx`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.json();
  },

  async generateXlsx() {
    const res = await fetch(`${API_BASE}/generate/xlsx`, { method: 'POST' });
    return res.json();
  },

  async getGeneratedFiles() {
    const res = await fetch(`${API_BASE}/generate/files`);
    return res.json();
  },

  async executeCode(code: string) {
    const res = await fetch(`${API_BASE}/code/execute`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code }),
    });
    return res.json();
  },

  async getAuditLogs(): Promise<AuditLogItem[]> {
    const res = await fetch(`${API_BASE}/audit/logs`);
    return res.json();
  }
};
