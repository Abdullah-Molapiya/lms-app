import React, { createContext, useContext, useState } from 'react';

const ScheduleContext = createContext();

export const useSchedule = () => useContext(ScheduleContext);

export const ScheduleProvider = ({ children }) => {
    const [subjects, setSubjects] = useState([
        { id: 'subj-1', title: 'Advanced Algorithms', time: '9:00 AM - 10:00 AM', color: 'bg-blue-500', room: 'Room 204', startHour: 9, durationHours: 1 },
        { id: 'subj-2', title: 'Modern History', time: '10:00 AM - 11:00 AM', color: 'bg-green-500', room: 'Room 156', startHour: 10, durationHours: 1 },
        { id: 'subj-3', title: 'Database Systems', time: '11:00 AM - 12:00 PM', color: 'bg-orange-500', room: 'Room 105', startHour: 11, durationHours: 1 },
    ]);

    const [customEvents, setCustomEvents] = useState([]);
    const [cancelledClasses, setCancelledClasses] = useState([]); // ["id|YYYY-MM-DD"]

    const addEvent = (event) => {
        setCustomEvents(prev => [...prev, event]);
    };

    // Permanently delete a subject (from all weeks)
    const deleteSubject = (id) => {
        setSubjects(prev => prev.filter(s => s.id !== id));
    };

    // Permanently delete a custom event
    const deleteCustomEvent = (id) => {
        setCustomEvents(prev => prev.filter(e => e.id !== id));
    };

    // Cancel a class for a specific date only
    const cancelClass = (id, dateStr) => {
        const key = `${id}|${dateStr}`;
        if (!cancelledClasses.includes(key)) {
            setCancelledClasses(prev => [...prev, key]);
        }
    };

    const addSubject = (subject) => {
        setSubjects(prev => [...prev, subject]);
    };

    // Get classes for a specific Date object
    const getClassesForDate = (date) => {
        if (!date) return [];
        const dateStr = date.toLocaleDateString('en-CA'); // YYYY-MM-DD
        const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });

        // Base subjects (Mon-Fri)
        const dayIndex = date.getDay(); // 0=Sun, 6=Sat
        const isWeekday = dayIndex >= 1 && dayIndex <= 5;

        let base = [];
        if (isWeekday) {
            base = subjects.map(s => ({ ...s, day: dayName, isBase: true }));
        }

        // Custom events
        const custom = customEvents.filter(e => e.day === dayName || e.day === 'all');
        const all = [...base, ...custom];

        // Filter out cancelled instances for this specific date
        return all.filter(item => !cancelledClasses.includes(`${item.id}|${dateStr}`));
    };

    // Get all today's classes
    const getTodaysClasses = () => {
        const today = new Date();
        return getClassesForDate(today);
    };

    return (
        <ScheduleContext.Provider value={{
            subjects,
            customEvents,
            addEvent,
            deleteSubject,
            deleteCustomEvent,
            cancelClass,
            addSubject,
            getClassesForDate,
            getTodaysClasses
        }}>
            {children}
        </ScheduleContext.Provider>
    );
};
