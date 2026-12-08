import {z} from "zod";


export const MemberSchema = z.object({
    email: z.string().trim().toLowerCase().pipe(z.email("Enter a valid email")),
    role: z.enum(["admin", "user"]),
})