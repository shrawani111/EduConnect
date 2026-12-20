const mongoose = require("mongoose");

const performanceSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },
        subject: {
            type: String,
            required: true,
            trim: true
        },
        totalMarks: {
            type: Number,
            required: true,
            min: 1
        },
        obtainedMarks: {
            type: Number,
            required: true,
            min: 0
        },
        percentage: {
            type: Number,
            required: true
        },
        grade: {
            type: String,
            required: true
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Performance", performanceSchema);