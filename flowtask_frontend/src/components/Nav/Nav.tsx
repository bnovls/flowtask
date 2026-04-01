import { useAppStore } from '@/stores/useAppStore';
import {
    RiHome5Fill,
    RiUser3Fill,
    RiFolderFill,
    RiTaskFill,
    RiNotificationFill,
    RiArrowRightSLine,
    RiArrowLeftSLine
} from "react-icons/ri";
import './_Nav.scss';

export const Nav = () => {
    const array = [
        { icon: <RiUser3Fill />, text: 'Perfil' },
        { icon: <RiHome5Fill />, text: 'Inicio' },
        { icon: <RiTaskFill />, text: 'Tareas' },
        { icon: <RiFolderFill />, text: 'Proyectos' },
        { icon: <RiNotificationFill />, text: 'Notificaciones' },
    ];
    const isOpen = useAppStore(state => state.isOpen);
    const toggle = useAppStore(state => state.toggle);


    return (
        <nav className={`nav ${isOpen ? '' : 'is-closed'}`} >
            <button className="nav__menu" onClick={() => toggle()}>
                {isOpen ? <RiArrowRightSLine /> : <RiArrowLeftSLine />}
            </button>
            {array.map((item, index) => (
                <a key={index} href="#" className="nav__link" data-tooltip={item.text}>
                    <div className="nav__icon">{item.icon}</div>
                    {isOpen && <div className="nav__text">{item.text}</div>}
                </a>
            ))}
        </nav>
    );
};
