import api from './api';
import type { User } from '../types';

export const login = async (email: string, password: string): Promise<User> => {
  try {
    // Query users endpoint to find matching credentials
    const response = await api.get<User[]>('/users', {
      params: { email, password }
    });

    const users = response.data;
    if (users.length === 0) {
      throw new Error('Invalid email or password');
    }
    return users[0];
  } catch (error) {
    if (error instanceof Error && error.message === 'Invalid email or password') {
      throw error;
    }
    throw new Error('Authentication failed. Please try again.');
  }
};

export const register = async (
  name: string,
  email: string,
  password: string
): Promise<User> => {
  try {
    const existingUsersResponse = await api.get<User[]>('/users', {
      params: { email }
    });

    if (existingUsersResponse.data.length > 0) {
      throw new Error('Email already registered');
    }
    const newUser = {
      name,
      email,
      password,
      role: 'candidate' as const
    };

    const response = await api.post<User>('/users', newUser);
    return response.data;
  } catch (error) {
    if (error instanceof Error && error.message === 'Email already registered') {
      throw error;
    }
    throw new Error('Registration failed. Please try again.');
  }
};

export const getUsers = async (): Promise<User[]> => {
  const response = await api.get<User[]>('/users');
  return response.data;
};
