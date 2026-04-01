import './_ErrorMessage.scss';

export const ErrorMessage = ({children} : {children: React.ReactNode}) => {
    return (
        <div className='error'>
            {children}
        </div>
    );
};
