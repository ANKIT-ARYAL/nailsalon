export enum ClassTier {
  BASIC = 'Basic',
  PROFESSIONAL = 'Professional',
  MASTER = 'Master'
}

export interface Booking {
  id?: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  service: string;
  date: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: any;
}

export interface Enrollment {
  id?: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  selectedClass: ClassTier;
  message: string;
  status: 'received' | 'processing' | 'enrolled';
  createdAt: any;
}

export interface Review {
  id?: string;
  author: string;
  rating: number;
  comment: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: any;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
  }
}
