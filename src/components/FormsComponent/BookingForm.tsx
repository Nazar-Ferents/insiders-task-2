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
        <form onSubmit={handleSubmit(onSubmit)}>
            <input type="date" {...register("date")}/>
            {errors.date && <p>{errors.date.message}</p>}
            <input type="time" {...register("startTime")}/>
            {errors.startTime && <p>{errors.startTime.message}</p>}
            <input type="time" {...register("endTime")}/>
            {errors.endTime && <p>{errors.endTime.message}</p>}
            <input type="text" placeholder="Description" {...register("description")}/>
            {errors.description && <p>{errors.description.message}</p>}
            {errors.root && <p>{errors.root.message}</p>}
            <button type="submit" disabled={isSubmitting}>{booking ? "Save" : "Book"}</button>
            
        </form>
    );
};

export default BookingForm;