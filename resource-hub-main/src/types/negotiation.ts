// Negotiation System Type Definitions

export interface DepartmentResources {
  budget: number;
  personnel: number;
  equipment: number;
}

export interface Department {
  department_id: string;
  name: string;
  head_chatbot_id: string;
  priority_level: number;
  base_budget: number;
  current_resources: DepartmentResources;
  required_resources?: DepartmentResources;
  satisfaction_score?: number;
  allocation_history?: AllocationRecord[];
  created_at?: string;
}

export interface NegotiationDepartment {
  name: string;
  head: string;
  current_resources: DepartmentResources;
  required_resources: DepartmentResources;
}

export interface ResourcePool {
  budget: number;
  personnel: number;
  equipment: number;
}

export interface Proposal {
  from_department: string;
  to_department: string;
  resource_type: string;
  amount: number;
  reason: string;
}

export interface NegotiationRoundResult {
  round: number;
  proposals: Proposal[];
  accepted_proposals: Proposal[];
  rejected_proposals: Proposal[];
  updated_allocation: Record<string, DepartmentResources>;
}

export interface Negotiation {
  negotiation_id: string;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  round: number;
  max_rounds?: number;
  departments?: string[];
  current_allocation: Record<string, DepartmentResources>;
  final_allocation?: Record<string, DepartmentResources>;
  proposals?: Proposal[];
  negotiation_history?: NegotiationRoundResult[];
  satisfaction_scores?: Record<string, number>;
  optimization_metrics?: {
    resource_utilization: number;
    conflict_resolution_rate: number;
  };
  started_at?: string;
  completed_at?: string;
  total_rounds?: number;
  last_round?: number;
  last_valid_allocation?: Record<string, DepartmentResources>;
}

export interface StartNegotiationRequest {
  departments: NegotiationDepartment[];
  max_rounds: number;
  resource_pool: ResourcePool;
}

export interface Resource {
  resource_id: string;
  resource_type: string;
  unit: string;
  total_available: number;
  allocated: number;
  remaining: number;
  description?: string;
}

export interface Chatbot {
  chatbot_id: string;
  department_id: string;
  model_type?: string;
  negotiation_strategy: 'collaborative' | 'competitive' | 'balanced';
  parameters?: {
    patience_threshold: number;
    flexibility_score: number;
  };
  status?: 'active' | 'inactive';
  registered_at?: string;
  negotiations_participated?: number;
  success_rate?: number;
  average_satisfaction?: number;
  last_negotiation?: string;
}

export interface AllocationRecord {
  allocation_id: string;
  timestamp: string;
  allocation_data: Record<string, DepartmentResources>;
  triggered_by: string;
}

export interface CurrentAllocation {
  allocation_date: string;
  allocations: Record<string, DepartmentResources>;
  total_utilization: number;
}
