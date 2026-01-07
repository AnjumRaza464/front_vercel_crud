import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export interface Task {
  id: number;
  title: string;
  description?: string;
  status: "pending" | "in_progress" | "completed" | "cancelled";
  priority: "low" | "medium" | "high" | "critical";
  created_at: string;
  updated_at: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  status?: string;
  priority?: string;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: string;
  priority?: string;
}

export interface TaskStats {
  total_tasks: number;
  by_status: Record<string, number>;
  by_priority: Record<string, number>;
}

// Create axios instance
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Tasks API
export const tasksApi = {
  // Create a new task
  create: async (data: CreateTaskDto): Promise<Task> => {
    const response = await apiClient.post<Task>("/api/tasks", data);
    return response.data;
  },

  // Get all tasks with optional filters
  getAll: async (
    skip?: number,
    limit?: number,
    status?: string,
    priority?: string
  ): Promise<Task[]> => {
    const response = await apiClient.get<Task[]>("/api/tasks", {
      params: {
        skip: skip || 0,
        limit: limit || 100,
        ...(status && { status }),
        ...(priority && { priority }),
      },
    });
    return response.data;
  },

  // Get a specific task
  getById: async (id: number): Promise<Task> => {
    const response = await apiClient.get<Task>(`/api/tasks/${id}`);
    return response.data;
  },

  // Update a task
  update: async (id: number, data: UpdateTaskDto): Promise<Task> => {
    const response = await apiClient.put<Task>(`/api/tasks/${id}`, data);
    return response.data;
  },

  // Delete a task
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/api/tasks/${id}`);
  },

  // Get task statistics
  getStats: async (): Promise<TaskStats> => {
    const response = await apiClient.get<TaskStats>("/api/tasks/stats/summary");
    return response.data;
  },
};

export default apiClient;
