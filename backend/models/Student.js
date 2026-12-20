
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true
        },

        phone: {
            type: String,
            required: true
        },

        rollNumber: {
            type: String,
            required: true,
            unique: true
        },

        course: {
            type: String,
            required: true
        },

        year: {
            type: Number,
            required: true
        },

        address: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
