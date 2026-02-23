import api from './api';
import type { Application } from '../types';

export const getApplications = async (): Promise<Application[]> => {
  const response = await api.get<Application[]>('/applications');
  return response.data;
};

export const createApplication = async (
  application: Omit<Application, 'id'>
): Promise<Application> => {
  const response = await api.post<Application>('/applications', application);
  return response.data;
};

export const getApplicationsByJob = async (
  jobId: string | number
): Promise<Application[]> => {
  const response = await api.get<Application[]>(
    `/applications?jobId=${jobId}`
  );
  return response.data;
};
