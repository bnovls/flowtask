import { DashboardSummary } from "../../projects/DashboardView/DashboardSummary/DashboardSummary";
import { AddTaskModal } from "@/components/Tasks/AddTaskModal/AddTaskModal";
import type { Task, taskStatusShema } from "@/types/index";
import { TaskCard } from "../TaskCard/TaskCard";
import type z from "zod";
import { EditTaskData } from "../EditTaskData/EditTaskData";
import './_TasksList.scss';

type TaskStatus = z.infer<typeof taskStatusShema>;

type TaskStatusConfig = {
  label: string,
  color: string,
}

const statusConfig: Record<TaskStatus, TaskStatusConfig> = {
  pending: {
    label: 'Pendiente',
    color: '#242332'
  },
  onHold: {
    label: 'En Espera',
    color: '#FF0000'
  },
  inProgress: {
    label: 'En Progreso',
    color: '#383CFF'
  },
  underReview: {
    label: 'En Revisión',
    color: '#E67300'
  },
  completed: {
    label: 'Completado',
    color: '#00FF2F'
  },
};

const initialStatusGroups = Object.fromEntries(
  (Object.keys(statusConfig)).map(status => [status, [] as Task[]])
) as Record<TaskStatus, Task[]>;

export const TasksList = ({ tasks }: { tasks: Task[] }) => {

  const groupedTasks = tasks.reduce((acc, task) => {
    let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
    currentGroup = [...currentGroup, task];
    return { ...acc, [task.status]: currentGroup }
  }, initialStatusGroups);

  return (
    <>
      <div className="task-board spacing">
        <h2 className="task-board__title">Tareas</h2>

        <div className="task-board__groups">
          {Object.entries(groupedTasks).map(([status, tasks]) => {
            const typedStatus = status as TaskStatus;
            return (
              <div key={typedStatus} className="task-board__column">
                <h3 className="task-board__status" style={{ borderBlockStart: `5px solid ${statusConfig[typedStatus].color}` }}>{statusConfig[typedStatus].label}</h3>
                <p className="task-board__text">Soltar Tarea Aquí</p>
                <ul className="task-board__list">
                  {tasks.length === 0 ? (
                    <li className="task-board__empty">No hay tareas</li>
                  ) : (
                    tasks.map(task => (
                      <TaskCard key={task._id} task={task} />
                    ))
                  )}
                </ul>

              </div>
            )
          })}
        </div>
      </div>
      <DashboardSummary />
      <AddTaskModal />
      <EditTaskData />
    </>
  );
};
