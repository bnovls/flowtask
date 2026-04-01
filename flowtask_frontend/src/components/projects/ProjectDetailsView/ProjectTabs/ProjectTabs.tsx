import { useEffect, useRef, type Dispatch, type SetStateAction } from 'react';
import { HiClipboardList, HiUserGroup, HiCalendar  } from 'react-icons/hi';
import './_ProjectTabs.scss';


type TabType = 'tasks' | 'members' | 'calendar';

type ProjectTabsProps = {
  tab: TabType;
  setTab: Dispatch<SetStateAction<TabType>>;
};

export const ProjectTabs = ({ tab, setTab }: ProjectTabsProps) => {

    const lineRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const activeButton = document.querySelector(
        `.projectTabs__button--active`
        ) as HTMLElement;

        if (activeButton && lineRef.current) {
        lineRef.current.style.width = `${activeButton.offsetWidth}px`;
        lineRef.current.style.transform = `translateX(${activeButton.offsetLeft}px)`;
        }
    }, [tab]);

    return (
        <nav className="projectTabs">
            <button 
                data-tab="tasks"
                onClick={() => setTab('tasks')} 
                className={`projectTabs__button ${tab === 'tasks' ? 'projectTabs__button--active' : ''}`}
            >   
                <HiClipboardList />
                Tareas
            </button>
            <button 
                data-tab="members"
                onClick={() => setTab('members')} 
                className={`projectTabs__button ${tab === 'members' ? 'projectTabs__button--active' : ''}`}
            >
                <HiUserGroup />
                Colaboradores
            </button>
            <button 
                data-tab="calendar"
                onClick={() => setTab('calendar')} 
                className={`projectTabs__button ${tab === 'calendar' ? 'projectTabs__button--active' : ''}`}
            >
                <HiCalendar />
                Calendario
            </button>
            <span ref={lineRef} className="projectTabs__line"></span>
        </nav>
    );
};
