// Negotiation System API Service
import type {
  Department,
  Negotiation,
  NegotiationRoundResult,
  StartNegotiationRequest,
  Resource,
  Chatbot,
  CurrentAllocation,
  AllocationRecord,
} from '@/types/negotiation';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function handleResponse<T>(response: Response, errorMessage: string): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || errorMessage);
  }
  return response.json();
}

// ============= Negotiation API =============

export async function startNegotiation(request: StartNegotiationRequest): Promise<Negotiation> {
  const response = await fetch(`${API_BASE_URL}/api/negotiate/start`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  return handleResponse(response, 'Failed to start negotiation');
}

export async function getNegotiationStatus(negotiationId: string): Promise<Negotiation> {
  const response = await fetch(`${API_BASE_URL}/api/negotiate/${negotiationId}/status`);
  return handleResponse(response, 'Failed to get negotiation status');
}

export async function executeNegotiationRound(negotiationId: string): Promise<NegotiationRoundResult> {
  const response = await fetch(`${API_BASE_URL}/api/negotiate/${negotiationId}/round`, {
    method: 'POST',
  });
  return handleResponse(response, 'Failed to execute negotiation round');
}

export async function getNegotiationResult(negotiationId: string): Promise<Negotiation> {
  const response = await fetch(`${API_BASE_URL}/api/negotiate/${negotiationId}/result`);
  return handleResponse(response, 'Failed to get negotiation result');
}

export async function cancelNegotiation(negotiationId: string): Promise<Negotiation> {
  const response = await fetch(`${API_BASE_URL}/api/negotiate/${negotiationId}/cancel`, {
    method: 'POST',
  });
  return handleResponse(response, 'Failed to cancel negotiation');
}

// ============= Department API =============

export async function getDepartments(): Promise<{ departments: Department[]; total_count: number }> {
  const response = await fetch(`${API_BASE_URL}/api/departments`);
  return handleResponse(response, 'Failed to fetch departments');
}

export async function getDepartment(departmentId: string): Promise<Department> {
  const response = await fetch(`${API_BASE_URL}/api/departments/${departmentId}`);
  return handleResponse(response, 'Failed to fetch department');
}

export async function createDepartment(department: Omit<Department, 'department_id' | 'created_at'>): Promise<Department> {
  const response = await fetch(`${API_BASE_URL}/api/departments/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(department),
  });
  return handleResponse(response, 'Failed to create department');
}

export async function updateDepartment(departmentId: string, department: Partial<Department>): Promise<Department> {
  const response = await fetch(`${API_BASE_URL}/api/departments/${departmentId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(department),
  });
  return handleResponse(response, 'Failed to update department');
}

export async function deleteDepartment(departmentId: string): Promise<void> {
  const response = await fetch(`${API_BASE_URL}/api/departments/${departmentId}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete department');
  }
}

// ============= Resource API =============

export async function getResources(): Promise<{ resources: Resource[] }> {
  const response = await fetch(`${API_BASE_URL}/api/resources`);
  return handleResponse(response, 'Failed to fetch resources');
}

export async function createResource(resource: Omit<Resource, 'resource_id' | 'allocated' | 'remaining'>): Promise<Resource> {
  const response = await fetch(`${API_BASE_URL}/api/resources/create`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(resource),
  });
  return handleResponse(response, 'Failed to create resource');
}

export async function updateResourcePool(resourceId: string, newTotal: number): Promise<Resource> {
  const response = await fetch(`${API_BASE_URL}/api/resources/${resourceId}/update_pool`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ new_total: newTotal }),
  });
  return handleResponse(response, 'Failed to update resource pool');
}

// ============= Chatbot API =============

export async function registerChatbot(chatbot: Omit<Chatbot, 'status' | 'registered_at' | 'negotiations_participated' | 'success_rate' | 'average_satisfaction' | 'last_negotiation'>): Promise<Chatbot> {
  const response = await fetch(`${API_BASE_URL}/api/chatbots/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(chatbot),
  });
  return handleResponse(response, 'Failed to register chatbot');
}

export async function getChatbotProfile(chatbotId: string): Promise<Chatbot> {
  const response = await fetch(`${API_BASE_URL}/api/chatbots/${chatbotId}/profile`);
  return handleResponse(response, 'Failed to get chatbot profile');
}

// ============= Allocation API =============

export async function getCurrentAllocation(): Promise<CurrentAllocation> {
  const response = await fetch(`${API_BASE_URL}/api/allocations/current`);
  return handleResponse(response, 'Failed to get current allocation');
}

export async function getAllocationHistory(params?: {
  department_id?: string;
  start_date?: string;
  end_date?: string;
  limit?: number;
}): Promise<{ allocations: AllocationRecord[]; total_records: number }> {
  const searchParams = new URLSearchParams();
  if (params?.department_id) searchParams.append('department_id', params.department_id);
  if (params?.start_date) searchParams.append('start_date', params.start_date);
  if (params?.end_date) searchParams.append('end_date', params.end_date);
  if (params?.limit) searchParams.append('limit', params.limit.toString());

  const response = await fetch(`${API_BASE_URL}/api/allocations/history?${searchParams}`);
  return handleResponse(response, 'Failed to get allocation history');
}
