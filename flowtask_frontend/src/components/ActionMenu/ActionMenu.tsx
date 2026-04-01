import { deleteTask } from '@/api/TaskAPI';
import type { Task } from '@/types/index';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { RiMore2Fill } from "react-icons/ri";
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

export const ActionMenu = ({ taskId }: { taskId: string }) => {

    const navigate = useNavigate();

    // Obtener el id del proyecto
    const params = useParams();
    const projectId = params.projectId!;

    const queryClient = useQueryClient();

    const { mutate } = useMutation({
        mutationFn: deleteTask,

        onMutate: async ({ taskId }) => {
            console.log(taskId)
            await queryClient.cancelQueries({ queryKey: ['project', projectId] });

            const previousProject = queryClient.getQueryData(['project', projectId]);

            queryClient.setQueryData(['project', projectId], (oldData: any) => {
                if (!oldData) return oldData;

                return {
                    ...oldData,
                    tasks: oldData.tasks.filter((task: Task) => task._id !== taskId)
                };
            });

            return { previousProject };
        },

        onError: (error, _variables, context) => {
            if (context?.previousProject) {
                queryClient.setQueryData(['project', projectId], context.previousProject);
            }
            toast.error(error.message);
        },

        onSuccess: (data, variables) => {
            toast.success(data.message);
        }
    });

    return (
        <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
                <button className="menu-trigger">
                    <RiMore2Fill className="h-9 w-9" />
                </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
                <DropdownMenu.Content
                    className="menu"
                    sideOffset={8}
                    align="end"
                >
                    <DropdownMenu.Item asChild>
                        <button
                            type="button"
                            className="menu__item"
                            onClick={() => navigate(location.pathname + `?editTask=${taskId}`)}
                        >
                            Ver Tarea
                        </button>
                    </DropdownMenu.Item>

                    <DropdownMenu.Item asChild>
                        <button
                            type="button"
                            className="menu__item menu__item--danger"
                            onClick={() => mutate({projectId, taskId})}
                        >
                            Eliminar Tarea
                        </button>
                    </DropdownMenu.Item>
                </DropdownMenu.Content>
            </DropdownMenu.Portal>
        </DropdownMenu.Root>
    )
}
