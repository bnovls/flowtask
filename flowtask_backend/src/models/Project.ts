import { Schema, Document, model, PopulatedDoc } from "mongoose";
import { ITask } from "./Task";

export interface IProject extends Document {
    projectName: string,
    clientName: string,
    description: string,
    startDate?: Date,
    endDate?: Date,
    tasks: PopulatedDoc<ITask & Document>[]
};

const ProjectSchema = new Schema<IProject>({
    projectName: {
        type: String,
        required: true,
        trim: true
    },
    clientName: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    startDate: {
        type: Date,
    },
    endDate: {
        type: Date,
    },
    tasks: [
        {
            type: Schema.Types.ObjectId,
            ref: 'Task'
        }
    ]
}, { timestamps: true });

const Project = model<IProject>('Project', ProjectSchema);
export default Project;