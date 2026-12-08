import {addDoc, arrayRemove, arrayUnion, collection, deleteDoc, doc, onSnapshot, query, updateDoc, where} from "@firebase/firestore";
import {db} from "@/lib/firebase/firebase";
import {RoomType} from "@/types/roomTypes/RoomType";
import {RoomValues} from "@/types/roomTypes/RoomValues";
import {MemberValues} from "@/types/memberTypes/MemberValues";

const roomsCollection = collection(db,"rooms");

export const subscribeToRooms =
    (email: string, onChange: (rooms: RoomType[])=> void) =>{

    const roomsQuerry = query(roomsCollection,
        where("memberEmails","array-contains",email));

    return onSnapshot(roomsQuerry,(snapshot) => {
        onChange(snapshot.docs.map((document)=>
            ({...document.data(),id:document.id}) as RoomType))
    });
}

export const createRoom = (values: RoomValues, email: string) =>
    addDoc(roomsCollection, {...values, adminEmails: [email], memberEmails: [email]});

export const updateRoom = (id: string, values: RoomValues) => updateDoc(doc(db, "rooms", id), values);

export const deleteRoom = (id: string) => deleteDoc(doc(db, "rooms", id));

export const subscribeToRoom = (id: string, onChange: (room: RoomType | null) => void) =>
    onSnapshot(doc(db, "rooms", id),
        (snapshot) => {
        onChange(snapshot.exists() ? ({...snapshot.data(), id: snapshot.id} as RoomType) : null);
    },
        ()=>onChange(null)

    );

export const addMember = (roomId: string, {email, role}: MemberValues) =>
    updateDoc(doc(db, "rooms", roomId), {
        memberEmails: arrayUnion(email),
        adminEmails: role === "admin" ? arrayUnion(email) : arrayRemove(email),
    });