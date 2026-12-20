const Attendance = require("../models/Attendance");

// Add attendance
const addAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.create(req.body);

        res.status(201).json({
            message: "Attendance added successfully",
            attendance
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Get all attendance records
const getAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find()
            .populate("student", "name rollNumber");

        res.status(200).json(attendance);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Update attendance
const updateAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!attendance) {
            return res.status(404).json({
                message: "Attendance record not found"
            });
        }

        res.status(200).json({
            message: "Attendance updated successfully",
            attendance
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Delete attendance
const deleteAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findByIdAndDelete(req.params.id);

        if (!attendance) {
            return res.status(404).json({
                message: "Attendance record not found"
            });
        }

        res.status(200).json({
            message: "Attendance deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

module.exports = {
    addAttendance,
    getAttendance,
    updateAttendance,
    deleteAttendance
};