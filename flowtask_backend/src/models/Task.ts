import { Schema, Document, model, Types } from "mongoose";

const TaskStatus = {
    PENDING: 'pending',
    ON_HOLD: 'onHold',
    IN_PROGRESS: 'inProgress',
    UNDER_REVIEW: 'underReview',
    COMPLETED: 'completed'
} as const;

const TaskPriority = {
    LOW: 'low',
    MEDIUM: 'medium',
    HIGH: 'high'
} as const;

export type TaskStatus = typeof TaskStatus[keyof typeof TaskStatus];
export type TaskPriority = typeof TaskPriority[keyof typeof TaskPriority];

export interface ITask extends Document {
    name: string,
    description: string,
    priority: TaskPriority
    project: Types.ObjectId,
    status: TaskStatus,
};

const TaskSchema = new Schema<ITask>({
    name: {
        type: String,
        trim: true,
        required: true
    },
    description: {
        type: String,
        trim: true,
        required: true
    },
    project: {
        type: Schema.Types.ObjectId,
        ref: 'Project',
        required: true
    },
    priority: {
        type: String,
        enum: Object.values(TaskPriority),
        default: TaskPriority.LOW
    },
    status: {
        type: String,
        enum: Object.values(TaskStatus),
        default: TaskStatus.PENDING
    }
}, { timestamps: true });

const Task = model<ITask>('Task', TaskSchema);
export default Task;