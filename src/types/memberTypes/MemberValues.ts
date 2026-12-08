import {MemberSchema} from "@/lib/Schemas/memberSchema/memberSchema";
import {z} from "zod";


export type MemberValues = z.infer<typeof MemberSchema>