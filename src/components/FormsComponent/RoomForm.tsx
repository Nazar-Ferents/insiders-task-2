'use client'
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {roomSchema} from "@/lib/Schemas/roomSchema/roomSchema";
import {RoomValues} from "@/types/roomTypes/RoomValues";
import {createRoom, updateRoom} from "@/lib/rooms/rooms";
import {useAuthStore} from "@/store/useAuthStore";
import {FC} from "react";
import {RoomType} from "@/types/roomTypes/RoomType";

type PropsType = {
    room?:RoomType;
    onDone?: () => void;
}
const RoomForm:FC<PropsType> = ({room,onDone}) => {

    const user = useAuthStore((state) => state.user);

    const {register, handleSubmit,reset, formState:{errors,isSubmitting}} = useForm<RoomValues>({
        resolver:zodResolver(roomSchema),
        defaultValues:{name:room?.name ?? '', description: room?.description ?? ''},
    });

    const onSubmit =async (values:RoomValues)=>{
        if(!user?.email)return;

        if(room){

        await updateRoom(room.id,values)
            onDone?.();
        }else{
            await createRoom(values,user.email)
            reset()
        }


    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}
                  className={`flex flex-col gap-3 rounded-lg border bg-white p-4`}>
                <div>
                <input type="text" placeholder={'Enter room name'} {...register('name')}
                className={`rounded border px-3 py-2`}/>
                    {errors.name && <p className={`text-sm text-red-600`}>{errors.name.message}</p>}

                </div>
                <div>
                    <input type="text" placeholder={'Write a description'} {...register('description')}
                           className={`rounded border px-3 py-2`}/>
                    {errors.description && <p className={`text-sm text-red-600`}>{errors.description.message}</p>}
                </div>
                <div>
                    <button
                        type={"submit"} disabled={isSubmitting}
                        className={`rounded bg-blue-600 px-4 py-2 text-white`}>
                        {room ? 'Save' : 'Create Room'}</button>
                </div>
            </form>

        </div>
    );
};

export default RoomForm;