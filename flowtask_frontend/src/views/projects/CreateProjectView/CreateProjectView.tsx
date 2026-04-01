import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import type { ProjectFormData } from '@/types/index';
import { createProject } from '@/api/ProjectAPI';
import { ProjectForm } from '@/components/projects/ProjectForm/ProjectForm';
import './_CreateProjectView.scss';

export const CreateProjectView = () => {

    const navigate = useNavigate();
    const initialValues: ProjectFormData = {
        projectName: "",
        clientName: "",
        description: "",
        startDate: "",
        endDate: ""
    };
    const { register, handleSubmit, formState: { errors } } = useForm({defaultValues: initialValues});

    const { mutate } = useMutation({
        mutationFn: createProject,
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: (data) => {
            toast.success(data);
            navigate('/');
        }
    });
    
    const handleForm = (formData: ProjectFormData) => mutate(formData);

    return (
        <>
            <h1>Crear <span>Proyecto</span></h1>
            <form 
                className='form spacing' 
                onSubmit={handleSubmit(handleForm)} 
                noValidate
            >
                <h2>Completá los datos para iniciar un nuevo proyecto</h2>
                <ProjectForm 
                    register={register} 
                    errors={errors} 
                    submitText="Crear Proyecto" 
                />
            </form>
        </>
    );
};
