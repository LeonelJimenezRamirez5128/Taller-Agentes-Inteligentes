export type Appointment = {
    id: string;
    title: string;
    date: string;
    time: string;
    description?: string;
};

export type AppointmentFormValues = {
    title: string;
    date: string;
    time: string;
    description?: string;
};

export type AppointmentListProps = {
    appointments: Appointment[];
    onDelete: (id: string) => void;
};

export type CalendarProps = {
    onDateSelect: (date: string) => void;
};