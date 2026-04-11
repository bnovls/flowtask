import type { Request, Response } from 'express';
import Project from '../models/Project';

export class ProjectController { 

    static createProject = async (req: Request, res: Response) => {
        const project = new Project(req.body);
        try {
            await project.save();
            res.send('Proyecto Creado Correctamente');
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        }
    };

    static getAllProjects = async (req: Request, res: Response) => {
        try {
            const projects = await Project.find({}).populate("tasks");
            const projectsWithProgress = projects.map(project => {
                const totalTasks = project.tasks.length;
                console.log(totalTasks)
                const completedTasks = project.tasks.filter((task: any) => task.status === 'completed').length;

                const progress = totalTasks === 0
                    ? 0
                    : Math.round((completedTasks / totalTasks) * 100);

                    let status: 'pending' | 'inProgress' | 'completed';

                    if(progress === 0) {
                        status = 'pending';
                    } else if(progress === 100) {
                        status = 'completed';
                    } else {
                        status = 'inProgress';
                    }

                    return {
                        ...project.toObject(),
                        totalTasks,
                        completedTasks,
                        progress,
                        status
                    };
            });
            return  res.json(projectsWithProgress);
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        };
    };

    static getProjectById = async (req: Request, res: Response) => {
       const { id } = req.params;
        try {
            const project = await Project.findById(id).populate('tasks');
            if(!project) {
                const error = new Error('Proyecto no encontrado');
                res.status(404).json({ error: error.message });
                return;
            }
            res.json(project);
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        }
    };

    static updateProject = async (req: Request, res: Response) => {
       const { id } = req.params;
        try {
            const project = await Project.findById(id);
            if(!project) {
                const error = new Error('Proyecto no encontrado');
                res.status(404).json({ error: error.message });
                return;
            }
            project.projectName = req.body.projectName;
            project.clientName = req.body.clientName;
            project.description = req.body.description;
            project.startDate = req.body.startDate;
            project.endDate = req.body.endDate;
            await project.save();
            res.send('Proyecto Actualizado');
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        }
    };

    static deleteProject = async (req: Request, res: Response) => {
       const { id } = req.params;
        try {
            const project = await Project.findById(id);
             if(!project) {
                const error = new Error('Proyecto no encontrado');
                return res.status(404).json({ error: error.message })
            }
            await project.deleteOne();
            res.send('Proyecto Elimanado');
        } catch (error) {
            res.status(500).json({error: 'Hubo un error'});
        }
    };
};