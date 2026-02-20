import React, { useState, useEffect, useRef } from 'react';
import { Plus, X, Upload, CheckCircle2, Trash2 } from 'lucide-react';
import api from '../utils/api';

const Assignments = () => {
    const [activeTab, setActiveTab] = useState('Pending');
    const [assignments, setAssignments] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [uploadingId, setUploadingId] = useState(null);
    const fileInputRefs = useRef({});
    const [newAssignment, setNewAssignment] = useState({
        title: '',
        subject: '',
        dueDate: '',
        points: '',
    });

    const fetchAssignments = async () => {
        try {
            const res = await api.get('/assignments');
            const formatted = res.data.map(a => ({
                ...a,
                id: a._id,
                subjectName: a.subject,
                dueDate: new Date(a.dueDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }),
                description: 'Assignment details',
                uploadedFile: null
            }));
            setAssignments(formatted);
        } catch (err) {
            console.error("Failed to fetch assignments", err);
        }
    };

    useEffect(() => {
        fetchAssignments();
    }, []);

    const handleFileUpload = (assignmentId) => {
        // Trigger the hidden file input
        if (fileInputRefs.current[assignmentId]) {
            fileInputRefs.current[assignmentId].click();
        }
    };

    const handleFileChange = (assignmentId, event) => {
        const file = event.target.files[0];
        if (file) {
            setUploadingId(assignmentId);
            // Simulate upload delay
            setTimeout(() => {
                setAssignments(prev => prev.map(a =>
                    a.id === assignmentId
                        ? { ...a, status: 'Submitted', uploadedFile: file.name }
                        : a
                ));
                setUploadingId(null);
            }, 1500);
        }
    };

    const handleAddAssignment = async (e) => {
        e.preventDefault();
        try {
            await api.post('/assignments', {
                title: newAssignment.title,
                subject: newAssignment.subject,
                dueDate: newAssignment.dueDate,
                points: parseInt(newAssignment.points) || 0,
                status: 'Pending'
            });
            setShowModal(false);
            setNewAssignment({ title: '', subject: '', dueDate: '', points: '' });
            fetchAssignments();
        } catch (err) {
            console.error("Failed to add assignment", err);
        }
    };

    const handleDeleteAssignment = async (id) => {
        if (!window.confirm('Are you sure you want to delete this assignment?')) return;
        try {
            await api.delete(`/assignments/${id}`);
            fetchAssignments();
        } catch (err) {
            console.error("Failed to delete assignment", err);
        }
    };

    const filteredAssignments = assignments.filter(a => a.status === activeTab);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Assignments</h1>
                    <p className="text-gray-500">Manage your coursework and deadlines</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-black text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium hover:bg-gray-800"
                    >
                        <Plus size={18} />
                        Add Assignment
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b border-gray-200">
                {['Pending', 'Submitted'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === tab
                            ? 'border-black text-black'
                            : 'border-transparent text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        {tab} <span className="ml-1 bg-gray-100 px-2 py-0.5 rounded-full text-xs text-gray-600">{assignments.filter(a => a.status === tab).length}</span>
                    </button>
                ))}
            </div>

            {/* Assignments Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredAssignments.map((assignment) => (
                    <div key={assignment.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-50 rounded-lg">
                                    <span className="font-bold text-gray-700 block text-xs">{assignment.subject}</span>
                                </div>
                            </div>

                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${assignment.status === 'Pending'
                                ? 'bg-orange-50 text-orange-600 border border-orange-100'
                                : 'bg-green-50 text-green-600 border border-green-100'
                                }`}>
                                {assignment.status}
                            </span>
                            <button
                                onClick={() => handleDeleteAssignment(assignment.id)}
                                className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                                title="Delete Assignment"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 mb-1">{assignment.title}</h3>
                        <p className="text-sm text-gray-500 mb-2">{assignment.subjectName}</p>

                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                            {assignment.description}
                        </p>

                        {/* Uploaded File Indicator */}
                        {assignment.uploadedFile && (
                            <div className="flex items-center gap-2 mb-4 bg-green-50 px-3 py-2 rounded-lg">
                                <CheckCircle2 size={16} className="text-green-600" />
                                <span className="text-sm text-green-700 font-medium truncate">{assignment.uploadedFile}</span>
                            </div>
                        )}

                        <div className="flex items-center justify-between text-sm text-gray-500 border-t border-gray-100 pt-4">
                            <div className="flex flex-col">
                                <span className="text-xs text-gray-400">Due Date</span>
                                <span className="font-medium text-gray-700">{assignment.dueDate}</span>
                            </div>
                            <div className="flex flex-col text-right">
                                <span className="text-xs text-gray-400">Points</span>
                                <span className="font-medium text-gray-700">{assignment.points}</span>
                            </div>
                        </div>

                        {/* Upload Button - only show for Pending assignments */}
                        {assignment.status === 'Pending' && (
                            <div className="mt-4">
                                <input
                                    type="file"
                                    ref={el => fileInputRefs.current[assignment.id] = el}
                                    onChange={(e) => handleFileChange(assignment.id, e)}
                                    className="hidden"
                                />
                                <button
                                    onClick={() => handleFileUpload(assignment.id)}
                                    disabled={uploadingId === assignment.id}
                                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-800 disabled:bg-gray-400 transition-colors"
                                >
                                    {uploadingId === assignment.id ? (
                                        <>
                                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                                            </svg>
                                            Uploading...
                                        </>
                                    ) : (
                                        <>
                                            <Upload size={16} />
                                            Upload Assignment
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {filteredAssignments.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    No {activeTab.toLowerCase()} assignments.
                </div>
            )}

            {/* Add Assignment Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
                        <div className="flex justify-between items-center p-4 border-b border-gray-100">
                            <h3 className="font-bold text-lg text-gray-900">Add New Assignment</h3>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={20} />
                            </button>
                        </div>
                        <form onSubmit={handleAddAssignment} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                                <input
                                    type="text"
                                    required
                                    value={newAssignment.title}
                                    onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                                    placeholder="e.g. Research Paper"
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                                <input
                                    type="text"
                                    required
                                    value={newAssignment.subject}
                                    onChange={(e) => setNewAssignment({ ...newAssignment, subject: e.target.value })}
                                    placeholder="e.g. CS 301"
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date *</label>
                                <input
                                    type="datetime-local"
                                    required
                                    value={newAssignment.dueDate}
                                    onChange={(e) => setNewAssignment({ ...newAssignment, dueDate: e.target.value })}
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Points</label>
                                <input
                                    type="number"
                                    value={newAssignment.points}
                                    onChange={(e) => setNewAssignment({ ...newAssignment, points: e.target.value })}
                                    placeholder="100"
                                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-black/5 focus:border-gray-300 text-sm"
                                />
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
                                    Add Assignment
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Assignments;
