import {registerSchema} from "@/lib/Schemas/formSchema/formSchema";
import {z} from "zod";

export type RegistrationValues = z.infer<typeof registerSchema>