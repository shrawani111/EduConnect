
const Performance = require("../models/Performance");

// Add performance
const addPerformance = async (req, res) => {
    try {
        const { student, subject, totalMarks, obtainedMarks } = req.body;

        if (Number(obtainedMarks) > Number(totalMarks)) {
            return res.status(400).json({
                message: "Obtained marks cannot exceed total marks"
            });
        }

        const percentage = Number(
            ((obtainedMarks / totalMarks) * 100).toFixed(2)
        );

        let grade;
        if (percentage >= 90) grade = "A+";
        else if (percentage >= 80) grade = "A";
        else if (percentage >= 70) grade = "B";
        else if (percentage >= 60) grade = "C";
        else if (percentage >= 40) grade = "D";
        else grade = "F";

        const performance = await Performance.create({
            student,
            subject,
            totalMarks,
            obtainedMarks,
            percentage,
            grade
        });

        res.status(201).json({
            message: "Performance added successfully",
            performance
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get all performance records
const getPerformance = async (req, res) => {
    try {
        const performance = await Performance.find()
            .populate("student", "name rollNumber");

        res.status(200).json(performance);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update performance
const updatePerformance = async (req, res) => {
    try {
        const existing = await Performance.findById(req.params.id);

        if (!existing) {
            return res.status(404).json({
                message: "Performance record not found"
            });
        }

        const totalMarks = Number(
            req.body.totalMarks ?? existing.totalMarks
        );
        const obtainedMarks = Number(
            req.body.obtainedMarks ?? existing.obtainedMarks
        );

        if (
            !Number.isFinite(totalMarks) ||
            !Number.isFinite(obtainedMarks) ||
            totalMarks <= 0 ||
            obtainedMarks < 0 ||
            obtainedMarks > totalMarks
        ) {
            return res.status(400).json({
                message: "Please enter valid marks"
            });
        }

        const percentage = Number(
            ((obtainedMarks / totalMarks) * 100).toFixed(2)
        );

        let grade;
        if (percentage >= 90) grade = "A+";
        else if (percentage >= 80) grade = "A";
        else if (percentage >= 70) grade = "B";
        else if (percentage >= 60) grade = "C";
        else if (percentage >= 40) grade = "D";
        else grade = "F";

        const performance = await Performance.findByIdAndUpdate(
            req.params.id,
            {
                ...req.body,
                totalMarks,
                obtainedMarks,
                percentage,
                grade
            },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            message: "Performance updated successfully",
            performance
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete performance
const deletePerformance = async (req, res) => {
    try {
        const performance = await Performance.findByIdAndDelete(
            req.params.id
        );

        if (!performance) {
            return res.status(404).json({
                message: "Performance record not found"
            });
        }

        res.status(200).json({
            message: "Performance deleted successfully"
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    addPerformance,
    getPerformance,
    updatePerformance,
    deletePerformance
};
