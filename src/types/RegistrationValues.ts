import {registerSchema} from "@/lib/formSchema/formSchema";
import {z} from "zod";

export type RegistrationValues = z.infer<typeof registerSchema>