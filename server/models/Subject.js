const mongoose = require('mongoose');

const SubjectSchema = new mongoose.Schema({
    name: { type: String, required: true },
    code: { type: String, required: true },
    instructor: { type: String, required: true },
    schedule: { type: String }, // e.g., "Mon, Wed 10:00 AM"
    room: { type: String },
    grade: { type: String }, // Letter grade or percentage
    attendance: { type: Number, default: 100 },
    color: { type: String, default: '#3F51B5' },
    notes: { type: String, default: 'These are dummy notes for the subject.' }
});

module.exports = mongoose.model('Subject', SubjectSchema);
