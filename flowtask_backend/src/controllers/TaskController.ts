import type { Request, Response } from 'express';
import Task from '../models/Task';

export class TaskController {
    static createTask = async (req: Request, res: Response) => {
        const { project } = req;
        try {
            const task = new Task(req.body);
            task.project = project.id;
            project.tasks.push(task.id);
            await Promise.allSettled([task.save(), project.save()]);
            res.status(201).json(task);
            res.send('Tarea creada correctamente');
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        };
    };

    static getProjectTasks = async (req: Request, res: Response) => {
        const { project } = req;
        try {
            const tasks = await Task.find({project: project.id}).populate('project');
            res.json(tasks);
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        };
    };

    static getTaskById = async (req: Request, res: Response) => {
        try {
            res.json(req.task);
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        };
    };

    static updateTask = async (req: Request, res: Response) => {
        try {
            Object.assign(req.task, req.body);
            await req.task.save();
            res.json(req.task);
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        };
    };

    static deleteTask = async (req: Request, res: Response) => {
        try {
            req.project.tasks = req.project.tasks.filter(task => task.toString() !== req.task.id.toString());
            await Promise.all([req.task.deleteOne(), req.project.save()])
            res.json({ message: 'Tarea Eliminada Correctamente', taskId: req.task.id })
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        };
    };

    static updateStatus = async (req: Request, res: Response) => { 
        try {
            const { status } = req.body;
            req.task.status = status;
            await req.task.save();
            res.send('Tarea Actualizada');
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        };
    }
};