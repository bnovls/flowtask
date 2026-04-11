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
export type TaskFormData = Pick<Task, 'name' | 'description' | 'updatedAt'> & { priority?: TaskPriority };

/* Projects */
export const projectStatus = z.enum(["pending", "inProgress", "completed"]);
export const projectSchema = z.object({
    _id: z.string(),
    projectName: z.string(),
    clientName: z.string(),
    description: z.string(),
    startDate: z.string(),
    endDate: z.string(),
    totalTasks: z.number(),
    completedTasks: z.number(),
    progress: z.number(),
    status: projectStatus
});

export const dashboardProjectSchema = z.array(
    projectSchema.pick({
        _id: true,
        projectName: true,
        clientName: true,
        description: true,
        totalTasks: true,
        completedTasks: true,
        progress: true,
        status: true
    })
);
export type ProjectStatus = z.infer<typeof projectStatus>;
export type Project = z.infer<typeof projectSchema>;
export type ProjectFormData = Pick<Project, 'clientName' | 'projectName' | 'description' | 'startDate' | 'endDate'>; 