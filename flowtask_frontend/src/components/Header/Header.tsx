import { Link, useLocation } from "react-router-dom";
import { MdCreateNewFolder } from "react-icons/md";
import './_Header.scss';

export const Header = () => {

    const location = useLocation().pathname === '/';
    const btnTo = location ? "/projects/create" : "/";
    const btnIcon = location ? <MdCreateNewFolder /> : '';
    const btnLabel = location ? "Nuevo Proyecto" : "Volver a Inicio";

    return (
        <header className="header">
            <h1 className="header__logo"><Link to={'/'}><span>Flow</span>Task</Link></h1>
            <Link to={btnTo}  className="header__btn">
                {btnIcon}
                {btnLabel}
            </Link>
        </header>
    );
};

 