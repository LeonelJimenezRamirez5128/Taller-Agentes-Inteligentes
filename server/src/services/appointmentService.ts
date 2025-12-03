import { Appointment } from '../models/appointment';
import { db } from '../db/client';

export const getAllAppointments = async (): Promise<Appointment[]> => {
    return await db.appointment.findMany();
};

export const getAppointmentById = async (id: string): Promise<Appointment | null> => {
    return await db.appointment.findUnique({
        where: { id },
    });
};

export const createAppointment = async (appointmentData: Omit<Appointment, 'id'>): Promise<Appointment> => {
    return await db.appointment.create({
        data: appointmentData,
    });
};

export const updateAppointment = async (id: string, appointmentData: Partial<Appointment>): Promise<Appointment | null> => {
    return await db.appointment.update({
        where: { id },
        data: appointmentData,
    });
};

export const deleteAppointment = async (id: string): Promise<Appointment | null> => {
    return await db.appointment.delete({
        where: { id },
    });
};