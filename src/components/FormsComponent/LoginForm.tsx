'use client'
import {useRouter} from "next/navigation";
import {useForm} from "react-hook-form";
import {LoginValues} from "@/types/formTypes/LoginValues";
import {loginSchema} from "@/lib/Schemas/formSchema/formSchema";
import {zodResolver} from "@hookform/resolvers/zod";
import {signInWithEmailAndPassword} from "@firebase/auth";
import {auth} from "@/lib/firebase/firebase";

const LoginForm = () => {

    const router = useRouter();

    const {register, handleSubmit,setError,formState:{isSubmitting,errors}} = useForm<LoginValues>({
        resolver:zodResolver(loginSchema)
    })

    const onSubmit =async ({email, password}:LoginValues) => {
        try{
            await signInWithEmailAndPassword(auth,email,password)
            router.push("/")
        }catch {
            setError('root',{message:"Invalid email or password"});
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}
                  className={`flex flex-col gap-3 rounded-lg border bg-white p-4`}>
                <div>
                <input type="email" {...register("email")} placeholder={'Enter your email'}
                       className={`rounded border px-3 py-2`}/>
                    {errors.email && (<p className={`text-sm text-red-600`}>{errors.email.message}</p>)}
                </div>
                <div>
                    <input type="password" {...register("password")} placeholder={'Enter your password'}
                           className={`rounded border px-3 py-2`}/>
                    {errors.password && (<p className={`text-sm text-red-600`}>{errors.password.message}</p>)}
                </div>
                <div>
                    {errors.root && <p className={`text-sm text-red-600`}>{errors.root.message}</p>}
                    <button type={"submit"} disabled={isSubmitting}
                    className={`rounded bg-blue-600 px-4 py-2 text-white`}>Sign in</button>
                </div>


            </form>

        </div>
    );
};

export default LoginForm;