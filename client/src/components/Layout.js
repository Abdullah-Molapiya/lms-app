import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Menu, Search, Bell } from 'lucide-react';

const Layout = () => {
    // Mobile header logic could go here or be a separate component
    return (
        <div className="flex min-h-screen bg-white">
            <Sidebar />
            <div className="flex-1 flex flex-col">
                {/* Mobile Header - Hidden on Desktop */}
                <div className="md:hidden flex items-center justify-between p-4 border-b border-gray-200">
                    <Menu size={24} />
                    <span className="font-bold">LMS</span>
                    <div className="flex gap-4">
                        <Search size={24} />
                        <div className="relative">
                            <Bell size={24} />
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">5</span>
                        </div>
                    </div>
                </div>

                <main className="flex-1 p-6 md:p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
