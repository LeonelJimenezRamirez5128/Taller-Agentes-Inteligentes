export interface Appointment {
    id: string;
    title: string;
    description?: string;
    date: Date;
    time: string;
    createdAt: Date;
    updatedAt: Date;
}