import * as Dialog from '@radix-ui/react-dialog';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { useLocation, useParams } from "react-router-dom";
import type { TaskFormData } from '@/types/index';
import { createTask } from '@/api/TaskAPI';
import { useCloseModal } from '@/hooks/useCloseModal';
import { RiCloseFill } from 'react-icons/ri';
import { AddTaskForm } from './AddTaskForm/AddTaskForm';

export const AddTaskModal = () => {

  // Hook para cerrar la modal
  const closeModal = useCloseModal();

  // Leer si la modal existe
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const modalTask = queryParams.get('newTask');
  const show = modalTask ? true : false;

  // Obtener projectId
  const params = useParams();
  const projectId = params.projectId!;

  const initialValues: TaskFormData = {
    name: '',
    description: '',
  };

  const { register, reset, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues });

  const queryCLient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: createTask,
    onError: (error) => {
      toast.error(error.message);
    },
    onSuccess: (data) => {
      queryCLient.invalidateQueries({ queryKey: ['project', projectId] })
      toast.success(data);
      reset();
      closeModal();
    }
  });

  const handleCreateTask = (formData: TaskFormData) => {
    const data = {
      formData,
      projectId
    };
    mutate(data);
  };

  return (
    <Dialog.Root
      open={show}
      onOpenChange={(open) => !open && closeModal()}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="modal__overlay" />
        <div className="modal__wrapper">
          <div className="modal__container">
            <Dialog.Content className="modal__panel">
              <Dialog.Close className="modal__close">
                <RiCloseFill />
              </Dialog.Close>
              <Dialog.Title asChild>
                <h3 className="modal__title">Nueva Tarea</h3>
              </Dialog.Title>
              <p className="modal__subtitle">
                Llena el formulario y crea{' '}
                <span className="modal__accent">una tarea</span>
              </p>
              <form
                className="modal__form"
                onSubmit={handleSubmit(handleCreateTask)}
                noValidate
              >
                <AddTaskForm
                  register={register}
                  errors={errors}
                />
                <input
                  className="modal__submit"
                  type="submit"
                  value="Guardar Tarea"
                />
              </form>
            </Dialog.Content>
          </div>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
