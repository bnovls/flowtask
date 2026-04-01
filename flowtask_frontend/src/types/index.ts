import { z } from "zod";

/* Tasks */
export const taskStatusSchema = z.enum(["pending", "onHold", "inProgress", "underReview", "completed"]);
export const taskPrioritySchema = z.enum(["low", "medium", "high"]);
export const taskSchema = z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    note: z.string().optional(),
    project: z.string(),
    status: taskStatusSchema,
    priority: taskPrioritySchema,
    updatedAt: z.date() 
});

export type Task = z.infer<typeof taskSchema>;
export type TaskPriority = z.infer<typeof taskPrioritySchema>;
export type TaskFormData = Pick<Task, 'name' | 'description' | 'updatedAt'> & { priority?: TaskPriority}; 

/* Projects */
export const projectSchema = z.object({
    _id: z.string(),
    projectName: z.string(),
    clientName: z.string(),
    description: z.string(),
    startDate: z.string(),
    endDate: z.string(),
});

export const dashboardProjectSchema = z.array(
    projectSchema.pick({
        _id: true,
        projectName: true,
        clientName: true,
        description: true
    })
);

export type Project = z.infer<typeof projectSchema>;
export type ProjectFormData = Pick<Project, 'clientName' | 'projectName' | 'description' | 'startDate' | 'endDate'>; 