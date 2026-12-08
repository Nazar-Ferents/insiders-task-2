import {roomSchema} from "@/lib/Schemas/roomSchema/roomSchema";
import {z} from "zod";


export type RoomValues = z.infer<typeof roomSchema>