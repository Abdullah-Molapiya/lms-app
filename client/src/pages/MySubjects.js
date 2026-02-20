import React, { useState, useEffect } from 'react';
import { BookOpen, X } from 'lucide-react';
import api from '../utils/api';

const MySubjects = () => {
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [subjects, setSubjects] = useState([]);

    useEffect(() => {
        const fetchSubjects = async () => {
            try {
                const res = await api.get('/subjects');
                setSubjects(res.data);
            } catch (err) {
                console.error("Failed to fetch subjects", err);
            }
        };
        fetchSubjects();
    }, []);

    const handleViewSubject = (subject) => {
        setSelectedSubject(subject);
    };

    const closeNotes = () => {
        setSelectedSubject(null);
    };

    return (
        <div className="space-y-6 relative">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">My Subjects</h1>
                <p className="text-gray-500">Overview of your enrolled courses</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {subjects.map((subject) => (
                    <div key={subject.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col justify-between h-full">
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{subject.name}</h3>
                                    <p className="text-sm text-gray-500 font-medium">{subject.code}</p>
                                </div>
                                <div className={`p-2 rounded-lg ${subject.color} bg-opacity-10`}>
                                    <BookOpen size={20} className={`text-${subject.color.replace('bg-', '')}`} />
                                </div>
                            </div>

                            <div className="mb-6">
                                <p className="text-sm text-gray-500">Instructor: <span className="font-medium text-gray-700">{subject.instructor}</span></p>
                            </div>
                        </div>

                        <button
                            onClick={() => handleViewSubject(subject)}
                            className="w-full bg-black text-white py-2.5 rounded-lg font-medium hover:bg-gray-800 transition-colors"
                        >
                            View Subject
                        </button>
                    </div>
                ))}
            </div>

            {/* Notes Modal */}
            {selectedSubject && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center p-4 border-b border-gray-100">
                            <h3 className="font-bold text-lg text-gray-900">{selectedSubject.name} - Notes</h3>
                            <button onClick={closeNotes} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <div className="p-6">
                            <p className="text-gray-600 leading-relaxed">
                                {selectedSubject.notes}
                            </p>
                        </div>
                        <div className="p-4 bg-gray-50 flex justify-end">
                            <button
                                onClick={closeNotes}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium text-sm"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MySubjects;
