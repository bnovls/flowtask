import type { ProjectFormData } from "@/types/index";
import { useForm } from "react-hook-form";
import { ProjectForm } from "../ProjectForm/ProjectForm";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateProject } from "@/api/ProjectAPI";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";

type EditProjectFormProps = {
    data: ProjectFormData,
};

export const EditProjectForm = ({ data }: EditProjectFormProps) => {

    const navigate = useNavigate();

    const params = useParams();
    const projectId = params.projectId!;
    
    const { register, handleSubmit, formState: { errors } } = useForm({defaultValues: {
        projectName: data.projectName,
        clientName: data.clientName,
        description: data.description,
        startDate: data.startDate,
        endDate: data.endDate
    }});

    const queryClient = useQueryClient();
    const { mutate } = useMutation({
        mutationFn: updateProject,
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey: ['projects']});
            queryClient.invalidateQueries({queryKey: ['project', projectId]});
            toast.success(data);
            navigate('/');
        }
    });

    const handleForm = (formData: ProjectFormData) => {
        const data = {
            formData,
            projectId
        };
        mutate(data)
    };

    return (
        <>
            <h1>Crear <span>Proyecto</span></h1>
            <form className='form spacing' onSubmit={handleSubmit(handleForm)} noValidate>
                <h2>Completá los datos para editar</h2>
                <ProjectForm 
                    register={register} 
                    errors={errors} 
                    submitText="Editar Proyecto" 
                />
            </form>
        </>
    );
};
