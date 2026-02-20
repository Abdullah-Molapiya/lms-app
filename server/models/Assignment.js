const mongoose = require('mongoose');

const AssignmentSchema = new mongoose.Schema({
    title: { type: String, required: true },
    subject: { type: String, required: true }, // Storing subject name or code for simplicity in dummy data
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['Pending', 'Submitted', 'Graded', 'Overdue'], default: 'Pending' },
    priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
    type: { type: String, default: 'Assignment' },
    points: { type: Number }
});

module.exports = mongoose.model('Assignment', AssignmentSchema);
