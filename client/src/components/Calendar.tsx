import React, { useState } from 'react';
import { Calendar as ReactCalendar } from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

const Calendar: React.FC = () => {
    const [date, setDate] = useState<Date | null>(new Date());

    const handleDateChange = (newDate: Date | Date[]) => {
        setDate(newDate as Date);
    };

    return (
        <div>
            <h2>Select a Date</h2>
            <ReactCalendar
                onChange={handleDateChange}
                value={date}
            />
            <p>Selected Date: {date?.toDateString()}</p>
        </div>
    );
};

export default Calendar;