'use client'

import {FC} from "react";
import {useForm} from "react-hook-form";
import {MemberValues} from "@/types/memberTypes/MemberValues";
import {zodResolver} from "@hookform/resolvers/zod";
import {MemberSchema} from "@/lib/Schemas/memberSchema/memberSchema";
import {useAuthStore} from "@/store/useAuthStore";
import {addMember} from "@/lib/rooms/rooms";

type PropsType = {
    roomId: string,
}
const MemberForms:FC<PropsType> = ({roomId}) => {
    const user = useAuthStore((state)=> state.user)
    const {register,handleSubmit,setError,reset,formState:{isSubmitting,errors}} = useForm<MemberValues>({
        resolver:zodResolver(MemberSchema),
        defaultValues:{email: '', role: 'user'},

    })
    const currentEmail = user?.email

    const onSubmit = async (values:MemberValues) => {
        if(values.email === currentEmail){
            setError('email',{message:"You are already an admin"});
            return

        }
        await addMember(roomId,values);
        reset()
    }

    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}
                  className={`flex flex-col gap-3 rounded-lg border bg-white p-4`}>
                <input type="email" placeholder={'User email'} {...register('email')}
                       className={`rounded border px-3 py-2`}/>
                {errors.email && <p className={`text-sm text-red-600`}>{errors.email.message}</p>}
                <select className="rounded border px-3 py-2" {...register('role')}>
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
                <button type='submit' disabled={isSubmitting}
                className={`rounded bg-blue-600 px-4 py-2 text-white`}>Add member</button>
            </form>

        </div>
    );
};

export default MemberForms;