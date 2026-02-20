const mongoose = require('mongoose');

const ScheduleSchema = new mongoose.Schema({
    title: { type: String, required: true },
    type: { type: String, enum: ['Class', 'Assignment', 'Exam', 'Other'], default: 'Class' },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    subject: { type: String }, // Optional link to subject
    location: { type: String },
    dayOfWeek: { type: String } // 'Monday', 'Tuesday', etc.
});

module.exports = mongoose.model('Schedule', ScheduleSchema);
