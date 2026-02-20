const express = require('express');
const router = express.Router();
const Subject = require('../models/Subject');
const Assignment = require('../models/Assignment');
const Schedule = require('../models/Schedule');
const User = require('../models/User');

// @route   GET /api/subjects
// @desc    Get all subjects
router.get('/subjects', async (req, res) => {
    try {
        const subjects = await Subject.find();
        res.json(subjects);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/assignments
// @desc    Get all assignments
router.get('/assignments', async (req, res) => {
    try {
        const assignments = await Assignment.find();
        res.json(assignments);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/assignments
// @desc    Create a new assignment
router.post('/assignments', async (req, res) => {
    try {
        const { title, subject, dueDate, priority, points, status } = req.body;
        const assignment = new Assignment({
            title,
            subject,
            dueDate: new Date(dueDate),
            priority: priority || 'Medium',
            points: points || 0,
            status: status || 'Pending'
        });
        await assignment.save();
        res.json(assignment);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// @route   DELETE /api/assignments/:id
// @desc    Delete an assignment
router.delete('/assignments/:id', async (req, res) => {
    try {
        await Assignment.findByIdAndDelete(req.params.id);
        res.json({ msg: 'Assignment deleted' });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// @route   GET /api/schedule
// @desc    Get schedule items
router.get('/schedule', async (req, res) => {
    try {
        const schedule = await Schedule.find();
        res.json(schedule);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/schedule
// @desc    Create a new schedule event
router.post('/schedule', async (req, res) => {
    try {
        const { title, type, startTime, endTime, subject, location, dayOfWeek } = req.body;
        const event = new Schedule({
            title, type: type || 'Class', startTime: new Date(startTime), endTime: new Date(endTime),
            subject, location, dayOfWeek
        });
        await event.save();
        res.json(event);
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

// @route   POST /api/seed
// @desc    Seed dummy data
router.post('/seed', async (req, res) => {
    try {
        await Subject.deleteMany({});
        await Assignment.deleteMany({});
        await Schedule.deleteMany({});

        const subjects = await Subject.insertMany([
            { name: 'Advanced Algorithms', code: 'CS 301', instructor: 'Dr. Smith', schedule: 'Mon, Wed 9:00 AM', room: '204', grade: '85%', attendance: 85, color: '#3B82F6', notes: 'Topics: Dynamic Programming, Graph Theory, NP-Completeness.' },
            { name: 'Modern History', code: 'HIST 201', instructor: 'Prof. Johnson', schedule: 'Tue, Thu 11:00 AM', room: '156', grade: '72%', attendance: 92, color: '#10B981', notes: 'Topics: World War II, Cold War, Post-Colonialism.' },
            { name: 'Organic Chemistry', code: 'CHEM 205', instructor: 'Dr. Wilson', schedule: 'Wed, Fri 2:00 PM', room: 'Lab 301', grade: '68%', attendance: 68, color: '#8B5CF6', notes: 'Topics: Hydrocarbons, Stereochemistry, Reactions.' },
            { name: 'Database Systems', code: 'CS 320', instructor: 'Dr. Brown', schedule: 'Mon, Thu 10:00 AM', room: '105', grade: '91%', attendance: 95, color: '#F59E0B', notes: 'Topics: SQL, Normalization, Indexing.' }
        ]);

        const assignments = await Assignment.insertMany([
            { title: 'Data Structures Final Project', subject: 'CS 301', dueDate: new Date('2026-02-26'), status: 'Pending', type: 'Project', points: 100 },
            { title: 'History Essay - World War II', subject: 'HIST 201', dueDate: new Date('2026-03-05'), status: 'Submitted', type: 'Essay', points: 75 },
            { title: 'Chemistry Lab Report', subject: 'CHEM 205', dueDate: new Date('2026-03-10'), status: 'Pending', type: 'Lab', points: 50 },
            { title: 'Database Schema Design', subject: 'CS 320', dueDate: new Date('2026-03-15'), status: 'Pending', type: 'Assignment', points: 90 }
        ]);

        const schedule = await Schedule.insertMany([
            { title: 'Advanced Algorithms', type: 'Class', startTime: new Date('2024-12-09T09:00:00'), endTime: new Date('2024-12-09T10:30:00'), subject: 'CS 301', location: 'Room 204', dayOfWeek: 'Monday' },
            { title: 'Modern History', type: 'Class', startTime: new Date('2024-12-10T11:00:00'), endTime: new Date('2024-12-10T12:30:00'), subject: 'HIST 201', location: 'Room 156', dayOfWeek: 'Tuesday' },
            { title: 'Database Systems', type: 'Class', startTime: new Date('2024-12-12T10:00:00'), endTime: new Date('2024-12-12T11:30:00'), subject: 'CS 320', location: 'Room 185', dayOfWeek: 'Thursday' },
            { title: 'Organic Chemistry Lab', type: 'Class', startTime: new Date('2024-12-11T14:00:00'), endTime: new Date('2024-12-11T16:00:00'), subject: 'CHEM 205', location: 'Lab 301', dayOfWeek: 'Wednesday' }
        ]);

        res.json({ msg: 'Data seeded', subjects, assignments, schedule });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
