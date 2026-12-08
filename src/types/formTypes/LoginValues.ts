import {loginSchema} from "@/lib/Schemas/formSchema/formSchema";
import {z} from "zod";


export type LoginValues = z.infer<typeof  loginSchema>