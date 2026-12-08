'use client'
import {FC} from "react";
import {BookingType} from "@/types/bookingTypes/BookingType";
import {useForm} from "react-hook-form";
import {BookingValues} from "@/types/bookingTypes/bookingValues";
import {zodResolver} from "@hookform/resolvers/zod";
import {bookingSchema} from "@/lib/Schemas/bookingSchema/bookingSchema";
import {createBooking, hasTimeConflict, updateBooking} from "@/lib/bookings/bookings";

type PropsType = {
    roomId: string,
    booking?:BookingType,
    onDone?: () => void,
}
const BookingForm:FC<PropsType> = ({roomId,booking,onDone}) => {
    
    const {register,handleSubmit,reset,setError,formState:{isSubmitting,errors}} = useForm<BookingValues>({
        resolver:zodResolver(bookingSchema),
        defaultValues:{
            date:booking?.date ?? '',
            startTime:booking?.startTime ?? '',
            endTime: booking?.endTime ?? '',
            description: booking?.description ?? '',
        }
    })
    
    const onSubmit = async (values:BookingValues)=>{
        if(await hasTimeConflict(roomId,values,booking?.id)){
            setError('root',{message:'This time is already booked'});
            return;
        }
        if(booking){
            await updateBooking(booking.id,values);
            onDone?.()
        }else{
            await createBooking(roomId,values);
            reset();
        }
    }
    return (
        <form onSubmit={handleSubmit(onSubmit)}
              className={`flex flex-col gap-3 rounded-lg border bg-white p-4`}>
            <input type="date" {...register("date")}
                   className={`rounded border px-3 py-2`}/>
            {errors.date && <p className={`text-sm text-red-600`}>{errors.date.message}</p>}
            <input type="time" {...register("startTime")}
                   className={`rounded border px-3 py-2`}/>
            {errors.startTime && <p className={`text-sm text-red-600`} >{errors.startTime.message}</p>}
            <input type="time" {...register("endTime")}
                   className={`rounded border px-3 py-2`}/>
            {errors.endTime && <p className={`text-sm text-red-600`}>{errors.endTime.message}</p>}
            <input type="text" placeholder="Description" {...register("description")}
                   className={`rounded border px-3 py-2`}/>
            {errors.description && <p className={`text-sm text-red-600`}>{errors.description.message}</p>}
            {errors.root && <p className={`text-sm text-red-600`}>{errors.root.message}</p>}
            <button type="submit" disabled={isSubmitting}
            className={`rounded bg-blue-600 px-4 py-2 text-white`}>
                {booking ? "Save" : "Book"}</button>
            
        </form>
    );
};

export default BookingForm;