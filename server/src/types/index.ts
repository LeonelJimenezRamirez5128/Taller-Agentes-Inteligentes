export type Appointment = {
    id: string;
    title: string;
    description?: string;
    date: Date;
    time: string;
    createdAt: Date;
    updatedAt: Date;
};

export type CreateAppointmentInput = Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateAppointmentInput = Partial<Omit<Appointment, 'id' | 'createdAt'>>;