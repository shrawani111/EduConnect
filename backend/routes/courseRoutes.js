
const express = require("express");
const router = express.Router();

const {
    addCourse,
    getCourses,
    updateCourse,
    deleteCourse
} = require("../controllers/courseController");

// Add course
router.post("/", addCourse);

// Get all courses
router.get("/", getCourses);

// Update course
router.put("/:id", updateCourse);

// Delete course
router.delete("/:id", deleteCourse);

module.exports = router;
