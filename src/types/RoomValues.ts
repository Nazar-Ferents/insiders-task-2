import {roomSchema} from "@/lib/roomSchema/roomSchema";
import {z} from "zod";


export type RoomValues = z.infer<typeof roomSchema>