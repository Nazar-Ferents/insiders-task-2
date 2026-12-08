

export type BookingType = {
    id: string;
    roomId: string;
    date: string;
    startTime: string;
    endTime: string;
    description: string;
    participantEmails:string[];
}