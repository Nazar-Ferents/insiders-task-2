'use client'
import {useRouter} from "next/navigation";
import {useForm} from "react-hook-form";
import {LoginValues} from "@/types/LoginValues";
import {loginSchema} from "@/lib/formSchema/formSchema";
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
            setError('root',{message:"Logination failed. Try another email or password"});
        }
    }
    return (
        <div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div>
                <input type="email" {...register("email")} placeholder={'Enter your email'}/>
                    {errors.email && (<p>{errors.email.message}</p>)}
                </div>
                <div>
                    <input type="password" {...register("password")} placeholder={'Enter your password'}/>
                    {errors.password && (<p>{errors.password.message}</p>)}
                </div>
                <div>
                    {errors.root && <p>{errors.root.message}</p>}
                    <button type={"submit"} disabled={isSubmitting}>Sign in</button>
                </div>


            </form>

        </div>
    );
};

export default LoginForm;