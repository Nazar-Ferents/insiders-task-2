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

    if(!bookings) return <p className="text-gray-500">Loading...</p>
    if(bookings.length === 0) return <p className="text-gray-500">No bookings yet</p>

    const sortedBookings = [...bookings].sort((a,b)=>
    `${a.date} ${a.startTime}`.localeCompare(`${b.date} ${b.startTime}`));

    const handleCancel = async (id:string) => {
        if (window.confirm("Cancel this booking")) await deleteBooking(id)
    }
    return (
        <ul className={`flex flex-col gap-3`}>
            {sortedBookings.map((booking) => {
                const isJoined = booking.participantEmails.includes(email);

                return(
                    <li key={booking.id}
                        className={`flex flex-col gap-2 rounded-lg border bg-white p-4`}>
                        {editingId === booking.id ? (
                            <BookingForm roomId={roomID} booking={booking} onDone={()=>setEditingId(null)}/>
                        ) : (
                            <>
                                <p
                                    className="font-semibold">
                                    {booking.date}, {booking.startTime}-{booking.endTime}</p>
                                <p
                                    className="text-gray-700">
                                    {booking.description}</p>
                                <p
                                    className="text-sm text-gray-500">
                                    Participants: {booking.participantEmails.join(', ') || 'none'}</p>
                                <button
                                    className={`self-start rounded bg-green-600 px-4 py-2 text-white`}
                                    onClick={() => isJoined ? leaveBooking(booking.id, email)
                                    : joinBooking(booking.id, email)}>
                                    {isJoined ? "Leave" : "Join"}
                                </button>
                                {isAdmin && (
                                    <div className={`flex gap-2`}>
                                        <button
                                            className={`rounded bg-blue-600 px-4 py-2 text-white`}
                                            onClick={() => setEditingId(booking.id)}>Edit</button>
                                        <button
                                            className={`rounded bg-red-600 px-4 py-2 text-white`}
                                            onClick={() => handleCancel(booking.id)}>Cancel booking</button>
                                    </div>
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