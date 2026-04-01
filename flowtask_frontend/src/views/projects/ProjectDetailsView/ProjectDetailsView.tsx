import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { getProjectById } from '@/api/ProjectAPI';
import { HiClipboardList, HiUserGroup } from 'react-icons/hi';
import { ProjectTabs } from '@/components/projects/ProjectDetailsView/ProjectTabs/ProjectTabs';
import { TasksList } from '@/components/Tasks/TasksList/TasksList';
import { ProjectMembers } from '@/components/projects/ProjectDetailsView/ProjectMembers/ProjectMembers';
import { ProjectCalendar } from '@/components/projects/ProjectDetailsView/ProjectCalendar/ProjectCalendar';
import './_ProjectDetailsView.scss';


export const ProjectDetailsView = () => {

    const navigate = useNavigate();

    const [tab, setTab] = useState<'tasks' | 'members' | 'calendar'>('tasks');
    const config = {
        text: tab === 'members' ? 'Colaboradores' : 'Tarea',
        icon: tab === 'members' ? <HiUserGroup className="project-details__icon" /> : <HiClipboardList className="project-details__icon" />
    }
    const params = useParams();
    const projectId = params.projectId!;

    const { data, isLoading, isError } = useQuery({
        queryKey: ['project', projectId],
        queryFn: () => getProjectById(projectId),
        retry: false
    });

    if (isLoading) return 'Cargando...';
    if (isError) return <Navigate to='/404' />;
    if (data) return (
        <>
            <section className="project-details">
                <div className="project-details__title-description">
                    <h1 className="project-details__title">{data.projectName}</h1>
                    <p className="project-details__description">{data.description}</p>
                </div>
                <button
                    type='button'
                    className="project-details__button project-details__task"
                    onClick={() => navigate(location.pathname + '?newTask=true')}
                >
                    {config.icon}
                    {`Agregar ${config.text}`}
                </button>
            </section>
            <section className="spacing">
                <ProjectTabs tab={tab} setTab={setTab} />
                {tab === 'tasks' && <TasksList tasks={data.tasks} />}
                {tab === 'members' && <ProjectMembers />}
                {tab === 'calendar' && <ProjectCalendar />}
            </section>
        </>
    );
};
