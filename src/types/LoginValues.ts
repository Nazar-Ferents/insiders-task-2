import {loginSchema} from "@/lib/formSchema/formSchema";
import {z} from "zod";


export type LoginValues = z.infer<typeof  loginSchema>