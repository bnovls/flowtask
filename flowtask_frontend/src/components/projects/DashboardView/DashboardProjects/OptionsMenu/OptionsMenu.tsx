import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Link } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { RiMore2Fill, RiCloseFill } from 'react-icons/ri';
import { deleteProject } from '@/api/ProjectAPI';
import { toast } from 'react-toastify';



export const OptionsMenu = ({ id }: {id: string}) => {

    

    const queryClient = useQueryClient();
    const { mutate } = useMutation({
        mutationFn: deleteProject,
        onError: (error) => {
            toast.error(error.message);
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey: ['projects']});
            toast.success(data);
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
                                 <Link className="menu__item" to={`/projects/${id}`} >
                                    Ver Proyecto
                                </Link>
                            </DropdownMenu.Item>
        
                            <DropdownMenu.Item asChild>
                               <Link className="menu__item" to={`/projects/${id}/edit`} >
                                    Editar Proyecto
                                </Link>
                            </DropdownMenu.Item>
        
                            <DropdownMenu.Item asChild>
                                <button 
                                    type='button'
                                    className="menu__item menu__item--danger" 
                                    onClick={() => mutate(id)}
                                >
                                    Eliminar Proyecto
                                </button>
                            </DropdownMenu.Item>
                        </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                </DropdownMenu.Root>
    );
};
