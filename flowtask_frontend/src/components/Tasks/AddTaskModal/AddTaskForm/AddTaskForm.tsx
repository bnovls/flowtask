import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import type { TaskFormData } from "@/types/index";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

type AddTaskFormProps = {
    register: UseFormRegister<TaskFormData>;
    errors: FieldErrors<TaskFormData>;
};

export const AddTaskForm = ({ register, errors } : AddTaskFormProps) => {
    

    return (
        <div className="task-form">
          <div className="task-form__field">
            <input 
              {...register('name', { required: 'El nombre es obligatorio' })}
              type="text" 
              className="task-form__input"
              placeholder="Nombre de la tarea"
            />
            {errors.name && (
                <ErrorMessage>{errors.name.message}</ErrorMessage>
            )}
          </div>
          <div className="task-form__field">
            <textarea 
              {...register('description', { required: 'La descripción es obligatoria' })} 
              className="task-form__input"
              placeholder="Descripción de la tarea"
            />
            {errors.description && (
                <ErrorMessage>{errors.description.message}</ErrorMessage>
            )}
          </div>
        </div>
    );
};
