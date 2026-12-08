import {z} from "zod";


export const roomSchema = z.object({
    name: z.string().trim().min(2,"Name must be at least 2 characters"),
    description: z.string().trim().min(1,"Description is required"),
})