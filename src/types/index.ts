export interface User {
  id: string;
  email: string;
  name: string;
  role: 'OWNER' | 'ADMIN' | 'MEMBER' | 'VIEWER';
  organizationId: string;
}

export interface Organization {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface Metric {
  id: string;
  name: string;
  value: number;
  unit?: string;
  timestamp: string;
  metadata?: any;
  dataSourceId: string;
  organizationId: string;
  createdAt: string;
  dataSource?: {
    id: string;
    name: string;
    type: string;
  };
}

export interface DataSource {
  id: string;
  name: string;
  type: string;
  config: any;
  isActive: boolean;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Dashboard {
  id: string;
  name: string;
  description?: string;
  layout: any;
  isPublic: boolean;
  organizationId: string;
  createdById: string;
  createdAt: string;
  updatedAt: string;
  createdBy?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface Report {
  id: string;
  name: string;
  type: 'pdf' | 'csv';
  status: 'pending' | 'processing' | 'completed' | 'failed';
  fileUrl?: string;
  config: any;
  organizationId: string;
  createdAt: string;
  completedAt?: string;
}
