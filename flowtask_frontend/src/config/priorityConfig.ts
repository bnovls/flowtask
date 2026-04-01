import { RiCheckboxCircleFill, RiIndeterminateCircleFill, RiErrorWarningFill } from 'react-icons/ri';
import type { IconType } from "react-icons/lib";
import type { TaskPriority } from '../types';

type TaskPriorityConfig = {
    label: string,
    colorPrimary: string,
    icon: IconType
};

export const priorityConfig : Record<TaskPriority, TaskPriorityConfig> = {
        low: {
            label: 'Baja',
            colorPrimary: '#76a432',
            icon: RiCheckboxCircleFill
        },
        medium: {
            label: 'Media',
            colorPrimary: '#D9901F',
            icon: RiIndeterminateCircleFill
        },
        high: {
            label: 'Alta',
            colorPrimary: '#CE6168',
            icon: RiErrorWarningFill 
        }
};