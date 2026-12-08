'use client'
import {FC, useEffect, useState} from "react";
import {useAuthStore} from "@/store/useAuthStore";
import {BookingType} from "@/types/bookingTypes/BookingType";
import {deleteBooking, joinBooking, leaveBooking, subscribeToBookings} from "@/lib/bookings/bookings";
import BookingForm from "@/components/FormsComponent/BookingForm";

type PropsType = {
    roomID: string,
    isAdmin: boolean,
}
const BookingList:FC<PropsType> = ({roomID,isAdmin}) => {
    const email = useAuthStore((state) => state.user?.email ?? "");
    const [bookings, setBookings] = useState<BookingType[] | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);

    useEffect(() => {
        return subscribeToBookings(roomID,setBookings)
    }, [roomID]);

    if(!bookings) return <p>Loading...</p>
    if(bookings.length === 0) return <p>No bookings yet</p>

    const sortedBookings = [...bookings].sort((a,b)=>
    `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`));

    const handleCancel = async (id:string) => {
        if (window.confirm("Cancel this booking")) await deleteBooking(id)
    }
    return (
        <ul>
            {sortedBookings.map((booking) => {
                const isJoined = booking.participantEmails.includes(email);

                return(
                    <li key={booking.id}>
                        {editingId === booking.id ? (
                            <BookingForm roomId={roomID} booking={booking} onDone={()=>setEditingId(null)}/>
                        ) : (
                            <>
                                <p>{booking.date}, {booking.startTime}-{booking.endTime}</p>
                                <p>{booking.description}</p>
                                <p>Participants: {booking.participantEmails.join(', ') || 'none'}</p>
                                <button onClick={() => isJoined ? leaveBooking(booking.id, email)
                                    : joinBooking(booking.id, email)}>
                                    {isJoined ? "Leave" : "Join"}
                                </button>
                                {isAdmin && (
                                    <>
                                        <button onClick={() => setEditingId(booking.id)}>Edit</button>
                                        <button onClick={() => handleCancel(booking.id)}>Cancel booking</button>
                                    </>
                                )}
                            </>
                        )}
                    </li>
                )
            })}

        </ul>
    );
};

export default BookingList;