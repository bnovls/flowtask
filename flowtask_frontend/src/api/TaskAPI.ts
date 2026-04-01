import api from "@/lib/axios";
import { isAxiosError } from "axios";
import type { Project, Task, TaskFormData } from '@/types/index';

type TaskAPI = {
    formData: TaskFormData,
    projectId: Project['_id'],
    taskId: Task['_id'],
};
export const createTask = async ({ formData, projectId }: Pick<TaskAPI, 'formData' | 'projectId'>) => {
    try {
        const url = `projects/${projectId}/tasks`;
        const { data } = await api.post<string>(url, formData);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
};

export const getTaskById = async ({ projectId, taskId }: Pick<TaskAPI, 'projectId' | 'taskId'>) : Promise<Task> => {
    try {
        const url = `projects/${projectId}/tasks/${taskId}`;
        const { data } = await api.get<Task>(url);
        return Promise.resolve(data);
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
        throw error;
    }
};

export const updateTask = async ({ projectId, taskId, formData }: Pick<TaskAPI, 'projectId' | 'taskId' | 'formData'>) => {
     try {
        const url = `projects/${projectId}/tasks/${taskId}`;
        const { data } = await api.patch<Task>(url, formData);
        return Promise.resolve(data);
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
        throw error;
    }
};

export type DeleteTaskResponse = {
  message: string;
  taskId: string;
};

export const deleteTask = async ({ projectId, taskId }: Pick<TaskAPI, 'projectId' | 'taskId'>): Promise<DeleteTaskResponse> => {
    try {
        const url = `projects/${projectId}/tasks/${taskId}`;
        const { data } = await api.delete(url);
        return data;
    } catch (error) {
        if(isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
        throw new Error('Error al eliminar la tarea');
    }
};