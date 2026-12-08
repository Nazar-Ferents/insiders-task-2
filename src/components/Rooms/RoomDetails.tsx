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
    if (room === undefined) return <p>Loading...</p>;
    if (!room || !room.memberEmails.includes(email)) return <p>Room not found</p>;

    const isAdmin = room.adminEmails.includes(email);
    return (
        <div>

            <Link href='/'>Back to rooms</Link>
            <h1>{room.name}</h1>
            <p>{room.description}</p>
            {isAdmin && <BookingForm roomId={room.id} />}
            <BookingList roomID={room.id} isAdmin={isAdmin} />
            {isAdmin && <MemberForms roomId={id}/>}
            <p>Members: {room.memberEmails.map((member) => `${member} 
            (${room.adminEmails.includes(member) ? 'admin' : 'user'})`).join(', ')}</p>

        </div>
    );
};

export default RoomDetails;