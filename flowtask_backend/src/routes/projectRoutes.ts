import { Router } from 'express';
import { body, param } from 'express-validator';
import { ProjectController } from '../controllers/ProjectController';
import { TaskController } from '../controllers/TaskController';
import { handleInputErrors } from '../middleware/validation';
import { projectBodyValidators, idValidator } from '../validators/projectValidators';
import { ProjectExists } from '../middleware/project';
import { taskBelongsToProject, taskExists } from '../middleware/task';


const router = Router();

router.post('/', 
    projectBodyValidators,   
    handleInputErrors, 
    ProjectController.createProject
);
router.get('/', ProjectController.getAllProjects);

router.get('/:id', 
    idValidator,
    handleInputErrors,
    ProjectController.getProjectById
);

router.put('/:id', 
    idValidator,
    projectBodyValidators,
    handleInputErrors,
    ProjectController.updateProject
);

router.delete('/:id', 
    idValidator,
    handleInputErrors,
    ProjectController.deleteProject
);

/* Routes for tasks */
router.param('projectId', ProjectExists);

router.post('/:projectId/tasks', 
    body('name').notEmpty().withMessage('El nombre de la tarea es Obligatorio'),
    body('description').notEmpty().withMessage('La descripción de la tarea es Obligatoria'),
    TaskController.createTask
);

router.get('/:projectId/tasks',
    TaskController.getProjectTasks
);

router.param('taskId', taskExists);
router.param('taskId', taskBelongsToProject);

router.get('/:projectId/tasks/:taskId',
    param('taskId').isMongoId().withMessage('ID no válido'),
    handleInputErrors,
    TaskController.getTaskById
);

router.patch('/:projectId/tasks/:taskId',
    param('taskId').isMongoId().withMessage('ID no válido'),
    body('name').optional().notEmpty().withMessage('El nombre de la tarea es Obligatorio'),
    body('description').optional().notEmpty().withMessage('La descripción de la tarea es Obligatoria'),
    body('note').optional().trim(),
    body('priority').optional(),
    handleInputErrors,
    TaskController.updateTask
);

router.delete('/:projectId/tasks/:taskId',
    param('taskId').isMongoId().withMessage('ID no válido'),
    handleInputErrors,
    TaskController.deleteTask
);

router.post('/:projectId/tasks/:taskId/status',
    param('taskId').isMongoId().withMessage('ID no válido'),
    body('status').notEmpty().withMessage('El estado es obligatorio'),
    handleInputErrors,
    TaskController.updateStatus
);

export default router;