import { RiMore2Fill } from "react-icons/ri";
import './_DashboardTasks.scss';

export const DashboardTasks = () => {
    return (
        <section className="tasks spacing">
            <h2 className="tasks__title">Tareas Por Vencer</h2>
            <div className="tasks__list">
                <div className="tasks__item">
                    <div className="task">
                        <div className="task__details">
                            <h3 className="task__title">Refactor del login con TypeScript</h3>
                            <ul className="task__info-list">
                                <li className="task__info-item">
                                    <p className="task__info-text">Fecha límite:  15 Nov 2025 (<span>Más de 7 días, hay tiempo</span>)</p>
                                </li>
                                <li className="task__info-item">
                                    <p className="task__info-text">Prioridad: <span>Baja</span></p>
                                </li>
                                <li className="task__info-item">
                                    <p className="task__info-text">Proyecto: <span>CodeCraft</span></p>
                                </li>
                            </ul>
                        </div>
                        <p className="task__status">En Espera</p>
                    </div>
                    <button className="task__options-btn">
                        <RiMore2Fill />
                    </button>
                </div>
                <div className="tasks__item">
                    <div className="task">
                        <div className="task__details">
                            <h3 className="task__title">Refactor del login con TypeScript</h3>
                            <ul className="task__info-list">
                                <li className="task__info-item">
                                    <p className="task__info-text">Fecha límite:  15 Nov 2025 (<span>Más de 7 días, hay tiempo</span>)</p>
                                </li>
                                <li className="task__info-item">
                                    <p className="task__info-text">Prioridad: <span>Baja</span></p>
                                </li>
                                <li className="task__info-item">
                                    <p className="task__info-text">Proyecto: <span>CodeCraft</span></p>
                                </li>
                            </ul>
                        </div>
                        <p className="task__status">En Espera</p>
                    </div>
                    <button className="task__options-btn">
                        <RiMore2Fill />
                    </button>
                </div>
                <div className="tasks__item">
                    <div className="task">
                        <div className="task__details">
                            <h3 className="task__title">Refactor del login con TypeScript</h3>
                            <ul className="task__info-list">
                                <li className="task__info-item">
                                    <p className="task__info-text">Fecha límite:  15 Nov 2025 (<span>Más de 7 días, hay tiempo</span>)</p>
                                </li>
                                <li className="task__info-item">
                                    <p className="task__info-text">Prioridad: <span>Baja</span></p>
                                </li>
                                <li className="task__info-item">
                                    <p className="task__info-text">Proyecto: <span>CodeCraft</span></p>
                                </li>
                            </ul>
                        </div>
                        <p className="task__status">En Espera</p>
                    </div>
                    <button className="task__options-btn">
                        <RiMore2Fill />
                    </button>
                </div>
                <div className="tasks__item">
                    <div className="task">
                        <div className="task__details">
                            <h3 className="task__title">Refactor del login con TypeScript</h3>
                            <ul className="task__info-list">
                                <li className="task__info-item">
                                    <p className="task__info-text">Fecha límite:  15 Nov 2025 (<span>Más de 7 días, hay tiempo</span>)</p>
                                </li>
                                <li className="task__info-item">
                                    <p className="task__info-text">Prioridad: <span>Baja</span></p>
                                </li>
                                <li className="task__info-item">
                                    <p className="task__info-text">Proyecto: <span>CodeCraft</span></p>
                                </li>
                            </ul>
                        </div>
                        <p className="task__status">En Espera</p>
                    </div>
                    <button className="task__options-btn">
                        <RiMore2Fill />
                    </button>
                </div>
            </div>
        </section>
    );
};
