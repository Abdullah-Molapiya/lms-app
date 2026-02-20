import React, { useEffect, useState } from 'react';
import { BookOpen, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import api from '../utils/api';
import { useSchedule } from '../context/ScheduleContext';

const Dashboard = () => {
    const { getTodaysClasses } = useSchedule();
    const todaysClasses = getTodaysClasses();

    const [stats, setStats] = useState([
        { label: 'Active Courses', value: '0', icon: <BookOpen className="text-blue-600" size={24} />, color: 'bg-blue-50' },
        { label: 'Assignments Due', value: '0', icon: <AlertCircle className="text-red-600" size={24} />, color: 'bg-red-50' },
        { label: 'Classes Today', value: '0', icon: <Clock className="text-purple-600" size={24} />, color: 'bg-purple-50' },
        { label: 'Attendance', value: '0%', icon: <CheckCircle2 className="text-green-600" size={24} />, color: 'bg-green-50' },
    ]);
    const [upcomingAssignments, setUpcomingAssignments] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch Subjects to count active courses
                const subjectsRes = await api.get('/subjects');
                const activeCourses = subjectsRes.data.length;

                // Fetch Assignments
                const assignmentsRes = await api.get('/assignments');
                const pendingAssignments = assignmentsRes.data.filter(a => a.status === 'Pending');

                setStats([
                    { label: 'Active Courses', value: activeCourses.toString(), icon: <BookOpen className="text-blue-600" size={24} />, color: 'bg-blue-50' },
                    { label: 'Assignments Due', value: pendingAssignments.length.toString(), icon: <AlertCircle className="text-red-600" size={24} />, color: 'bg-red-50' },
                    { label: 'Classes Today', value: todaysClasses.length.toString(), icon: <Clock className="text-purple-600" size={24} />, color: 'bg-purple-50' },
                    { label: 'Attendance', value: '92%', icon: <CheckCircle2 className="text-green-600" size={24} />, color: 'bg-green-50' },
                ]);

                const formattedAssignments = pendingAssignments.slice(0, 3).map(a => ({
                    title: a.title,
                    subject: a.subject,
                    due: new Date(a.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }),
                }));
                setUpcomingAssignments(formattedAssignments);

            } catch (err) {
                console.error("Error fetching dashboard data", err);
            }
        };

        fetchData();
    }, [todaysClasses.length]);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Welcome back, Abdullah</h1>
                <p className="text-gray-500">Here's what's happening with your courses today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                        </div>
                        <div className={`p-3 rounded-lg ${stat.color}`}>
                            {stat.icon}
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Upcoming Assignments */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h2 className="text-lg font-bold text-gray-800 mb-4">Upcoming Assignments</h2>
                    <div className="space-y-4">
                        {upcomingAssignments.map((assignment, index) => (
                            <div key={index} className="flex items-center justify-between p-4 border border-gray-100 rounded-lg hover:shadow-md transition-shadow">
                                <div>
                                    <h3 className="font-semibold text-gray-800">{assignment.title}</h3>
                                    <p className="text-sm text-gray-500">{assignment.subject} • Due: {assignment.due}</p>
                                </div>
                                <button className="text-gray-400 hover:text-gray-600 text-sm font-medium">
                                    View
                                </button>
                            </div>
                        ))}
                        {upcomingAssignments.length === 0 && (
                            <p className="text-gray-400 text-sm text-center py-4">No upcoming assignments</p>
                        )}
                    </div>
                </div>

                {/* Today's Classes - from shared context */}
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Clock size={20} className="text-gray-400" />
                        Today's Classes
                    </h2>
                    <div className="space-y-4">
                        {todaysClasses.map((cls, index) => (
                            <div key={index} className={`pl-4 border-l-2 ${cls.color ? cls.color.replace('bg-', 'border-') : 'border-blue-500'} py-1`}>
                                <h3 className="font-semibold text-gray-800">{cls.title}</h3>
                                <div className="text-sm text-gray-500 mt-1 flex items-center gap-2">
                                    <span>{cls.time}</span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                    <span>{cls.room}</span>
                                </div>
                            </div>
                        ))}
                        {todaysClasses.length === 0 && (
                            <p className="text-gray-400 text-sm text-center py-4">No classes scheduled today</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
