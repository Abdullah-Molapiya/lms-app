import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, BookOpen, FileText, Calendar, User } from 'lucide-react';

const Sidebar = () => {
    const navItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/' },
        { name: 'My Subjects', icon: <BookOpen size={20} />, path: '/subjects' },
        { name: 'Assignments', icon: <FileText size={20} />, path: '/assignments' },
        { name: 'Schedule', icon: <Calendar size={20} />, path: '/schedule' },
    ];

    return (
        <div className="w-64 bg-white h-screen border-r border-gray-200 flex flex-col hidden md:flex">
            <div className="p-6">
                <h1 className="text-xl font-bold text-gray-800">Learning Management System</h1>
            </div>

            <div className="px-6 pb-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="bg-gray-200 p-2 rounded-full">
                        <User size={24} />
                    </div>
                    <div>
                        <p className="font-semibold text-sm">Abdullah Molapiya</p>
                        <p className="text-xs text-gray-500">Data Science</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-4 space-y-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? 'bg-black text-white'
                                : 'text-gray-600 hover:bg-gray-50'
                            }`
                        }
                    >
                        {item.icon}
                        <span className="flex-1">{item.name}</span>
                        {item.name === 'Assignments' && <span className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-full">3</span>}


                    </NavLink>
                ))}
            </nav>


        </div>
    );
};

export default Sidebar;
