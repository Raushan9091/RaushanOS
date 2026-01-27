const mongoose = require('mongoose');

const softwareUser = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        required: true,
    }
});

const softwareuser = mongoose.model('softwareuser', softwareUser);
module.exports = softwareuser;