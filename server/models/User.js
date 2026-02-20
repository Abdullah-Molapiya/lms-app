const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }, // Plain text for dummy auth
    role: { type: String, default: 'student' },
    avatar: { type: String }
});

module.exports = mongoose.model('User', UserSchema);
