// User entity
export interface User {
  id: string | number;
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'candidate';
}

// Job entity
export interface Job {
  id: string | number;
  title: string;
  description: string;
  daysRemaining: number;
}

// Application entity
export interface Application {
  id: string | number;
  jobId: string | number;
  candidateId: string | number;
  appliedDate: string; // ISO 8601 format
}

// Helper function to compare IDs (handles both string and number)
export const compareIds = (id1: string | number, id2: string | number): boolean => {
  return String(id1) === String(id2);
};

// Redux auth state
export interface AuthState {
  user: User | null;
}

// Form data types
export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
}

export interface JobFormData {
  title: string;
  description: string;
  daysRemaining: number;
}
