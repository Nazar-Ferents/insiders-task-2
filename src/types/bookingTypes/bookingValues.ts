import {bookingSchema} from "@/lib/Schemas/bookingSchema/bookingSchema";
import {z} from "zod";


export type BookingValues = z.infer<typeof bookingSchema>