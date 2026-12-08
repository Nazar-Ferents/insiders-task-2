"use client";

import {useEffect, useState} from "react";
import {deleteRoom, subscribeToRooms} from "@/lib/rooms/rooms";
import {useAuthStore} from "@/store/useAuthStore";
import {RoomType} from "@/types/roomTypes/RoomType";
import RoomForm from "@/components/FormsComponent/RoomForm";
import Link from "next/link";
import {deleteRoomBookings} from "@/lib/bookings/bookings";

const RoomList = () => {
    const email = useAuthStore((state) => state.user?.email);
    const [rooms, setRooms] = useState<RoomType[] | null>(null);
    const [editingId, setEditingId] = useState<string | null>(null);

    useEffect(() => {
        if (!email) return;

        return subscribeToRooms(email, setRooms);
    }, [email]);

    const handleDelete = async (id: string) => {
        if (!window.confirm("Delete this room?")) return;
            await deleteRoomBookings(id);
            await deleteRoom(id);
    };

    if (!rooms) return <p>Loading...</p>;
    if (rooms.length === 0) return <p>No rooms yet</p>;



    return (
        <ul>
            {rooms.map((room) => (
                <li key={room.id}>
                    {editingId === room.id ? (
                        <RoomForm room={room} onDone={() => setEditingId(null)}/>
                    ) : (
                        <>
                            <h2><Link href={`/rooms/${room.id}`}>{room.name}</Link></h2>
                            <p>{room.description}</p>
                            {room.adminEmails.includes(email ?? "") && (
                                <>
                                    <button onClick={() => setEditingId(room.id)}>Edit</button>
                                    <button onClick={() => handleDelete(room.id)}>Delete</button>
                                </>
                            )}
                        </>
                    )}
                </li>
            ))}
        </ul>
    );
};

export default RoomList;