import type { ProjectStatus } from "../types"

type StatusProjectsConfig = {
    colorPrimary: string;
    colorSecondary: string;
    label: string;
};

export const statusProjectsConfig: Record<ProjectStatus, StatusProjectsConfig> = {
    pending: {
        colorPrimary: '#383CFF',
        colorSecondary: '#383bff51',
        label: 'Pendiente'
    },
    inProgress: {
        colorPrimary: '#989898',
        colorSecondary: '#98989851',
        label: 'En Progreso'
    },
    completed: {
        colorPrimary: '#00FF2F',
        colorSecondary: '#00ff2f51',
        label: 'Completado'
    }
};