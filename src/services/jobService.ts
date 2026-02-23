import type { Job } from '../types';
import api from './api';

export const getJobs = async (): Promise<Job[]> => {
  const response = await api.get<Job[]>('/jobs');
  return response.data;
};

export const createJob = async (job: Omit<Job, 'id'>): Promise<Job> => {
  const response = await api.post<Job>('/jobs', job);
  return response.data;
};
