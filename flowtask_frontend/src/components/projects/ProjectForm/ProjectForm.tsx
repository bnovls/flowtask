import { ErrorMessage } from '@/components/ErrorMessage/ErrorMessage'
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import type { ProjectFormData } from 'types';
import { clientNameRules, descriptionNameRules, endDateNameRules, projectNameRules, startDateNameRules } from '@/validations/createProjectRules';

import './_ProjectForm.scss';

type ProjectFormProps = {
    register: UseFormRegister<ProjectFormData>,
    errors:  FieldErrors<ProjectFormData>,
    submitText: string,
};

export const ProjectForm = ({ register, errors, submitText } : ProjectFormProps) => {
  return (
    <div className='items'>
        <div className='items__col'>
            <div className="items__field">
                <label htmlFor="projectName">Nombre Del Proyecto</label>
                <input 
                    id="projectName" 
                    type="text" 
                    placeholder='Nombre Del Proyecto'
                    {...register("projectName", projectNameRules)}
                />
                {errors.projectName && (
                    <ErrorMessage>{errors.projectName.message}</ErrorMessage>
                )}
            </div>
            <div className="items__field">
                <label htmlFor="clientName">Nombre Cliente</label>
                <input 
                    id="clientName" 
                    type="text" 
                    placeholder='Nombre Cliente'
                    {...register("clientName", clientNameRules)}
                />
                {errors.clientName && (
                    <ErrorMessage>{errors.clientName.message}</ErrorMessage>
                )}
            </div>
            <div className="items__field">
                <label htmlFor="description">Descripción</label>
                <input 
                    id="description" 
                    type="text" 
                    placeholder='Descripción'
                    {...register("description", descriptionNameRules)}    
                />
                {errors.description && (
                    <ErrorMessage>{errors.description.message}</ErrorMessage>
                )}
            </div>
            <div className="items__field">
                <label htmlFor="startDate">Fecha De Inicio</label>
                <input 
                    id="startDate" 
                    type="date" 
                    placeholder='Fecha De Inicio'
                    {...register("startDate", startDateNameRules)}
                />
                {errors.startDate && (
                    <ErrorMessage>{errors.startDate.message}</ErrorMessage>
                )}
            </div>
            <div className="items__field">
                <label htmlFor="endDate">Fecha De Finalización</label>
                <input 
                    id="endDate" 
                    type="date" 
                    placeholder='Fecha De Finalización'
                    {...register("endDate", endDateNameRules)}
                />
                {errors.endDate && (
                    <ErrorMessage>{errors.endDate.message}</ErrorMessage>
                )}
            </div>
            <input 
                type="submit" 
                value={submitText}
                className="items__btn"
            />
        </div>
        <div className="items__col">
                <img src="/illustrations/create-project.svg" alt="illustrations create project" />
        </div>
    </div>   
  );
};
