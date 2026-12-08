'use client'
import {useParams} from "next/navigation";
import {useAuthStore} from "@/store/useAuthStore";
import {RoomType} from "@/types/roomTypes/RoomType";
import {useEffect, useState} from "react";
import {subscribeToRoom} from "@/lib/rooms/rooms";
import Link from "next/link";
import BookingForm from "@/components/FormsComponent/BookingForm";
import BookingList from "@/components/Bookings/BookingList";
import MemberForms from "@/components/FormsComponent/MemberForms";


const RoomDetails = () => {

    const {id} = useParams<{id:string}>();
    const email = useAuthStore((state)=>state.user?.email ?? '');
    const [room,setRoom] = useState<RoomType | null | undefined>(undefined);

    useEffect(() => {
        return subscribeToRoom(id,setRoom)
    },[id]);
    if (room === undefined) return <p className="text-gray-500">Loading...</p>;
    if (!room || !room.memberEmails.includes(email)) return <p className="text-gray-500">Room not found</p>;

    const isAdmin = room.adminEmails.includes(email);
    return (
        <div className="flex flex-col gap-4">

            <Link href='/' className="text-sm text-blue-600">Back to rooms</Link>
            <h1 className={`text-2xl font-bold`}>{room.name}</h1>
            <p className="text-gray-600">{room.description}</p>

            {isAdmin && (
                <div>
                    <h2 className="text-lg font-semibold">New booking</h2>
                    <BookingForm roomId={room.id} />
                </div>
                )}
            <h2 className="text-lg font-semibold">Bookings</h2>
            <BookingList roomID={room.id} isAdmin={isAdmin} />

            <h2 className="text-lg font-semibold">Members</h2>
            {isAdmin && <MemberForms roomId={id}/>}
            <p className="text-sm text-gray-500">{room.memberEmails.map((member) => `${member} 
            (${room.adminEmails.includes(member) ? 'admin' : 'user'})`).join(', ')}</p>

        </div>
    );
};

export default RoomDetails;