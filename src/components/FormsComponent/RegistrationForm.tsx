"use client"

import {useForm} from "react-hook-form";
import {RegistrationValues} from "@/types/formTypes/RegistrationValues";
import {zodResolver} from "@hookform/resolvers/zod";
import {registerSchema} from "@/lib/Schemas/formSchema/formSchema";
import {useRouter} from "next/navigation";
import {createUserWithEmailAndPassword, updateProfile} from "@firebase/auth";
import {auth} from "@/lib/firebase/firebase";


const RegistrationForm = () => {

    const router = useRouter();

    const {register,handleSubmit,setError,formState:{errors,isSubmitting}} = useForm<RegistrationValues>({
        resolver:zodResolver(registerSchema)
    })

    const onSubmit = async ({name,email,password}:RegistrationValues) => {
        try{
            const {user} = await createUserWithEmailAndPassword(auth,email,password);
            await updateProfile(user,{displayName:name});
            router.push("/");
        }catch{

            setError('root',{message:"Registration failed. Try another email."});
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}
                  className={`flex flex-col gap-3 rounded-lg border bg-white p-4`}>
                <div>

                <input type="text" {...register("name")} placeholder="Enter your name"
                       className={`rounded border px-3 py-2`}/>
                    {errors.name && <p className={`text-sm text-red-600`}>{errors.name.message}</p>}
                </div>
                <div>
                <input type="email" {...register("email")} placeholder="Enter your email"
                       className={`rounded border px-3 py-2`}/>
                    {errors.email && <p className={`text-sm text-red-600`}>{errors.email.message}</p>}

                </div>
                <div>
                <input type="password" {...register("password")} placeholder="Enter your password"
                       className={`rounded border px-3 py-2`}/>
                    {errors.password && <p className={`text-sm text-red-600`}>{errors.password.message}</p>}

                </div>
                {errors.root && <p className="text-sm text-red-600">{errors.root.message}</p>}
                <button type='submit' disabled={isSubmitting}
                        className={`rounded bg-blue-600 px-4 py-2 text-white`}>Sign up</button>
            </form>
        </div>
    );
};

export default RegistrationForm;