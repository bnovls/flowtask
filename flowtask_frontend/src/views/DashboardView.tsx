import { Title } from '../components/projects/DashboardView/DashboardViewTitle/DashboardViewTitle';
import { DashboardTasks } from '@/components/projects/DashboardView/DashboardTasks/DashboardTasks';
import { DashboardProjects } from '@/components/projects/DashboardView/DashboardProjects/DashboardProjects';


export const DashboardView = () => {
  
  return (
    <>
      <Title />
      <DashboardProjects />
      <DashboardTasks />
    </> 
  );
};
