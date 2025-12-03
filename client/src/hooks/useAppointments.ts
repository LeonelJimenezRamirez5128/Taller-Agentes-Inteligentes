import { useState, useEffect } from 'react';
import axios from 'axios';
import { Appointment } from '../types';

const useAppointments = () => {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchAppointments = async () => {
            try {
                const response = await axios.get('/api/appointments');
                setAppointments(response.data);
            } catch (err) {
                setError('Failed to fetch appointments');
            } finally {
                setLoading(false);
            }
        };

        fetchAppointments();
    }, []);

    const addAppointment = async (appointment: Appointment) => {
        try {
            const response = await axios.post('/api/appointments', appointment);
            setAppointments((prev) => [...prev, response.data]);
        } catch (err) {
            setError('Failed to add appointment');
        }
    };

    const deleteAppointment = async (id: string) => {
        try {
            await axios.delete(`/api/appointments/${id}`);
            setAppointments((prev) => prev.filter((appt) => appt.id !== id));
        } catch (err) {
            setError('Failed to delete appointment');
        }
    };

    return { appointments, loading, error, addAppointment, deleteAppointment };
};

export default useAppointments;