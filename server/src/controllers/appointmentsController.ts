import { Request, Response } from 'express';
import { Appointment } from '../models/appointment';
import { AppointmentService } from '../services/appointmentService';

const appointmentService = new AppointmentService();

export const getAppointments = async (req: Request, res: Response) => {
    try {
        const appointments = await appointmentService.getAllAppointments();
        res.status(200).json(appointments);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving appointments', error });
    }
};

export const createAppointment = async (req: Request, res: Response) => {
    try {
        const newAppointment = await appointmentService.createAppointment(req.body);
        res.status(201).json(newAppointment);
    } catch (error) {
        res.status(400).json({ message: 'Error creating appointment', error });
    }
};

export const updateAppointment = async (req: Request, res: Response) => {
    try {
        const updatedAppointment = await appointmentService.updateAppointment(req.params.id, req.body);
        res.status(200).json(updatedAppointment);
    } catch (error) {
        res.status(400).json({ message: 'Error updating appointment', error });
    }
};

export const deleteAppointment = async (req: Request, res: Response) => {
    try {
        await appointmentService.deleteAppointment(req.params.id);
        res.status(204).send();
    } catch (error) {
        res.status(400).json({ message: 'Error deleting appointment', error });
    }
};