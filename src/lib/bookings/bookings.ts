import {addDoc, arrayRemove, arrayUnion, collection, deleteDoc, doc, getDocs, onSnapshot, query, updateDoc, where} from "@firebase/firestore";
import {db} from "@/lib/firebase/firebase";
import {BookingType} from "@/types/bookingTypes/BookingType";
import {BookingValues} from "@/types/bookingTypes/bookingValues";


const bookingsCollection = collection(db, "bookings");

export const subscribeToBookings =
    (roomId: string, onChange: (bookings: BookingType[]) => void) => {
    const bookingsQuery = query(bookingsCollection,
        where("roomId", "==", roomId));

    return onSnapshot(bookingsQuery, (snapshot) => {
        onChange(snapshot.docs.map((document) =>
            ({...document.data(), id: document.id}) as BookingType));
    });
};

export const hasTimeConflict =
    async (roomId: string, values: BookingValues, bookingId?: string) => {
    const sameDayQuery = query(bookingsCollection,
        where("roomId", "==", roomId),
        where("date", "==", values.date));

    const snapshot = await getDocs(sameDayQuery);

    return snapshot.docs.some((document) => {
        const booking = document.data();

        return document.id !== bookingId && values.startTime < booking.endTime && values.endTime > booking.startTime;
    });
};

export const createBooking = (roomId: string, values: BookingValues) =>
    addDoc(bookingsCollection, {...values, roomId, participantEmails: []});

export const updateBooking = (id: string, values: BookingValues) =>
    updateDoc(doc(db, "bookings", id), values);

export const deleteBooking = (id: string) => deleteDoc(doc(db, "bookings", id));

export const joinBooking = (id: string, email: string) =>
    updateDoc(doc(db, "bookings", id), {participantEmails: arrayUnion(email)});

export const leaveBooking = (id: string, email: string) =>
    updateDoc(doc(db, "bookings", id), {participantEmails: arrayRemove(email)});

export const deleteRoomBookings = async (roomId: string) => {
    const snapshot = await getDocs(query(bookingsCollection, where("roomId", "==", roomId)));

    await Promise.all(snapshot.docs.map((document) => deleteDoc(document.ref)));
};