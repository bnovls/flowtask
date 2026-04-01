import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { Nav } from '@/components/Nav/Nav';
import { useAppStore } from '@/stores/useAppStore';
import './_AppLayout.scss';

export const AppLayout = () => {

    const isOpen = useAppStore(state => state.isOpen);

    return (
        <div className={`layout ${isOpen ? '' : 'nav--close'}`}>
            <Header />

            <Nav />
            
            <main className='main container'>
                <Outlet />
            </main>
            
            <Footer />

            <ToastContainer 
                pauseOnHover={false}
                pauseOnFocusLoss={false}
                theme="dark"
            />
        </div>
    );
};
