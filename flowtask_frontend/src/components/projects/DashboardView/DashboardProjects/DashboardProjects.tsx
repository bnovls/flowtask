import { useQuery } from '@tanstack/react-query';
import { getProjects } from '@/api/ProjectAPI';
import { RiSearch2Fill, RiDeleteBinFill } from "react-icons/ri";
import { useRef, useState } from "react";
import { Link } from 'react-router-dom';
import { OptionsMenu } from './OptionsMenu/OptionsMenu';
import './_DashboardProjects.scss';

export const DashboardProjects = () => {
    const [query, setQuery] = useState("");
    const searchRef = useRef<HTMLInputElement>(null);

     const handleClick = () => {
        searchRef.current?.focus();
    };

    const { data, isLoading } = useQuery({
        queryKey: ['projects'],
        queryFn: getProjects
    });

    if (isLoading) return 'Cargando...';

    const searchResults = data?.filter(project => project.projectName.toLowerCase().startsWith(query));

   

    if (data) return (
        <section className="projects spacing">
            <div className="projects__flex">
                <h2 className="projects__title">Mis Proyectos</h2>
                <div className="projects__search-state">
                    <div className="projects__search" onClick={handleClick}>
                        {query ? (
                            <button 
                                onClick={() => setQuery('')}
                                aria-label='Clear search'
                            >
                                <RiDeleteBinFill className="projects__icon-search projects__icon-search--delete" />
                            </button>
                        ) : (
                            <RiSearch2Fill className="projects__icon-search" />
                        )}
                        <input
                            className="projects__search-input"
                            ref={searchRef}
                            value={query}
                            type="text"
                            placeholder="Buscar Proyecto"
                            onChange={(e) => setQuery(e.target.value)}
                        />
                    </div>
                    <select className="projects__state">
                        <option defaultValue="Status" value="">Status</option>
                        <option value="pendiente">Pendiente</option>
                        <option value="progreso">En Progreso</option>
                        <option value="completado">Completado</option>
                    </select>
                </div>
            </div>
            <div className="projects__project">
                {data.length ? (
                    searchResults && searchResults.length ? (
                        searchResults.map(project => (
                            <div key={project._id} className="project">
                                <div className="project__items">
                                    <div className="project__details">
                                        <div className="project__rank-state">
                                            <p className="project__rank">Manager</p>
                                            <p className="project__state">En Progreso</p>
                                        </div>
                                        <Link to={`/projects/${project._id}`}>
                                            <h3 className="project__title">{project.projectName}</h3>
                                        </Link>
                                        <ul className="project__info-list">
                                            <li className="project__info-item">
                                                <p className="project__info-text">Descripción: {project.description}</p>
                                            </li>
                                            <li className="project__info-item">
                                                <p className="project__info-text">Cliente: {project.clientName}</p>
                                            </li>
                                            <li className="project__info-item">
                                                <p className="project__info-text">Últ. Act: <span>23-10-25</span></p>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="project__percentage">
                                        <div className="project__percentage-bar">
                                            <div></div>
                                        </div>
                                        <span>50%</span>
                                    </div>
                                </div>
                                <OptionsMenu
                                    id={project._id}
                                />
                            </div>
                        ))
                    ) : (
                        <p className="projects-empty">
                            No hay proyectos con ese nombre {''}
                            <Link
                                to="/projects/create"
                                className="projects-empty__link"
                            >
                                Crear Proyecto
                            </Link>
                        </p>
                    )
                ) : (
                    <p className="projects-empty">
                        No hay Proyectos aún {''}
                        <Link
                            to="/projects/create"
                            className="projects-empty__link"
                        >
                            Crear Proyecto
                        </Link>
                    </p>
                )}
            </div>
        </section>
    );
};
