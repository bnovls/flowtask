import './_DashboardSummary.scss';

export const DashboardSummary = () => {
    return (
        <div className="summary spacing">
            <h2 className="summary__title">Estadísticas de Tareas</h2>
            <ul className="summary__flex">
                <li className="summary__col">
                    <p>Tareas Asignadas</p>
                    <span>4</span>
                </li>
                <li className="summary__col">
                    <p>Tareas Sin Finalizar</p>
                    <span>7</span>
                </li>
                <li className="summary__col">
                    <p>Tareas con Retraso</p>
                    <span>3</span>
                </li>
            </ul>
        </div>
    );
};
