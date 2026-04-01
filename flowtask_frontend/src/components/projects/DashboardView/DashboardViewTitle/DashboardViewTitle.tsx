import formatDate from "@/utils/formatDate";
import './_DashboardViewTitle.scss';

export const Title = () => {
    
    return (
        <section className='title'>
            <h2 className="title__heading">Hola, <span>Bruno</span> ¿Arrancamos a organizar tus proyectos?</h2>
            <p className="title__date">{formatDate()}</p>
        </section>
    );
};
