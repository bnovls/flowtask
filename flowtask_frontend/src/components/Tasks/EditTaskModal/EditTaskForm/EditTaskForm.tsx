import { priorityConfig } from "@/config/priorityConfig";
import type { TaskFormData, Task, TaskPriority } from "@/types/index";
import formatDate from "@/utils/formatDate";
import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import { FaUser } from "react-icons/fa";



type EditTaskFormProps = {
    data: Task;
    handleEditTask: (formData: TaskFormData) => void;
};

export const EditTaskForm = ({ data, handleEditTask }: EditTaskFormProps) => {

    const [isEditing, setIsEditing] = useState<'name' | 'description' | null>(null);
    const { register, getValues, watch, setFocus, reset, formState: { dirtyFields } } = useFormContext<TaskFormData>();
    useEffect(() => {
        if (isEditing) {
            setFocus(isEditing);
        }
    }, [isEditing, setFocus]);

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement, Element>) => {
        const field = e.target.name as 'name' | 'description';
        if (!dirtyFields[field]) {
            setIsEditing(null);
            return;
        }
        const values = getValues();
        // Si queda vacio volvemos al valor original
        if (!values[field].trim()) {
            reset({
                ...values,
                [field]: data[field]
            });
            setIsEditing(null);
            return;
        }
        handleEditTask(values);
        setIsEditing(null);
    };

    const Icon = priorityConfig[data.priority].icon;

    return (
        <div className="task-form">
            <div className="task-form__field task-form__field--border">
                {isEditing === 'name' ? (
                    <input
                        {...register('name', { required: 'El nombre es obligatorio' })}
                        onBlur={handleBlur}
                        className="task-form__input"
                        placeholder="Nombre de la tarea"
                    />
                ) : (
                    <h2
                        onClick={() => setIsEditing('name')}
                        className="task-form__title"
                    >
                        {watch('name')}
                    </h2>
                )}
                {isEditing === 'description' ? (
                    <textarea
                        {...register('description', { required: 'La descripción es obligatoria' })}
                        onBlur={handleBlur}
                        className="task-form__textarea"
                    />
                ) : (
                    <p
                        onClick={() => setIsEditing('description')}
                        className="task-form__text"
                    >
                        Descripción: {watch('description')}
                    </p>
                )}
                <div className="task-form__date">
                    <p>Fecha de Entrega:</p>
                    <p>Última actualización: {formatDate(watch('updatedAt')) || formatDate(data.updatedAt)}</p>
                </div>
            </div>
            <div className="task-form__field task-form__field--flex">
                <p>Prioridad:</p>
                <Icon
                    className="task-form__icon" 
                    style={{ color: priorityConfig[data.priority].colorPrimary }} 
                />
                <select
                    {...register('priority')}
                    onChange={(e) => {
                        const value = e.target.value as TaskPriority;
                        handleEditTask({ ...getValues(), priority: value });
                    }}
                    className="task-form__select"
                    style={{ color: priorityConfig[data.priority].colorPrimary }}
                >
                    {(Object.keys(priorityConfig) as TaskPriority[]).map((priority) => (
                        <option
                            key={priority}
                            value={priority}
                        >
                            {priorityConfig[priority].label}
                        </option>
                    ))}
                </select>

            </div>

            <section className="collaborators">
                <h3>Colaboradores Asignados</h3>
                <button type="button" className="add-user-btn">
                    + Agregar colaborador
                </button>
                <ul className="collaborators__list" aria-label="Lista de colaboradores asignados">
                    <li className="collaborators__collaborator">
                        <div className="collaborators__item">
                            <div className="collaborators__info">
                                <FaUser className="collaborators__img" aria-hidden="true" />
                                <div>
                                    <h4>Andrea</h4>
                                    <span>Manager</span>
                                </div>
                            </div>

                            <button type="button" aria-label="Eliminar colaborador">
                                ❌
                            </button>
                        </div>
                    </li>
                    <li className="collaborators__collaborator">
                        <div className="collaborators__item">
                            <div className="collaborators__info">
                                <FaUser className="collaborators__img" aria-hidden="true" />
                                <div>
                                    <h4>Andrea</h4>
                                    <span>Adm</span>
                                </div>
                            </div>

                            <button type="button" aria-label="Eliminar colaborador">
                                ❌
                            </button>
                        </div>
                    </li>
                    <li className="collaborators__collaborator">
                        <div className="collaborators__item">
                            <div className="collaborators__info">
                                <FaUser className="collaborators__img" aria-hidden="true" />
                                <div>
                                    <h4>Bruno</h4>
                                    <span>Colaborador/a</span>
                                </div>
                            </div>

                            <button type="button" aria-label="Eliminar colaborador">
                                ❌
                            </button>
                        </div>
                    </li>
                </ul>
            </section>
        </div>
    );
};
