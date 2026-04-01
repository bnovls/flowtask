import { useCloseModal } from '@/hooks/useCloseModal';
import type { TaskFormData, Task } from '@/types/index';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, FormProvider } from 'react-hook-form';
import * as Dialog from '@radix-ui/react-dialog';
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { RiCloseFill } from 'react-icons/ri';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { EditTaskForm } from './EditTaskForm/EditTaskForm';
import { updateTask } from '@/api/TaskAPI';


type EditTaskModalProps = {
  data: Task;
  taskId: Task['_id'];
};

export const EditTaskModal = ({ data, taskId }: EditTaskModalProps) => {
  // Obtener projectId
  const params = useParams();
  const projectId = params.projectId!;

  const closeModal = useCloseModal();

  const methods = useForm<TaskFormData>({
    defaultValues: {
      name: data.name,
      description: data.description,
      priority: data.priority,
      updatedAt: data.updatedAt
    }
  });

  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: updateTask,
    onMutate: async (newData) => {
      await queryClient.cancelQueries({ queryKey: ['project', projectId] });
      // Copia de seguridad
      const previousProject = queryClient.getQueryData(['project', projectId]);
      // Optimizar update
      queryClient.setQueryData(['project', projectId], (oldData: any) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          tasks: oldData.tasks.map((task: Task) => {
            return task._id === newData.taskId
              ? { ...task, ...newData.formData }
              : task;
          })
        };
      });
      return { previousProject };
    },
    onError: (error, _newData, context) => {
      // rollback si falla
      if (context?.previousProject) {
        queryClient.setQueryData(['project', projectId], context.previousProject);
      }
      toast.error(error.message);
    },
    onSuccess: (updatedTask) => {
      queryClient.setQueryData(['project', projectId], (oldData: any) => {
        if (!oldData) return oldData;
        return {
          ...oldData,
          tasks: oldData.tasks.map((task: Task) => {
            return task._id === updatedTask._id ? updatedTask : task;
          })
        };
      });
      queryClient.setQueryData(['task', taskId], updatedTask);
    }
  });

  const handleEditTask = (formData: TaskFormData) => {
    const data = {
      projectId,
      taskId,
      formData
    };
    mutate(data);
  };
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => !open && closeModal()}
    >
      <Dialog.Portal>
        <div className="modal">
          <Dialog.Overlay className="modal__overlay" />
          <div className="modal__wrapper">
            <div className="modal__container">
              <Dialog.Content className="modal__panel">
                <Dialog.Close className="modal__close">
                  <RiCloseFill />
                </Dialog.Close>
                <VisuallyHidden>
                  <Dialog.Title>Editar tarea</Dialog.Title>
                </VisuallyHidden>
                <form
                  className="modal__form"

                  noValidate
                >
                  <FormProvider {...methods}>
                    <EditTaskForm
                      data={data}
                      handleEditTask={handleEditTask}
                    />
                  </FormProvider>
                </form>
              </Dialog.Content>
            </div>
          </div>
        </div>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
