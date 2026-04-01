import './_Footer.scss';

export const Footer = () => {
    return (
        <footer className='footer'>
            <p className='footer__copyright'>© {new Date().getFullYear()} FlowTask. Todos los derechos reservados.</p>
        </footer>
    );
};
