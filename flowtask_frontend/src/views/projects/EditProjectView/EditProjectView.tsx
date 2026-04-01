import { Navigate, useParams } from 'react-router-dom';
import  { useQuery } from '@tanstack/react-query';
import { getProjectById } from '@/api/ProjectAPI';
import { EditProjectForm } from '@/components/projects/EditProjectForm/EditProjectForm';
import type { ProjectFormData } from '@/types/index';

export const EditProjectView = () => {

    const params = useParams();
    const projectId = params.projectId!;

    const { data, isLoading, isError } = useQuery({
        queryKey: ['project', projectId],
        queryFn: () => getProjectById(projectId),
        retry: false
    });

    const normalizeProjectDates = (project: ProjectFormData): ProjectFormData => ({
        ...project,
        startDate: project.startDate?.split('T')[0],
        endDate: project.endDate?.split('T')[0],
    });
    
    if(isLoading) return 'Cargando...';
    if (isError) return <Navigate to='/404' />;
    if(data) return <EditProjectForm data={normalizeProjectDates(data)} />;
};
