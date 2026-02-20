import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, X, Trash2 } from 'lucide-react';
import { useSchedule } from '../context/ScheduleContext';

const Schedule = () => {
    const [view, setView] = useState('Week View');
    const [selectedDay, setSelectedDay] = useState('Monday'); // Keep this for UI selection but we need actual date
    const [showModal, setShowModal] = useState(false);
    const [weekOffset, setWeekOffset] = useState(0);
    const [newEvent, setNewEvent] = useState({
        title: '', location: '', startHour: '9', endHour: '10'
    });

    const { addEvent, cancelClass, getClassesForDate } = useSchedule();

    const weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const times = ['8 AM', '9 AM', '10 AM', '11 AM', '12 PM', '1 PM', '2 PM', '3 PM', '4 PM', '5 PM'];
    const gridStartHour = 8;

    // Dynamic date calculation based on weekOffset
    const baseMonday = new Date(2026, 1, 16);
    const currentMonday = new Date(baseMonday);
    currentMonday.setDate(baseMonday.getDate() + (weekOffset * 7));

    const getWeekDates = () => {
        return weekDays.map((_, i) => {
            const d = new Date(currentMonday);
            d.setDate(currentMonday.getDate() + i);
            return d;
        });
    };

    const weekDates = getWeekDates();

    const formatMonthDay = (date) => {
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const getWeekLabel = () => {
        const fri = weekDates[4];
        const monMonth = currentMonday.toLocaleDateString('en-US', { month: 'long' });
        const friMonth = fri.toLocaleDateString('en-US', { month: 'long' });
        const year = currentMonday.getFullYear();
        if (monMonth === friMonth) {
            return `Week of ${monMonth} ${currentMonday.getDate()} - ${fri.getDate()}, ${year}`;
        }
        return `Week of ${formatMonthDay(currentMonday)} - ${formatMonthDay(fri)}, ${year}`;
    };

    // Helper to get date for "Day View" selected day
    const getSelectedDate = () => {
        const index = weekDays.indexOf(selectedDay);
        if (index === -1) return weekDates[0]; // Fallback
        return weekDates[index];
    };

    const handleDelete = (item, date) => {
        const dateStr = date.toLocaleDateString('en-CA');
        // Confirm cancellation for specific date
        if (!window.confirm(`Cancel "${item.title}" for ${date.toLocaleDateString()}?`)) return;
        cancelClass(item.id, dateStr);
    };

    const handleAddEvent = (e) => {
        e.preventDefault();
        const startH = parseInt(newEvent.startHour);
        const endH = parseInt(newEvent.endHour);
        if (endH <= startH) return alert('End hour must be after start hour');

        const startLabel = startH > 12 ? `${startH - 12}:00 PM` : startH === 12 ? '12:00 PM' : `${startH}:00 AM`;
        const endLabel = endH > 12 ? `${endH - 12}:00 PM` : endH === 12 ? '12:00 PM' : `${endH}:00 AM`;

        // Add to all weekdays
        weekDays.forEach(day => {
            addEvent({
                id: `custom-${Date.now()}-${day}`,
                title: newEvent.title,
                time: `${startLabel} - ${endLabel}`,
                color: 'bg-purple-500',
                room: newEvent.location || 'TBD',
                startHour: startH,
                durationHours: endH - startH,
                day
            });
        });

        setShowModal(false);
        setNewEvent({ title: '', location: '', startHour: '9', endHour: '10' });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Schedule</h1>
                    <p className="text-gray-500">Your classes and upcoming events</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-gray-800"
                    >
                        <Plus size={18} />
                        Add Event
                    </button>
                </div>
            </div>

            {/* View Toggle */}
            <div className="bg-gray-100 p-1 rounded-lg inline-flex w-full md:w-auto">
                {['Week View', 'Day View'].map((v) => (
                    <button
                        key={v}
                        onClick={() => setView(v)}
                        className={`px-6 py-2 text-sm font-medium rounded-md transition-all flex-1 md:flex-none ${view === v
                                ? 'bg-white shadow-sm text-gray-900'
                                : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {v}
                    </button>
                ))}
            </div>

            {/* Calendar Controls */}
            <div className="flex items-center justify-between bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                <div className="flex items-center gap-4">
                    <button onClick={() => setWeekOffset(prev => prev - 1)} className="p-1 hover:bg-gray-100 rounded-full">
                        <ChevronLeft size={20} className="text-gray-600" />
                    </button>
                    <span className="font-semibold text-gray-800">{getWeekLabel()}</span>
                    <button onClick={() => setWeekOffset(prev => prev + 1)} className="p-1 hover:bg-gray-100 rounded-full">
                        <ChevronRight size={20} className="text-gray-600" />
                    </button>
                </div>
                <button onClick={() => setWeekOffset(0)} className="px-4 py-1.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800">
                    Today
                </button>
            </div>

            {/* ============ WEEK VIEW ============ */}
            {view === 'Week View' && (
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-x-auto">
                    <div className="min-w-[800px]">
                        {/* Header Row */}
                        <div className="grid grid-cols-6 border-b border-gray-100">
                            <div className="p-3 text-center text-xs font-medium text-gray-400">TIME</div>
                            {weekDays.map((day, index) => (
                                <div key={day} className="p-3 text-center border-l border-gray-100">
                                    <p className="text-sm font-semibold text-gray-800">{day}</p>
                                    <p className="text-xs text-gray-500">{formatMonthDay(weekDates[index])}</p>
                                </div>
                            ))}
                        </div>

                        {/* Time Grid */}
                        {times.map((time, timeIdx) => {
                            const hour = gridStartHour + timeIdx;
                            return (
                                <div key={time} className="grid grid-cols-6 border-b border-gray-50 min-h-[60px]">
                                    <div className="p-2 text-xs text-gray-400 text-right pr-4 pt-1 border-r border-gray-100">
                                        {time}
                                    </div>
                                    {weekDays.map((day, dayIndex) => {
                                        const currentDate = weekDates[dayIndex];
                                        const items = getClassesForDate(currentDate);
                                        const item = items.find(s => s.startHour === hour);

                                        return (
                                            <div key={day} className="border-l border-gray-100 relative p-0.5">
                                                {item && (
                                                    <div
                                                        className={`${item.color} text-white rounded-lg p-2 text-xs absolute inset-x-0.5 z-10 group`}
                                                        style={{
                                                            top: '2px',
                                                            height: `${item.durationHours * 60 - 4}px`
                                                        }}
                                                    >
                                                        <button
                                                            onClick={() => handleDelete(item, currentDate)}
                                                            className="absolute top-1 right-1 p-0.5 rounded bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/40"
                                                            title="Cancel lecture for this day"
                                                        >
                                                            <X size={12} />
                                                        </button>
                                                        <p className="font-bold truncate pr-4">{item.title}</p>
                                                        <p className="opacity-90 truncate">{item.time}</p>
                                                        <p className="opacity-75 truncate">{item.room}</p>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ============ DAY VIEW ============ */}
            {view === 'Day View' && (
                <div className="space-y-4">
                    {/* Day Picker */}
                    <div className="flex gap-2">
                        {weekDays.map((day, idx) => (
                            <button
                                key={day}
                                onClick={() => setSelectedDay(day)}
                                className={`flex-1 py-3 rounded-lg text-sm font-medium transition-all ${selectedDay === day
                                        ? 'bg-black text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                            >
                                <span className="block">{day.slice(0, 3)}</span>
                                <span className="block text-xs mt-0.5 opacity-75">{formatMonthDay(weekDates[idx])}</span>
                            </button>
                        ))}
                    </div>

                    {/* Day Schedule List */}
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                        {times.map((time, timeIdx) => {
                            const hour = gridStartHour + timeIdx;
                            const currentDate = getSelectedDate();
                            const items = getClassesForDate(currentDate);
                            const item = items.find(s => s.startHour === hour);

                            return (
                                <div key={time} className="flex border-b border-gray-50 min-h-[64px]">
                                    <div className="w-20 p-3 text-xs text-gray-400 text-right pr-4 pt-3 flex-shrink-0 border-r border-gray-100">
                                        {time}
                                    </div>
                                    <div className="flex-1 p-1 relative">
                                        {item && (
                                            <div className={`${item.color} text-white rounded-lg p-3 mx-1`} style={{ minHeight: `${item.durationHours * 64 - 8}px` }}>
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <p className="font-bold">{item.title}</p>
                                                        <p className="text-sm opacity-90 mt-0.5">{item.time}</p>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="bg-white/20 px-2 py-0.5 rounded text-xs">{item.room}</span>
                                                        <button
                                                            onClick={() => handleDelete(item, currentDate)}
                                                            className="p-1 rounded bg-white/20 hover:bg-white/40 transition-colors"
                                                            title="Cancel lecture for this day"
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* ============ ADD EVENT MODAL ============ */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
                        <div className="flex justify-between items-center p-4 border-b border-gray-100">
                            <h3 className="font-bold text-lg text-gray-900">Add New Event</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleAddEvent} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Event Title *</label>
                                <input
                                    type="text"
                                    required
                                    value={newEvent.title}
                                    onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                                    placeholder="e.g. Physics Lab"
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <input
                                    type="text"
                                    value={newEvent.location}
                                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                                    placeholder="e.g. Room 301"
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 text-sm"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Hour *</label>
                                    <select
                                        value={newEvent.startHour}
                                        onChange={(e) => setNewEvent({ ...newEvent, startHour: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 text-sm"
                                    >
                                        {[8, 9, 10, 11, 12, 13, 14, 15, 16].map(h => (
                                            <option key={h} value={h}>{h > 12 ? `${h - 12} PM` : h === 12 ? '12 PM' : `${h} AM`}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">End Hour *</label>
                                    <select
                                        value={newEvent.endHour}
                                        onChange={(e) => setNewEvent({ ...newEvent, endHour: e.target.value })}
                                        className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 text-sm"
                                    >
                                        {[9, 10, 11, 12, 13, 14, 15, 16, 17].map(h => (
                                            <option key={h} value={h}>{h > 12 ? `${h - 12} PM` : h === 12 ? '12 PM' : `${h} AM`}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 font-medium text-sm"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-black text-white px-4 py-2.5 rounded-lg font-medium text-sm hover:bg-gray-800"
                                >
                                    Add Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Schedule;
