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

    if (!rooms) return <p className="text-gray-500">Loading...</p>;
    if (rooms.length === 0) return <p className="text-gray-500">No rooms yet</p>;



    return (
        <ul className={`flex flex-col gap-3`}>
            {rooms.map((room) => (
                <li key={room.id}
                className={`flex flex-col gap-2 rounded-lg border bg-white p-4`}>
                    {editingId === room.id ? (
                        <RoomForm room={room} onDone={() => setEditingId(null)}/>
                    ) : (
                        <>
                            <h2 className={`text-lg font-semibold`}><Link href={`/rooms/${room.id}`}>{room.name}</Link></h2>
                            <p className="text-gray-600">{room.description}</p>
                            {room.adminEmails.includes(email ?? "") && (
                                <div className={`flex gap-2`}>
                                    <button
                                    className={`rounded bg-blue-600 px-4 py-2 text-white`}
                                        onClick={() => setEditingId(room.id)}>Edit</button>
                                    <button
                                    className={`rounded bg-red-600 px-4 py-2 text-white`}
                                        onClick={() => handleDelete(room.id)}>Delete</button>
                                </div>
                            )}
                        </>
                    )}
                </li>
            ))}
        </ul>
    );
};

export default RoomList;