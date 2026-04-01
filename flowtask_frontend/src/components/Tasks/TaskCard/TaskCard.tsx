import type { Task } from "@/types/index";
import { ActionMenu } from "@/components/ActionMenu/ActionMenu";
import { priorityConfig } from "@/config/priorityConfig";
import './_TaskCard.scss';


export const TaskCard = ({ task }: { task: Task }) => {

    const config = priorityConfig[task.priority];

    return (
        <li className="card">
            <div className="card__content">
                <span
                    className="card__priority"
                    style={{ color: `${config.colorPrimary}` }}
                >
                    <config.icon className="card__icon" />
                    {config.label}
                </span>
                <button
                    type="button"
                    className="card__title"
                >{task.name}</button>
                <p className="card__description">{task.description}</p>
            </div>
            <ActionMenu taskId={task._id} />
        </li>
    );
};
