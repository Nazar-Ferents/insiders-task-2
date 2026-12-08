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
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>

                <input type="text" {...register("name")} placeholder="Enter your name" />
                    {errors.name && <p>{errors.name.message}</p>}
                </div>
                <div>
                <input type="email" {...register("email")} placeholder="Enter your email"/>
                    {errors.email && <p>{errors.email.message}</p>}

                </div>
                <div>
                <input type="password" {...register("password")} placeholder="Enter your password"/>
                    {errors.password && <p>{errors.password.message}</p>}

                </div>
                {errors.root && <p>{errors.root.message}</p>}
                <button type='submit' disabled={isSubmitting}>Sign up</button>
            </form>
        </div>
    );
};

export default RegistrationForm;