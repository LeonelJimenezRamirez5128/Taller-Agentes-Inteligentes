import React from 'react';
import Calendar from '../components/Calendar';
import AppointmentList from '../components/AppointmentList';
import AppointmentForm from '../components/AppointmentForm';
import useAppointments from '../hooks/useAppointments';

const Dashboard: React.FC = () => {
    const { appointments, addAppointment, deleteAppointment } = useAppointments();

    return (
        <div>
            <h1>Appointment Dashboard</h1>
            <Calendar />
            <AppointmentForm onAddAppointment={addAppointment} />
            <AppointmentList appointments={appointments} onDeleteAppointment={deleteAppointment} />
        </div>
    );
};

export default Dashboard;